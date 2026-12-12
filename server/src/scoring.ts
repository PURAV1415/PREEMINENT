export type AnswerGrade = {
  isAttempted: boolean;
  isCorrect: boolean;
  isPartiallyCorrect: boolean;
  awardedMarks: number;
};

const SUPERSCRIPT_DIGITS: Record<string, string> = {
  "⁰": "0",
  "¹": "1",
  "²": "2",
  "³": "3",
  "⁴": "4",
  "⁵": "5",
  "⁶": "6",
  "⁷": "7",
  "⁸": "8",
  "⁹": "9",
  "⁻": "-",
  "⁺": "+",
};

const SUPERSCRIPT_RUN = /[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]+/g;

function normalizeMathNotation(text: string): string {
  return text
    .replace(/[−–—]/g, "-")
    .replace(/[×·⋅]/g, "*")
    .replace(/π/g, "pi")
    .replace(/√/g, "sqrt")
    .replace(SUPERSCRIPT_RUN, (run) => `^${run.split("").map((char) => SUPERSCRIPT_DIGITS[char] ?? "").join("")}`);
}

// A small arithmetic evaluator so authored numeric answers can stay in their
// original notation (for example "2×10⁴", "100√2", or "4π×10⁻⁵").
function evaluateMath(text: string): number | null {
  const source = text.replace(/\s+/g, "");
  if (source === "" || source.length > 200) return null;

  let index = 0;

  function peek(): string {
    return source[index] ?? "";
  }

  function parseExpression(): number {
    let value = parseTerm();
    while (peek() === "+" || peek() === "-") {
      const operator = source[index];
      index += 1;
      const right = parseTerm();
      value = operator === "+" ? value + right : value - right;
    }
    return value;
  }

  function startsPrimary(): boolean {
    const char = peek();
    return (
      (char >= "0" && char <= "9") ||
      char === "." ||
      char === "(" ||
      source.startsWith("pi", index) ||
      source.startsWith("sqrt", index)
    );
  }

  function parseTerm(): number {
    let value = parseUnary();
    while (true) {
      const char = peek();
      if (char === "*" || char === "/") {
        index += 1;
        const right = parseUnary();
        value = char === "*" ? value * right : value / right;
      } else if (startsPrimary()) {
        // Implicit multiplication, e.g. "100sqrt2" or "2pi".
        value *= parseUnary();
      } else {
        return value;
      }
    }
  }

  function parseUnary(): number {
    if (peek() === "+") {
      index += 1;
      return parseUnary();
    }
    if (peek() === "-") {
      index += 1;
      return -parseUnary();
    }
    return parsePower();
  }

  function parsePower(): number {
    const value = parsePrimary();
    if (peek() === "^") {
      index += 1;
      return value ** parseUnary();
    }
    return value;
  }

  function parsePrimary(): number {
    const char = peek();
    if (char === "(") {
      index += 1;
      const value = parseExpression();
      if (peek() !== ")") throw new Error("Unbalanced parentheses");
      index += 1;
      return value;
    }
    if (source.startsWith("sqrt", index)) {
      index += 4;
      return Math.sqrt(parseUnary());
    }
    if (source.startsWith("pi", index)) {
      index += 2;
      return Math.PI;
    }
    const number = /^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?/.exec(source.slice(index));
    if (!number) throw new Error("Expected a number");
    index += number[0].length;
    return Number(number[0]);
  }

  try {
    const value = parseExpression();
    if (index !== source.length || !Number.isFinite(value)) return null;
    return value;
  } catch {
    return null;
  }
}

function parseNumeric(text: string): number | null {
  const normalized = normalizeMathNotation(text).trim();
  const number = Number(normalized);
  if (normalized !== "" && Number.isFinite(number)) return number;
  const fraction = normalized.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/);
  if (fraction) {
    const numerator = Number(fraction[1]);
    const denominator = Number(fraction[2]);
    if (denominator !== 0) return numerator / denominator;
  }
  return evaluateMath(normalized);
}

function isSymbolicAnswer(text: string): boolean {
  return /[√π×^⁻⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(text);
}

function approximatelyEqual(left: number, right: number): boolean {
  if (left === right) return true;
  const scale = Math.max(Math.abs(left), Math.abs(right));
  if (scale === 0) return false;
  return Math.abs(left - right) <= scale * 0.005;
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

  if (type === "NUMERIC" && typeof correctAnswer === "string" && typeof userAnswer === "string") {
    const expectedNumber = parseNumeric(correctAnswer);
    const submittedNumber = parseNumeric(userAnswer);
    if (expectedNumber !== null && submittedNumber !== null) {
      const isCorrect = isSymbolicAnswer(correctAnswer)
        ? approximatelyEqual(expectedNumber, submittedNumber)
        : expectedNumber === submittedNumber;
      return {
        isAttempted: true,
        isCorrect,
        isPartiallyCorrect: false,
        awardedMarks: isCorrect ? marks : negativeMarks === 0 ? 0 : -negativeMarks,
      };
    }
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
