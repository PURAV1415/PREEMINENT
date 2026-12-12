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

  it("accepts scientific and symbolic numeric keys in common entry formats", () => {
    expect(gradeAnswer("NUMERIC", "2×10⁴", "20000", 4, 0).awardedMarks).toBe(4);
    expect(gradeAnswer("NUMERIC", "1.77×10⁻⁸", "1.77e-8", 4, 0).awardedMarks).toBe(4);
    expect(gradeAnswer("NUMERIC", "100√2", "141.42", 4, 0).awardedMarks).toBe(4);
    expect(gradeAnswer("NUMERIC", "4π×10⁻⁵", "1.26e-4", 4, 0).awardedMarks).toBe(4);
    expect(gradeAnswer("NUMERIC", "−0.5", "-0.5", 4, 0).awardedMarks).toBe(4);
    expect(gradeAnswer("NUMERIC", "Bright", "bright", 4, 0).awardedMarks).toBe(4);
  });

  it("still rejects wrong values next to symbolic numeric keys", () => {
    expect(gradeAnswer("NUMERIC", "100√2", "100", 4, 0).awardedMarks).toBe(0);
    expect(gradeAnswer("NUMERIC", "4π×10⁻⁵", "1.3e-4", 4, 0).awardedMarks).toBe(0);
    expect(gradeAnswer("NUMERIC", "0.3", "0.3001", 4, 0).awardedMarks).toBe(0);
  });
});
