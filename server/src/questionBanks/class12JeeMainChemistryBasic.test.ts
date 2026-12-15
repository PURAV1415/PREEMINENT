import { describe, expect, it } from "vitest";
import {
  class12JeeMainChemistryBasicBank,
  class12JeeMainChemistryBasicChapters,
} from "./class12JeeMainChemistryBasic.js";

describe("Class 12 JEE Main Chemistry Basic bank", () => {
  it("has 11 chapter tests with 25 questions each", () => {
    expect(class12JeeMainChemistryBasicChapters).toHaveLength(11);
    for (const chapter of class12JeeMainChemistryBasicChapters) {
      expect(chapter.questions, chapter.title).toHaveLength(25);
      expect(chapter.questions.filter((question) => question.type === "MCQ"), chapter.title).toHaveLength(20);
      expect(chapter.questions.filter((question) => question.type === "NUMERIC"), chapter.title).toHaveLength(5);
    }
  });

  it("uses 4-mark marking with -1 only for incorrect MCQs", () => {
    for (const question of class12JeeMainChemistryBasicBank) {
      expect(question.marks, question.id).toBe(4);
      expect(question.negativeMarks, question.id).toBe(question.type === "MCQ" ? 1 : 0);
      expect(question.explanation.trim().length, question.id).toBeGreaterThan(0);
    }
  });

  it("has unique IDs and unique prompts across all chapters", () => {
    const ids = new Set<string>();
    const prompts = new Set<string>();
    for (const question of class12JeeMainChemistryBasicBank) {
      expect(ids.has(question.id), question.id).toBe(false);
      ids.add(question.id);
      const prompt = question.text.trim().toLowerCase();
      expect(prompts.has(prompt), question.text).toBe(false);
      prompts.add(prompt);
    }
  });

  it("keeps MCQs and numerical questions structurally valid", () => {
    for (const question of class12JeeMainChemistryBasicBank) {
      expect(question.exam).toBe("JEE_MAIN");
      expect(question.academicClass).toBe("CLASS_12");
      expect(question.subject).toBe("Chemistry");
      expect(question.difficulty).toBe("BASIC");
      expect(question.text.length).toBeLessThanOrEqual(191);
      if (question.type === "MCQ") {
        expect(question.options).toHaveLength(4);
        expect(question.options.map((option) => option.label)).toEqual(["A", "B", "C", "D"]);
        expect(question.options.some((option) => option.label === question.correctAnswer)).toBe(true);
      } else {
        expect(question.options).toHaveLength(0);
        expect(typeof question.correctAnswer === "string" && question.correctAnswer.trim().length > 0).toBe(true);
      }
    }
  });
});
