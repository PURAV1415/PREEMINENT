import "dotenv/config";
import { createHash } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { questionBank as chemistryQuestions } from "./questionBanks/chemistry.js";
import { jeeMissingChemistryBank } from "./questionBanks/jeeMissingChemistry.js";
import { questionBank as mathematicsQuestions } from "./questionBanks/mathematics.js";
import { mhtCetChemistryBank } from "./questionBanks/mhtCetChemistry.js";
import { mhtCetMathBank } from "./questionBanks/mhtCetMath.js";
import { mhtCetPhysicsBank } from "./questionBanks/mhtCetPhysics.js";
import { neetBiologyBank } from "./questionBanks/neetBiology.js";
import { neetChemistryBank } from "./questionBanks/neetChemistry.js";
import { neetPhysicsBank } from "./questionBanks/neetPhysics.js";
import { questionBank as physicsQuestions } from "./questionBanks/physics.js";
import type { AcademicClass, ExamCode, QuestionBankItem, QuestionDifficulty, SubjectName } from "./questionBanks/types.js";

type DbDifficulty = "EASY" | "MEDIUM" | "HARD";

const DB_DIFFICULTY: Record<QuestionDifficulty, DbDifficulty> = {
  BASIC: "EASY",
  MODERATE: "MEDIUM",
  HARD: "HARD",
};

const EXAM_LABELS: Record<ExamCode, string> = {
  JEE_MAIN: "JEE Main",
  JEE_ADVANCED: "JEE Advanced",
  MHT_CET: "MHT-CET",
  NEET_UG: "NEET UG",
};

function stableId(prefix: string, identity: string, len = 24): string {
  const hash = createHash("sha256").update(identity).digest("hex").slice(0, len);
  return `${prefix}-${hash}`;
}

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const isApply = args.has("--apply");
  const isDryRun = args.has("--dry-run");
  const isLocal = args.has("--local");

  if (!isApply && !isDryRun) {
    throw new Error("Pass either --dry-run or --apply.");
  }
  if (isApply && isDryRun) {
    throw new Error("Choose either --dry-run or --apply, not both.");
  }

  if (!isLocal) {
    if (process.env.RAILWAY_ENVIRONMENT_NAME !== "production" || process.env.RAILWAY_SERVICE_NAME !== "MySQL") {
      throw new Error("Pass --local for local MySQL, or run through Railway's production MySQL service.");
    }
    const railwayUrl = process.env.MYSQL_PUBLIC_URL || process.env.MYSQL_URL;
    if (railwayUrl) process.env.DATABASE_URL = railwayUrl;
  }

  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured.");
  }

  const existingJeeBank: QuestionBankItem[] = [
    ...physicsQuestions,
    ...chemistryQuestions,
    ...mathematicsQuestions,
  ];
  const newBanks: QuestionBankItem[] = [
    ...jeeMissingChemistryBank,
    ...mhtCetPhysicsBank,
    ...mhtCetChemistryBank,
    ...mhtCetMathBank,
    ...neetPhysicsBank,
    ...neetChemistryBank,
    ...neetBiologyBank,
  ];
  const allQuestions: QuestionBankItem[] = [...existingJeeBank, ...newBanks];

  const prisma = new PrismaClient();
  try {
    await prisma.$connect();
    const admin = await prisma.user.findFirst({
      where: { role: "ADMIN", accountStatus: "ACTIVE" },
      select: { id: true },
    });
    if (!admin) throw new Error("No active ADMIN user found. Run `npm run db:seed` first.");

    // 1. Resolve Subjects & Chapters
    const subjectMap = new Map<string, string>();
    const chapterMap = new Map<string, string>();

    const uniqueSubjects = new Set(allQuestions.map((q) => `${q.exam}:${q.subject}`));
    for (const key of uniqueSubjects) {
      const [exam, name] = key.split(":");
      const existing = await prisma.subject.findUnique({ where: { name_exam: { name, exam } }, select: { id: true } });
      if (existing) {
        subjectMap.set(key, existing.id);
      } else if (isApply) {
        const created = await prisma.subject.create({
          data: { id: stableId("bank-subject", key), name, exam },
          select: { id: true },
        });
        subjectMap.set(key, created.id);
      } else {
        subjectMap.set(key, stableId("bank-subject", key));
      }
    }

    const uniqueChapters = new Set(allQuestions.map((q) => `${q.exam}:${q.subject}::${q.chapter}`));
    for (const key of uniqueChapters) {
      const [subjKey, chapterName] = key.split("::");
      const subjectId = subjectMap.get(subjKey)!;
      const existing = await prisma.chapter.findUnique({
        where: { name_subjectId: { name: chapterName, subjectId } },
        select: { id: true },
      });
      if (existing) {
        chapterMap.set(key, existing.id);
      } else if (isApply) {
        const created = await prisma.chapter.create({
          data: { id: stableId("bank-chapter", `${subjectId}:${chapterName}`), name: chapterName, subjectId },
          select: { id: true },
        });
        chapterMap.set(key, created.id);
      } else {
        chapterMap.set(key, stableId("bank-chapter", `${subjectId}:${chapterName}`));
      }
    }

    // 2. Insert missing questions & options
    const existingQIds = new Set(
      (await prisma.question.findMany({ where: { id: { in: allQuestions.map((q) => q.id) } }, select: { id: true } })).map(
        (q) => q.id,
      ),
    );
    const missingQuestions = allQuestions.filter((q) => !existingQIds.has(q.id));

    // 3. Plan tests:
    // (a) 30 existing JEE chapter tests (same IDs as seedJeeChapterBank.ts)
    type TestPlan = {
      id: string;
      name: string;
      description: string;
      instructions: string;
      exam: ExamCode;
      academicClass: AcademicClass;
      difficulty: QuestionDifficulty;
      type: "PRACTICE" | "MOCK";
      durationMinutes: number;
      subjectId: string | null;
      subscriptionRequired: boolean;
      questionIds: string[];
    };

    const testPlans: TestPlan[] = [];

    const jeeGroups = new Map<string, QuestionBankItem[]>();
    for (const q of existingJeeBank) {
      const key = `${q.exam}|${q.academicClass}|${q.subject}|${q.chapter}|${q.difficulty}`;
      const list = jeeGroups.get(key) ?? [];
      list.push(q);
      jeeGroups.set(key, list);
    }
    for (const items of jeeGroups.values()) {
      if (items.length !== 50) continue;
      const first = items[0];
      const subjectId = subjectMap.get(`${first.exam}:${first.subject}`)!;
      const chapterId = chapterMap.get(`${first.exam}:${first.subject}::${first.chapter}`)!;
      const identity = JSON.stringify([first.exam, first.academicClass, subjectId, chapterId, first.difficulty]);
      const hash = createHash("sha256").update(identity).digest("hex").slice(0, 20);
      const clsLabel = first.academicClass === "CLASS_12" ? "Class 12" : "Class 11";
      testPlans.push({
        id: `chapter-bank-test-${hash}`,
        name: `${EXAM_LABELS[first.exam]} ${clsLabel} - ${first.subject}: ${first.chapter} (${first.difficulty} Chapter Test)`,
        description: `Complete 50-question ${first.chapter} test at ${first.difficulty.toLowerCase()} difficulty.`,
        instructions: "50 questions. Marking is determined by the individual questions.",
        exam: first.exam,
        academicClass: first.academicClass,
        difficulty: first.difficulty,
        type: "PRACTICE",
        durationMinutes: 100,
        subjectId,
        subscriptionRequired: first.subject !== "Physics",
        questionIds: items.map((q) => q.id),
      });
    }

    // (b) 42 new subject-level 50-question tests
    const newGroups = new Map<string, QuestionBankItem[]>();
    for (const q of newBanks) {
      const key = `${q.exam}|${q.academicClass}|${q.subject}|${q.difficulty}`;
      const list = newGroups.get(key) ?? [];
      list.push(q);
      newGroups.set(key, list);
    }
    for (const items of newGroups.values()) {
      if (items.length !== 50) continue;
      const first = items[0];
      const subjectId = subjectMap.get(`${first.exam}:${first.subject}`)!;
      const clsLabel = first.academicClass === "CLASS_12" ? "Class 12" : "Class 11";
      const slug = `${first.exam.toLowerCase()}-${first.academicClass.toLowerCase()}-${first.subject.toLowerCase()}-${first.difficulty.toLowerCase()}`;
      const instructions =
        first.exam === "MHT_CET"
          ? first.subject === "Mathematics"
            ? "50 questions. +2 marks per correct answer; no negative marking."
            : "50 questions. +1 mark per correct answer; no negative marking."
          : "50 questions. +4 marks for correct, -1 for incorrect MCQ (0 for numeric).";
      testPlans.push({
        id: `bank-subject-test-${slug}`,
        name: `${EXAM_LABELS[first.exam]} ${clsLabel} - ${first.subject} (${first.difficulty} 50-Q Test)`,
        description: `Full 50-question ${EXAM_LABELS[first.exam]} ${first.subject} test at ${first.difficulty.toLowerCase()} difficulty.`,
        instructions,
        exam: first.exam,
        academicClass: first.academicClass,
        difficulty: first.difficulty,
        type: "PRACTICE",
        durationMinutes: first.exam === "MHT_CET" && first.subject === "Mathematics" ? 90 : 60,
        subjectId,
        subscriptionRequired: first.subject !== "Physics",
        questionIds: items.map((q) => q.id),
      });
    }

    // (c) Chapter-level tests for Math and Physics banks not covered by the JEE chapter groups.
    const newChapterGroups = new Map<string, QuestionBankItem[]>();
    for (const q of newBanks) {
      if (q.subject !== "Mathematics" && q.subject !== "Physics") continue;
      const key = `${q.exam}|${q.academicClass}|${q.subject}|${q.chapter}|${q.difficulty}`;
      const list = newChapterGroups.get(key) ?? [];
      list.push(q);
      newChapterGroups.set(key, list);
    }
    for (const items of newChapterGroups.values()) {
      const first = items[0];
      const subjectId = subjectMap.get(`${first.exam}:${first.subject}`)!;
      const chapterId = chapterMap.get(`${first.exam}:${first.subject}::${first.chapter}`)!;
      const identity = JSON.stringify([first.exam, first.academicClass, subjectId, chapterId, first.difficulty]);
      const hash = createHash("sha256").update(identity).digest("hex").slice(0, 20);
      const clsLabel = first.academicClass === "CLASS_12" ? "Class 12" : "Class 11";
      const isComplete = items.length >= 50;
      const questionIds = items.slice(0, 50).map((q) => q.id);

      testPlans.push({
        id: `${isComplete ? "chapter-bank-test" : "bank-chapter-preview"}-${hash}`,
        name: `${EXAM_LABELS[first.exam]} ${clsLabel} - ${first.subject}: ${first.chapter} (${first.difficulty} Chapter ${isComplete ? "Test" : "Preview"})`,
        description: isComplete
          ? `Complete 50-question ${first.chapter} test at ${first.difficulty.toLowerCase()} difficulty.`
          : `${questionIds.length}-question ${first.chapter} preview at ${first.difficulty.toLowerCase()} difficulty.`,
        instructions: isComplete
          ? "50 questions. Marking is determined by the individual questions."
          : "Preview only; marking is determined by the individual questions.",
        exam: first.exam,
        academicClass: first.academicClass,
        difficulty: first.difficulty,
        type: "PRACTICE",
        durationMinutes: Math.max(5, questionIds.length * 2),
        subjectId,
        subscriptionRequired: first.subject !== "Physics",
        questionIds,
      });
    }

    // (d) 10 Mock Tests distributed across all exams and both class levels.
    const examSubjects: { exam: ExamCode; subjects: [SubjectName, SubjectName, SubjectName] }[] = [
      { exam: "JEE_MAIN", subjects: ["Physics", "Chemistry", "Mathematics"] },
      { exam: "JEE_ADVANCED", subjects: ["Physics", "Chemistry", "Mathematics"] },
      { exam: "MHT_CET", subjects: ["Physics", "Chemistry", "Mathematics"] },
      { exam: "NEET_UG", subjects: ["Physics", "Chemistry", "Biology"] },
    ];
    const mockTestSelections: { exam: ExamCode; academicClass: AcademicClass; difficulty: QuestionDifficulty }[] = [
      { exam: "JEE_MAIN", academicClass: "CLASS_11", difficulty: "BASIC" },
      { exam: "JEE_MAIN", academicClass: "CLASS_12", difficulty: "MODERATE" },
      { exam: "JEE_MAIN", academicClass: "CLASS_11", difficulty: "HARD" },
      { exam: "JEE_ADVANCED", academicClass: "CLASS_11", difficulty: "MODERATE" },
      { exam: "JEE_ADVANCED", academicClass: "CLASS_12", difficulty: "BASIC" },
      { exam: "JEE_ADVANCED", academicClass: "CLASS_12", difficulty: "HARD" },
      { exam: "MHT_CET", academicClass: "CLASS_11", difficulty: "BASIC" },
      { exam: "MHT_CET", academicClass: "CLASS_12", difficulty: "HARD" },
      { exam: "NEET_UG", academicClass: "CLASS_11", difficulty: "MODERATE" },
      { exam: "NEET_UG", academicClass: "CLASS_12", difficulty: "BASIC" },
    ];

    for (const { exam, academicClass, difficulty } of mockTestSelections) {
      const examPlan = examSubjects.find((item) => item.exam === exam);
      if (!examPlan) throw new Error(`Missing subject configuration for ${exam}.`);
      const { subjects } = examPlan;
      const subjectQuestions = subjects.map((subject) =>
        allQuestions
          .filter(
            (q) =>
              q.exam === exam &&
              q.academicClass === academicClass &&
              q.subject === subject &&
              q.difficulty === difficulty,
          )
          .slice(0, subject === subjects[2] ? 16 : 17),
      );
      const combined = subjectQuestions.flat();
      if (combined.length !== 50) continue;
      const clsLabel = academicClass === "CLASS_12" ? "Class 12" : "Class 11";
      const slug = `${exam.toLowerCase()}-${academicClass.toLowerCase()}-${difficulty.toLowerCase()}`;
      testPlans.push({
        id: `bank-mock-test-${slug}`,
        name: `${EXAM_LABELS[exam]} ${clsLabel} - Full Mock Test (${difficulty})`,
        description: `50-question mixed-subject ${EXAM_LABELS[exam]} mock test covering ${subjects.join(", ")}.`,
        instructions:
          exam === "MHT_CET"
            ? "50 mixed-subject MCQs. Physics/Chemistry: +1 each; Mathematics: +2 each. No negative marking."
            : "50 mixed-subject questions. +4 correct, -1 incorrect MCQ (0 for numeric).",
        exam,
        academicClass,
        difficulty,
        type: "MOCK",
        durationMinutes: exam === "MHT_CET" ? 90 : 180,
        subjectId: null,
        subscriptionRequired: true,
        questionIds: combined.map((q) => q.id),
      });
    }

    const existingTests = await prisma.test.findMany({
      where: { id: { in: testPlans.map((test) => test.id) } },
      select: {
        id: true,
        questions: { select: { questionId: true, position: true } },
        _count: { select: { attempts: true } },
      },
    });
    const existingTestsById = new Map(existingTests.map((test) => [test.id, test]));
    const missingTests = testPlans.filter((test) => !existingTestsById.has(test.id));
    const staleTests = testPlans.filter((test) => {
      const existing = existingTestsById.get(test.id);
      return existing !== undefined && existing.questions.length < test.questionIds.length;
    });
    const staleTestsWithAttempts = staleTests.filter((test) => existingTestsById.get(test.id)!._count.attempts > 0);
    const selectedMockTestIds = testPlans.filter((test) => test.type === "MOCK").map((test) => test.id);
    const obsoleteMockTests = await prisma.test.findMany({
      where: {
        id: { startsWith: "bank-mock-test-", notIn: selectedMockTestIds },
        type: "MOCK",
        status: "PUBLISHED",
      },
      select: { id: true, name: true },
    });

    console.log(
      `Plan (${isLocal ? "LOCAL" : "RAILWAY PROD"}): ${missingQuestions.length} new questions (of ${allQuestions.length} total), ` +
      `${missingTests.length} new tests, ${staleTests.length} existing tests to repair ` +
      `(of ${testPlans.length} planned total, including chapter previews for Math and Physics), ` +
      `${obsoleteMockTests.length} obsolete seeded mock tests to unpublish.`,
    );
    for (const test of staleTests) {
      const existing = existingTestsById.get(test.id)!;
      console.log(
        `Stale test: ${test.name} (${existing.questions.length}/${test.questionIds.length} questions, ` +
        `${existing._count.attempts} attempts).`,
      );
    }

    if (!isApply) {
      console.log("Dry run complete. Re-run with --apply to write to the database.");
      return;
    }
    if (staleTestsWithAttempts.length > 0) {
      throw new Error(
        `Cannot repair seeded tests with existing attempts: ${staleTestsWithAttempts.map((test) => test.id).join(", ")}`,
      );
    }

    // Batch insert questions
    for (const batch of chunk(missingQuestions, 200)) {
      await prisma.question.createMany({
        data: batch.map((q) => ({
          id: q.id,
          text: q.text,
          type: q.type,
          exam: q.exam,
          academicClass: q.academicClass,
          difficulty: DB_DIFFICULTY[q.difficulty],
          status: "PUBLISHED",
          correctAnswer: q.correctAnswer,
          explanation: q.explanation,
          marks: q.marks,
          negativeMarks: q.negativeMarks,
          subjectId: subjectMap.get(`${q.exam}:${q.subject}`)!,
          chapterId: chapterMap.get(`${q.exam}:${q.subject}::${q.chapter}`)!,
          createdById: admin.id,
        })),
        skipDuplicates: true,
      });

      const optionRows = batch.flatMap((q) =>
        q.options.map((o) => ({
          questionId: q.id,
          label: o.label,
          text: o.text,
        })),
      );
      if (optionRows.length > 0) {
        await prisma.questionOption.createMany({ data: optionRows, skipDuplicates: true });
      }
    }

    // Batch insert tests and test-question links
    for (const batch of chunk(missingTests, 50)) {
      await prisma.test.createMany({
        data: batch.map((t) => ({
          id: t.id,
          name: t.name,
          description: t.description,
          instructions: t.instructions,
          exam: t.exam,
          academicClass: t.academicClass,
          difficulty: t.difficulty,
          type: t.type,
          status: "PUBLISHED",
          durationMinutes: t.durationMinutes,
          maxAttempts: 5,
          subscriptionRequired: t.subscriptionRequired,
          subjectId: t.subjectId,
        })),
        skipDuplicates: true,
      });

      const tqRows = batch.flatMap((t) =>
        t.questionIds.map((questionId, idx) => ({
          testId: t.id,
          questionId,
          position: idx + 1,
        })),
      );
      await prisma.testQuestion.createMany({ data: tqRows, skipDuplicates: true });
    }

    // Physics tests are always free: clear the premium flag on any existing ones too.
    const physicsSubjectIds = [
      ...new Set(
        allQuestions
          .filter((q) => q.subject === "Physics")
          .map((q) => subjectMap.get(`${q.exam}:${q.subject}`))
          .filter((id): id is string => Boolean(id)),
      ),
    ];
    if (physicsSubjectIds.length > 0) {
      const clearedPremium = await prisma.test.updateMany({
        where: { subjectId: { in: physicsSubjectIds }, subscriptionRequired: true },
        data: { subscriptionRequired: false },
      });
      console.log(`Cleared premium requirement on ${clearedPremium.count} Physics test(s).`);
    }

    for (const test of staleTests) {
      await prisma.$transaction([
        prisma.testQuestion.deleteMany({ where: { testId: test.id } }),
        prisma.testQuestion.createMany({
          data: test.questionIds.map((questionId, index) => ({
            testId: test.id,
            questionId,
            position: index + 1,
          })),
        }),
      ]);
    }

    if (obsoleteMockTests.length > 0) {
      await prisma.test.updateMany({
        where: { id: { in: obsoleteMockTests.map((test) => test.id) } },
        data: { status: "DRAFT" },
      });
    }

    console.log(
      `Successfully seeded ${missingQuestions.length} questions and ${missingTests.length} tests; ` +
      `repaired ${staleTests.length} existing tests and unpublished ${obsoleteMockTests.length} obsolete mock tests.`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error("seedAllBanks failed:", err);
  process.exitCode = 1;
});
