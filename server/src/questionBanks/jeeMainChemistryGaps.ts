import { buildMcqGroup, computedMcq, type McqDraft } from "./helpers.js";
import { jeeMissingChemistryBank } from "./jeeMissingChemistry.js";
import { questionBank as chemistryBank } from "./chemistry.js";
import type { QuestionBankItem } from "./types.js";

const concepts = "Some Basic Concepts of Chemistry";
const bonding = "Chemical Bonding";
const thermodynamics = "Chemical Thermodynamics";
type Level = "BASIC" | "MODERATE" | "HARD";
type Case = { prompt: string; answer: number; explanation: string };
type Family = (level: Level) => Case[];

const format = (value: number) => Number(value.toPrecision(4)).toString();

function numeric(chapter: string, item: Case, seed: number): McqDraft {
  const { prompt, answer, explanation } = item;
  return computedMcq(
    chapter,
    prompt,
    answer,
    [answer * 2, answer / 2, answer + (answer >= 0 ? 3 : -3)],
    format,
    seed,
    explanation,
  );
}

function groups(chapter: string, level: Level, families: Family[]): McqDraft[] {
  return families.flatMap((family, familyIndex) =>
    family(level).map((item, index) => numeric(chapter, item, familyIndex * 5 + index)),
  );
}

const massCases: Family = (level) => {
  const data = {
    BASIC: [["H₂O", 18, 9], ["CO₂", 44, 22], ["NH₃", 17, 8.5], ["CH₄", 16, 12], ["NaCl", 58.5, 11.7]],
    MODERATE: [["H₂SO₄", 98, 24.5], ["CaCO₃", 100, 15], ["C₆H₁₂O₆", 180, 36], ["Al₂O₃", 102, 25.5], ["KNO₃", 101, 20.2]],
    HARD: [["Fe₂O₃", 160, 48], ["CuSO₄", 159.5, 31.9], ["Ca(OH)₂", 74, 22.2], ["Na₂CO₃", 106, 42.4], ["(NH₄)₂SO₄", 132, 26.4]],
  }[level];
  return data.map(([formula, molarMass, mass]) => ({
    prompt: `How many moles are present in ${mass} g of ${formula}? Use its stated molar mass ${molarMass} g mol⁻¹.`,
    answer: Number(mass) / Number(molarMass),
    explanation: "Amount in moles is sample mass divided by molar mass.",
  }));
};

const particleCases: Family = (level) => {
  const moles = {
    BASIC: [0.1, 0.2, 0.3, 0.4, 0.5],
    MODERATE: [0.15, 0.25, 0.35, 0.45, 0.6],
    HARD: [0.125, 0.225, 0.375, 0.625, 0.75],
  }[level];
  const units = ["H₂O molecules", "NaCl formula units", "He atoms", "CO₂ molecules", "NH₃ molecules"];
  return moles.map((n, i) => ({
    prompt: `How many ${units[i]} are in ${n} mol? Give the count in units of 10²³; use Nₐ = 6.022×10²³ mol⁻¹.`,
    answer: n * 6.022,
    explanation: "Particle count is nNₐ; dividing by 10²³ gives 6.022n.",
  }));
};

const molarityCases: Family = (level) => {
  const data = {
    BASIC: [[0.2, 100], [0.3, 150], [0.4, 200], [0.5, 250], [0.6, 300]],
    MODERATE: [[0.12, 80], [0.18, 120], [0.28, 140], [0.36, 240], [0.45, 300]],
    HARD: [[0.15, 75], [0.24, 80], [0.32, 160], [0.42, 140], [0.55, 220]],
  }[level];
  return data.map(([n, ml], i) => ({
    prompt: `${["KCl", "glucose", "NaOH", "urea", "HNO₃"][i]} solution contains ${n} mol in ${ml} mL. Find its molarity in mol L⁻¹.`,
    answer: n / (ml / 1000),
    explanation: "Molarity equals solute amount in moles divided by solution volume in litres.",
  }));
};

const compositionCases: Family = (level) => {
  const data = {
    BASIC: [["H₂O", 2, 1, 1, 18], ["CO₂", 1, 2, 12, 44], ["NH₃", 1, 3, 14, 17], ["CH₄", 1, 4, 12, 16], ["HCl", 1, 1, 35.5, 36.5]],
    MODERATE: [["H₂SO₄", 2, 1, 1, 98], ["CaCO₃", 1, 1, 12, 100], ["Na₂CO₃", 1, 1, 12, 106], ["KNO₃", 1, 1, 14, 101], ["C₂H₆O", 1, 2, 16, 46]],
    HARD: [["Fe₂O₃", 2, 3, 56, 160], ["Al₂O₃", 2, 3, 27, 102], ["Ca(OH)₂", 1, 2, 40, 74], ["(NH₄)₂SO₄", 2, 4, 14, 132], ["CuSO₄", 1, 4, 63.5, 159.5]],
  }[level];
  return data.map(([formula, count, _otherCount, atomMass, totalMass]) => ({
    prompt: `What percentage by mass of ${formula} is contributed by the indicated element? Its atom count is ${count} and atomic mass is ${atomMass}; formula mass is ${totalMass} g mol⁻¹.`,
    answer: Number(count) * Number(atomMass) / Number(totalMass) * 100,
    explanation: "Element mass percentage = 100 × (its total mass in one mole)/(molar mass).",
  }));
};

const stoichMassCases: Family = (level) => {
  const data = {
    BASIC: [[2, 2, 18, 2], [1, 1, 44, 1], [2, 1, 18, 1], [1, 2, 28, 1], [2, 2, 32, 1]],
    MODERATE: [[2, 2, 44, 3], [1, 2, 18, 2], [2, 1, 32, 3], [1, 1, 60, 2], [2, 3, 17, 1]],
    HARD: [[4, 2, 44, 5], [3, 2, 18, 4], [2, 3, 28, 5], [5, 2, 40, 6], [3, 4, 32, 5]],
  }[level];
  return data.map(([coefR, coefP, molarMass, supplied]) => ({
    prompt: `A balanced reaction has ${coefR} mol reactant per ${coefP} mol product. If ${supplied} mol reactant reacts completely, find product mass (g; M = ${molarMass} g mol⁻¹).`,
    answer: supplied / coefR * coefP * molarMass,
    explanation: "Use the balanced-equation mole ratio, then multiply product moles by its molar mass.",
  }));
};

const atomCountCases: Family = (level) => {
  const data = {
    BASIC: [["H₂O", 3, 0.1], ["CO₂", 3, 0.2], ["CH₄", 5, 0.1], ["NH₃", 4, 0.3], ["O₂", 2, 0.4]],
    MODERATE: [["C₆H₁₂O₆", 24, 0.05], ["Ca(OH)₂", 5, 0.1], ["H₂SO₄", 7, 0.2], ["Al₂O₃", 5, 0.15], ["C₂H₆O", 9, 0.25]],
    HARD: [["(NH₄)₂SO₄", 15, 0.08], ["Ca₃(PO₄)₂", 13, 0.12], ["Al₂(SO₄)₃", 17, 0.06], ["K₄[Fe(CN)₆]", 17, 0.09], ["C₁₂H₂₂O₁₁", 45, 0.04]],
  }[level];
  return data.map(([formula, atoms, n]) => ({
    prompt: `${n} mol of ${formula} contains how many total atoms? Give the count in units of 10²³; use Nₐ = 6.022×10²³ mol⁻¹.`,
    answer: Number(n) * Number(atoms) * 6.022,
    explanation: "Multiply moles by atoms per formula unit and by Avogadro's constant.",
  }));
};

const empiricalCases: Family = (level) => {
  const ratios = {
    BASIC: [[1, 1], [1, 2], [2, 1], [1, 3], [3, 2]],
    MODERATE: [[2, 3], [3, 4], [2, 5], [4, 3], [3, 5]],
    HARD: [[4, 5], [5, 7], [4, 9], [5, 6], [6, 7]],
  }[level];
  const first = ["C and O", "N and H", "S and O", "P and O", "C and H"];
  return ratios.map(([a, b], i) => ({
    prompt: `An oxide/hydride sample contains elements ${first[i]} in mole amounts ${a} and ${b}. What is the second subscript in its empirical formula?`,
    answer: b,
    explanation: "The empirical formula uses the smallest whole-number ratio of constituent mole amounts.",
  }));
};

const combinationLawCases: Family = (level) => {
  const formulaOffset = level === "BASIC" ? 0 : level === "MODERATE" ? 4 : 8;
  const data = {
    BASIC: [
      [18, 12, 25, 16, 40, 20, 30],
      [24, 16, 40, 20, 30, 18, 27],
      [36, 24, 50, 30, 24, 21, 28],
      [42, 30, 60, 35, 28, 24, 32],
      [50, 32, 75, 45, 36, 30, 40],
    ],
    MODERATE: [
      [38, 21, 64, 42, 30, 25, 40],
      [52, 33, 72, 48, 36, 28, 42],
      [68, 45, 84, 56, 42, 35, 49],
      [76, 49, 96, 63, 45, 32, 48],
      [92, 60, 108, 72, 54, 40, 56],
    ],
    HARD: [
      [112, 75, 126, 84, 63, 45, 63],
      [128, 88, 144, 96, 72, 42, 70],
      [156, 105, 168, 112, 84, 48, 72],
      [184, 126, 192, 128, 96, 54, 81],
      [216, 144, 224, 147, 108, 56, 84],
    ],
  }[level];
  return data.map(([reactants, knownProducts, sampleMass, percent, _fixedX, y1, y2], i) => {
    const cases = [
      {
        prompt: `In a closed vessel, ${reactants} g of reactants form ${knownProducts} g of one product and one other product. Find the mass of the second product in g.`,
        answer: reactants - knownProducts,
        explanation: "Conservation of mass requires total reactant mass to equal total product mass.",
      },
      {
        prompt: `A pure compound has element A at ${percent}% by mass. Find the mass of A in a ${sampleMass} g sample.`,
        answer: sampleMass * percent / 100,
        explanation: "A fixed compound has a constant mass composition; multiply sample mass by the mass fraction.",
      },
      {
        prompt: `For a fixed mass of element X, two compounds contain ${y1} g and ${y2} g of Y. Find the ratio (smaller Y mass)/(larger Y mass).`,
        answer: Math.min(y1, y2) / Math.max(y1, y2),
        explanation: "For fixed X, compare the simple whole-number mass ratio of Y in the two compounds.",
      },
      {
        prompt: `A compound's empirical formula is X${formulaOffset + i + 1}Y${formulaOffset + i + 2}. How many atoms are in one empirical formula unit?`,
        answer: (formulaOffset + i + 1) + (formulaOffset + i + 2),
        explanation: "Count the atoms represented by each empirical-formula subscript.",
      },
    ];
    return cases[i % cases.length];
  });
};

const limitingCases: Family = (level) => {
  const data = {
    BASIC: [[2, 1, 1], [2, 1, 1.5], [2, 1, 2], [1, 1, 0.4], [3, 1, 1]],
    MODERATE: [[2, 1, 2.5], [3, 2, 1.2], [2, 3, 1.5], [3, 2, 2.8], [4, 3, 2.5]],
    HARD: [[3, 2, 3.4], [4, 3, 2.8], [5, 2, 4.7], [3, 4, 3.5], [5, 3, 4.2]],
  }[level];
  return data.map(([a, b, amountA]) => ({
    prompt: `For A${a} + B${b} → products, ${amountA} mol A and 1 mol B react. Find the maximum reaction extent in mol.`,
    answer: Math.min(amountA / a, 1 / b),
    explanation: "Reaction extent is limited by the smallest available amount divided by its stoichiometric coefficient.",
  }));
};

const yieldCases: Family = (level) => {
  const data = {
    BASIC: [[2, 1], [4, 3], [5, 4], [8, 6], [10, 9]],
    MODERATE: [[3, 2.1], [6, 4.5], [7, 5.6], [12, 9], [15, 12]],
    HARD: [[2.4, 1.56], [5.5, 4.125], [8, 6.2], [14, 10.5], [18, 14.4]],
  }[level];
  return data.map(([theory, actual]) => ({
    prompt: `A reaction has theoretical product mass ${theory} g and gives ${actual} g in practice. Find the percentage yield.`,
    answer: actual / theory * 100,
    explanation: "Percentage yield = 100 × actual product amount / theoretical product amount.",
  }));
};

const basicFamilies: Family[] = [
  massCases, particleCases, molarityCases, compositionCases, stoichMassCases,
  atomCountCases, combinationLawCases, empiricalCases, limitingCases, yieldCases,
];

const advancedMoleCases: Family = (level) => {
  const data = {
    BASIC: [[80, 90, 50], [120, 144, 25], [160, 176, 75], [200, 220, 40], [240, 264, 60]],
    MODERATE: [[100, 125, 40], [150, 180, 30], [200, 250, 70], [240, 300, 55], [320, 400, 65]],
    HARD: [[72, 90, 75], [126, 154, 60], [168, 210, 35], [270, 330, 45], [360, 450, 80]],
  }[level];
  return data.map(([mixture, impurity, purePct]) => ({
    prompt: `${mixture} g of an impure sample has molar mass ${impurity} g mol⁻¹ for its pure component and ${purePct}% purity. Find pure-component amount in mol.`,
    answer: mixture * purePct / 100 / impurity,
    explanation: "Convert only the pure mass, mixture mass × purity fraction, into moles.",
  }));
};

const basicExtendedFamilies: Family[] = [
  ...basicFamilies.slice(0, 5),
  advancedMoleCases,
  ...basicFamilies.slice(5, 9),
];

const hardStoichCases: Family = (level) => {
  const data = {
    BASIC: [[2, 1, 80, 1.5], [3, 2, 60, 2.4], [4, 3, 90, 3.2], [5, 2, 120, 4.5], [3, 4, 75, 2.1]],
    MODERATE: [[2, 3, 88, 2.7], [3, 4, 96, 3.8], [5, 3, 150, 4.4], [4, 5, 100, 3.1], [3, 2, 132, 2.6]],
    HARD: [[4, 3, 160, 2.6], [5, 4, 200, 3.7], [3, 5, 180, 2.4], [7, 4, 140, 5.2], [6, 5, 240, 4.3]],
  }[level];
  return data.map(([a, b, productMass, massA]) => ({
    prompt: `For a balanced reaction aA + bB → bP, a=${a}, b=${b}, M(P)=${productMass} g mol⁻¹ and ${massA} mol A is available with excess B. Find mass of P (g).`,
    answer: massA / a * b * productMass,
    explanation: "Use n(P) = n(A)b/a, then multiply by the product molar mass supplied.",
  }));
};

const mixCases: Family = (level) => {
  const data = {
    BASIC: [[1, 2, 10, 20], [2, 3, 15, 30], [3, 2, 20, 40], [1, 4, 25, 50], [4, 1, 30, 60]],
    MODERATE: [[1, 3, 12, 24], [2, 5, 18, 36], [3, 4, 21, 42], [4, 3, 27, 54], [5, 2, 32, 64]],
    HARD: [[2, 7, 16, 32], [3, 8, 22, 44], [5, 6, 28, 56], [7, 4, 36, 72], [4, 9, 40, 80]],
  }[level];
  return data.map(([v1, v2, m1, m2]) => ({
    prompt: `Two solutions of the same solute have volumes ${v1} L and ${v2} L, at ${m1} M and ${m2} M. Find final molarity after mixing (no volume change).`,
    answer: (v1 * m1 + v2 * m2) / (v1 + v2),
    explanation: "Add solute mole amounts and divide by the combined solution volume.",
  }));
};

const advancedFamilies: Family[] = [
  ...basicFamilies.slice(0, 4), mixCases, advancedMoleCases,
  ...basicFamilies.slice(5, 8), hardStoichCases,
];

const bondingElectronCases: Family = (level) => {
  const data = {
    BASIC: [["CH₄", 4, 4], ["NH₃", 5, 3], ["H₂O", 6, 2], ["CO₂", 4, 12], ["BF₃", 3, 21]],
    MODERATE: [["NO₃⁻", 5, 19], ["CO₃²⁻", 4, 20], ["NH₄⁺", 5, 3], ["SO₂", 6, 12], ["ClO₃⁻", 7, 19]],
    HARD: [["XeF₄", 8, 28], ["SF₄", 6, 28], ["ClF₃", 7, 21], ["I₃⁻", 7, 15], ["PCl₅", 5, 35]],
  }[level];
  return data.map(([species, centralValence, otherElectrons]) => ({
    prompt: `How many total valence electrons are in ${species}? The central atom contributes ${centralValence}, and all remaining atoms/charge contribute ${otherElectrons}.`,
    answer: Number(centralValence) + Number(otherElectrons),
    explanation: "Sum the valence electrons from every atom and adjust for the ionic charge as stated.",
  }));
};

const bondOrderCases: Family = (level) => {
  const data = {
    BASIC: [["H₂", 2, 0], ["He₂⁺", 2, 1], ["He₂", 2, 2], ["Li₂", 2, 0], ["Be₂", 2, 2]],
    MODERATE: [["B₂", 4, 2], ["C₂", 6, 2], ["N₂", 8, 2], ["O₂", 8, 4], ["F₂", 8, 6]],
    HARD: [["O₂⁺", 8, 3], ["O₂⁻", 8, 5], ["O₂²⁻", 8, 6], ["N₂⁺", 7, 2], ["N₂⁻", 8, 3]],
  }[level];
  return data.map(([species, bondingE, antibondingE]) => ({
    prompt: `In the MO model, ${species} has ${bondingE} bonding and ${antibondingE} antibonding electrons. Find its bond order.`,
    answer: (Number(bondingE) - Number(antibondingE)) / 2,
    explanation: "MO bond order = (bonding electrons − antibonding electrons)/2.",
  }));
};

const chargeCases: Family = (level) => {
  const data = {
    BASIC: [["N", 5, 2, 3], ["O", 6, 4, 2], ["C", 4, 0, 4], ["O", 6, 6, 1], ["N", 5, 0, 4]],
    MODERATE: [["S", 6, 2, 3], ["Cl", 7, 6, 1], ["B", 3, 0, 4], ["N", 5, 2, 4], ["O", 6, 2, 3]],
    HARD: [["P", 5, 2, 4], ["S", 6, 4, 2], ["I", 7, 6, 1], ["C", 4, 2, 3], ["N", 5, 4, 2]],
  }[level];
  return data.map(([atom, valence, nonbonding, bondOrderSum]) => ({
    prompt: `In a Lewis structure, a ${atom} atom has ${valence} valence electrons, ${nonbonding} nonbonding electrons and bond-order sum ${bondOrderSum}. Find its formal charge.`,
    answer: Number(valence) - Number(nonbonding) - Number(bondOrderSum),
    explanation: "Formal charge = valence electrons − nonbonding electrons − bond-order sum.",
  }));
};

const lonePairCases: Family = (level) => {
  const data = {
    BASIC: [["NH₃", 1], ["H₂O", 2], ["CH₄", 0], ["BF₃", 0], ["PCl₃", 1]],
    MODERATE: [["SF₄", 1], ["ClF₃", 2], ["XeF₂", 3], ["IF₅", 1], ["BrF₅", 1]],
    HARD: [["XeF₆", 1], ["I₃⁻", 3], ["XeOF₄", 1], ["BrF₃", 2], ["IF₇", 0]],
  }[level];
  return data.map(([species, pairs]) => ({
    prompt: `Using the standard Lewis structure and VSEPR description, how many lone pairs are on the central atom of ${species}?`,
    answer: Number(pairs),
    explanation: "Count nonbonding electron pairs on the central atom in its conventional Lewis structure.",
  }));
};

const angleCases: Family = (level) => {
  const data = {
    BASIC: [["CO₂", 180], ["BeCl₂", 180], ["BF₃", 120], ["CH₄", 109.5], ["NH₃", 107]],
    MODERATE: [["H₂O", 104.5], ["SO₂", 119], ["PCl₅ axial-equatorial", 90], ["PCl₅ equatorial-equatorial", 120], ["SF₆ adjacent bonds", 90]],
    HARD: [["XeF₂", 180], ["ClF₃ equatorial-axial", 90], ["BrF₅ adjacent basal bonds", 90], ["IF₅ basal opposite bonds", 180], ["SF₄ axial-equatorial", 90]],
  }[level];
  return data.map(([species, degrees]) => ({
    prompt: `What is the ideal/standard bond angle in degrees for the specified pair in ${species}?`,
    answer: Number(degrees),
    explanation: "Apply the ideal molecular geometry; where specified, use the conventional ideal angle.",
  }));
};

const sigmaPiCases: Family = (level) => {
  const data = {
    BASIC: [["C₂H₄", 1], ["C₂H₂", 2], ["CO₂", 2], ["HCN", 2], ["CH₂O", 1]],
    MODERATE: [["C₃H₆ (propene)", 1], ["C₃H₄ (propyne)", 2], ["CH₃CHO", 1], ["CH₃CN", 2], ["C₆H₆", 3]],
    HARD: [["C₄H₆ (1,3-butadiene)", 2], ["C₄H₆ (1-butyne)", 2], ["benzene", 3], ["C₇H₈ (toluene)", 3], ["C₈H₈ (styrene)", 4]],
  }[level];
  return data.map(([species, pi]) => ({
    prompt: `How many π bonds are in the stated molecule ${species}?`,
    answer: Number(pi),
    explanation: "A double bond contains one π bond; a triple bond contains two; count all such bonds.",
  }));
};

const resonanceOrderCases: Family = (level) => {
  const data = {
    BASIC: [["O₃", 2, 1], ["NO₂⁻", 2, 1], ["CO₃²⁻", 3, 1], ["NO₃⁻", 3, 1], ["benzene", 6, 3]],
    MODERATE: [["CH₃COO⁻", 2, 1], ["SO₃", 3, 1], ["PO₄³⁻", 4, 1], ["ClO₃⁻", 3, 2], ["C₆H₆", 6, 3]],
    HARD: [["N₃⁻", 2, 2], ["SO₄²⁻", 4, 2], ["NO₂⁺", 2, 2], ["C₇H₈", 6, 3], ["C₅H₅⁻", 5, 2]],
  }[level];
  return data.map(([species, equivalentBonds, piBondContribution]) => ({
    prompt: `In the resonance hybrid of ${species}, the π contribution is distributed over ${equivalentBonds} equivalent bonds. Find average bond order per bond.`,
    answer: 1 + Number(piBondContribution) / Number(equivalentBonds),
    explanation: "Average bond order is one σ bond plus the delocalized π contribution per equivalent bond.",
  }));
};

const unpairedCases: Family = (level) => {
  const data = {
    BASIC: [["H₂", 0], ["He₂⁺", 1], ["Li₂", 0], ["B₂", 2], ["N₂", 0]],
    MODERATE: [["O₂", 2], ["O₂⁺", 1], ["O₂⁻", 1], ["F₂", 0], ["NO", 1]],
    HARD: [["C₂", 0], ["F₂⁻", 1], ["N₂⁺", 1], ["O₂²⁻", 0], ["CN", 1]],
  }[level];
  return data.map(([species, count]) => ({
    prompt: `According to the molecular-orbital configuration of ${species}, how many unpaired electrons are present?`,
    answer: Number(count),
    explanation: "Fill the molecular orbitals by the Aufbau, Pauli and Hund rules, then count singly occupied orbitals.",
  }));
};

const domainCases: Family = (level) => {
  const data = {
    BASIC: [["CH₄", 4], ["NH₃", 4], ["H₂O", 4], ["BF₃", 3], ["CO₂", 2]],
    MODERATE: [["PCl₅", 5], ["SF₄", 5], ["ClF₃", 5], ["XeF₂", 5], ["SF₆", 6]],
    HARD: [["IF₇", 7], ["XeF₄", 6], ["BrF₅", 6], ["I₃⁻", 5], ["XeOF₄", 6]],
  }[level];
  return data.map(([species, domains]) => ({
    prompt: `How many electron domains surround the central atom of ${species} in its VSEPR structure?`,
    answer: Number(domains),
    explanation: "Count each bonding domain once and add the central atom's lone-pair domains.",
  }));
};

const sharedPairCases: Family = (level) => {
  const data = {
    BASIC: [["H₂", 1], ["O₂", 2], ["N₂", 3], ["CO₂ C=O", 2], ["HCN C≡N", 3]],
    MODERATE: [["C₂H₄ C=C", 2], ["C₂H₂ C≡C", 3], ["CO carbon monoxide", 3], ["NO⁺", 3], ["CN⁻", 3]],
    HARD: [["HCl", 1], ["CS₂ C=S", 2], ["SiH₄ Si-H", 1], ["CH₃OH C-O", 1], ["C₄H₆ C≡C", 3]],
  }[level];
  return data.map(([species, order]) => ({
    prompt: `How many electron pairs are shared in the indicated bond of ${species}?`,
    answer: Number(order),
    explanation: "A single, double or triple covalent bond contains one, two or three shared electron pairs.",
  }));
};

const bondingFamilies: Family[] = [
  bondingElectronCases, bondOrderCases, chargeCases, lonePairCases, angleCases,
  sigmaPiCases, resonanceOrderCases, unpairedCases, domainCases, sharedPairCases,
];

const energyCases: Family = (level) => {
  const data = {
    BASIC: [[10, 5], [20, -5], [-8, 3], [12, -4], [-15, 5]],
    MODERATE: [[35, -12], [-24, 9], [48, -18], [-36, 14], [27, 16]],
    HARD: [[125, -48], [-96, 37], [210, -85], [-175, 64], [88, 53]],
  }[level];
  return data.map(([q, w]) => ({
    prompt: `A system absorbs q=${q} J heat and has w=${w} J work done on it. Find ΔU in J using ΔU=q+w.`,
    answer: Number(q) + Number(w),
    explanation: "With work positive when done on the system, the first law is ΔU = q + w.",
  }));
};

const pressureWorkCases: Family = (level) => {
  const data = {
    BASIC: [[1, 2], [2, 1], [1.5, 4], [0.5, 6], [3, 2]],
    MODERATE: [[2.5, 3], [4, 1.5], [1.2, 5], [3.5, 2], [5, 0.8]],
    HARD: [[6, 2.5], [8, 1.75], [3.2, 7], [10, 1.2], [4.5, 4]],
  }[level];
  return data.map(([pressure, deltaV]) => ({
    prompt: `A gas expands by ${deltaV} L against constant external pressure ${pressure} atm. Find w in J; use 1 L atm = 101.3 J.`,
    answer: -Number(pressure) * Number(deltaV) * 101.3,
    explanation: "Expansion work is w = −PextΔV; convert L atm to joules.",
  }));
};

const heatCases: Family = (level) => {
  const data = {
    BASIC: [[100, 4.2, 10], [200, 2.1, 5], [50, 0.9, 20], [150, 4, 5], [80, 2.5, 12]],
    MODERATE: [[250, 0.9, 32], [400, 2.1, 15], [125, 4.2, 18], [320, 1.5, 25], [500, 0.84, 20]],
    HARD: [[750, 0.42, 80], [640, 1.25, 36], [900, 0.9, 45], [1200, 2.1, 12], [350, 4.2, 55]],
  }[level];
  return data.map(([mass, capacity, rise]) => ({
    prompt: `${mass} g of a substance (specific heat ${capacity} J g⁻¹ K⁻¹) warms by ${rise} K at constant pressure. Find heat absorbed in kJ.`,
    answer: Number(mass) * Number(capacity) * Number(rise) / 1000,
    explanation: "Heat absorbed is q = mcΔT; divide joules by 1000 for kJ.",
  }));
};

const deltaHdeltaUCases: Family = (level) => {
  const data = {
    BASIC: [[1, 300, 1], [2, 300, -1], [-1, 300, 2], [3, 300, 0], [1, 600, -2]],
    MODERATE: [[2, 300, 2], [-3, 300, -1], [1, 500, 2], [4, 400, -2], [-2, 600, 1]],
    HARD: [[3, 700, 2], [-4, 800, -3], [5, 500, -2], [-6, 600, 4], [2, 900, -5]],
  }[level];
  return data.map(([deltaU, temperature, deltaN]) => ({
    prompt: `For a gaseous reaction, ΔU=${deltaU} kJ mol⁻¹, T=${temperature} K and Δn_g=${deltaN}. Find ΔH in kJ mol⁻¹; use R=8.314 J mol⁻¹ K⁻¹.`,
    answer: Number(deltaU) + Number(deltaN) * 8.314 * Number(temperature) / 1000,
    explanation: "For ideal-gas reactions, ΔH = ΔU + Δn_gRT.",
  }));
};

const hessCases: Family = (level) => {
  const data = {
    BASIC: [[-100, -50], [-80, 20], [45, -25], [-120, 30], [60, 15]],
    MODERATE: [[-250, 110], [125, -75], [-180, -90], [240, 135], [-320, 210]],
    HARD: [[-525, 240], [380, -145], [-610, -275], [725, 415], [-840, 365]],
  }[level];
  return data.map(([forward, reverse]) => ({
    prompt: `Reaction X → Y has ΔH=${forward} kJ mol⁻¹; Y → Z has ΔH=${reverse} kJ mol⁻¹. Find ΔH for X → Z.`,
    answer: Number(forward) + Number(reverse),
    explanation: "Add the enthalpy changes for reactions that combine to give the target equation.",
  }));
};

const bondEnergyCases: Family = (level) => {
  const data = {
    BASIC: [[1, 2, 2, 1, 436, 498, 463, 2], [2, 1, 1, 1, 436, 498, 463, 1], [1, 1, 1, 2, 436, 498, 463, 1], [1, 2, 1, 2, 436, 498, 463, 1], [2, 2, 2, 2, 436, 498, 463, 1]],
    MODERATE: [[2, 1, 3, 2, 436, 498, 463, 2], [1, 3, 2, 2, 436, 498, 463, 1], [3, 1, 2, 2, 436, 498, 463, 2], [2, 3, 2, 1, 436, 498, 463, 1], [1, 3, 3, 2, 436, 498, 463, 2]],
    HARD: [[3, 2, 4, 3, 436, 498, 463, 2], [4, 1, 3, 2, 436, 498, 463, 3], [2, 4, 3, 3, 436, 498, 463, 2], [5, 2, 6, 4, 436, 498, 463, 3], [4, 3, 5, 4, 436, 498, 463, 2]],
  }[level];
  return data.map(([a, b, c, d, e1, e2, e3]) => ({
    prompt: `A reaction breaks ${a} bonds of ${e1} kJ mol⁻¹ and ${b} bonds of ${e2} kJ mol⁻¹, then forms ${c} bonds of ${e3} kJ mol⁻¹ and ${d} bonds of ${e2} kJ mol⁻¹. Find ΔH (kJ mol⁻¹).`,
    answer: Number(a) * Number(e1) + Number(b) * Number(e2) - Number(c) * Number(e3) - Number(d) * Number(e2),
    explanation: "Estimate reaction enthalpy as total bond enthalpy broken minus total bond enthalpy formed.",
  }));
};

const entropyCases: Family = (level) => {
  const data = {
    BASIC: [[100, 200], [250, 500], [420, 300], [600, 400], [900, 450]],
    MODERATE: [[350, 250], [800, 400], [675, 300], [1200, 600], [525, 350]],
    HARD: [[1500, 500], [1680, 700], [2400, 800], [1125, 450], [2100, 600]],
  }[level];
  return data.map(([heat, temperature]) => ({
    prompt: `A reversible process transfers ${heat} J of heat to a system at constant ${temperature} K. Find system entropy change in J K⁻¹.`,
    answer: Number(heat) / Number(temperature),
    explanation: "For reversible isothermal heat transfer, ΔS = qrev/T.",
  }));
};

const gibbsCases: Family = (level) => {
  const data = {
    BASIC: [[-10, 300, 20], [15, 300, 50], [-25, 400, 30], [8, 200, 10], [30, 500, 40]],
    MODERATE: [[-45, 350, 80], [25, 400, 75], [-60, 500, 90], [42, 300, 110], [-18, 600, 25]],
    HARD: [[-125, 450, 240], [175, 700, 300], [-240, 800, 375], [95, 500, 220], [-310, 900, 420]],
  }[level];
  return data.map(([dh, temperature, ds]) => ({
    prompt: `At ${temperature} K, a process has ΔH=${dh} kJ mol⁻¹ and ΔS=${ds} J mol⁻¹ K⁻¹. Find ΔG in kJ mol⁻¹.`,
    answer: Number(dh) - Number(temperature) * Number(ds) / 1000,
    explanation: "Use ΔG = ΔH − TΔS and convert entropy from J to kJ.",
  }));
};

const thresholdCases: Family = (level) => {
  const data = {
    BASIC: [[20, 100], [30, 150], [40, 200], [50, 250], [60, 300]],
    MODERATE: [[35, 70], [48, 120], [64, 160], [75, 150], [90, 180]],
    HARD: [[125, 250], [144, 240], [210, 350], [270, 300], [360, 450]],
  }[level];
  return data.map(([dh, ds]) => ({
    prompt: `A process has temperature-independent ΔH=${dh} kJ mol⁻¹ and ΔS=${ds} J mol⁻¹ K⁻¹. At what temperature (K) is ΔG=0?`,
    answer: Number(dh) * 1000 / Number(ds),
    explanation: "At the threshold ΔG=0, so T = ΔH/ΔS; convert ΔH to joules.",
  }));
};

const formationCases: Family = (level) => {
  const data = {
    BASIC: [[-394, -286, -75], [-394, -286, -84.7], [-635, -394, -1207], [-394, -110.5, 0], [-286, 0, 0]],
    MODERATE: [[-393.5, -285.8, -74.8], [-393.5, -285.8, -84.7], [-635.1, -393.5, -1206.9], [-393.5, -110.5, 0], [-285.8, 0, 0]],
    HARD: [[-393.6, -285.9, -75], [-393.6, -285.9, -84.9], [-635.2, -393.6, -1207.2], [-393.6, -110.6, 0], [-285.9, 0, 0]],
  }[level];
  const reactionNames = ["CH₄ + 2O₂ → CO₂ + 2H₂O(l)", "C₂H₆ + 7/2O₂ → 2CO₂ + 3H₂O(l)", "CaCO₃ → CaO + CO₂", "CO + 1/2O₂ → CO₂", "H₂ + 1/2O₂ → H₂O(l)"];
  return data.map(([p1, p2, r1], i) => {
    const answers = [
      Number(p1) + 2 * Number(p2) - Number(r1),
      2 * Number(p1) + 3 * Number(p2) - Number(r1),
      Number(p1) + Number(p2) - Number(r1),
      Number(p1) - Number(p2),
      Number(p1),
    ];
    const answer = answers[i];
    return {
      prompt: `For ${reactionNames[i]}, take ΔfH values (products, then non-element reactant) as ${p1}, ${p2}, ${r1} kJ mol⁻¹. Calculate ΔH.`,
      answer,
      explanation: "Reaction enthalpy is the sum of product formation enthalpies minus the sum for reactants.",
    };
  });
};

const thermoFamilies: Family[] = [
  energyCases, pressureWorkCases, heatCases, deltaHdeltaUCases, hessCases,
  bondEnergyCases, entropyCases, gibbsCases, thresholdCases, formationCases,
];

function bankFor(chapter: string, level: Level, families: Family[], slug: string): QuestionBankItem[] {
  return buildMcqGroup(
    `jee-main-chem-gap-${slug}-${level.toLowerCase()}`,
    "JEE_MAIN",
    "CLASS_11",
    "Chemistry",
    level,
    groups(chapter, level, families),
  );
}

const chapterBanks = [
  ...(["BASIC", "MODERATE", "HARD"] as const).flatMap((level) =>
    bankFor(concepts, level, level === "BASIC" ? basicFamilies : level === "MODERATE" ? basicExtendedFamilies : advancedFamilies, "basic-concepts"),
  ),
  ...(["BASIC", "MODERATE", "HARD"] as const).flatMap((level) =>
    bankFor(bonding, level, bondingFamilies, "bonding"),
  ),
  ...(["BASIC", "MODERATE", "HARD"] as const).flatMap((level) =>
    bankFor(thermodynamics, level, thermoFamilies, "thermodynamics"),
  ),
];

export const jeeMainChemistryGapsBank: QuestionBankItem[] = chapterBanks;

const invalidQuestions = jeeMainChemistryGapsBank.filter((question) => {
  const strings = [
    question.id, question.exam, question.academicClass, question.subject, question.chapter,
    question.difficulty, question.type, question.text, question.explanation,
    question.correctAnswer,
    ...question.options.flatMap((option) => [option.label, option.text]),
  ];
  return strings.some((value) => typeof value !== "string" || value.length > 191) ||
    question.options.length !== 4 ||
    new Set(question.options.map((option) => option.text)).size !== 4 ||
    !question.options.some((option) => option.label === question.correctAnswer);
});

const expectedGroups = [
  [concepts, "basic-concepts"],
  [bonding, "bonding"],
  [thermodynamics, "thermodynamics"],
] as const;
if (invalidQuestions.length || jeeMainChemistryGapsBank.length !== 450) {
  throw new Error(`JEE chemistry gap bank integrity failure: ${jeeMainChemistryGapsBank.length} items, ${invalidQuestions.length} invalid.`);
}
for (const [chapter] of expectedGroups) {
  for (const difficulty of ["BASIC", "MODERATE", "HARD"] as const) {
    const count = jeeMainChemistryGapsBank.filter((question) =>
      question.chapter === chapter && question.difficulty === difficulty,
    ).length;
    if (count !== 50) throw new Error(`Expected 50 ${difficulty} questions for ${chapter}; found ${count}.`);
  }
}

const existingJeePrompts = new Set(
  [...jeeMissingChemistryBank, ...chemistryBank]
    .filter((question) => question.exam === "JEE_MAIN")
    .map((question) => question.text.trim().toLocaleLowerCase()),
);
const duplicatePrompts = jeeMainChemistryGapsBank.filter((question) =>
  existingJeePrompts.has(question.text.trim().toLocaleLowerCase()),
);
if (duplicatePrompts.length) {
  throw new Error(`JEE chemistry gap bank duplicates existing prompts: ${duplicatePrompts.map((question) => question.id).join(", ")}`);
}
