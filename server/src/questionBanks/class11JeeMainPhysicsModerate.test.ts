import { describe, expect, it } from "vitest";
import {
  class11JeeMainPhysicsModerateBank,
  class11JeeMainPhysicsModerateChapters,
} from "./class11JeeMainPhysicsModerate.js";

describe("Class 11 JEE Main Physics Moderate bank", () => {
  it("has 13 chapter tests with 25 questions each", () => {
    expect(class11JeeMainPhysicsModerateChapters).toHaveLength(13);
    for (const chapter of class11JeeMainPhysicsModerateChapters) {
      expect(chapter.questions, chapter.title).toHaveLength(25);
      expect(chapter.questions.filter((question) => question.type === "MCQ"), chapter.title).toHaveLength(20);
      expect(chapter.questions.filter((question) => question.type === "NUMERIC"), chapter.title).toHaveLength(5);
    }
  });

  it("uses 4-mark marking with -1 only for incorrect MCQs", () => {
    for (const question of class11JeeMainPhysicsModerateBank) {
      expect(question.marks, question.id).toBe(4);
      expect(question.negativeMarks, question.id).toBe(question.type === "MCQ" ? 1 : 0);
      expect(question.difficulty, question.id).toBe("MODERATE");
    }
  });

  it("has unique IDs and no undecoded glyphs", () => {
    const ids = new Set<string>();
    for (const question of class11JeeMainPhysicsModerateBank) {
      expect(ids.has(question.id), question.id).toBe(false);
      ids.add(question.id);
      expect(question.text.includes("\u25a0") || question.text.includes("\ufffd"), question.id).toBe(false);
      for (const option of question.options) {
        expect(option.text.includes("\u25a0") || option.text.includes("\ufffd"), question.id).toBe(false);
      }
    }
  });

  it("keeps MCQs and numerical questions structurally valid", () => {
    for (const question of class11JeeMainPhysicsModerateBank) {
      expect(question.exam).toBe("JEE_MAIN");
      expect(question.academicClass).toBe("CLASS_11");
      expect(question.subject).toBe("Physics");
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
