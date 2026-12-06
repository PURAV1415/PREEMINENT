import { describe, expect, it } from "vitest";
import { questionBank as chemistryQuestions } from "./chemistry.js";
import { jeeMissingChemistryBank } from "./jeeMissingChemistry.js";
import { questionBank as mathematicsQuestions } from "./mathematics.js";
import { mhtCetChemistryBank } from "./mhtCetChemistry.js";
import { mhtCetMathBank } from "./mhtCetMath.js";
import { mhtCetPhysicsBank } from "./mhtCetPhysics.js";
import { neetBiologyBank } from "./neetBiology.js";
import { neetChemistryBank } from "./neetChemistry.js";
import { neetPhysicsBank } from "./neetPhysics.js";
import { questionBank as physicsQuestions } from "./physics.js";
import type { AcademicClass, ExamCode, QuestionBankItem, QuestionDifficulty, SubjectName } from "./types.js";

const allQuestions: QuestionBankItem[] = [
  ...physicsQuestions,
  ...chemistryQuestions,
  ...mathematicsQuestions,
  ...jeeMissingChemistryBank,
  ...mhtCetPhysicsBank,
  ...mhtCetChemistryBank,
  ...mhtCetMathBank,
  ...neetPhysicsBank,
  ...neetChemistryBank,
  ...neetBiologyBank,
];

describe("Question bank integrity", () => {
  it("contains 50 valid questions for every exam, class, subject, and difficulty combination", () => {
    const exams: { exam: ExamCode; subjects: SubjectName[] }[] = [
      { exam: "JEE_MAIN", subjects: ["Physics", "Chemistry", "Mathematics"] },
      { exam: "JEE_ADVANCED", subjects: ["Physics", "Chemistry", "Mathematics"] },
      { exam: "MHT_CET", subjects: ["Physics", "Chemistry", "Mathematics"] },
      { exam: "NEET_UG", subjects: ["Physics", "Chemistry", "Biology"] },
    ];
    const classes: AcademicClass[] = ["CLASS_11", "CLASS_12"];
    const difficulties: QuestionDifficulty[] = ["BASIC", "MODERATE", "HARD"];

    const counts = new Map<string, number>();
    for (const q of allQuestions) {
      const key = `${q.exam}|${q.academicClass}|${q.subject}|${q.difficulty}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }

    for (const { exam, subjects } of exams) {
      for (const cls of classes) {
        for (const subject of subjects) {
          for (const diff of difficulties) {
            const key = `${exam}|${cls}|${subject}|${diff}`;
            expect(counts.get(key), `Missing or wrong count for ${key}`).toBe(50);
          }
        }
      }
    }

    expect(allQuestions.length).toBe(3600);
  });

  it("has globally unique IDs, globally unique prompts, valid options, and <= 191 char strings", () => {
    const ids = new Set<string>();
    const prompts = new Map<string, string>();
    const errors: string[] = [];

    for (const q of allQuestions) {
      if (!q.id.trim() || q.id.length > 190) errors.push(`Bad ID length: ${q.id}`);
      if (ids.has(q.id)) errors.push(`Duplicate ID: ${q.id}`);
      ids.add(q.id);

      if (!q.chapter.trim() || q.chapter.length > 100) errors.push(`Bad chapter on ${q.id}`);
      if (!q.text.trim() || q.text.length > 191) {
        errors.push(`Text len (${q.text.length}) on ${q.id}: ${q.text}`);
      }
      if (!q.explanation.trim() || q.explanation.length > 191) {
        errors.push(`Explanation len (${q.explanation.length}) on ${q.id}: ${q.explanation}`);
      }

      const normPrompt = q.text.trim().toLocaleLowerCase();
      if (prompts.has(normPrompt)) {
        errors.push(`Duplicate prompt on ${q.id} (same as ${prompts.get(normPrompt)}): "${q.text}"`);
      } else {
        prompts.set(normPrompt, q.id);
      }

      if (!(q.marks > 0) || q.negativeMarks < 0) errors.push(`Invalid marking on ${q.id}`);

      if (q.type === "MCQ") {
        if (q.options.length !== 4) errors.push(`MCQ ${q.id} options count ${q.options.length}`);
        const labels = new Set(q.options.map((o) => o.label));
        const optTexts = new Set(q.options.map((o) => o.text.trim().toLocaleLowerCase()));
        if (labels.size !== 4 || optTexts.size !== 4) {
          errors.push(`Duplicate option on ${q.id}: ${JSON.stringify(q.options)}`);
        }
        for (const o of q.options) {
          if (!o.text.trim() || o.text.length > 191) {
            errors.push(`Option len (${o.text.length}) on ${q.id}: "${o.text}"`);
          }
        }
        if (typeof q.correctAnswer !== "string" || !labels.has(q.correctAnswer as "A" | "B" | "C" | "D")) {
          errors.push(`Bad answer on ${q.id}`);
        }
      } else if (q.type === "NUMERIC") {
        if (q.options.length !== 0 || typeof q.correctAnswer !== "string" || !Number.isFinite(Number(q.correctAnswer))) {
          errors.push(`Bad NUMERIC on ${q.id}`);
        }
      }
    }

    expect(errors).toEqual([]);
  });
});
