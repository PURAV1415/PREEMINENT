export type AnswerGrade = {
  isAttempted: boolean;
  isCorrect: boolean;
  isPartiallyCorrect: boolean;
  awardedMarks: number;
};

function parseNumeric(text: string): number | null {
  const number = Number(text);
  if (text !== "" && Number.isFinite(number)) return number;
  const fraction = text.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/);
  if (fraction) {
    const numerator = Number(fraction[1]);
    const denominator = Number(fraction[2]);
    if (denominator !== 0) return numerator / denominator;
  }
  return null;
}

function normalizeValue(value: unknown): string {
  const text = String(value).trim();
  const number = parseNumeric(text);
  return number !== null ? `num:${number}` : text.toUpperCase();
}

function answerValues(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map(normalizeValue).filter(Boolean);
  }
  if (typeof value === "string" && value.includes(",")) {
    return value.split(",").map(normalizeValue).filter(Boolean);
  }
  if (value === undefined || value === null || value === "") return [];
  return [normalizeValue(value)];
}

function isAttempted(value: unknown): boolean {
  return value !== undefined && value !== null && value !== "" && !(Array.isArray(value) && value.length === 0);
}

export function gradeAnswer(
  type: string,
  correctAnswer: unknown,
  userAnswer: unknown,
  marks: number,
  negativeMarks: number,
): AnswerGrade {
  const attempted = isAttempted(userAnswer);
  if (!attempted) {
    return { isAttempted: false, isCorrect: false, isPartiallyCorrect: false, awardedMarks: 0 };
  }

  const expected = answerValues(correctAnswer);
  const submitted = answerValues(userAnswer);

  if (type === "MSQ" && expected.length > 0) {
    const expectedSet = new Set(expected);
    const submittedSet = new Set(submitted);
    const selectedIncorrectOption = [...submittedSet].some((option) => !expectedSet.has(option));
    if (selectedIncorrectOption) {
      return {
        isAttempted: true,
        isCorrect: false,
        isPartiallyCorrect: false,
        awardedMarks: negativeMarks === 0 ? 0 : -negativeMarks,
      };
    }

    const selectedCorrectCount = [...submittedSet].filter((option) => expectedSet.has(option)).length;
    const isCorrect = selectedCorrectCount === expectedSet.size;
    const awardedMarks = isCorrect
      ? marks
      : Math.floor((marks * selectedCorrectCount) / expectedSet.size + Number.EPSILON);

    return {
      isAttempted: true,
      isCorrect,
      isPartiallyCorrect: !isCorrect && awardedMarks > 0,
      awardedMarks,
    };
  }

  const isCorrect =
    expected.length === submitted.length &&
    expected.every((value) => submitted.includes(value));
  return {
    isAttempted: true,
    isCorrect,
    isPartiallyCorrect: false,
    awardedMarks: isCorrect ? marks : negativeMarks === 0 ? 0 : -negativeMarks,
  };
}
