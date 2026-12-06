import type {
  AcademicClass,
  ExamCode,
  OptionLabel,
  QuestionBankItem,
  QuestionDifficulty,
  SubjectName,
} from "./types.js";

const LABELS: readonly OptionLabel[] = ["A", "B", "C", "D"];

export type McqDraft = {
  chapter: string;
  text: string;
  options: [string, string, string, string];
  answer: OptionLabel;
  explanation: string;
};

export type NumericDraft = {
  chapter: string;
  text: string;
  answer: string;
  explanation: string;
};

export function defaultMarking(exam: ExamCode, subject: SubjectName, type: "MCQ" | "NUMERIC" | "MSQ") {
  if (exam === "MHT_CET") {
    return { marks: subject === "Mathematics" ? 2 : 1, negativeMarks: 0 };
  }
  if (type === "NUMERIC") {
    return { marks: 4, negativeMarks: 0 };
  }
  return { marks: 4, negativeMarks: 1 };
}

export function buildMcqGroup(
  prefix: string,
  exam: ExamCode,
  academicClass: AcademicClass,
  subject: SubjectName,
  difficulty: QuestionDifficulty,
  drafts: McqDraft[],
): QuestionBankItem[] {
  const { marks, negativeMarks } = defaultMarking(exam, subject, "MCQ");
  return drafts.map((d, idx) => ({
    id: `${prefix}-${String(idx + 1).padStart(3, "0")}`,
    exam,
    academicClass,
    subject,
    chapter: d.chapter,
    difficulty,
    type: "MCQ",
    text: d.text,
    options: d.options.map((text, optIdx) => ({ label: LABELS[optIdx], text })),
    correctAnswer: d.answer,
    explanation: d.explanation,
    marks,
    negativeMarks,
  }));
}

export function buildNumericDraft(
  prefix: string,
  exam: ExamCode,
  academicClass: AcademicClass,
  subject: SubjectName,
  difficulty: QuestionDifficulty,
  index: number,
  draft: NumericDraft,
): QuestionBankItem {
  const { marks, negativeMarks } = defaultMarking(exam, subject, "NUMERIC");
  return {
    id: `${prefix}-${String(index + 1).padStart(3, "0")}`,
    exam,
    academicClass,
    subject,
    chapter: draft.chapter,
    difficulty,
    type: "NUMERIC",
    text: draft.text,
    options: [],
    correctAnswer: draft.answer,
    explanation: draft.explanation,
    marks,
    negativeMarks,
  };
}

/**
 * Builds an MCQ whose numeric answer is computed from a verified formula,
 * rotating the correct slot deterministically and ensuring 4 distinct options.
 */
export function computedMcq(
  chapter: string,
  text: string,
  correctValue: number,
  wrongCandidates: number[],
  format: (v: number) => string,
  slotSeed: number,
  explanation: string,
): McqDraft {
  const correctStr = format(correctValue);
  const seen = new Set<string>([correctStr]);
  const distractors: string[] = [];

  for (const cand of wrongCandidates) {
    const s = format(cand);
    if (!seen.has(s) && Number.isFinite(cand)) {
      seen.add(s);
      distractors.push(s);
    }
    if (distractors.length === 3) break;
  }

  let step = 1;
  while (distractors.length < 3) {
    const fallback = correctValue + (step % 2 === 0 ? step : -step);
    const s = format(fallback);
    if (!seen.has(s)) {
      seen.add(s);
      distractors.push(s);
    }
    step++;
  }

  const slot = Math.abs(slotSeed) % 4;
  const options: [string, string, string, string] = ["", "", "", ""];
  let dIdx = 0;
  for (let i = 0; i < 4; i++) {
    options[i] = i === slot ? correctStr : distractors[dIdx++];
  }

  return {
    chapter,
    text,
    options,
    answer: LABELS[slot],
    explanation,
  };
}
