type ChapterRange = {
  first: number;
  last: number;
};

type ChapterAliases = Record<string, ChapterRange>;

const chapter = (first: number, last = first): ChapterRange => ({ first, last });

// Current rationalised NCERT sequences; combined unit tests use chapter ranges.
const NCERT_CHAPTER_ALIASES: Record<string, ChapterAliases> = {
  "CLASS_11:physics": {
    "physical world and measurement": chapter(1),
    "units and measurements": chapter(1),
    "error analysis": chapter(1),
    kinematics: chapter(2, 3),
    "motion in a straight line": chapter(2),
    "motion in a plane": chapter(3),
    vector: chapter(3),
    vectors: chapter(3),
    "laws of motion": chapter(4),
    "work energy and power": chapter(5),
    "motion of system of particles and rigid body": chapter(6),
    "rotational motion": chapter(6),
    "rotational dynamics": chapter(6),
    gravitation: chapter(7),
    "properties of bulk matter": chapter(8, 10),
    "properties of solids and liquids": chapter(8, 9),
    "mechanical properties of solids": chapter(8),
    "mechanical properties of fluids": chapter(9),
    "thermal properties of matter": chapter(10),
    thermodynamics: chapter(11),
    "kinetic theory of gases": chapter(12),
    "behaviour of perfect gas and kinetic theory": chapter(12),
    "oscillations and waves": chapter(13, 14),
    oscillations: chapter(13),
    waves: chapter(14),
    sound: chapter(14),
  },
  "CLASS_11:chemistry": {
    "some basic concepts of chemistry": chapter(1),
    "mole concept and stoichiometry": chapter(1),
    "structure of atom": chapter(2),
    "atomic structure": chapter(2),
    "classification and periodicity": chapter(3),
    "classification of elements and periodicity in properties": chapter(3),
    "chemical bonding": chapter(4),
    "chemical bonding and molecular structure": chapter(4),
    thermodynamics: chapter(5),
    "chemical thermodynamics": chapter(5),
    equilibrium: chapter(6),
    "chemical equilibrium": chapter(6),
    "ionic equilibrium": chapter(6),
    "redox reactions": chapter(7),
    "organic chemistry some basic principles and techniques": chapter(8),
    "basic principles of organic chemistry": chapter(8),
    "general organic chemistry": chapter(8),
    hydrocarbons: chapter(9),
  },
  "CLASS_11:mathematics": {
    sets: chapter(1),
    functions: chapter(2),
    "relations and functions": chapter(2),
    "trigonometric functions": chapter(3),
    trigonometry: chapter(3),
    "trigonometry ii": chapter(3),
    "complex numbers": chapter(4),
    "quadratic equations": chapter(4),
    "complex numbers and quadratic equations": chapter(4),
    "permutations and combinations": chapter(6),
    "binomial theorem": chapter(7),
    "sequence and series": chapter(8),
    "sequences and series": chapter(8),
    "straight line": chapter(9),
    "straight lines": chapter(9),
    "conic sections": chapter(10),
    circle: chapter(10),
    circles: chapter(10),
    "three dimensional geometry": chapter(11),
    limits: chapter(12),
    continuity: chapter(12),
    "limits and derivatives": chapter(12),
    "measures of dispersion": chapter(13),
    statistics: chapter(13),
    probability: chapter(14),
  },
  "CLASS_11:biology": {
    "diversity in the living world": chapter(1, 4),
    "structural organisation in animals and plants": chapter(5, 7),
    "cell structure and function": chapter(8, 10),
    "plant physiology": chapter(11, 13),
    "human physiology": chapter(14, 19),
  },
  "CLASS_12:physics": {
    "electric charges and fields": chapter(1),
    electrostatics: chapter(1, 2),
    "electrostatic potential and capacitance": chapter(2),
    "current electricity": chapter(3),
    "magnetic effects of current and magnetism": chapter(4, 5),
    "magnetic fields due to electric current": chapter(4),
    "moving charges and magnetism": chapter(4),
    "magnetic materials": chapter(5),
    "magnetism and matter": chapter(5),
    "electromagnetic induction": chapter(6),
    "electromagnetic induction and alternating currents": chapter(6, 7),
    "ac circuits": chapter(7),
    "alternating current": chapter(7),
    "electromagnetic waves": chapter(8),
    optics: chapter(9, 10),
    "ray optics and optical instruments": chapter(9),
    "wave optics": chapter(10),
    "dual nature of matter and radiation": chapter(11),
    "dual nature of radiation and matter": chapter(11),
    atoms: chapter(12),
    "structure of atoms and nuclei": chapter(12, 13),
    nuclei: chapter(13),
    "atoms and nuclei": chapter(12, 13),
    "electronic devices": chapter(14),
    "semiconductor devices": chapter(14),
    "semiconductor electronics": chapter(14),
  },
  "CLASS_12:chemistry": {
    solutions: chapter(1),
    electrochemistry: chapter(2),
    "chemical kinetics": chapter(3),
    "d and f block elements": chapter(4),
    "transition and inner transition elements": chapter(4),
    "coordination compounds": chapter(5),
    "haloalkanes and haloarenes": chapter(6),
    "halogen derivatives": chapter(6),
    "alcohols phenols and ethers": chapter(7),
    "aldehydes ketones and carboxylic acids": chapter(8),
    amines: chapter(9),
    biomolecules: chapter(10),
  },
  "CLASS_12:mathematics": {
    "relations and functions": chapter(1),
    "inverse trigonometric functions": chapter(2),
    "trigonometric functions": chapter(2),
    matrices: chapter(3),
    determinants: chapter(4),
    "matrices and determinants": chapter(3, 4),
    differentiation: chapter(5),
    "applications of derivatives": chapter(6),
    "application of derivatives": chapter(6),
    integrals: chapter(7, 8),
    "indefinite integration": chapter(7),
    "definite integration": chapter(8),
    "application of definite integration": chapter(8),
    "applications of definite integration": chapter(8),
    "differential equations": chapter(9),
    "vector algebra": chapter(10),
    vectors: chapter(10),
    "line and plane": chapter(11),
    "linear programming": chapter(12),
    probability: chapter(13),
    "probability distributions": chapter(13),
    "binomial distribution": chapter(13),
  },
  "CLASS_12:biology": {
    reproduction: chapter(1, 3),
    "genetics and evolution": chapter(4, 6),
    "biology and human welfare": chapter(7, 8),
    "biotechnology and its applications": chapter(9, 10),
    "ecology and environment": chapter(11, 13),
  },
};

function normalizeTitle(title: string): string {
  return title
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function getSubjectKey(subject: string): string | undefined {
  const normalized = normalizeTitle(subject);
  if (normalized.includes("physics")) return "physics";
  if (normalized.includes("chemistry")) return "chemistry";
  if (normalized.includes("math")) return "mathematics";
  if (normalized.includes("biology")) return "biology";
  return undefined;
}

export type NcertChapterInfo = ChapterRange & {
  title: string;
  displayName: string;
};

export function getNcertChapterInfo(
  academicClass: string,
  subject: string,
  testName: string,
): NcertChapterInfo | null {
  const classNumber = academicClass.match(/\d+/)?.[0];
  const subjectKey = getSubjectKey(subject);
  if (!classNumber || !subjectKey) return null;

  const cleanName = testName
    .trim()
    .replace(/\s*\([^)]*\b(?:chapter\s+(?:preview|test)|question\s+bank)\b[^)]*\)\s*$/i, "")
    .replace(/\s+\b(?:chapter\s+(?:preview|test)|question\s+bank)\s*$/i, "");
  const titleStart = cleanName.indexOf(":");
  const title = (titleStart >= 0 ? cleanName.slice(titleStart + 1) : cleanName)
    .replace(/^chapters?\s+\d+\s*:\s*/i, "")
    .trim();
  const normalizedTitle = normalizeTitle(title);
  const range = NCERT_CHAPTER_ALIASES[`CLASS_${classNumber}:${subjectKey}`]?.[normalizedTitle];
  if (!range) return null;

  const label =
    range.first === range.last
      ? `Chapter ${range.first}`
      : `Chapters ${range.first}-${range.last}`;

  return {
    ...range,
    title,
    displayName: `${label}: ${title}`,
  };
}
