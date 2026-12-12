import "dotenv/config";
import { createHash } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { jeeAdvancedChemistryGapsBank } from "./questionBanks/jeeAdvancedChemistryGaps.js";
import { jeeAdvancedMathGapsBank } from "./questionBanks/jeeAdvancedMathGaps.js";
import { jeeAdvancedPhysicsGapsBank } from "./questionBanks/jeeAdvancedPhysicsGaps.js";
import { jeeMainChemistryGapsBank } from "./questionBanks/jeeMainChemistryGaps.js";
import { jeeMainChemistryRemainingGaps } from "./questionBanks/jeeMainChemistryRemainingGaps.js";
import { jeeMainMathGaps } from "./questionBanks/jeeMainMathGaps.js";
import { jeeMainMathRemainingGaps } from "./questionBanks/jeeMainMathRemainingGaps.js";
import { jeeMainPhysicsGapsBank } from "./questionBanks/jeeMainPhysicsGaps.js";
import { jeeMainPhysicsRemainingGaps } from "./questionBanks/jeeMainPhysicsRemainingGaps.js";
import { mhtCetChapterGaps } from "./questionBanks/mhtCetChapterGaps.js";
import { neetPracticalGapsBank } from "./questionBanks/neetPracticalGaps.js";
import type { QuestionBankItem } from "./questionBanks/types.js";

type ChapterGroup = {
  exam: QuestionBankItem["exam"];
  academicClass: QuestionBankItem["academicClass"];
  subject: QuestionBankItem["subject"];
  chapter: string;
  difficulty: QuestionBankItem["difficulty"];
  questions: QuestionBankItem[];
};

const dbDifficulty: Record<QuestionBankItem["difficulty"], string> = {
  BASIC: "EASY",
  MODERATE: "MEDIUM",
  HARD: "HARD",
};

function stableId(prefix: string, identity: string, length = 24): string {
  const hash = createHash("sha256").update(identity).digest("hex").slice(0, length);
  return `${prefix}-${hash}`;
}

function stableJson(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableJson).join(",")}]`;
  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>).sort(([a], [b]) => a.localeCompare(b));
    return `{${entries.map(([key, item]) => `${JSON.stringify(key)}:${stableJson(item)}`).join(",")}}`;
  }
  return JSON.stringify(value) ?? String(value);
}

function createGroups(questions: QuestionBankItem[]): ChapterGroup[] {
  const ids = new Set<string>();
  const prompts = new Set<string>();
  const groups = new Map<string, ChapterGroup>();

  for (const question of questions) {
    if (!question.id.trim() || question.id.length > 190) throw new Error(`Invalid question ID: ${question.id}`);
    if (!question.chapter.trim() || question.chapter.length > 100) throw new Error(`Invalid chapter on ${question.id}`);
    if (!question.text.trim() || question.text.length > 191) throw new Error(`Invalid prompt on ${question.id}`);
    if (!question.explanation.trim() || question.explanation.length > 191) {
      throw new Error(`Invalid explanation on ${question.id}`);
    }
    if (
      !Number.isFinite(question.marks) ||
      question.marks <= 0 ||
      !Number.isFinite(question.negativeMarks) ||
      question.negativeMarks < 0
    ) {
      throw new Error(`Invalid marking on ${question.id}`);
    }
    if (ids.has(question.id)) throw new Error(`Duplicate question ID: ${question.id}`);
    ids.add(question.id);

    const prompt = question.text.trim().toLocaleLowerCase();
    if (prompts.has(prompt)) throw new Error(`Duplicate prompt: ${question.id}`);
    prompts.add(prompt);

    const labels = new Set(question.options.map((option) => option.label));
    if (
      question.options.some((option) => !option.text.trim() || option.text.length > 191) ||
      labels.size !== question.options.length
    ) {
      throw new Error(`Invalid options on ${question.id}`);
    }
    if (
      question.type !== "MCQ" ||
      question.options.length !== 4 ||
      typeof question.correctAnswer !== "string" ||
      !question.options.some((option) => option.label === question.correctAnswer)
    ) {
      throw new Error(`Expected a four-option MCQ with a valid answer on ${question.id}`);
    }

    const key = JSON.stringify([
      question.exam,
      question.academicClass,
      question.subject,
      question.chapter,
      question.difficulty,
    ]);
    const group = groups.get(key);
    if (group) {
      group.questions.push(question);
    } else {
      groups.set(key, {
        exam: question.exam,
        academicClass: question.academicClass,
        subject: question.subject,
        chapter: question.chapter,
        difficulty: question.difficulty,
        questions: [question],
      });
    }
  }

  const result = [...groups.values()];
  for (const group of result) {
    if (group.questions.length !== 50) {
      throw new Error(
        `Refusing incomplete group: ${group.exam} ${group.academicClass} ${group.subject} ` +
          `${group.chapter} ${group.difficulty} (${group.questions.length}/50).`,
      );
    }
  }
  return result;
}

function testIdentity(group: ChapterGroup, subjectId: string, chapterId: string) {
  const identity = JSON.stringify([
    group.exam,
    group.academicClass,
    subjectId,
    chapterId,
    group.difficulty,
  ]);
  const hash = createHash("sha256").update(identity).digest("hex").slice(0, 20);
  const examLabel = {
    JEE_MAIN: "JEE Main",
    JEE_ADVANCED: "JEE Advanced",
    MHT_CET: "MHT-CET",
    NEET_UG: "NEET UG",
  }[group.exam];
  const classLabel = group.academicClass === "CLASS_12" ? "Class 12" : "Class 11";
  const durationMinutes = group.exam === "JEE_MAIN" || group.exam === "JEE_ADVANCED" ? 100 : 50;

  return {
    id: `gap-chapter-test-${hash}`,
    name: `${examLabel} ${classLabel} - ${group.subject}: ${group.chapter} (${group.difficulty} Chapter Test)`,
    description: `Complete 50-question ${group.chapter} test at ${group.difficulty.toLowerCase()} difficulty.`,
    instructions: "50 questions. Marking is determined by the individual questions.",
    exam: group.exam,
    academicClass: group.academicClass,
    difficulty: group.difficulty,
    type: "PRACTICE",
    status: "PUBLISHED",
    durationMinutes,
    maxAttempts: 5,
    subscriptionRequired: false,
    subjectId,
  };
}

function matchesQuestion(
  existing: {
    id: string;
    text: string;
    type: string;
    exam: string;
    academicClass: string;
    difficulty: string;
    status: string;
    correctAnswer: unknown;
    explanation: string | null;
    marks: unknown;
    negativeMarks: unknown;
    subjectId: string;
    chapterId: string | null;
    options: { label: string; text: string }[];
  },
  item: QuestionBankItem,
  subjectId: string,
  chapterId: string,
): boolean {
  const expectedOptions = [...item.options].sort((a, b) => a.label.localeCompare(b.label));
  const existingOptions = existing.options
    .map(({ label, text }) => ({ label, text }))
    .sort((a, b) => a.label.localeCompare(b.label));
  return (
    existing.text === item.text &&
    existing.type === item.type &&
    existing.exam === item.exam &&
    existing.academicClass === item.academicClass &&
    existing.difficulty === dbDifficulty[item.difficulty] &&
    existing.status === "PUBLISHED" &&
    stableJson(existing.correctAnswer) === stableJson(item.correctAnswer) &&
    existing.explanation === item.explanation &&
    Number(existing.marks) === item.marks &&
    Number(existing.negativeMarks) === item.negativeMarks &&
    existing.subjectId === subjectId &&
    existing.chapterId === chapterId &&
    stableJson(existingOptions) === stableJson(expectedOptions)
  );
}

function assertNoPromptConflicts(
  existing: { id: string; text: string }[],
  group: ChapterGroup,
): void {
  const expectedIds = new Map(group.questions.map((question) => [question.text.trim().toLocaleLowerCase(), question.id]));
  for (const question of existing) {
    const expectedId = expectedIds.get(question.text.trim().toLocaleLowerCase());
    if (expectedId && expectedId !== question.id) {
      throw new Error(
        `Question prompt in ${question.id} duplicates authored question ${expectedId}; nothing was changed.`,
      );
    }
  }
}

function matchesTest(
  existing: {
    name: string;
    exam: string;
    academicClass: string;
    difficulty: string;
    type: string;
    status: string;
    subscriptionRequired: boolean;
    subjectId: string | null;
    questions: { questionId: string; position: number }[];
  },
  expected: ReturnType<typeof testIdentity>,
  group: ChapterGroup,
): boolean {
  const actualLinks = [...existing.questions]
    .sort((a, b) => a.position - b.position)
    .map(({ questionId, position }) => ({ questionId, position }));
  const expectedLinks = group.questions.map((question, index) => ({
    questionId: question.id,
    position: index + 1,
  }));
  return (
    existing.name === expected.name &&
    existing.exam === expected.exam &&
    existing.academicClass === expected.academicClass &&
    existing.difficulty === expected.difficulty &&
    existing.type === expected.type &&
    existing.status === expected.status &&
    existing.subscriptionRequired === expected.subscriptionRequired &&
    existing.subjectId === expected.subjectId &&
    stableJson(actualLinks) === stableJson(expectedLinks)
  );
}

async function main() {
  const args = new Set(process.argv.slice(2));
  const isApply = args.has("--apply");
  const isDryRun = args.has("--dry-run");
  const isLocal = args.has("--local");

  if ([...args].some((arg) => !["--apply", "--dry-run", "--local"].includes(arg))) {
    throw new Error("Supported options are --dry-run, --apply, and --local.");
  }
  if (isApply === isDryRun) throw new Error("Pass exactly one of --dry-run or --apply.");

  if (!isLocal) {
    if (process.env.RAILWAY_ENVIRONMENT_NAME !== "production" || process.env.RAILWAY_SERVICE_NAME !== "MySQL") {
      throw new Error("Pass --local for local MySQL, or run through Railway's production MySQL service.");
    }
    const railwayUrl = process.env.MYSQL_PUBLIC_URL || process.env.MYSQL_URL;
    if (railwayUrl) process.env.DATABASE_URL = railwayUrl;
  }
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not configured.");

  const allQuestions = [
    ...jeeAdvancedChemistryGapsBank,
    ...jeeAdvancedMathGapsBank,
    ...jeeAdvancedPhysicsGapsBank,
    ...mhtCetChapterGaps,
    ...jeeMainChemistryGapsBank,
    ...jeeMainChemistryRemainingGaps,
    ...jeeMainPhysicsGapsBank,
    ...jeeMainPhysicsRemainingGaps,
    ...jeeMainMathGaps,
    ...jeeMainMathRemainingGaps,
    ...neetPracticalGapsBank,
  ];
  const groups = createGroups(allQuestions);
  if (groups.length === 0) throw new Error("No chapter-gap groups are configured.");

  const prisma = new PrismaClient();
  try {
    await prisma.$connect();
    const admin = await prisma.user.findFirst({
      where: { role: "ADMIN", accountStatus: "ACTIVE" },
      select: { id: true },
    });
    if (!admin) throw new Error("No active admin account is available to own the question bank.");

    const plans = [];
    for (const group of groups) {
      const subjectKey = `${group.exam}:${group.subject}`;
      const existingSubject = await prisma.subject.findUnique({
        where: { name_exam: { name: group.subject, exam: group.exam } },
        select: { id: true },
      });
      const subjectId = existingSubject?.id ?? stableId("bank-subject", subjectKey);
      const existingChapter = await prisma.chapter.findUnique({
        where: { name_subjectId: { name: group.chapter, subjectId } },
        select: { id: true },
      });
      const chapterId = existingChapter?.id ?? stableId("bank-chapter", `${subjectId}:${group.chapter}`);
      const test = testIdentity(group, subjectId, chapterId);

      const existingQuestions = await prisma.question.findMany({
        where: { id: { in: group.questions.map((question) => question.id) } },
        include: { options: true },
      });
      const existingPrompts = await prisma.question.findMany({
        where: { text: { in: group.questions.map((question) => question.text) } },
        select: { id: true, text: true },
      });
      assertNoPromptConflicts(existingPrompts, group);
      const existingById = new Map(existingQuestions.map((question) => [question.id, question]));
      for (const item of group.questions) {
        const existing = existingById.get(item.id);
        if (existing && !matchesQuestion(existing, item, subjectId, chapterId)) {
          throw new Error(`Existing question ${item.id} conflicts with the authored bank; nothing was changed.`);
        }
      }

      const existingTest = await prisma.test.findUnique({
        where: { id: test.id },
        include: { questions: { select: { questionId: true, position: true } } },
      });
      if (existingTest && !matchesTest(existingTest, test, group)) {
        throw new Error(`Existing test ${test.id} conflicts with the additive plan; nothing was changed.`);
      }

      plans.push({
        group,
        subjectId,
        chapterId,
        test,
        existingQuestionIds: new Set(existingQuestions.map((question) => question.id)),
        hasExistingTest: existingTest !== null,
      });
    }

    const questionsToInsert = plans.reduce(
      (count, plan) => count + plan.group.questions.filter((question) => !plan.existingQuestionIds.has(question.id)).length,
      0,
    );
    const testsToInsert = plans.filter((plan) => !plan.hasExistingTest).length;
    console.log(
      `Additive plan (${isLocal ? "LOCAL" : "RAILWAY PROD"}): ${questionsToInsert} questions and ` +
        `${testsToInsert} chapter tests to insert across ${groups.length} chapter/difficulty groups. ` +
        "Existing questions and tests will not be updated, unpublished, or relocked.",
    );

    if (isDryRun) {
      console.log("Dry run complete. No database rows were changed.");
      return;
    }

    for (const plan of plans) {
      await prisma.$transaction(async (tx) => {
        const subject = await tx.subject.upsert({
          where: { name_exam: { name: plan.group.subject, exam: plan.group.exam } },
          create: {
            id: stableId("bank-subject", `${plan.group.exam}:${plan.group.subject}`),
            name: plan.group.subject,
            exam: plan.group.exam,
          },
          update: {},
          select: { id: true },
        });
        const chapter = await tx.chapter.upsert({
          where: { name_subjectId: { name: plan.group.chapter, subjectId: subject.id } },
          create: {
            id: stableId("bank-chapter", `${subject.id}:${plan.group.chapter}`),
            name: plan.group.chapter,
            subjectId: subject.id,
          },
          update: {},
          select: { id: true },
        });
        if (subject.id !== plan.subjectId || chapter.id !== plan.chapterId) {
          throw new Error("Database identity changed after planning; refusing to write.");
        }

        const existingQuestions = await tx.question.findMany({
          where: { id: { in: plan.group.questions.map((question) => question.id) } },
          include: { options: true },
        });
        const existingPrompts = await tx.question.findMany({
          where: { text: { in: plan.group.questions.map((question) => question.text) } },
          select: { id: true, text: true },
        });
        assertNoPromptConflicts(existingPrompts, plan.group);
        const existingById = new Map(existingQuestions.map((question) => [question.id, question]));
        for (const item of plan.group.questions) {
          const existing = existingById.get(item.id);
          if (existing && !matchesQuestion(existing, item, subject.id, chapter.id)) {
            throw new Error(`Existing question ${item.id} conflicts with the authored bank; nothing was changed.`);
          }
        }
        const missing = plan.group.questions.filter((question) => !existingById.has(question.id));
        if (missing.length > 0) {
          await tx.question.createMany({
            data: missing.map((question) => ({
              id: question.id,
              text: question.text,
              type: question.type,
              exam: question.exam,
              academicClass: question.academicClass,
              difficulty: dbDifficulty[question.difficulty],
              status: "PUBLISHED",
              correctAnswer: question.correctAnswer,
              explanation: question.explanation,
              marks: question.marks,
              negativeMarks: question.negativeMarks,
              subjectId: subject.id,
              chapterId: chapter.id,
              createdById: admin.id,
            })),
          });
          await tx.questionOption.createMany({
            data: missing.flatMap((question) =>
              question.options.map((option) => ({
                questionId: question.id,
                label: option.label,
                text: option.text,
              })),
            ),
          });
        }

        const existingTest = await tx.test.findUnique({
          where: { id: plan.test.id },
          include: { questions: { select: { questionId: true, position: true } } },
        });
        if (existingTest && !matchesTest(existingTest, plan.test, plan.group)) {
          throw new Error(`Existing test ${plan.test.id} conflicts with the additive plan; nothing was changed.`);
        }
        if (!existingTest) {
          await tx.test.create({ data: plan.test });
          await tx.testQuestion.createMany({
            data: plan.group.questions.map((question, index) => ({
              testId: plan.test.id,
              questionId: question.id,
              position: index + 1,
            })),
          });
        }
      }, { timeout: 60000, maxWait: 15000 });
    }

    console.log(`Applied additive chapter-gap seed: ${questionsToInsert} questions and ${testsToInsert} tests.`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error("Chapter-gap seeding failed:", error);
  process.exitCode = 1;
});
