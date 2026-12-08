import { describe, expect, it } from "vitest";
import { questionBank as chemistryQuestions } from "./chemistry.js";
import { jeeMissingChemistryBank } from "./jeeMissingChemistry.js";
import { jeeMainChemistryGapsBank } from "./jeeMainChemistryGaps.js";
import { jeeMainChemistryRemainingGaps } from "./jeeMainChemistryRemainingGaps.js";
import { jeeMainMathGaps } from "./jeeMainMathGaps.js";
import { jeeMainMathRemainingGaps } from "./jeeMainMathRemainingGaps.js";
import { jeeMainPhysicsGapsBank } from "./jeeMainPhysicsGaps.js";
import { jeeMainPhysicsRemainingGaps } from "./jeeMainPhysicsRemainingGaps.js";
import { jeeAdvancedChemistryGapsBank } from "./jeeAdvancedChemistryGaps.js";
import { jeeAdvancedPhysicsGapsBank } from "./jeeAdvancedPhysicsGaps.js";
import { mhtCetChapterGaps } from "./mhtCetChapterGaps.js";
import { questionBank as mathematicsQuestions } from "./mathematics.js";
import { mhtCetChemistryBank } from "./mhtCetChemistry.js";
import { mhtCetMathBank } from "./mhtCetMath.js";
import { mhtCetPhysicsBank } from "./mhtCetPhysics.js";
import { neetBiologyBank } from "./neetBiology.js";
import { neetChemistryBank } from "./neetChemistry.js";
import { neetPracticalGapsBank } from "./neetPracticalGaps.js";
import { neetPhysicsBank } from "./neetPhysics.js";
import { questionBank as physicsQuestions } from "./physics.js";
import type { AcademicClass, ExamCode, QuestionBankItem, QuestionDifficulty, SubjectName } from "./types.js";

const baseBankQuestions: QuestionBankItem[] = [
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
const chapterGapBanks: QuestionBankItem[][] = [
  mhtCetChapterGaps,
  jeeMainChemistryGapsBank,
  jeeMainPhysicsGapsBank,
  jeeMainMathGaps,
  jeeMainChemistryRemainingGaps,
  jeeMainMathRemainingGaps,
  jeeMainPhysicsRemainingGaps,
  jeeAdvancedChemistryGapsBank,
  jeeAdvancedPhysicsGapsBank,
  neetPracticalGapsBank,
];
const expectedGapChapters: {
  exam: ExamCode;
  academicClass: AcademicClass;
  subject: SubjectName;
  chapter: string;
}[] = [
  {
    exam: "MHT_CET",
    academicClass: "CLASS_11",
    subject: "Chemistry",
    chapter: "Chemistry in Everyday Life",
  },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Chemistry", chapter: "Some Basic Concepts of Chemistry" },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Chemistry", chapter: "Chemical Bonding" },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Chemistry", chapter: "Chemical Thermodynamics" },
  { exam: "JEE_MAIN", academicClass: "CLASS_12", subject: "Physics", chapter: "Electrostatics" },
  {
    exam: "JEE_MAIN",
    academicClass: "CLASS_12",
    subject: "Physics",
    chapter: "Magnetic Effects of Current and Magnetism",
  },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Mathematics", chapter: "Sets" },
  {
    exam: "JEE_MAIN",
    academicClass: "CLASS_11",
    subject: "Mathematics",
    chapter: "Relations and Functions",
  },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Mathematics", chapter: "Complex Numbers" },
  { exam: "NEET_UG", academicClass: "CLASS_12", subject: "Physics", chapter: "Experimental Skills" },
  {
    exam: "NEET_UG",
    academicClass: "CLASS_12",
    subject: "Chemistry",
    chapter: "Principles Related to Practical Chemistry",
  },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Chemistry", chapter: "Chemical Equilibrium" },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Chemistry", chapter: "Classification and Periodicity" },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Chemistry", chapter: "General Organic Chemistry" },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Chemistry", chapter: "Hydrocarbons" },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Chemistry", chapter: "Ionic Equilibrium" },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Chemistry", chapter: "Redox Reactions" },
  {
    exam: "JEE_MAIN",
    academicClass: "CLASS_12",
    subject: "Chemistry",
    chapter: "Principles Related to Practical Chemistry",
  },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Mathematics", chapter: "Binomial Theorem" },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Mathematics", chapter: "Conic Sections" },
  {
    exam: "JEE_MAIN",
    academicClass: "CLASS_11",
    subject: "Mathematics",
    chapter: "Introduction to Three Dimensional Geometry",
  },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Mathematics", chapter: "Limits and Derivatives" },
  {
    exam: "JEE_MAIN",
    academicClass: "CLASS_11",
    subject: "Mathematics",
    chapter: "Permutations and Combinations",
  },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Mathematics", chapter: "Probability" },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Mathematics", chapter: "Sequences and Series" },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Mathematics", chapter: "Statistics" },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Mathematics", chapter: "Straight Lines" },
  { exam: "JEE_MAIN", academicClass: "CLASS_11", subject: "Mathematics", chapter: "Trigonometric Functions" },
  { exam: "JEE_MAIN", academicClass: "CLASS_12", subject: "Mathematics", chapter: "Applications of Derivatives" },
  { exam: "JEE_MAIN", academicClass: "CLASS_12", subject: "Mathematics", chapter: "Applications of Integrals" },
  {
    exam: "JEE_MAIN",
    academicClass: "CLASS_12",
    subject: "Mathematics",
    chapter: "Continuity and Differentiability",
  },
  { exam: "JEE_MAIN", academicClass: "CLASS_12", subject: "Mathematics", chapter: "Differential Equations" },
  { exam: "JEE_MAIN", academicClass: "CLASS_12", subject: "Mathematics", chapter: "Integrals" },
  {
    exam: "JEE_MAIN",
    academicClass: "CLASS_12",
    subject: "Mathematics",
    chapter: "Inverse Trigonometric Functions",
  },
  { exam: "JEE_MAIN", academicClass: "CLASS_12", subject: "Mathematics", chapter: "Three Dimensional Geometry" },
  { exam: "JEE_MAIN", academicClass: "CLASS_12", subject: "Mathematics", chapter: "Vector Algebra" },
  { exam: "JEE_MAIN", academicClass: "CLASS_12", subject: "Mathematics", chapter: "Probability" },
  { exam: "JEE_MAIN", academicClass: "CLASS_12", subject: "Physics", chapter: "Atoms and Nuclei" },
  { exam: "JEE_MAIN", academicClass: "CLASS_12", subject: "Physics", chapter: "Dual Nature of Matter and Radiation" },
  {
    exam: "JEE_MAIN",
    academicClass: "CLASS_12",
    subject: "Physics",
    chapter: "Electromagnetic Induction and Alternating Currents",
  },
  { exam: "JEE_MAIN", academicClass: "CLASS_12", subject: "Physics", chapter: "Electromagnetic Waves" },
  { exam: "JEE_MAIN", academicClass: "CLASS_12", subject: "Physics", chapter: "Electronic Devices" },
  { exam: "JEE_MAIN", academicClass: "CLASS_12", subject: "Physics", chapter: "Experimental Skills" },
  { exam: "JEE_MAIN", academicClass: "CLASS_12", subject: "Physics", chapter: "Wave Optics" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_11", subject: "Chemistry", chapter: "Hydrogen" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_11", subject: "Chemistry", chapter: "The s-Block Elements" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_11", subject: "Chemistry", chapter: "The p-Block Elements" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_11", subject: "Chemistry", chapter: "Environmental Chemistry" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Chemistry", chapter: "Solutions" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Chemistry", chapter: "Chemical Kinetics" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Chemistry", chapter: "The Solid State" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Chemistry", chapter: "Surface Chemistry" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Chemistry", chapter: "The p-Block Elements" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Chemistry", chapter: "The d- and f-Block Elements" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Chemistry", chapter: "Coordination Compounds" },
  {
    exam: "JEE_ADVANCED",
    academicClass: "CLASS_12",
    subject: "Chemistry",
    chapter: "General Principles and Processes of Isolation of Elements",
  },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Chemistry", chapter: "Haloalkanes and Haloarenes" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Chemistry", chapter: "Alcohols, Phenols and Ethers" },
  {
    exam: "JEE_ADVANCED",
    academicClass: "CLASS_12",
    subject: "Chemistry",
    chapter: "Aldehydes, Ketones and Carboxylic Acids",
  },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Chemistry", chapter: "Amines" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Chemistry", chapter: "Biomolecules" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Chemistry", chapter: "Polymers" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Chemistry", chapter: "Chemistry in Everyday Life" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Chemistry", chapter: "Practical Organic Chemistry" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_11", subject: "Physics", chapter: "Gravitation" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_11", subject: "Physics", chapter: "Kinetic Theory of Gases" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_11", subject: "Physics", chapter: "Laws of Motion" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_11", subject: "Physics", chapter: "Oscillations and Waves" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_11", subject: "Physics", chapter: "Properties of Solids and Liquids" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_11", subject: "Physics", chapter: "Rotational Motion" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_11", subject: "Physics", chapter: "Thermal Properties of Matter" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_11", subject: "Physics", chapter: "Thermodynamics" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_11", subject: "Physics", chapter: "Units and Measurements" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_11", subject: "Physics", chapter: "Work, Energy and Power" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Physics", chapter: "Atoms and Nuclei" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Physics", chapter: "Current Electricity" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Physics", chapter: "Dual Nature of Matter and Radiation" },
  {
    exam: "JEE_ADVANCED",
    academicClass: "CLASS_12",
    subject: "Physics",
    chapter: "Electromagnetic Induction and Alternating Currents",
  },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Physics", chapter: "Electromagnetic Waves" },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Physics", chapter: "Electrostatics" },
  {
    exam: "JEE_ADVANCED",
    academicClass: "CLASS_12",
    subject: "Physics",
    chapter: "Magnetic Effects of Current and Magnetism",
  },
  { exam: "JEE_ADVANCED", academicClass: "CLASS_12", subject: "Physics", chapter: "Wave Optics" },
];
const allQuestions: QuestionBankItem[] = [...baseBankQuestions, ...chapterGapBanks.flat()];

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
    for (const q of baseBankQuestions) {
      const key = `${q.exam}|${q.academicClass}|${q.subject}|${q.difficulty}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }

    for (const { exam, subjects } of exams) {
      for (const cls of classes) {
        for (const subject of subjects) {
          for (const diff of difficulties) {
            const key = `${exam}|${cls}|${subject}|${diff}`;
            const expectedCount =
              exam === "JEE_MAIN" && cls === "CLASS_11" && subject === "Physics" ? 500 : 50;
            expect(counts.get(key), `Missing or wrong count for ${key}`).toBe(expectedCount);
          }
        }
      }
    }

    expect(baseBankQuestions.length).toBe(4950);
  });

  it("contains 50 questions per difficulty for each chapter-gap group", () => {
    const counts = new Map<string, number>();
    const answerCounts = new Map<string, Map<string, number>>();
    for (const question of chapterGapBanks.flat()) {
      const key = `${question.exam}|${question.academicClass}|${question.subject}|${question.chapter}|${question.difficulty}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
      const distribution = answerCounts.get(key) ?? new Map<string, number>();
      const answer = String(question.correctAnswer);
      distribution.set(answer, (distribution.get(answer) ?? 0) + 1);
      answerCounts.set(key, distribution);
    }

    expect(chapterGapBanks.flat()).toHaveLength(expectedGapChapters.length * 3 * 50);
    for (const difficulty of ["BASIC", "MODERATE", "HARD"] as const) {
      for (const group of expectedGapChapters) {
        const key = `${group.exam}|${group.academicClass}|${group.subject}|${group.chapter}|${difficulty}`;
        expect(counts.get(key), key).toBe(50);
        const distribution = answerCounts.get(key)!;
        const positions = ["A", "B", "C", "D"].map((label) => distribution.get(label) ?? 0);
        expect(Math.min(...positions), `${key} answer-position balance`).toBeGreaterThanOrEqual(8);
        expect(Math.max(...positions), `${key} answer-position balance`).toBeLessThanOrEqual(17);
      }
    }
  });

  it("contains 50 questions per difficulty for every JEE Main Class 11 Physics chapter", () => {
    const expectedChapters = [
      "Units and Measurements",
      "Kinematics",
      "Laws of Motion",
      "Work, Energy and Power",
      "Rotational Motion",
      "Gravitation",
      "Properties of Solids and Liquids",
      "Thermodynamics",
      "Kinetic Theory of Gases",
      "Oscillations and Waves",
    ];
    const chapters = new Set(
      physicsQuestions
        .filter((question) => question.exam === "JEE_MAIN" && question.academicClass === "CLASS_11")
        .map((question) => question.chapter),
    );

    expect([...chapters].sort()).toEqual([...expectedChapters].sort());
    for (const chapter of expectedChapters) {
      for (const difficulty of ["BASIC", "MODERATE", "HARD"] as const) {
        expect(
          physicsQuestions.filter(
            (question) =>
              question.exam === "JEE_MAIN" &&
              question.academicClass === "CLASS_11" &&
              question.chapter === chapter &&
              question.difficulty === difficulty,
          ),
          `${chapter} ${difficulty}`,
        ).toHaveLength(50);
      }
    }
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
