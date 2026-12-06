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
        questionIds: items.map((q) => q.id),
      });
    }

    // (c) 24 Mock Tests (4 exams x 2 classes x 3 difficulties, 50 mixed-subject questions each)
    const examSubjects: { exam: ExamCode; subjects: [SubjectName, SubjectName, SubjectName] }[] = [
      { exam: "JEE_MAIN", subjects: ["Physics", "Chemistry", "Mathematics"] },
      { exam: "JEE_ADVANCED", subjects: ["Physics", "Chemistry", "Mathematics"] },
      { exam: "MHT_CET", subjects: ["Physics", "Chemistry", "Mathematics"] },
      { exam: "NEET_UG", subjects: ["Physics", "Chemistry", "Biology"] },
    ];
    const classes: AcademicClass[] = ["CLASS_11", "CLASS_12"];
    const diffs: QuestionDifficulty[] = ["BASIC", "MODERATE", "HARD"];

    for (const { exam, subjects } of examSubjects) {
      for (const cls of classes) {
        for (const diff of diffs) {
          const s1 = allQuestions.filter((q) => q.exam === exam && q.academicClass === cls && q.subject === subjects[0] && q.difficulty === diff).slice(0, 17);
          const s2 = allQuestions.filter((q) => q.exam === exam && q.academicClass === cls && q.subject === subjects[1] && q.difficulty === diff).slice(0, 17);
          const s3 = allQuestions.filter((q) => q.exam === exam && q.academicClass === cls && q.subject === subjects[2] && q.difficulty === diff).slice(0, 16);
          const combined = [...s1, ...s2, ...s3];
          if (combined.length !== 50) continue;
          const clsLabel = cls === "CLASS_12" ? "Class 12" : "Class 11";
          const slug = `${exam.toLowerCase()}-${cls.toLowerCase()}-${diff.toLowerCase()}`;
          testPlans.push({
            id: `bank-mock-test-${slug}`,
            name: `${EXAM_LABELS[exam]} ${clsLabel} - Full Mock Test (${diff})`,
            description: `50-question mixed-subject ${EXAM_LABELS[exam]} mock test covering ${subjects.join(", ")}.`,
            instructions:
              exam === "MHT_CET"
                ? "50 mixed-subject MCQs. Physics/Chemistry: +1 each; Mathematics: +2 each. No negative marking."
                : "50 mixed-subject questions. +4 correct, -1 incorrect MCQ (0 for numeric).",
            exam,
            academicClass: cls,
            difficulty: diff,
            type: "MOCK",
            durationMinutes: exam === "MHT_CET" ? 90 : 180,
            subjectId: null,
            questionIds: combined.map((q) => q.id),
          });
        }
      }
    }

    const existingTests = new Set(
      (await prisma.test.findMany({ where: { id: { in: testPlans.map((t) => t.id) } }, select: { id: true } })).map(
        (t) => t.id,
      ),
    );
    const missingTests = testPlans.filter((t) => !existingTests.has(t.id));

    console.log(
      `Plan (${isLocal ? "LOCAL" : "RAILWAY PROD"}): ${missingQuestions.length} new questions (of ${allQuestions.length} total), ` +
      `${missingTests.length} new tests (of ${testPlans.length} total: 30 JEE chapter + 42 new subject + 24 mock).`,
    );

    if (!isApply) {
      console.log("Dry run complete. Re-run with --apply to write to the database.");
      return;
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
          subscriptionRequired: true,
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

    console.log(`Successfully seeded ${missingQuestions.length} questions and ${missingTests.length} tests!`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error("seedAllBanks failed:", err);
  process.exitCode = 1;
});
