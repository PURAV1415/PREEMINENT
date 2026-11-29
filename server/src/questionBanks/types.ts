export type ExamCode = "JEE_MAIN" | "JEE_ADVANCED";
export type AcademicClass = "CLASS_11" | "CLASS_12";
export type QuestionDifficulty = "BASIC" | "MODERATE" | "HARD";
export type QuestionType = "MCQ" | "MSQ" | "NUMERIC";
export type OptionLabel = "A" | "B" | "C" | "D";

export type QuestionBankItem = {
  id: string;
  exam: ExamCode;
  academicClass: AcademicClass;
  subject: "Physics" | "Chemistry" | "Mathematics";
  chapter: string;
  difficulty: QuestionDifficulty;
  type: QuestionType;
  text: string;
  options: { label: OptionLabel; text: string }[];
  correctAnswer: string | string[];
  explanation: string;
  marks: number;
  negativeMarks: number;
};
