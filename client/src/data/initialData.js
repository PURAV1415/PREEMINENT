// PREEMINENT - Initial Dynamic Seed Data for Question Bank & Tests
// These are loaded into Firestore/dynamic database so the platform is ready-to-test
// and can be edited, deleted, or expanded from the Admin Panel at any time!

import {
  CLASS12_CHEM_BASIC_QUESTIONS,
  CLASS12_CHEM_BASIC_TESTS
} from './class12ChemBasicData';

export const SEED_QUESTIONS = [
  ...CLASS12_CHEM_BASIC_QUESTIONS,
  // --- Physics (Class 11 - JEE) ---
  {
    id: "q_phy_11_01",
    exam: "JEE",
    classLevel: "11",
    subject: "Physics",
    chapter: "Kinematics",
    questionType: "single",
    marks: 4,
    negativeMarks: 1,
    questionText: "A particle starts from rest and moves with acceleration $a = 4t$ (in $\\text{m/s}^2$). What is the velocity of the particle at $t = 3\\text{ s}$?",
    options: [
      { id: "A", text: "$12\\text{ m/s}$" },
      { id: "B", text: "$18\\text{ m/s}$" },
      { id: "C", text: "$24\\text{ m/s}$" },
      { id: "D", text: "$36\\text{ m/s}$" }
    ],
    correctAnswer: "B",
    explanation: "Velocity $v = \\int a\\,dt = \\int_0^3 4t\\,dt = [2t^2]_0^3 = 2(9) = 18\\text{ m/s}$. Hence, option B is correct."
  },
  {
    id: "q_phy_11_02",
    exam: "JEE",
    classLevel: "11",
    subject: "Physics",
    chapter: "Laws of Motion",
    questionType: "single",
    marks: 4,
    negativeMarks: 1,
    questionText: "A block of mass $m = 2\\text{ kg}$ is resting on a rough horizontal surface with coefficient of friction $\\mu = 0.4$. If a horizontal force of $6\\text{ N}$ is applied on it ($g = 10\\text{ m/s}^2$), the frictional force acting on the block is:",
    options: [
      { id: "A", text: "$8\\text{ N}$" },
      { id: "B", text: "$6\\text{ N}$" },
      { id: "C", text: "$2\\text{ N}$" },
      { id: "D", text: "$0\\text{ N}$" }
    ],
    correctAnswer: "B",
    explanation: "Maximum limiting static friction $f_L = \\mu mg = 0.4 \\times 2 \\times 10 = 8\\text{ N}$. Since the applied force $F = 6\\text{ N} < f_L$, the block does not slide and static friction equals the applied force $f = 6\\text{ N}$."
  },
  {
    id: "q_phy_11_03",
    exam: "JEE",
    classLevel: "11",
    subject: "Physics",
    chapter: "Work, Energy & Power",
    questionType: "numerical",
    marks: 4,
    negativeMarks: 0,
    tolerance: 0.1,
    questionText: "A spring with force constant $k = 400\\text{ N/m}$ is compressed by $0.1\\text{ m}$. What is the potential energy stored in the spring (in Joules)?",
    options: [],
    correctAnswer: "2",
    explanation: "$U = \\frac{1}{2} k x^2 = \\frac{1}{2} (400) (0.1)^2 = 200 \\times 0.01 = 2\\text{ J}$."
  },

  // --- Chemistry (Class 11 - JEE) ---
  {
    id: "q_chem_11_01",
    exam: "JEE",
    classLevel: "11",
    subject: "Chemistry",
    chapter: "Chemical Bonding",
    questionType: "single",
    marks: 4,
    negativeMarks: 1,
    questionText: "Which of the following molecules has a square planar shape according to VSEPR theory?",
    options: [
      { id: "A", text: "$\\text{CH}_4$" },
      { id: "B", text: "$\\text{SF}_4$" },
      { id: "C", text: "$\\text{XeF}_4$" },
      { id: "D", text: "$\\text{BF}_3$" }
    ],
    correctAnswer: "C",
    explanation: "$\\text{XeF}_4$ has 4 bond pairs and 2 lone pairs on Xenon ($sp^3d^2$ hybridization with octahedral electron geometry and square planar molecular geometry)."
  },
  {
    id: "q_chem_11_02",
    exam: "JEE",
    classLevel: "11",
    subject: "Chemistry",
    chapter: "Thermodynamics",
    questionType: "multiple",
    marks: 4,
    negativeMarks: 1,
    questionText: "Which of the following state functions are extensive properties? (Select all that apply)",
    options: [
      { id: "A", text: "Enthalpy ($H$)" },
      { id: "B", text: "Entropy ($S$)" },
      { id: "C", text: "Temperature ($T$)" },
      { id: "D", text: "Internal Energy ($U$)" }
    ],
    correctAnswer: ["A", "B", "D"],
    explanation: "Enthalpy, Entropy, and Internal Energy depend on the quantity of matter and are extensive. Temperature is an intensive property."
  },

  // --- Mathematics (Class 11 - JEE) ---
  {
    id: "q_math_11_01",
    exam: "JEE",
    classLevel: "11",
    subject: "Mathematics",
    chapter: "Quadratic Equations",
    questionType: "single",
    marks: 4,
    negativeMarks: 1,
    questionText: "If $\\alpha$ and $\\beta$ are roots of $x^2 - 5x + 6 = 0$, what is the value of $\\alpha^2 + \\beta^2$?",
    options: [
      { id: "A", text: "$11$" },
      { id: "B", text: "$13$" },
      { id: "C", text: "$15$" },
      { id: "D", text: "$19$" }
    ],
    correctAnswer: "B",
    explanation: "Sum of roots $\\alpha + \\beta = 5$, product of roots $\\alpha\\beta = 6$. Therefore $\\alpha^2 + \\beta^2 = (\\alpha+\\beta)^2 - 2\\alpha\\beta = 5^2 - 2(6) = 25 - 12 = 13$."
  },
  {
    id: "q_math_11_02",
    exam: "JEE",
    classLevel: "11",
    subject: "Mathematics",
    chapter: "Complex Numbers",
    questionType: "numerical",
    marks: 4,
    negativeMarks: 0,
    tolerance: 0,
    questionText: "What is the modulus of the complex number $z = 3 + 4i$?",
    options: [],
    correctAnswer: "5",
    explanation: "$|z| = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = 5$."
  },

  // --- Physics (Class 12 - JEE) ---
  {
    id: "q_phy_12_01",
    exam: "JEE",
    classLevel: "12",
    subject: "Physics",
    chapter: "Electrostatics",
    questionType: "single",
    marks: 4,
    negativeMarks: 1,
    questionText: "The electric potential at the centre of a charged conducting spherical shell of radius $R$ carrying charge $Q$ is:",
    options: [
      { id: "A", text: "$0$" },
      { id: "B", text: "$\\frac{1}{4\\pi\\varepsilon_0} \\frac{Q}{R}$" },
      { id: "C", text: "$\\frac{1}{4\\pi\\varepsilon_0} \\frac{Q}{R^2}$" },
      { id: "D", text: "$\\infty$" }
    ],
    correctAnswer: "B",
    explanation: "Inside a conducting shell, electric field is zero, so electric potential is constant and equals the surface potential $V = \\frac{1}{4\\pi\\varepsilon_0} \\frac{Q}{R}$."
  },
  {
    id: "q_phy_12_02",
    exam: "JEE",
    classLevel: "12",
    subject: "Physics",
    chapter: "Current Electricity",
    questionType: "single",
    marks: 4,
    negativeMarks: 1,
    questionText: "Three identical resistors of $6\\,\\Omega$ each are connected in parallel. What is their equivalent resistance?",
    options: [
      { id: "A", text: "$18\\,\\Omega$" },
      { id: "B", text: "$2\\,\\Omega$" },
      { id: "C", text: "$3\\,\\Omega$" },
      { id: "D", text: "$1\\,\\Omega$" }
    ],
    correctAnswer: "B",
    explanation: "For 3 equal resistors in parallel: $R_{eq} = \\frac{R}{3} = \\frac{6}{3} = 2\\,\\Omega$."
  },

  // --- Chemistry (Class 12 - JEE) ---
  {
    id: "q_chem_12_01",
    exam: "JEE",
    classLevel: "12",
    subject: "Chemistry",
    chapter: "Electrochemistry",
    questionType: "single",
    marks: 4,
    negativeMarks: 1,
    questionText: "The unit of molar conductivity is:",
    options: [
      { id: "A", text: "$\\text{S cm}^2 \\text{mol}^{-1}$" },
      { id: "B", text: "$\\text{S cm}^{-1} \\text{mol}^{-1}$" },
      { id: "C", text: "$\\text{S cm}^2 \\text{mol}$" },
      { id: "D", text: "$\\text{S cm}^{-2} \\text{mol}^{-1}$" }
    ],
    correctAnswer: "A",
    explanation: "$\\Lambda_m = \\frac{\\kappa \\times 1000}{M}$, unit is $\\text{S cm}^2 \\text{mol}^{-1}$ (or $\\text{S m}^2 \\text{mol}^{-1}$)."
  },

  // --- Mathematics (Class 12 - JEE) ---
  {
    id: "q_math_12_01",
    exam: "JEE",
    classLevel: "12",
    subject: "Mathematics",
    chapter: "Definite Integrals",
    questionType: "single",
    marks: 4,
    negativeMarks: 1,
    questionText: "Evaluate the definite integral $I = \\int_0^{\\pi/2} \\frac{\\sin x}{\\sin x + \\cos x} \\, dx$:",
    options: [
      { id: "A", text: "$\\pi$" },
      { id: "B", text: "$\\frac{\\pi}{2}$" },
      { id: "C", text: "$\\frac{\\pi}{4}$" },
      { id: "D", text: "$0$" }
    ],
    correctAnswer: "C",
    explanation: "Using King's rule $\\int_0^a f(x)dx = \\int_0^a f(a-x)dx$, $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$."
  },
  {
    id: "q_math_12_02",
    exam: "JEE",
    classLevel: "12",
    subject: "Mathematics",
    chapter: "Vectors & 3D",
    questionType: "numerical",
    marks: 4,
    negativeMarks: 0,
    tolerance: 0,
    questionText: "If vectors $\\vec{a} = 2\\hat{i} + \\lambda\\hat{j} + \\hat{k}$ and $\\vec{b} = \\hat{i} - 2\\hat{j} + 4\\hat{k}$ are perpendicular, find the value of $\\lambda$:",
    options: [],
    correctAnswer: "3",
    explanation: "$\\vec{a} \\cdot \\vec{b} = 0 \\implies 2(1) + \\lambda(-2) + 1(4) = 0 \\implies 6 - 2\\lambda = 0 \\implies \\lambda = 3$."
  },

  // --- MHT-CET Class 11 Questions ---
  {
    id: "q_cet_11_01",
    exam: "MHT-CET",
    classLevel: "11",
    subject: "Physics",
    chapter: "Ray Optics",
    questionType: "single",
    marks: 1,
    negativeMarks: 0,
    questionText: "The focal length of a concave mirror is $20\\text{ cm}$. The radius of curvature of the mirror is:",
    options: [
      { id: "A", text: "$10\\text{ cm}$" },
      { id: "B", text: "$20\\text{ cm}$" },
      { id: "C", text: "$40\\text{ cm}$" },
      { id: "D", text: "$80\\text{ cm}$" }
    ],
    correctAnswer: "C",
    explanation: "Radius of curvature $R = 2f = 2 \\times 20 = 40\\text{ cm}$. In MHT-CET, there is no negative marking."
  },
  {
    id: "q_cet_11_02",
    exam: "MHT-CET",
    classLevel: "11",
    subject: "Mathematics",
    chapter: "Trigonometric Functions",
    questionType: "single",
    marks: 2,
    negativeMarks: 0,
    questionText: "The value of $\\sin(75^\\circ)$ is equal to:",
    options: [
      { id: "A", text: "$\\frac{\\sqrt{6} + \\sqrt{2}}{4}$" },
      { id: "B", text: "$\\frac{\\sqrt{6} - \\sqrt{2}}{4}$" },
      { id: "C", text: "$\\frac{\\sqrt{3} + 1}{2}$" },
      { id: "D", text: "$\\frac{\\sqrt{3} - 1}{2\\sqrt{2}}$" }
    ],
    correctAnswer: "A",
    explanation: "$\\sin(75^\\circ) = \\sin(45^\\circ + 30^\\circ) = \\sin 45^\\circ \\cos 30^\\circ + \\cos 45^\\circ \\sin 30^\\circ = \\frac{1}{\\sqrt{2}}\\frac{\\sqrt{3}}{2} + \\frac{1}{\\sqrt{2}}\\frac{1}{2} = \\frac{\\sqrt{6} + \\sqrt{2}}{4}$."
  },

  // --- MHT-CET Class 12 Questions ---
  {
    id: "q_cet_12_01",
    exam: "MHT-CET",
    classLevel: "12",
    subject: "Physics",
    chapter: "Rotational Dynamics",
    questionType: "single",
    marks: 1,
    negativeMarks: 0,
    questionText: "The moment of inertia of a thin uniform disc of mass $M$ and radius $R$ about its diameter is:",
    options: [
      { id: "A", text: "$\\frac{1}{2}MR^2$" },
      { id: "B", text: "$\\frac{1}{4}MR^2$" },
      { id: "C", text: "$MR^2$" },
      { id: "D", text: "$\\frac{2}{5}MR^2$" }
    ],
    correctAnswer: "B",
    explanation: "By perpendicular axis theorem: $I_z = I_x + I_y = 2I_d \\implies I_d = \\frac{1}{2}I_z = \\frac{1}{2}(\\frac{1}{2}MR^2) = \\frac{1}{4}MR^2$."
  },
  {
    id: "q_cet_12_02",
    exam: "MHT-CET",
    classLevel: "12",
    subject: "Chemistry",
    chapter: "Chemical Thermodynamics",
    questionType: "single",
    marks: 1,
    negativeMarks: 0,
    questionText: "In an isothermal and reversible process of an ideal gas, the change in internal energy ($\\Delta U$) is:",
    options: [
      { id: "A", text: "Positive" },
      { id: "B", text: "Negative" },
      { id: "C", text: "Zero" },
      { id: "D", text: "Infinite" }
    ],
    correctAnswer: "C",
    explanation: "For an ideal gas, internal energy depends only on temperature ($U = f(T)$). In an isothermal process, $\\Delta T = 0$, so $\\Delta U = 0$."
  },
  {
    id: "q_cet_12_03",
    exam: "MHT-CET",
    classLevel: "12",
    subject: "Mathematics",
    chapter: "Matrices",
    questionType: "single",
    marks: 2,
    negativeMarks: 0,
    questionText: "If $A = \\begin{pmatrix} 2 & 3 \\\\ 1 & 4 \\end{pmatrix}$, then $\\det(A)$ is:",
    options: [
      { id: "A", text: "$5$" },
      { id: "B", text: "$11$" },
      { id: "C", text: "$-5$" },
      { id: "D", text: "$8$" }
    ],
    correctAnswer: "A",
    explanation: "$\\det(A) = (2)(4) - (3)(1) = 8 - 3 = 5$."
  }
];

export const SEED_TESTS = [
  // 1. Class 11 JEE Test
  {
    id: "test_jee_11_full",
    title: "Class 11 JEE (Main) - Foundation Grand Mock Test",
    exam: "JEE",
    classLevel: "11",
    subject: "PCM",
    testType: "Full syllabus mock tests",
    durationMinutes: 180,
    totalMarks: 300,
    positiveMarks: 4,
    negativeMarks: 1,
    isPublished: true,
    scheduledAt: "2026-11-20T10:00:00.000Z",
    instructions: "1. The test contains Physics, Chemistry, and Mathematics questions.\n2. +4 for every correct answer, -1 for incorrect answer in MCQs.\n3. Numerical questions carry +4 with zero negative marking.\n4. Use the question palette to navigate smoothly.",
    questionIds: ["q_phy_11_01", "q_phy_11_02", "q_phy_11_03", "q_chem_11_01", "q_chem_11_02", "q_math_11_01", "q_math_11_02"]
  },
  // 2. Class 11 MHT-CET Test
  {
    id: "test_cet_11_mock",
    title: "Class 11 MHT-CET - High-Yield Practice Mock 01",
    exam: "MHT-CET",
    classLevel: "11",
    subject: "PCM",
    testType: "Practice tests",
    durationMinutes: 90,
    totalMarks: 100,
    positiveMarks: 2,
    negativeMarks: 0,
    isPublished: true,
    scheduledAt: "2026-11-22T14:00:00.000Z",
    instructions: "1. No negative marking in MHT-CET.\n2. Physics & Chemistry questions carry 1 mark each; Mathematics carries 2 marks.\n3. Auto-save is active throughout the test.",
    questionIds: ["q_cet_11_01", "q_cet_11_02", "q_chem_11_01"]
  },
  // 3. Class 12 JEE Test
  {
    id: "test_jee_12_full",
    title: "Class 12 JEE (Advanced/Main) - All India Major Test Series #01",
    exam: "JEE",
    classLevel: "12",
    subject: "PCM",
    testType: "Full syllabus mock tests",
    durationMinutes: 180,
    totalMarks: 300,
    positiveMarks: 4,
    negativeMarks: 1,
    isPublished: true,
    scheduledAt: "2026-11-25T09:00:00.000Z",
    instructions: "1. Strictly modeled on NTA JEE Main pattern.\n2. Timer starts immediately upon entering the exam hall.\n3. Marked for review items will be evaluated if answered.",
    questionIds: ["q_phy_12_01", "q_phy_12_02", "q_chem_12_01", "q_math_12_01", "q_math_12_02"]
  },
  // 4. Class 12 MHT-CET Test
  {
    id: "test_cet_12_full",
    title: "Class 12 MHT-CET - State Rank Booster Test Series 2027",
    exam: "MHT-CET",
    classLevel: "12",
    subject: "PCM",
    testType: "Full syllabus mock tests",
    durationMinutes: 180,
    totalMarks: 200,
    positiveMarks: 2,
    negativeMarks: 0,
    isPublished: true,
    scheduledAt: "2026-11-26T15:00:00.000Z",
    instructions: "1. Maharashtra State Board aligned syllabus.\n2. Physics & Chemistry section 90 mins, Mathematics section 90 mins.\n3. Automatic submission when time expires.",
    questionIds: ["q_cet_12_01", "q_cet_12_02", "q_cet_12_03"]
  },

  // --- Subject-Wise Tests ---
  // Physics Subject Test
  {
    id: "test_sub_physics_01",
    title: "Physics Mastery: Mechanics & Electrostatics Challenge",
    exam: "JEE",
    classLevel: "12",
    subject: "Physics",
    testType: "Subject-wise tests",
    durationMinutes: 60,
    totalMarks: 100,
    positiveMarks: 4,
    negativeMarks: 1,
    isPublished: true,
    instructions: "Subject test focusing exclusively on Physics mechanics and electromagnetic concepts.",
    questionIds: ["q_phy_11_01", "q_phy_11_02", "q_phy_11_03", "q_phy_12_01", "q_phy_12_02", "q_cet_11_01", "q_cet_12_01"]
  },
  // Mathematics Subject Test
  {
    id: "test_sub_maths_01",
    title: "Mathematics Excellence: Calculus & Algebra Drills",
    exam: "JEE",
    classLevel: "12",
    subject: "Mathematics",
    testType: "Subject-wise tests",
    durationMinutes: 60,
    totalMarks: 100,
    positiveMarks: 4,
    negativeMarks: 1,
    isPublished: true,
    instructions: "Sharpen problem-solving accuracy with higher-level algebra and calculus.",
    questionIds: ["q_math_11_01", "q_math_11_02", "q_math_12_01", "q_math_12_02", "q_cet_11_02", "q_cet_12_03"]
  },
  // Chemistry Subject Test
  {
    id: "test_sub_chem_01",
    title: "Chemistry Core: Physical & Inorganic Concepts",
    exam: "JEE",
    classLevel: "12",
    subject: "Chemistry",
    testType: "Subject-wise tests",
    durationMinutes: 60,
    totalMarks: 100,
    positiveMarks: 4,
    negativeMarks: 1,
    isPublished: true,
    instructions: "Rapid-fire practice test on bonding, thermodynamics, and physical chemistry.",
    questionIds: ["q_chem_11_01", "q_chem_11_02", "q_chem_12_01", "q_cet_12_02"]
  },
  // Chapter-Wise Test: Kinematics
  {
    id: "test_ch_kinematics_01",
    title: "Chapter-Wise: Kinematics 1D & 2D Motion (Class 11)",
    exam: "JEE",
    classLevel: "11",
    subject: "Physics",
    testType: "Chapter-wise tests",
    durationMinutes: 45,
    totalMarks: 40,
    positiveMarks: 4,
    negativeMarks: 1,
    isPublished: true,
    instructions: "Targeted chapter test on position vectors, acceleration, projectile motion.",
    questionIds: ["q_phy_11_01"]
  },
  // Weekly Test
  {
    id: "test_weekly_target_01",
    title: "Weekly Challenger #04: JEE & CET Combined Rank List",
    exam: "JEE",
    classLevel: "12",
    subject: "PCM",
    testType: "Weekly tests",
    durationMinutes: 90,
    totalMarks: 150,
    positiveMarks: 4,
    negativeMarks: 1,
    isPublished: true,
    instructions: "Weekly test open for 48 hours. Live percentile rankings published on Sunday.",
    questionIds: ["q_phy_11_01", "q_chem_11_01", "q_math_11_01", "q_phy_12_01", "q_chem_12_01", "q_math_12_01"]
  },
  ...CLASS12_CHEM_BASIC_TESTS
];

export const CHAPTERS_DATA = {
  Physics: {
    "11": [
      "Physical World & Measurement",
      "Kinematics",
      "Laws of Motion",
      "Work, Energy & Power",
      "Rotational Motion",
      "Gravitation",
      "Properties of Bulk Matter",
      "Thermodynamics",
      "Oscillations & Waves"
    ],
    "12": [
      "Electrostatics",
      "Current Electricity",
      "Magnetic Effects of Current & Magnetism",
      "Electromagnetic Induction & AC",
      "Electromagnetic Waves",
      "Ray & Wave Optics",
      "Dual Nature of Radiation & Matter",
      "Atoms & Nuclei",
      "Electronic Devices (Semiconductors)"
    ]
  },
  Chemistry: {
    "11": [
      "Some Basic Concepts of Chemistry (Mole Concept)",
      "Structure of Atom",
      "Classification of Elements & Periodicity",
      "Chemical Bonding & Molecular Structure",
      "Chemical Thermodynamics",
      "Equilibrium (Chemical & Ionic)",
      "Redox Reactions",
      "Organic Chemistry: Some Basic Principles & Techniques",
      "Hydrocarbons"
    ],
    "12": [
      "Solutions",
      "Electrochemistry",
      "Chemical Kinetics",
      "d and f Block Elements",
      "Coordination Compounds",
      "Haloalkanes and Haloarenes",
      "Alcohols, Phenols and Ethers",
      "Aldehydes, Ketones and Carboxylic Acids",
      "Amines",
      "Biomolecules"
    ]
  },
  Mathematics: {
    "11": [
      "Sets, Relations & Functions",
      "Trigonometric Functions",
      "Principle of Mathematical Induction",
      "Complex Numbers & Quadratic Equations",
      "Linear Inequalities",
      "Permutations and Combinations",
      "Binomial Theorem",
      "Sequences and Series",
      "Straight Lines & Conic Sections",
      "Limits & Derivatives",
      "Statistics & Probability"
    ],
    "12": [
      "Relations and Functions & Inverse Trigonometry",
      "Matrices & Determinants",
      "Continuity and Differentiability",
      "Applications of Derivatives",
      "Definite & Indefinite Integrals",
      "Applications of Integrals (Area under curve)",
      "Differential Equations",
      "Vector Algebra & Three-Dimensional Geometry",
      "Linear Programming",
      "Probability Distributions"
    ]
  }
};
