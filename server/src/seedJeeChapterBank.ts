import "dotenv/config";
import { createHash } from "node:crypto";
import { PrismaClient } from "@prisma/client";
import { questionBank as chemistryQuestions } from "./questionBanks/chemistry.js";
import { questionBank as mathematicsQuestions } from "./questionBanks/mathematics.js";
import { questionBank as physicsQuestions } from "./questionBanks/physics.js";
import type { QuestionBankItem } from "./questionBanks/types.js";

type QuestionDifficulty = "EASY" | "MEDIUM" | "HARD";

type ChapterGroup = {
  exam: QuestionBankItem["exam"];
  academicClass: QuestionBankItem["academicClass"];
  subject: QuestionBankItem["subject"];
  chapter: string;
  difficulty: QuestionBankItem["difficulty"];
  questions: QuestionBankItem[];
};

const questionDifficulty: Record<QuestionBankItem["difficulty"], QuestionDifficulty> = {
  BASIC: "EASY",
  MODERATE: "MEDIUM",
  HARD: "HARD",
};

function stableJson(value: unknown): string {
  if (Array.isArray(value)) return `[${value.map(stableJson).join(",")}]`;
  if (value && typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>).sort(([a], [b]) => a.localeCompare(b));
    return `{${entries.map(([key, item]) => `${JSON.stringify(key)}:${stableJson(item)}`).join(",")}}`;
  }
  return JSON.stringify(value) ?? String(value);
}

function validateQuestion(question: QuestionBankItem): void {
  if (!question.id.trim() || question.id.length > 190) throw new Error(`Invalid question ID: ${question.id}`);
  if (!question.chapter.trim() || question.chapter.length > 100) throw new Error(`Invalid chapter on ${question.id}`);
  if (!question.text.trim() || !question.explanation.trim()) {
    throw new Error(`Question and explanation are required for ${question.id}`);
  }
  if (question.text.length > 191 || question.explanation.length > 191) {
    throw new Error(`Question text and explanation must each fit the existing 191-character database columns: ${question.id}`);
  }
  if (!Number.isFinite(question.marks) || question.marks <= 0) throw new Error(`Invalid marks on ${question.id}`);
  if (!Number.isFinite(question.negativeMarks) || question.negativeMarks < 0) {
    throw new Error(`Invalid negative marks on ${question.id}`);
  }

  const labels = new Set<string>(question.options.map((option) => option.label));
  if (
    labels.size !== question.options.length ||
    question.options.some((option) => !option.text.trim() || option.text.length > 191)
  ) {
    throw new Error(`Invalid or duplicate options on ${question.id}`);
  }

  if (question.type === "MCQ") {
    if (typeof question.correctAnswer !== "string" || !labels.has(question.correctAnswer)) {
      throw new Error(`MCQ ${question.id} must have one correct option label`);
    }
    if (question.options.length < 2) throw new Error(`MCQ ${question.id} needs at least two options`);
  } else if (question.type === "MSQ") {
    if (
      !Array.isArray(question.correctAnswer) ||
      question.correctAnswer.length < 2 ||
      question.correctAnswer.some((answer) => !labels.has(answer)) ||
      new Set(question.correctAnswer).size !== question.correctAnswer.length
    ) {
      throw new Error(`MSQ ${question.id} must have at least two unique correct option labels`);
    }
    if (question.options.length < 2) throw new Error(`MSQ ${question.id} needs at least two options`);
  } else {
    if (
      question.options.length !== 0 ||
      typeof question.correctAnswer !== "string" ||
      question.correctAnswer.trim() === "" ||
      !Number.isFinite(Number(question.correctAnswer))
    ) {
      throw new Error(`Numeric question ${question.id} needs a finite numeric answer and no options`);
    }
  }
}

function getGroups(questions: QuestionBankItem[]): ChapterGroup[] {
  const ids = new Set<string>();
  const prompts = new Set<string>();
  const groups = new Map<string, ChapterGroup>();

  for (const question of questions) {
    validateQuestion(question);
    if (ids.has(question.id)) throw new Error(`Duplicate question ID: ${question.id}`);
    ids.add(question.id);

    const prompt = question.text.trim().toLocaleLowerCase();
    if (prompts.has(prompt)) throw new Error(`Duplicate question text: ${question.id}`);
    prompts.add(prompt);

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

  return [...groups.values()].sort((a, b) =>
    [a.exam, a.academicClass, a.subject, a.chapter, a.difficulty].join(":")
      .localeCompare([b.exam, b.academicClass, b.subject, b.chapter, b.difficulty].join(":")),
  );
}

function questionMatchesExisting(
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
    existing.difficulty === questionDifficulty[item.difficulty] &&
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

function testIdentity(group: ChapterGroup, subjectId: string, chapterId: string) {
  const identity = JSON.stringify([
    group.exam,
    group.academicClass,
    subjectId,
    chapterId,
    group.difficulty,
  ]);
  const hash = createHash("sha256").update(identity).digest("hex").slice(0, 20);
  const examLabel = group.exam === "JEE_MAIN" ? "JEE Main" : "JEE Advanced";
  const classLabel = group.academicClass === "CLASS_12" ? "Class 12" : "Class 11";
  return {
    id: `chapter-bank-test-${hash}`,
    name: `${examLabel} ${classLabel} - ${group.subject}: ${group.chapter} (${group.difficulty} Chapter Test)`,
    description: `Complete 50-question ${group.chapter} test at ${group.difficulty.toLowerCase()} difficulty.`,
    instructions: "50 questions. Marking is determined by the individual questions.",
    subscriptionRequired: group.subject !== "Physics",
  };
}

function stableDatabaseId(prefix: string, identity: string): string {
  const hash = createHash("sha256").update(identity).digest("hex").slice(0, 24);
  return `${prefix}-${hash}`;
}

async function main() {
  const args = new Set(process.argv.slice(2));
  if ([...args].some((arg) => arg !== "--apply" && arg !== "--dry-run")) {
    throw new Error("Supported options are --dry-run and --apply.");
  }
  if (args.has("--apply") && args.has("--dry-run")) {
    throw new Error("Choose either --dry-run or --apply, not both.");
  }
  if (process.env.RAILWAY_ENVIRONMENT_NAME !== "production" || process.env.RAILWAY_SERVICE_NAME !== "MySQL") {
    throw new Error("This script must run through Railway's production MySQL service.");
  }

  const railwayDatabaseUrl = process.env.MYSQL_PUBLIC_URL || process.env.MYSQL_URL;
  if (railwayDatabaseUrl) process.env.DATABASE_URL = railwayDatabaseUrl;
  if (!process.env.DATABASE_URL) throw new Error("Railway did not provide a MySQL connection URL.");

  const questions = [...physicsQuestions, ...chemistryQuestions, ...mathematicsQuestions];
  const groups = getGroups(questions);
  const completeGroups = groups.filter((group) => group.questions.length === 50);
  const incompleteGroups = groups.filter((group) => group.questions.length !== 50);
  for (const group of incompleteGroups) {
    console.warn(
      `Skipping incomplete group: ${group.exam} ${group.academicClass} ${group.subject} ` +
      `${group.chapter} ${group.difficulty} (${group.questions.length}/50).`,
    );
  }

  const prisma = new PrismaClient();
  try {
    await prisma.$connect();
    const admin = await prisma.user.findFirst({
      where: { role: "ADMIN", accountStatus: "ACTIVE" },
      select: { id: true },
    });
    if (!admin) throw new Error("No active admin account is available to own the JEE question bank.");

    const planned: {
      group: ChapterGroup;
      subjectId: string;
      chapterId: string;
      newSubject: boolean;
      newChapter: boolean;
      test: ReturnType<typeof testIdentity>;
      existingQuestions: Set<string>;
      testExists: boolean;
      requiresSubscriptionUpdate: boolean;
    }[] = [];

    const subjects = new Map<string, { id: string; isNew: boolean }>();
    const chapters = new Map<string, { id: string; isNew: boolean }>();
    for (const group of completeGroups) {
      const subjectKey = `${group.exam}:${group.subject}`;
      let subject = subjects.get(subjectKey);
      if (!subject) {
        const existingSubject = await prisma.subject.findUnique({
          where: { name_exam: { name: group.subject, exam: group.exam } },
          select: { id: true },
        });
        subject = {
          id: existingSubject?.id ?? stableDatabaseId("bank-subject", subjectKey),
          isNew: existingSubject === null,
        };
        subjects.set(subjectKey, subject);
      }

      const chapterKey = `${subject.id}:${group.chapter}`;
      let chapter = chapters.get(chapterKey);
      if (!chapter) {
        const existingChapter = await prisma.chapter.findUnique({
          where: { name_subjectId: { name: group.chapter, subjectId: subject.id } },
          select: { id: true },
        });
        chapter = {
          id: existingChapter?.id ?? stableDatabaseId("bank-chapter", chapterKey),
          isNew: existingChapter === null,
        };
        chapters.set(chapterKey, chapter);
      }

      const test = testIdentity(group, subject.id, chapter.id);
      const existingQuestions = await prisma.question.findMany({
        where: { id: { in: group.questions.map((question) => question.id) } },
        include: { options: true },
      });
      for (const existing of existingQuestions) {
        const item = group.questions.find((question) => question.id === existing.id);
        if (!item || !questionMatchesExisting(existing, item, subject.id, chapter.id)) {
          throw new Error(`Existing question ${existing.id} conflicts with the authored bank; nothing was changed.`);
        }
      }

      const existingTest = await prisma.test.findUnique({
        where: { id: test.id },
        include: {
          subject: true,
          questions: { select: { questionId: true } },
          _count: { select: { questions: true } },
        },
      });
      let requiresSubscriptionUpdate = false;
      if (existingTest) {
        const linkedIds = new Set(existingTest.questions.map((item) => item.questionId));
        const complete =
          existingTest.name === test.name &&
          existingTest.description === test.description &&
          existingTest.instructions === test.instructions &&
          existingTest.status === "PUBLISHED" &&
          existingTest.exam === group.exam &&
          existingTest.academicClass === group.academicClass &&
          existingTest.difficulty === group.difficulty &&
          existingTest.subjectId === subject.id &&
          existingTest._count.questions === 50 &&
          group.questions.every((question) => linkedIds.has(question.id));
        if (!complete) throw new Error(`Existing test ${test.id} conflicts with the authored bank; nothing was changed.`);
        requiresSubscriptionUpdate = existingTest.subscriptionRequired !== test.subscriptionRequired;
      }

      planned.push({
        group,
        subjectId: subject.id,
        chapterId: chapter.id,
        newSubject: subject.isNew,
        newChapter: chapter.isNew,
        test,
        existingQuestions: new Set(existingQuestions.map((question) => question.id)),
        testExists: existingTest !== null,
        requiresSubscriptionUpdate,
      });
    }

    const newTests = planned.filter((item) => !item.testExists).length;
    const newQuestions = planned.reduce(
      (total, item) => total + item.group.questions.filter((question) => !item.existingQuestions.has(question.id)).length,
      0,
    );
    const newSubjects = new Set(planned.filter((item) => item.newSubject).map((item) => item.subjectId)).size;
    const newChapters = new Set(planned.filter((item) => item.newChapter).map((item) => item.chapterId)).size;
    const subscriptionUpdates = planned.filter((item) => item.requiresSubscriptionUpdate).length;
    console.log(
      `Validated ${groups.length} chapter/difficulty groups: ${completeGroups.length} complete, ` +
      `${incompleteGroups.length} incomplete. Pending publication: ${newTests} tests, ${newQuestions} questions, ` +
      `${newSubjects} subjects, ${newChapters} chapters, ${subscriptionUpdates} subscription updates.`,
    );
    if (!args.has("--apply")) {
      console.log("Dry run only. Re-run with --apply to publish complete groups and update subscription access.");
      return;
    }
    if (newTests === 0 && newQuestions === 0 && newSubjects === 0 && newChapters === 0 && subscriptionUpdates === 0) {
      console.log("All complete chapter groups are already published; no database changes were needed.");
      return;
    }

    for (const item of planned) {
      const missingQuestions = item.group.questions.filter((question) => !item.existingQuestions.has(question.id));
      if (item.testExists && missingQuestions.length === 0 && !item.requiresSubscriptionUpdate) continue;

      await prisma.$transaction(async (transaction) => {
        const subject = await transaction.subject.upsert({
          where: { name_exam: { name: item.group.subject, exam: item.group.exam } },
          update: {},
          create: {
            id: item.subjectId,
            name: item.group.subject,
            exam: item.group.exam,
          },
          select: { id: true },
        });
        if (subject.id !== item.subjectId) {
          throw new Error(`Subject identity changed while publishing ${item.test.name}; transaction rolled back.`);
        }
        const chapter = await transaction.chapter.upsert({
          where: { name_subjectId: { name: item.group.chapter, subjectId: item.subjectId } },
          update: {},
          create: {
            id: item.chapterId,
            name: item.group.chapter,
            subjectId: item.subjectId,
          },
          select: { id: true },
        });
        if (chapter.id !== item.chapterId) {
          throw new Error(`Chapter identity changed while publishing ${item.test.name}; transaction rolled back.`);
        }

        const questionRows = missingQuestions.map((question) => ({
          id: question.id,
          text: question.text,
          type: question.type,
          exam: question.exam,
          academicClass: question.academicClass,
          difficulty: questionDifficulty[question.difficulty],
          status: "PUBLISHED",
          correctAnswer: question.correctAnswer,
          explanation: question.explanation,
          marks: question.marks,
          negativeMarks: question.negativeMarks,
          subjectId: item.subjectId,
          chapterId: item.chapterId,
          createdById: admin.id,
        }));
        const optionRows = missingQuestions.flatMap((question) =>
          question.options.map((option) => ({
            questionId: question.id,
            label: option.label,
            text: option.text,
          })),
        );

        if (questionRows.length > 0) await transaction.question.createMany({ data: questionRows });
        if (optionRows.length > 0) await transaction.questionOption.createMany({ data: optionRows });
        if (!item.testExists) {
          await transaction.test.create({
            data: {
              id: item.test.id,
              name: item.test.name,
              description: item.test.description,
              instructions: item.test.instructions,
              exam: item.group.exam,
              academicClass: item.group.academicClass,
              difficulty: item.group.difficulty,
              type: "PRACTICE",
              status: "PUBLISHED",
              durationMinutes: 100,
              maxAttempts: 5,
              subscriptionRequired: item.test.subscriptionRequired,
              subjectId: item.subjectId,
              questions: {
                create: item.group.questions.map((question, index) => ({
                  questionId: question.id,
                  position: index + 1,
                })),
              },
            },
          });
        } else if (item.requiresSubscriptionUpdate) {
          await transaction.test.update({
            where: { id: item.test.id },
            data: { subscriptionRequired: item.test.subscriptionRequired },
          });
        }
      }, { maxWait: 10000, timeout: 90000 });

      console.log(`${item.testExists ? "Updated subscription access for" : "Published"}: ${item.test.name}`);
    }
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error("JEE chapter bank seeding failed:", error);
  process.exitCode = 1;
});
