import { describe, expect, it } from "vitest";
import { gradeAnswer } from "./scoring.js";

describe("gradeAnswer", () => {
  it("awards full marks for an exact multiple-select answer regardless of selection order", () => {
    expect(gradeAnswer("MSQ", ["A", "C"], ["C", "A"], 4, 1)).toEqual({
      isAttempted: true,
      isCorrect: true,
      isPartiallyCorrect: false,
      awardedMarks: 4,
    });
  });

  it("awards proportional partial marks for a correct subset and negative marks for an incorrect selection", () => {
    expect(gradeAnswer("MSQ", ["A", "B", "D"], ["A", "B"], 4, 1).awardedMarks).toBe(2);
    expect(gradeAnswer("MSQ", ["A", "B", "D"], ["A", "C"], 4, 1).awardedMarks).toBe(-1);
  });

  it("keeps unanswered and single-answer scoring behavior", () => {
    expect(gradeAnswer("MSQ", ["A", "B"], [], 4, 1).awardedMarks).toBe(0);
    expect(gradeAnswer("MCQ", "B", "B", 4, 1).awardedMarks).toBe(4);
    expect(gradeAnswer("MCQ", "B", "A", 4, 1).awardedMarks).toBe(-1);
    expect(gradeAnswer("NUMERIC", "2", "2.0", 4, 1).awardedMarks).toBe(4);
  });

  it("treats fractional answer keys as their decimal equivalents", () => {
    expect(gradeAnswer("NUMERIC", "1/4", "0.25", 4, 0).awardedMarks).toBe(4);
    expect(gradeAnswer("NUMERIC", "1/2", "0.5", 4, 0).awardedMarks).toBe(4);
    expect(gradeAnswer("NUMERIC", "1/4", "1/4", 4, 0).awardedMarks).toBe(4);
    expect(gradeAnswer("NUMERIC", "1/4", "0.2", 4, 0).awardedMarks).toBe(0);
  });
});
