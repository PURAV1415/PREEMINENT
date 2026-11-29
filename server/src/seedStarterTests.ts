type SubjectName = "Physics" | "Chemistry" | "Mathematics";
type AnswerLabel = "A" | "B" | "C" | "D";

type StarterQuestion = {
  id: string;
  subject: SubjectName;
  topic: string;
  text: string;
  options: [string, string, string, string];
  correctAnswer: AnswerLabel;
  explanation: string;
};

type StarterTest = {
  id: string;
  name: string;
  description: string;
  exam: "JEE_MAIN" | "MHT_CET";
  academicClass: "CLASS_11" | "CLASS_12";
  questions: StarterQuestion[];
};

function mcq(
  subject: SubjectName,
  topic: string,
  text: string,
  options: [string, string, string, string],
  correctAnswer: AnswerLabel,
  explanation: string,
): Omit<StarterQuestion, "id"> {
  return { subject, topic, text, options, correctAnswer, explanation };
}

const starterTests: StarterTest[] = [
  {
    id: "starter-jee-main-class-12-2026-27",
    name: "JEE Main 2026-27 Class 12 - Starter Practice Set 1",
    description: "A free introductory PCM practice set based on the supplied Class 12 topic list.",
    exam: "JEE_MAIN",
    academicClass: "CLASS_12",
    questions: [
      {
        ...mcq(
          "Physics",
          "Electric Charges and Fields",
          "Two point charges of 2 microcoulombs and 3 microcoulombs are 0.3 m apart in vacuum. Using k = 9 x 10^9 N m^2/C^2, what is the force magnitude?",
          ["0.06 N", "0.2 N", "0.3 N", "0.6 N"],
          "D",
          "Coulomb's law gives F = k|q1q2|/r^2 = 9 x 10^9 x 6 x 10^-12 / 0.09 = 0.6 N.",
        ),
        id: "starter-jee-main-class-12-2026-27-q01",
      },
      {
        ...mcq(
          "Physics",
          "Electrostatic Potential and Capacitance",
          "The plate separation of an ideal parallel-plate capacitor is doubled while its plate area stays unchanged. What happens to its capacitance?",
          ["It doubles", "It becomes half", "It becomes four times", "It stays unchanged"],
          "B",
          "For a parallel-plate capacitor, C = epsilon0 A/d. Doubling d halves C.",
        ),
        id: "starter-jee-main-class-12-2026-27-q02",
      },
      {
        ...mcq(
          "Physics",
          "Current Electricity",
          "A 12 ohm resistor is connected across a 6 V ideal battery. What current flows through it?",
          ["0.5 A", "2 A", "6 A", "72 A"],
          "A",
          "Ohm's law gives I = V/R = 6/12 = 0.5 A.",
        ),
        id: "starter-jee-main-class-12-2026-27-q03",
      },
      {
        ...mcq(
          "Physics",
          "Electromagnetic Induction",
          "A 100-turn coil has its magnetic flux per turn decrease by 0.004 Wb in 0.2 s. What is the magnitude of the induced emf?",
          ["0.2 V", "2 V", "20 V", "200 V"],
          "B",
          "Faraday's law gives |emf| = N|delta flux|/delta t = 100 x 0.004/0.2 = 2 V.",
        ),
        id: "starter-jee-main-class-12-2026-27-q04",
      },
      {
        ...mcq(
          "Physics",
          "Semiconductor Electronics",
          "A pure silicon crystal is doped with a small amount of a pentavalent impurity. Which type of semiconductor is formed?",
          ["Intrinsic", "P-type", "N-type", "Insulating"],
          "C",
          "A pentavalent dopant contributes an extra electron, producing an N-type semiconductor.",
        ),
        id: "starter-jee-main-class-12-2026-27-q05",
      },
      {
        ...mcq(
          "Chemistry",
          "Solutions",
          "What is the molarity of a solution containing 0.50 mol of solute in 2.0 L of solution?",
          ["0.25 mol/L", "1.0 mol/L", "2.5 mol/L", "4.0 mol/L"],
          "A",
          "Molarity is moles of solute divided by solution volume: 0.50/2.0 = 0.25 mol/L.",
        ),
        id: "starter-jee-main-class-12-2026-27-q06",
      },
      {
        ...mcq(
          "Chemistry",
          "Electrochemistry",
          "For a galvanic cell, E(cathode) = +0.80 V and E(anode) = -0.76 V. What is the standard cell potential?",
          ["-1.56 V", "-0.04 V", "+0.04 V", "+1.56 V"],
          "D",
          "E(cell) = E(cathode) - E(anode) = 0.80 - (-0.76) = +1.56 V.",
        ),
        id: "starter-jee-main-class-12-2026-27-q07",
      },
      {
        ...mcq(
          "Chemistry",
          "Chemical Kinetics",
          "What is the unit of the rate constant for a first-order reaction?",
          ["mol L^-1 s^-1", "L mol^-1 s^-1", "s^-1", "mol^-1 L s"],
          "C",
          "For a first-order reaction, rate = k[concentration], so k has units of inverse time, s^-1.",
        ),
        id: "starter-jee-main-class-12-2026-27-q08",
      },
      {
        ...mcq(
          "Chemistry",
          "Coordination Compounds",
          "What is the oxidation state of cobalt in [Co(NH3)6]Cl3?",
          ["0", "+1", "+2", "+3"],
          "D",
          "The complex ion has charge +3 because there are three chloride ions outside it. NH3 is neutral, so cobalt is +3.",
        ),
        id: "starter-jee-main-class-12-2026-27-q09",
      },
      {
        ...mcq(
          "Chemistry",
          "Aldehydes, Ketones and Carboxylic Acids",
          "Which observation is expected when ethanal is warmed with Tollens' reagent?",
          ["A silver mirror forms", "A blue precipitate forms", "A green gas is released", "No reaction occurs"],
          "A",
          "Ethanal is an aldehyde and reduces Tollens' reagent to metallic silver.",
        ),
        id: "starter-jee-main-class-12-2026-27-q10",
      },
      {
        ...mcq(
          "Mathematics",
          "Determinants",
          "Evaluate the determinant with first row (2, 1) and second row (5, 3).",
          ["-1", "0", "1", "11"],
          "C",
          "The determinant is (2 x 3) - (1 x 5) = 1.",
        ),
        id: "starter-jee-main-class-12-2026-27-q11",
      },
      {
        ...mcq(
          "Mathematics",
          "Applications of Derivatives",
          "If f(x) = x^3, what is f'(2)?",
          ["6", "8", "12", "24"],
          "C",
          "f'(x) = 3x^2, so f'(2) = 3 x 4 = 12.",
        ),
        id: "starter-jee-main-class-12-2026-27-q12",
      },
      {
        ...mcq(
          "Mathematics",
          "Integrals",
          "Evaluate the definite integral of 2x from x = 0 to x = 1.",
          ["0", "1", "2", "4"],
          "B",
          "The integral is [x^2] from 0 to 1, which equals 1.",
        ),
        id: "starter-jee-main-class-12-2026-27-q13",
      },
      {
        ...mcq(
          "Mathematics",
          "Vector Algebra",
          "What is the dot product of two non-zero perpendicular vectors?",
          ["-1", "0", "1", "It depends on their magnitudes"],
          "B",
          "The dot product is |a||b|cos(theta). For perpendicular vectors theta is 90 degrees, so it is zero.",
        ),
        id: "starter-jee-main-class-12-2026-27-q14",
      },
      {
        ...mcq(
          "Mathematics",
          "Three-Dimensional Geometry and Probability",
          "A fair six-sided die is rolled once. What is the probability of getting a number greater than 4?",
          ["1/6", "1/3", "1/2", "2/3"],
          "B",
          "The outcomes greater than 4 are 5 and 6, so the probability is 2/6 = 1/3.",
        ),
        id: "starter-jee-main-class-12-2026-27-q15",
      },
    ],
  },
  {
    id: "starter-mht-cet-class-11-2027",
    name: "MHT-CET 2027 Class 11 PCM - Starter Practice Set 1",
    description: "A free introductory PCM practice set based on the supplied Class 11 topic list.",
    exam: "MHT_CET",
    academicClass: "CLASS_11",
    questions: [
      {
        ...mcq(
          "Physics",
          "Vectors",
          "What is the magnitude of the vector 3i + 4j?",
          ["1", "5", "7", "25"],
          "B",
          "The magnitude is sqrt(3^2 + 4^2) = 5.",
        ),
        id: "starter-mht-cet-class-11-2027-q01",
      },
      {
        ...mcq(
          "Physics",
          "Error Analysis",
          "A length is measured as 20.0 cm with an absolute error of 0.2 cm. What is the percentage error?",
          ["0.1%", "1%", "2%", "10%"],
          "B",
          "Percentage error = (0.2/20.0) x 100 = 1%.",
        ),
        id: "starter-mht-cet-class-11-2027-q02",
      },
      {
        ...mcq(
          "Physics",
          "Motion in a Plane",
          "For projectile motion without air resistance, which quantity remains constant?",
          ["The vertical velocity", "The horizontal velocity", "The speed", "The vertical displacement"],
          "B",
          "There is no horizontal acceleration in ideal projectile motion, so horizontal velocity remains constant.",
        ),
        id: "starter-mht-cet-class-11-2027-q03",
      },
      {
        ...mcq(
          "Physics",
          "Laws of Motion",
          "A net force of 6 N acts on a 2 kg object. What is its acceleration?",
          ["0.3 m/s^2", "3 m/s^2", "8 m/s^2", "12 m/s^2"],
          "B",
          "Newton's second law gives a = F/m = 6/2 = 3 m/s^2.",
        ),
        id: "starter-mht-cet-class-11-2027-q04",
      },
      {
        ...mcq(
          "Physics",
          "Gravitation",
          "At what distance from a planet's centre is gravitational acceleration one-quarter of its surface value? Assume the planet has radius R.",
          ["R", "2R", "3R", "4R"],
          "B",
          "Outside a spherical planet, g varies as 1/r^2. At r = 2R, it is g/4.",
        ),
        id: "starter-mht-cet-class-11-2027-q05",
      },
      {
        ...mcq(
          "Chemistry",
          "Some Basic Concepts of Chemistry",
          "How many moles of water are present in 18 g of H2O? Use molar mass 18 g/mol.",
          ["0.5 mol", "1 mol", "2 mol", "18 mol"],
          "B",
          "Moles = mass/molar mass = 18/18 = 1 mol.",
        ),
        id: "starter-mht-cet-class-11-2027-q06",
      },
      {
        ...mcq(
          "Chemistry",
          "Structure of Atom",
          "What is the shell-wise electron configuration of a neutral chlorine atom with atomic number 17?",
          ["2, 7, 8", "2, 8, 7", "2, 8, 8", "2, 6, 9"],
          "B",
          "The 17 electrons fill the shells as 2, 8, 7.",
        ),
        id: "starter-mht-cet-class-11-2027-q07",
      },
      {
        ...mcq(
          "Chemistry",
          "Chemical Bonding",
          "Which description best explains the bond in solid sodium chloride?",
          ["Sharing one electron pair equally", "Transfer of an electron followed by electrostatic attraction", "Metallic bonding between neutral atoms", "Hydrogen bonding between molecules"],
          "B",
          "Sodium transfers an electron to chlorine, forming oppositely charged ions held by electrostatic attraction.",
        ),
        id: "starter-mht-cet-class-11-2027-q08",
      },
      {
        ...mcq(
          "Chemistry",
          "Redox Reactions",
          "What is the oxidation number of sulfur in H2SO4?",
          ["-2", "+2", "+4", "+6"],
          "D",
          "For a neutral molecule, 2(+1) + S + 4(-2) = 0, giving S = +6.",
        ),
        id: "starter-mht-cet-class-11-2027-q09",
      },
      {
        ...mcq(
          "Chemistry",
          "Hydrocarbons",
          "Which statement about ethane, C2H6, is correct?",
          ["It is an unsaturated hydrocarbon with a double bond", "It is a saturated hydrocarbon with only single bonds", "It is an aromatic hydrocarbon", "It contains an ionic bond"],
          "B",
          "Ethane is an alkane and contains only single covalent bonds.",
        ),
        id: "starter-mht-cet-class-11-2027-q10",
      },
      {
        ...mcq(
          "Mathematics",
          "Trigonometry II",
          "For any angle theta, what is sin^2(theta) + cos^2(theta)?",
          ["0", "1", "sin(theta)", "cos(theta)"],
          "B",
          "The fundamental trigonometric identity is sin^2(theta) + cos^2(theta) = 1.",
        ),
        id: "starter-mht-cet-class-11-2027-q11",
      },
      {
        ...mcq(
          "Mathematics",
          "Straight Lines",
          "What is the slope of the line passing through (1, 2) and (3, 6)?",
          ["1", "2", "3", "4"],
          "B",
          "The slope is (6 - 2)/(3 - 1) = 2.",
        ),
        id: "starter-mht-cet-class-11-2027-q12",
      },
      {
        ...mcq(
          "Mathematics",
          "Circles",
          "What is the equation of a circle centred at the origin with radius 5?",
          ["x^2 + y^2 = 5", "x^2 + y^2 = 10", "x^2 + y^2 = 25", "x + y = 25"],
          "C",
          "A circle centred at the origin has equation x^2 + y^2 = r^2. Here r^2 = 25.",
        ),
        id: "starter-mht-cet-class-11-2027-q13",
      },
      {
        ...mcq(
          "Mathematics",
          "Permutations and Combinations",
          "How many ways can 2 objects be selected from 5 distinct objects?",
          ["5", "10", "20", "25"],
          "B",
          "The number of selections is 5C2 = 5 x 4 / (2 x 1) = 10.",
        ),
        id: "starter-mht-cet-class-11-2027-q14",
      },
      {
        ...mcq(
          "Mathematics",
          "Limits",
          "Evaluate the limit as x approaches 2 of (x^2 - 4)/(x - 2).",
          ["0", "2", "4", "Does not exist"],
          "C",
          "Factor the numerator as (x - 2)(x + 2). The limit is therefore 2 + 2 = 4.",
        ),
        id: "starter-mht-cet-class-11-2027-q15",
      },
    ],
  },
];

const subjectNames: SubjectName[] = ["Physics", "Chemistry", "Mathematics"];

function validateStarterTests() {
  const testIds = new Set<string>();
  const questionIds = new Set<string>();

  for (const test of starterTests) {
    if (testIds.has(test.id)) throw new Error(`Duplicate test ID: ${test.id}`);
    testIds.add(test.id);

    if (test.questions.length !== 15) {
      throw new Error(`${test.name} must contain exactly 15 questions.`);
    }

    const counts = new Map<SubjectName, number>(subjectNames.map((subject) => [subject, 0]));
    for (const question of test.questions) {
      if (questionIds.has(question.id)) throw new Error(`Duplicate question ID: ${question.id}`);
      questionIds.add(question.id);
      counts.set(question.subject, (counts.get(question.subject) ?? 0) + 1);
      const correctOptionIndex = "ABCD".indexOf(question.correctAnswer);
      if (correctOptionIndex < 0 || !question.options[correctOptionIndex].trim()) {
        throw new Error(`Invalid correct answer in ${question.id}.`);
      }
    }

    for (const subject of subjectNames) {
      if (counts.get(subject) !== 5) {
        throw new Error(`${test.name} must contain five ${subject} questions.`);
      }
    }
  }
}

function questionIdsFor(test: StarterTest) {
  return test.questions.map((question) => question.id);
}

async function main() {
  const args = new Set(process.argv.slice(2));
  if ([...args].some((arg) => arg !== "--apply" && arg !== "--dry-run")) {
    throw new Error("Supported options are --dry-run and --apply.");
  }
  if (args.has("--apply") && args.has("--dry-run")) {
    throw new Error("Choose either --dry-run or --apply, not both.");
  }

  const isApply = args.has("--apply");
  if (process.env.RAILWAY_ENVIRONMENT_NAME !== "production" || process.env.RAILWAY_SERVICE_NAME !== "MySQL") {
    throw new Error("This script must run through Railway's production MySQL service.");
  }

  const railwayDatabaseUrl = process.env.MYSQL_PUBLIC_URL || process.env.MYSQL_URL;
  if (railwayDatabaseUrl) {
    process.env.DATABASE_URL = railwayDatabaseUrl;
  }
  if (!process.env.DATABASE_URL) {
    throw new Error("Railway did not provide a MySQL connection URL.");
  }

  validateStarterTests();

  const { PrismaClient } = await import("@prisma/client");
  const prisma = new PrismaClient();

  try {
    await prisma.$connect();
    const admin = await prisma.user.findFirst({
      where: { role: "ADMIN", accountStatus: "ACTIVE" },
      select: { id: true },
    });
    if (!admin) throw new Error("No active admin account is available to own the starter questions.");

    const plansToCreate: StarterTest[] = [];
    for (const test of starterTests) {
      const existing = await prisma.test.findUnique({
        where: { id: test.id },
        include: {
          questions: { select: { questionId: true } },
          _count: { select: { questions: true } },
        },
      });

      if (existing) {
        const linkedIds = new Set(existing.questions.map((item) => item.questionId));
        const complete =
          existing.name === test.name &&
          existing.status === "PUBLISHED" &&
          existing.exam === test.exam &&
          existing.academicClass === test.academicClass &&
          existing._count.questions === test.questions.length &&
          questionIdsFor(test).every((id) => linkedIds.has(id));
        if (!complete) {
          throw new Error(`Existing test ${test.id} does not match the expected starter set; nothing was changed.`);
        }
        console.log(`Already present: ${test.name}`);
        continue;
      }

      const questionCollisions = await prisma.question.findMany({
        where: { id: { in: questionIdsFor(test) } },
        select: { id: true },
      });
      if (questionCollisions.length > 0) {
        throw new Error(`Question ID collision found for ${test.id}; nothing was changed.`);
      }
      plansToCreate.push(test);
    }

    const newTestCount = plansToCreate.length;
    const newQuestionCount = plansToCreate.reduce((total, test) => total + test.questions.length, 0);
    console.log(`Target: Railway production MySQL. New records: ${newTestCount} tests, ${newQuestionCount} questions.`);

    if (!isApply) {
      console.log("Dry run only. Re-run with --apply to publish the missing starter tests.");
      return;
    }
    if (plansToCreate.length === 0) {
      console.log("All starter tests are already present; no database changes were needed.");
      return;
    }

    await prisma.$transaction(async (transaction) => {
      const questionsToCreate = [];
      const optionsToCreate = [];
      const testsToCreate = [];
      const testQuestionsToCreate = [];

      for (const test of plansToCreate) {
        const subjectIds = new Map<SubjectName, string>();
        for (const subjectName of subjectNames) {
          const subject = await transaction.subject.upsert({
            where: { name_exam: { name: subjectName, exam: test.exam } },
            update: {},
            create: { name: subjectName, exam: test.exam },
            select: { id: true },
          });
          subjectIds.set(subjectName, subject.id);
        }

        for (const [index, question] of test.questions.entries()) {
          const subjectId = subjectIds.get(question.subject);
          if (!subjectId) throw new Error(`Missing subject ID for ${question.subject}.`);

          questionsToCreate.push({
            id: question.id,
            text: question.text,
            type: "MCQ",
            exam: test.exam,
            academicClass: test.academicClass,
            difficulty: "BASIC",
            status: "PUBLISHED",
            correctAnswer: question.correctAnswer,
            explanation: question.explanation,
            marks: 4,
            negativeMarks: 1,
            subjectId,
            createdById: admin.id,
          });
          optionsToCreate.push(
            ...question.options.map((text, optionIndex) => ({
              questionId: question.id,
              label: "ABCD"[optionIndex],
              text,
            })),
          );
          testQuestionsToCreate.push({
            testId: test.id,
            questionId: question.id,
            position: index + 1,
          });
        }

        testsToCreate.push({
          id: test.id,
          name: test.name,
          description: test.description,
          instructions:
            "15 practice MCQs. +4 correct, -1 incorrect. Practice only; not an official exam paper.",
          exam: test.exam,
          academicClass: test.academicClass,
          difficulty: "BASIC",
          type: "PRACTICE",
          status: "PUBLISHED",
          durationMinutes: 45,
          maxAttempts: 5,
          subscriptionRequired: false,
        });
      }

      await transaction.question.createMany({ data: questionsToCreate });
      await transaction.questionOption.createMany({ data: optionsToCreate });
      await transaction.test.createMany({ data: testsToCreate });
      await transaction.testQuestion.createMany({ data: testQuestionsToCreate });
    }, { maxWait: 10000, timeout: 90000 });

    console.log(`Published ${newTestCount} starter tests with ${newQuestionCount} questions.`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error("Starter test seeding failed:", error);
  process.exitCode = 1;
});
