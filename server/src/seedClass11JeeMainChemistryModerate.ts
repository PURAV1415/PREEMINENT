import "dotenv/config";
import { createHash } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import {
  class11JeeMainChemistryModerateBank,
  class11JeeMainChemistryModerateChapters,
  type AuthoredChapter,
} from "./questionBanks/class11JeeMainChemistryModerate.js";
import type { QuestionBankItem } from "./questionBanks/types.js";

const EXAM = "JEE_MAIN" as const;
const ACADEMIC_CLASS = "CLASS_11" as const;
const SUBJECT = "Chemistry" as const;
const DIFFICULTY = "MODERATE" as const;
const DB_DIFFICULTY = "MEDIUM" as const;
const DURATION_MINUTES = 60;
const SUBSCRIPTION_REQUIRED = false;

function stableId(prefix: string, identity: string, len = 24): string {
  const hash = createHash("sha256").update(identity).digest("hex").slice(0, len);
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

function validateBank(): void {
  if (class11JeeMainChemistryModerateChapters.length !== 9) {
    throw new Error(`Expected 9 chapter sections, found ${class11JeeMainChemistryModerateChapters.length}.`);
  }
  if (class11JeeMainChemistryModerateBank.length !== 225) {
    throw new Error(`Expected 225 questions, found ${class11JeeMainChemistryModerateBank.length}.`);
  }

  const ids = new Set<string>();
  for (const chapter of class11JeeMainChemistryModerateChapters) {
    if (chapter.questions.length !== 25) {
      throw new Error(`${chapter.title} has ${chapter.questions.length} questions; expected 25.`);
    }
    for (const [index, question] of chapter.questions.entries()) {
      const expectedType = index < 20 ? "MCQ" : "NUMERIC";
      if (question.type !== expectedType) {
        throw new Error(`${chapter.title} Q${question.number} must be ${expectedType}.`);
      }
      if (question.number !== index + 1) {
        throw new Error(`${chapter.title} question numbering is not sequential at index ${index + 1}.`);
      }
      if (!question.text.trim() || question.text.length > 191) {
        throw new Error(`${chapter.title} Q${question.number} has invalid question text length.`);
      }
      if (question.text.includes("\u25a0")) {
        throw new Error(`${chapter.title} Q${question.number} still contains an undecoded glyph.`);
      }
      if (question.type === "MCQ") {
        const labels = question.options.map((option) => option.label);
        if (question.options.length !== 4 || new Set(labels).size !== 4) {
          throw new Error(`${chapter.title} Q${question.number} must have exactly four unique options.`);
        }
        if (question.options.some((option) => !option.text.trim() || option.text.length > 191)) {
          throw new Error(`${chapter.title} Q${question.number} has an invalid option.`);
        }
        if (!labels.includes(question.answer as "A" | "B" | "C" | "D")) {
          throw new Error(`${chapter.title} Q${question.number} answer is not one of its options.`);
        }
      } else {
        if (question.options.length !== 0) {
          throw new Error(`${chapter.title} Q${question.number} must not have options.`);
        }
        if (!question.answer.trim()) {
          throw new Error(`${chapter.title} Q${question.number} has no numerical answer.`);
        }
      }
      const id = bankQuestionId(chapter, question.number);
      if (ids.has(id)) throw new Error(`Duplicate question ID: ${id}`);
      ids.add(id);
    }
  }
}

function bankQuestionId(chapter: AuthoredChapter, number: number): string {
  return `jee-main-c11-chemistry-moderate-${chapter.slug}-${String(number).padStart(3, "0")}`;
}

function testIdentity(chapter: AuthoredChapter, subjectId: string) {
  const hash = createHash("sha256")
    .update(JSON.stringify([EXAM, ACADEMIC_CLASS, subjectId, chapter.title, DIFFICULTY]))
    .digest("hex")
    .slice(0, 20);
  return {
    id: `class11-jee-main-chemistry-moderate-${hash}`,
    name: `JEE Main Class 11 - ${SUBJECT}: ${chapter.title} (MODERATE Chapter Test)`,
    description: `Complete 25-question ${chapter.title} chapter test at moderate difficulty (20 MCQs + 5 numerical).`,
    instructions:
      "25 questions: 20 MCQs (+4 correct, -1 incorrect) and 5 numerical/integer questions (+4 correct, 0 for incorrect). Duration: 60 minutes.",
    exam: EXAM,
    academicClass: ACADEMIC_CLASS,
    difficulty: DB_DIFFICULTY,
    type: "PRACTICE",
    status: "PUBLISHED",
    durationMinutes: DURATION_MINUTES,
    maxAttempts: 5,
    subscriptionRequired: SUBSCRIPTION_REQUIRED,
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
    existing.difficulty === DB_DIFFICULTY &&
    existing.status === "PUBLISHED" &&
    stableJson(existing.correctAnswer) === stableJson(item.correctAnswer) &&
    (existing.explanation ?? "") === item.explanation &&
    Number(existing.marks) === item.marks &&
    Number(existing.negativeMarks) === item.negativeMarks &&
    existing.subjectId === subjectId &&
    existing.chapterId === chapterId &&
    stableJson(existingOptions) === stableJson(expectedOptions)
  );
}

function matchesTest(
  existing: {
    name: string;
    exam: string;
    academicClass: string;
    difficulty: string;
    type: string;
    status: string;
    durationMinutes: number;
    maxAttempts: number;
    subscriptionRequired: boolean;
    subjectId: string | null;
    questions: { questionId: string; position: number }[];
  },
  expected: ReturnType<typeof testIdentity>,
  chapter: AuthoredChapter,
): boolean {
  const actualLinks = [...existing.questions]
    .sort((a, b) => a.position - b.position)
    .map(({ questionId, position }) => ({ questionId, position }));
  const expectedLinks = chapter.questions.map((question, index) => ({
    questionId: bankQuestionId(chapter, question.number),
    position: index + 1,
  }));
  return (
    existing.name === expected.name &&
    existing.exam === expected.exam &&
    existing.academicClass === expected.academicClass &&
    existing.difficulty === expected.difficulty &&
    existing.type === expected.type &&
    existing.status === expected.status &&
    existing.durationMinutes === expected.durationMinutes &&
    existing.maxAttempts === expected.maxAttempts &&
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

  validateBank();

  const prisma = new PrismaClient();
  try {
    await prisma.$connect();

    const admin = await prisma.user.findFirst({
      where: { role: "ADMIN", accountStatus: "ACTIVE" },
      select: { id: true },
    });
    if (!admin) throw new Error("No active ADMIN user found. Run `npm run db:seed` first.");

    const subjectKey = `${EXAM}:${SUBJECT}`;
    const existingSubject = await prisma.subject.findUnique({
      where: { name_exam: { name: SUBJECT, exam: EXAM } },
      select: { id: true },
    });
    const subjectId = existingSubject?.id ?? stableId("bank-subject", subjectKey);

    const plans: Array<{
      chapter: AuthoredChapter;
      chapterId: string;
      test: ReturnType<typeof testIdentity>;
      existingQuestionIds: Set<string>;
      existingTest: boolean;
    }> = [];

    for (const chapter of class11JeeMainChemistryModerateChapters) {
      const existingChapter = await prisma.chapter.findUnique({
        where: { name_subjectId: { name: chapter.title, subjectId } },
        select: { id: true },
      });
      const chapterId = existingChapter?.id ?? stableId("bank-chapter", `${subjectId}:${chapter.title}`);
      const test = testIdentity(chapter, subjectId);
      const chapterQuestions = class11JeeMainChemistryModerateBank.filter((item) => item.chapter === chapter.title);

      const existingQuestions = await prisma.question.findMany({
        where: { id: { in: chapterQuestions.map((question) => question.id) } },
        include: { options: true },
      });
      const existingById = new Map(existingQuestions.map((question) => [question.id, question]));
      for (const item of chapterQuestions) {
        const existing = existingById.get(item.id);
        if (existing && !matchesQuestion(existing, item, subjectId, chapterId)) {
          throw new Error(`Existing question ${item.id} conflicts with the authored bank; nothing was changed.`);
        }
      }

      const existingPrompts = await prisma.question.findMany({
        where: {
          text: { in: chapterQuestions.map((question) => question.text) },
          difficulty: DB_DIFFICULTY,
          subjectId,
        },
        select: { id: true, text: true },
      });
      const expectedIdsByPrompt = new Map(
        chapterQuestions.map((question) => [question.text.trim().toLowerCase(), question.id]),
      );
      for (const prompt of existingPrompts) {
        const expectedId = expectedIdsByPrompt.get(prompt.text.trim().toLowerCase());
        if (expectedId && expectedId !== prompt.id) {
          throw new Error(`Prompt in ${prompt.id} duplicates authored question ${expectedId}; nothing was changed.`);
        }
      }

      const existingTest = await prisma.test.findUnique({
        where: { id: test.id },
        include: { questions: { select: { questionId: true, position: true } } },
      });
      if (existingTest && !matchesTest(existingTest, test, chapter)) {
        throw new Error(`Existing test ${test.id} conflicts with the authored bank; nothing was changed.`);
      }

      plans.push({
        chapter,
        chapterId,
        test,
        existingQuestionIds: new Set(existingQuestions.map((question) => question.id)),
        existingTest: existingTest !== null,
      });
    }

    const questionsToInsert = plans.reduce(
      (count, plan) =>
        count +
        plan.chapter.questions.filter((question) => !plan.existingQuestionIds.has(bankQuestionId(plan.chapter, question.number)))
          .length,
      0,
    );
    const testsToInsert = plans.filter((plan) => !plan.existingTest).length;

    console.log(
      `Plan (${isLocal ? "LOCAL" : "RAILWAY PROD"}): ${questionsToInsert} questions and ${testsToInsert} chapter tests ` +
        `to insert across ${plans.length} chapters; ${plans.length * 25 - questionsToInsert} questions and ` +
        `${plans.length - testsToInsert} tests already present and matching.`,
    );

    if (isDryRun) {
      console.log("Dry run complete. No database rows were changed.");
      return;
    }

    for (const plan of plans) {
      await prisma.$transaction(
        async (tx) => {
          const subject = await tx.subject.upsert({
            where: { name_exam: { name: SUBJECT, exam: EXAM } },
            create: { id: stableId("bank-subject", subjectKey), name: SUBJECT, exam: EXAM },
            update: {},
            select: { id: true },
          });
          const chapter = await tx.chapter.upsert({
            where: { name_subjectId: { name: plan.chapter.title, subjectId: subject.id } },
            create: {
              id: stableId("bank-chapter", `${subject.id}:${plan.chapter.title}`),
              name: plan.chapter.title,
              subjectId: subject.id,
            },
            update: {},
            select: { id: true },
          });
          if (subject.id !== subjectId || chapter.id !== plan.chapterId) {
            throw new Error("Database identity changed after planning; refusing to write.");
          }

          const chapterQuestions = class11JeeMainChemistryModerateBank.filter(
            (item) => item.chapter === plan.chapter.title,
          );
          const existingQuestions = await tx.question.findMany({
            where: { id: { in: chapterQuestions.map((question) => question.id) } },
            include: { options: true },
          });
          const existingById = new Map(existingQuestions.map((question) => [question.id, question]));
          for (const item of chapterQuestions) {
            const existing = existingById.get(item.id);
            if (existing && !matchesQuestion(existing, item, subject.id, chapter.id)) {
              throw new Error(`Existing question ${item.id} conflicts with the authored bank; nothing was changed.`);
            }
          }

          const missing = chapterQuestions.filter((question) => !existingById.has(question.id));
          if (missing.length > 0) {
            await tx.question.createMany({
              data: missing.map((question) => ({
                id: question.id,
                text: question.text,
                type: question.type,
                exam: question.exam,
                academicClass: question.academicClass,
                difficulty: DB_DIFFICULTY,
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
          if (existingTest && !matchesTest(existingTest, plan.test, plan.chapter)) {
            throw new Error(`Existing test ${plan.test.id} conflicts with the authored bank; nothing was changed.`);
          }
          if (!existingTest) {
            await tx.test.create({ data: plan.test });
            await tx.testQuestion.createMany({
              data: plan.chapter.questions.map((question, index) => ({
                testId: plan.test.id,
                questionId: bankQuestionId(plan.chapter, question.number),
                position: index + 1,
              })),
            });
          }
        },
        { timeout: 60000, maxWait: 15000 },
      );
    }

    console.log(
      `Applied Class 11 JEE Main Chemistry (Moderate) bank: ${questionsToInsert} questions and ${testsToInsert} tests inserted.`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error("Class 11 JEE Main Chemistry (Moderate) seeding failed:", error);
  process.exitCode = 1;
});
