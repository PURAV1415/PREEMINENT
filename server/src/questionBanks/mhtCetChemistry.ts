import { buildMcqGroup, computedMcq, type McqDraft } from "./helpers.js";
import type { QuestionBankItem } from "./types.js";

const fmt = (unit: string, dp = 2) => (v: number) => {
  const num = Number.isInteger(v) ? String(v) : Number(v.toFixed(dp)).toString();
  return unit ? `${num} ${unit}` : num;
};

// ============================================================================
// MHT-CET CLASS 11 CHEMISTRY — BASIC (50 Qs)
// Official Class 11 chapters: Some Basic Concepts of Chemistry, Structure of Atom,
// Chemical Bonding, Redox Reactions, Elements of Group 1 and 2, States of Matter,
// Adsorption and Colloids, Hydrocarbons, Basic Principles of Organic Chemistry
// ============================================================================
const c11BasicConceptual: McqDraft[] = [
  {
    chapter: "Some Basic Concepts of Chemistry",
    text: "How many particles are present in exactly 1 mole of any substance (Avogadro constant)?",
    options: ["6.022 × 10²²", "6.022 × 10²³", "6.022 × 10²⁴", "3.011 × 10²³"],
    answer: "B",
    explanation: "One mole contains Avogadro's number of elementary entities: 6.022 × 10²³.",
  },
  {
    chapter: "Some Basic Concepts of Chemistry",
    text: "Which law states that a pure chemical compound always contains the same elements in fixed mass ratio?",
    options: ["Law of conservation of mass", "Law of definite proportions", "Law of multiple proportions", "Avogadro's law"],
    answer: "B",
    explanation: "Proust's law of definite proportions states composition by mass is constant in a compound.",
  },
  {
    chapter: "Structure of Atom",
    text: "Which quantum number determines the three-dimensional orientation of an orbital in space?",
    options: ["Principal (n)", "Azimuthal (l)", "Magnetic (m_l)", "Spin (m_s)"],
    answer: "C",
    explanation: "The magnetic quantum number m_l specifies spatial orientation of the orbital.",
  },
  {
    chapter: "Structure of Atom",
    text: "The maximum number of electrons that an f-subshell can accommodate is:",
    options: ["6", "10", "14", "18"],
    answer: "C",
    explanation: "An f-subshell (l = 3) has 7 orbitals, holding at most 2 × 7 = 14 electrons.",
  },
  {
    chapter: "Chemical Bonding",
    text: "What is the geometry of a methane (CH₄) molecule according to VSEPR theory?",
    options: ["Square planar", "Trigonal planar", "Tetrahedral", "Pyramidal"],
    answer: "C",
    explanation: "Carbon has four bond pairs and zero lone pairs (sp³), giving tetrahedral geometry.",
  },
  {
    chapter: "Chemical Bonding",
    text: "Which type of hybridization is present in ethene (C₂H₄) at each carbon atom?",
    options: ["sp", "sp²", "sp³", "sp³d"],
    answer: "B",
    explanation: "Each carbon in C₂H₄ forms three sigma bonds and one pi bond, so it is sp² hybridized.",
  },
  {
    chapter: "Chemical Bonding",
    text: "Which molecule exhibits intermolecular hydrogen bonding in the liquid state?",
    options: ["CH₄", "H₂O", "CO₂", "HCl"],
    answer: "B",
    explanation: "Water has strongly polar O–H bonds and lone pairs on oxygen, forming H-bonds.",
  },
  {
    chapter: "Redox Reactions",
    text: "In a redox reaction, a substance that gains electrons is:",
    options: ["Oxidized", "Reduced", "A reducing agent", "Unchanged in oxidation state"],
    answer: "B",
    explanation: "Reduction is gain of electrons (decrease in oxidation number).",
  },
  {
    chapter: "Redox Reactions",
    text: "What is the oxidation state of oxygen in hydrogen peroxide (H₂O₂)?",
    options: ["-2", "-1", "0", "+1"],
    answer: "B",
    explanation: "In peroxides like H₂O₂, each oxygen atom has an oxidation number of -1.",
  },
  {
    chapter: "Elements of Group 1 and 2",
    text: "Which alkali metal imparts a bright golden-yellow colour to a Bunsen burner flame?",
    options: ["Lithium", "Sodium", "Potassium", "Rubidium"],
    answer: "B",
    explanation: "Sodium emits characteristic yellow light around 589 nm in the flame test.",
  },
  {
    chapter: "Elements of Group 1 and 2",
    text: "Which alkaline earth metal compound is commonly known as quicklime?",
    options: ["CaCO₃", "Ca(OH)₂", "CaO", "CaSO₄"],
    answer: "C",
    explanation: "Calcium oxide (CaO) is called quicklime; Ca(OH)₂ is slaked lime.",
  },
  {
    chapter: "Elements of Group 1 and 2",
    text: "Why are alkali metals stored under kerosene oil?",
    options: ["To increase density", "To prevent reaction with air and moisture", "To dissolve oxides", "To lower melting point"],
    answer: "B",
    explanation: "Alkali metals react vigorously with atmospheric oxygen and water vapour.",
  },
  {
    chapter: "States of Matter",
    text: "Boyle's law states that at constant temperature, the volume of a fixed mass of gas is:",
    options: ["Directly proportional to pressure", "Inversely proportional to pressure", "Independent of pressure", "Proportional to P²"],
    answer: "B",
    explanation: "Boyle's law: PV = constant at constant T and n.",
  },
  {
    chapter: "States of Matter",
    text: "Charles' law relates gas volume directly to:",
    options: ["Pressure at constant T", "Absolute temperature at constant P", "Molar mass at constant P", "Density at constant T"],
    answer: "B",
    explanation: "At constant pressure, V ∝ T (in kelvin).",
  },
  {
    chapter: "Adsorption and Colloids",
    text: "Milk is a naturally occurring colloidal system classified as:",
    options: ["Aerosol", "Emulsion", "Gel", "Solid sol"],
    answer: "B",
    explanation: "Milk consists of liquid fat droplets dispersed in aqueous medium (liquid-in-liquid emulsion).",
  },
  {
    chapter: "Adsorption and Colloids",
    text: "The scattering of a beam of light by colloidal particles is called:",
    options: ["Brownian motion", "Tyndall effect", "Electrophoresis", "Coagulation"],
    answer: "B",
    explanation: "Tyndall effect makes the path of light visible when passing through a colloidal sol.",
  },
  {
    chapter: "Basic Principles of Organic Chemistry",
    text: "Which functional group is characteristic of alcohols?",
    options: ["−CHO", "−OH", "−COOH", "−CO−"],
    answer: "B",
    explanation: "Alcohols contain a hydroxyl (−OH) group attached to a saturated carbon atom.",
  },
  {
    chapter: "Basic Principles of Organic Chemistry",
    text: "What is the IUPAC name of CH₃−CH₂−CHO?",
    options: ["Propanone", "Propanal", "Propanol", "Propanoic acid"],
    answer: "B",
    explanation: "A three-carbon chain with an aldehyde (−CHO) group is named propanal.",
  },
  {
    chapter: "Hydrocarbons",
    text: "What is the general molecular formula of open-chain saturated alkanes?",
    options: ["C_n H_{2n}", "C_n H_{2n+2}", "C_n H_{2n-2}", "C_n H_n"],
    answer: "B",
    explanation: "Acyclic alkanes follow C_n H_{2n+2}.",
  },
  {
    chapter: "Hydrocarbons",
    text: "Which gas is liberated when calcium carbide (CaC₂) reacts with water?",
    options: ["Methane", "Ethene", "Ethyne", "Ethane"],
    answer: "C",
    explanation: "CaC₂ + 2H₂O → Ca(OH)₂ + C₂H₂ (ethyne / acetylene).",
  },
  {
    chapter: "Hydrocarbons",
    text: "Benzene has how many pi (π) electrons delocalized over its six-membered ring?",
    options: ["2", "4", "6", "12"],
    answer: "C",
    explanation: "Three conjugated double bonds contribute 6 π-electrons, satisfying Hückel's 4n+2 rule.",
  },
  {
    chapter: "Adsorption and Colloids",
    text: "Physical adsorption (physisorption) arises primarily due to:",
    options: ["Covalent bonds", "Ionic bonds", "Weak van der Waals forces", "Metallic bonds"],
    answer: "C",
    explanation: "Physisorption involves weak, reversible van der Waals attractions.",
  },
  {
    chapter: "Chemical Bonding",
    text: "How many sigma (σ) and pi (π) bonds are in a nitrogen molecule (N₂)?",
    options: ["1 σ, 1 π", "1 σ, 2 π", "2 σ, 1 π", "3 σ, 0 π"],
    answer: "B",
    explanation: "The triple bond N≡N consists of one σ bond and two π bonds.",
  },
  {
    chapter: "States of Matter",
    text: "Which property explains why falling raindrops are nearly spherical?",
    options: ["Viscosity", "Surface tension", "Vapour pressure", "Osmotic pressure"],
    answer: "B",
    explanation: "Surface tension minimizes surface area for a given volume, forming a sphere.",
  },
  {
    chapter: "Elements of Group 1 and 2",
    text: "Which alkali metal has the smallest atomic radius in Group 1?",
    options: ["Lithium", "Sodium", "Potassium", "Caesium"],
    answer: "A",
    explanation: "Atomic radius increases down a group, so Li (top of Group 1) is smallest.",
  },
];

const c11BasicComputed: McqDraft[] = Array.from({ length: 25 }, (_, i) => {
  const kind = i % 5;
  const k = Math.floor(i / 5);
  if (kind === 0) {
    const moles = 2 + k;
    const mass = moles * 44; // CO2 = 44 g/mol
    return computedMcq(
      "Some Basic Concepts of Chemistry",
      `How many moles of CO₂ (molar mass 44 g/mol) are present in ${mass} g of CO₂?`,
      moles,
      [moles * 2, moles / 2, mass],
      fmt("mol", 1),
      i,
      `Moles = mass / molar mass = ${mass} / 44 = ${moles} mol.`,
    );
  }
  if (kind === 1) {
    const n = 2 + k; // shell
    const cap = 2 * n * n;
    return computedMcq(
      "Structure of Atom",
      `Calculate the maximum number of electrons in shell n = ${n}.`,
      cap,
      [n * n, 2 * n, 4 * n],
      fmt("", 0),
      i,
      `Shell capacity is 2n² = 2 × ${n}² = ${cap}.`,
    );
  }
  if (kind === 2) {
    const p1 = 2 + k; // atm
    const v1 = 6; // L
    const p2 = 3; // atm
    const v2 = (p1 * v1) / p2;
    return computedMcq(
      "States of Matter",
      `At constant T, ${v1} L of gas at ${p1} atm is brought to 3 atm. Find final volume.`,
      v2,
      [(p2 * v1) / p1, p1 * v1, v2 + 3],
      fmt("L", 1),
      i,
      `By Boyle's law P₁V₁ = P₂V₂ ⇒ V₂ = (${p1}×6)/3 = ${v2} L.`,
    );
  }
  if (kind === 3) {
    const cCount = 3 + k; // alkane CnH2n+2
    const hCount = 2 * cCount + 2;
    return computedMcq(
      "Hydrocarbons",
      `How many hydrogen atoms are present in an open-chain alkane with ${cCount} carbon atoms?`,
      hCount,
      [2 * cCount, 2 * cCount - 2, cCount + 2],
      fmt("", 0),
      i,
      `Alkane formula C_n H_{2n+2} gives 2(${cCount}) + 2 = ${hCount} hydrogens.`,
    );
  }
  // Oxidation number of Cr in Cr2O7^2- or Mn in MnO4^- or S in H2SO4 or N in NO3^- or P in PO4^3-
  const oxTargets = [
    { species: "Mn in MnO₄⁻", ans: 7, exp: "Mn + 4(-2) = -1 ⇒ Mn = +7." },
    { species: "Cr in Cr₂O₇²⁻", ans: 6, exp: "2Cr + 7(-2) = -2 ⇒ Cr = +6." },
    { species: "S in SO₃²⁻", ans: 4, exp: "S + 3(-2) = -2 ⇒ S = +4." },
    { species: "N in NO₃⁻", ans: 5, exp: "N + 3(-2) = -1 ⇒ N = +5." },
    { species: "P in PO₄³⁻", ans: 5, exp: "P + 4(-2) = -3 ⇒ P = +5." },
  ];
  const item = oxTargets[k];
  return computedMcq(
    "Redox Reactions",
    `What is the oxidation number of ${item.species}?`,
    item.ans,
    [item.ans - 2, item.ans - 1, item.ans + 1],
    (v) => (v > 0 ? `+${v}` : String(v)),
    i,
    item.exp,
  );
});

// ============================================================================
// MHT-CET CLASS 11 CHEMISTRY — MODERATE (50 Qs)
// ============================================================================
const c11ModerateConceptual: McqDraft[] = [
  {
    chapter: "Some Basic Concepts of Chemistry",
    text: "Which concentration unit is completely independent of temperature?",
    options: ["Molarity", "Normality", "Molality", "Mass-by-volume percent"],
    answer: "C",
    explanation: "Molality depends only on masses of solute and solvent, which do not change with T.",
  },
  {
    chapter: "Structure of Atom",
    text: "Which orbital among 4s, 3p, 3d, and 4p has the highest energy in a multi-electron atom?",
    options: ["4s", "3p", "3d", "4p"],
    answer: "D",
    explanation: "By (n+l) rule: 3p(4), 4s(4), 3d(5), 4p(5 with higher n), so 4p is highest.",
  },
  {
    chapter: "Structure of Atom",
    text: "How many radial nodes are present in a 3p orbital?",
    options: ["0", "1", "2", "3"],
    answer: "B",
    explanation: "Radial nodes = n − l − 1 = 3 − 1 − 1 = 1.",
  },
  {
    chapter: "Chemical Bonding",
    text: "According to Molecular Orbital Theory, the bond order of O₂ molecule is:",
    options: ["1", "1.5", "2", "2.5"],
    answer: "C",
    explanation: "O₂ has 10 bonding and 6 antibonding electrons: BO = (10 − 6)/2 = 2.",
  },
  {
    chapter: "Chemical Bonding",
    text: "Which species is paramagnetic according to Molecular Orbital Theory?",
    options: ["N₂", "CO", "O₂", "F₂"],
    answer: "C",
    explanation: "O₂ has two unpaired electrons in degenerate π*2p orbitals, making it paramagnetic.",
  },
  {
    chapter: "Chemical Bonding",
    text: "Which molecule has zero net dipole moment despite having polar bonds?",
    options: ["NH₃", "H₂O", "BF₃", "SO₂"],
    answer: "C",
    explanation: "BF₃ is symmetric trigonal planar, so its three B–F bond dipoles cancel out.",
  },
  {
    chapter: "Redox Reactions",
    text: "In the reaction Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O, chlorine undergoes:",
    options: ["Oxidation only", "Reduction only", "Disproportionation", "Neutralization only"],
    answer: "C",
    explanation: "Cl₂ (0) is simultaneously oxidized to ClO⁻ (+1) and reduced to Cl⁻ (-1).",
  },
  {
    chapter: "Elements of Group 1 and 2",
    text: "Which alkali metal forms mainly a normal oxide (M₂O) rather than peroxide/superoxide in air?",
    options: ["Lithium", "Sodium", "Potassium", "Caesium"],
    answer: "A",
    explanation: "Small Li⁺ stabilizes the small O²⁻ oxide ion strongly, forming Li₂O.",
  },
  {
    chapter: "Elements of Group 1 and 2",
    text: "Plaster of Paris is chemically:",
    options: ["CaSO₄·2H₂O", "CaSO₄·½H₂O", "CaCO₃", "MgSO₄·7H₂O"],
    answer: "B",
    explanation: "Plaster of Paris is calcium sulphate hemihydrate, CaSO₄·½H₂O.",
  },
  {
    chapter: "Elements of Group 1 and 2",
    text: "Among alkaline earth hydroxides, which is the least soluble in water?",
    options: ["Be(OH)₂", "Mg(OH)₂", "Ca(OH)₂", "Ba(OH)₂"],
    answer: "A",
    explanation: "Hydroxide solubility in Group 2 increases down the group; Be(OH)₂ is least soluble.",
  },
  {
    chapter: "States of Matter",
    text: "Real gases approach ideal gas behaviour most closely at:",
    options: ["High pressure and low temperature", "Low pressure and high temperature", "High pressure and high temperature", "Low pressure and low temperature"],
    answer: "B",
    explanation: "At low P and high T, molecular volume and intermolecular forces become negligible.",
  },
  {
    chapter: "States of Matter",
    text: "In the van der Waals equation (P + an²/V²)(V − nb) = nRT, constant 'a' measures:",
    options: ["Molecular volume", "Intermolecular attraction", "Mean free path", "Molecular speed"],
    answer: "B",
    explanation: "The pressure correction term an²/V² accounts for attractive intermolecular forces.",
  },
  {
    chapter: "Adsorption and Colloids",
    text: "According to Hardy–Schulze rule, which ion best coagulates a negatively charged As₂S₃ sol?",
    options: ["Na⁺", "Mg²⁺", "Al³⁺", "Cl⁻"],
    answer: "C",
    explanation: "Coagulating power increases with the valency of the oppositely charged ion (Al³⁺).",
  },
  {
    chapter: "Adsorption and Colloids",
    text: "In Freundlich adsorption isotherm x/m = kP^(1/n), the value of 1/n generally lies between:",
    options: ["0 and 1", "1 and 2", "-1 and 0", "2 and 5"],
    answer: "A",
    explanation: "For Freundlich isotherm, 0 ≤ 1/n ≤ 1 (typically between 0.1 and 0.5).",
  },
  {
    chapter: "Basic Principles of Organic Chemistry",
    text: "Which carbocation is the most stable?",
    options: ["CH₃⁺", "CH₃CH₂⁺", "(CH₃)₂CH⁺", "(CH₃)₃C⁺"],
    answer: "D",
    explanation: "Tertiary butyl carbocation is stabilized by 9 α-H hyperconjugation and +I effects.",
  },
  {
    chapter: "Basic Principles of Organic Chemistry",
    text: "A nucleophile is a species that:",
    options: ["Accepts an electron pair", "Donates an electron pair to an electron-deficient centre", "Always carries positive charge", "Forms free radicals only"],
    answer: "B",
    explanation: "Nucleophiles are electron-rich Lewis bases that seek positively polarized nuclei.",
  },
  {
    chapter: "Hydrocarbons",
    text: "Addition of HBr to propene in the absence of peroxides follows:",
    options: ["Anti-Markovnikov rule", "Markovnikov rule", "Saytzeff rule", "Hofmann rule"],
    answer: "B",
    explanation: "Electrophilic addition forms the more stable 2° carbocation, yielding 2-bromopropane.",
  },
  {
    chapter: "Hydrocarbons",
    text: "Which catalyst converts alkynes selectively to cis-alkenes with hydrogen?",
    options: ["Na in liquid NH₃", "Lindlar's catalyst", "Raney Ni at 300 °C", "AlCl₃"],
    answer: "B",
    explanation: "Pd/BaSO₄ poisoned with quinoline (Lindlar's catalyst) gives syn addition to cis-alkene.",
  },
  {
    chapter: "Hydrocarbons",
    text: "Ozonolysis of ethene followed by Zn/H₂O workup gives:",
    options: ["Ethanol", "Methanal", "Ethanal", "Methanoic acid"],
    answer: "B",
    explanation: "CH₂=CH₂ cleaves across the double bond to yield two moles of HCHO (methanal).",
  },
  {
    chapter: "Basic Principles of Organic Chemistry",
    text: "Chain isomers differ in:",
    options: ["Functional group", "Arrangement of carbon skeleton", "Position of multiple bond", "Optical rotation"],
    answer: "B",
    explanation: "Chain isomerism arises from branching differences in the carbon chain.",
  },
];

const c11ModerateComputed: McqDraft[] = Array.from({ length: 30 }, (_, i) => {
  const kind = i % 6;
  const k = Math.floor(i / 6); // 0..4
  if (kind === 0) {
    // Molarity = moles / Volume(L)
    const mol = 0.5 + 0.5 * k;
    const volMl = 500;
    const m = mol / 0.5;
    return computedMcq(
      "Some Basic Concepts of Chemistry",
      `Dissolving ${mol} mol NaOH in water gives ${volMl} mL solution. Find its molarity.`,
      m,
      [mol * 0.5, mol / 500, m * 2],
      fmt("M", 1),
      i,
      `M = moles / V(L) = ${mol} / 0.5 = ${m} M.`,
    );
  }
  if (kind === 1) {
    // Equivalent weight or moles of gas at STP (22.4 L/mol)
    const mol = 1 + k * 0.5;
    const vol = mol * 22.4;
    return computedMcq(
      "Some Basic Concepts of Chemistry",
      `What volume does ${mol} mol of an ideal gas occupy at STP (molar volume = 22.4 L)?`,
      vol,
      [22.4 / mol, vol * 2, vol / 2],
      fmt("L", 1),
      i,
      `V = n × 22.4 L = ${mol} × 22.4 = ${vol.toFixed(1)} L.`,
    );
  }
  if (kind === 2) {
    // Orbital count for shell n: n^2, or subshells
    const n = 2 + k;
    const orbitals = n * n;
    return computedMcq(
      "Structure of Atom",
      `How many total atomic orbitals exist in the shell with principal quantum number n = ${n}?`,
      orbitals,
      [2 * n * n, n, 2 * n + 1],
      fmt("", 0),
      i,
      `Total orbitals in shell n = n² = ${n}² = ${orbitals}.`,
    );
  }
  if (kind === 3) {
    // Ideal gas P = nRT/V -> choose clean numbers: R = 0.082, T = 300 K => RT = 24.6; or use ratio P2 = P1 * T2 / T1
    const t1 = 300;
    const p1 = 2 + k;
    const t2 = 450;
    const p2 = (p1 * t2) / t1;
    return computedMcq(
      "States of Matter",
      `A rigid vessel holds gas at ${p1} atm and 300 K. Heated to 450 K, new pressure is:`,
      p2,
      [(p1 * t1) / t2, p1 + 1.5, p2 * 2],
      fmt("atm", 2),
      i,
      `At constant V, P₂ = P₁(T₂/T₁) = ${p1} × (450/300) = ${p2.toFixed(2)} atm.`,
    );
  }
  if (kind === 4) {
    // Sigma bonds in open-chain alkane CnH2n+2 = (n-1) + (2n+2) = 3n + 1
    const n = 2 + k;
    const sigmas = 3 * n + 1;
    return computedMcq(
      "Basic Principles of Organic Chemistry",
      `Count total sigma (σ) bonds in an open-chain alkane molecule with ${n} carbon atoms.`,
      sigmas,
      [2 * n + 2, 3 * n, 3 * n - 1],
      fmt("", 0),
      i,
      `C–C σ bonds = ${n - 1}, C–H σ bonds = ${2 * n + 2}; total = ${sigmas}.`,
    );
  }
  // Degree of unsaturation (DBE) for Cn H_2n-2k -> let's vary H count in C6Hx
  const h = [12, 10, 8, 6, 4][k];
  const dbe = (2 * 6 + 2 - h) / 2;
  return computedMcq(
    "Basic Principles of Organic Chemistry",
    `Calculate the degree of unsaturation (IHD) for a hydrocarbon with formula C₆H_${h}.`,
    dbe,
    [dbe + 1, Math.max(0, dbe - 1), dbe * 2],
    fmt("", 0),
    i,
    `IHD = (2C + 2 − H)/2 = (14 − ${h})/2 = ${dbe}.`,
  );
});

// ============================================================================
// MHT-CET CLASS 11 CHEMISTRY — HARD (50 Qs)
// ============================================================================
const c11HardConceptual: McqDraft[] = [
  {
    chapter: "Chemical Bonding",
    text: "Which species has a bond order of 2.5 and is paramagnetic?",
    options: ["N₂", "NO", "CO", "CN⁻"],
    answer: "B",
    explanation: "NO has 15 electrons (8 bonding, 3 antibonding valence/MO excess → BO = 2.5) and 1 unpaired e⁻.",
  },
  {
    chapter: "Chemical Bonding",
    text: "What is the shape of SF₄ molecule according to VSEPR theory?",
    options: ["Tetrahedral", "Square planar", "See-saw", "Trigonal bipyramidal"],
    answer: "C",
    explanation: "SF₄ has 4 bond pairs and 1 lone pair (sp³d), giving a see-saw geometry.",
  },
  {
    chapter: "Structure of Atom",
    text: "Which set of quantum numbers (n, l, m_l, m_s) is NOT permissible?",
    options: ["(3, 2, -2, +1/2)", "(4, 0, 0, -1/2)", "(3, 3, -1, +1/2)", "(2, 1, 0, -1/2)"],
    answer: "C",
    explanation: "For n = 3, maximum allowed l is n − 1 = 2; l = 3 is invalid.",
  },
  {
    chapter: "Redox Reactions",
    text: "How many moles of electrons are gained by 1 mole of MnO₄⁻ when reduced to Mn²⁺ in acid?",
    options: ["2", "3", "5", "7"],
    answer: "C",
    explanation: "Mn changes oxidation state from +7 in MnO₄⁻ to +2 in Mn²⁺ (5 electrons).",
  },
  {
    chapter: "Elements of Group 1 and 2",
    text: "Which pair of elements exhibits a diagonal relationship in the periodic table?",
    options: ["Li and Na", "Li and Mg", "Na and Mg", "Be and Ca"],
    answer: "B",
    explanation: "Li (Group 1, Period 2) and Mg (Group 2, Period 3) share similar charge/radius ratios.",
  },
  {
    chapter: "Elements of Group 1 and 2",
    text: "Which alkali metal ion has the lowest ionic mobility in dilute aqueous solution?",
    options: ["Li⁺", "Na⁺", "K⁺", "Cs⁺"],
    answer: "A",
    explanation: "Li⁺ has the highest charge density and heaviest hydration shell, giving lowest mobility.",
  },
  {
    chapter: "States of Matter",
    text: "Ratio of rms speed, average speed, and most probable speed (v_rms : v_avg : v_mp) is:",
    options: ["1 : 1.128 : 1.225", "1.225 : 1.128 : 1", "1 : 2 : 3", "√2 : √3 : 1"],
    answer: "B",
    explanation: "v_rms = √(3RT/M), v_avg = √(8RT/πM), v_mp = √(2RT/M) → 1.225 : 1.128 : 1.",
  },
  {
    chapter: "Adsorption and Colloids",
    text: "At high pressure, Freundlich adsorption isotherm x/m becomes:",
    options: ["Proportional to P", "Proportional to P²", "Independent of P (saturation)", "Zero"],
    answer: "C",
    explanation: "At saturation high pressure, 1/n → 0, so x/m = kP⁰ = constant.",
  },
  {
    chapter: "Basic Principles of Organic Chemistry",
    text: "Which free radical is the most stable among the following?",
    options: ["CH₃•", "CH₃CH₂•", "(CH₃)₂CH•", "C₆H₅CH₂•"],
    answer: "D",
    explanation: "Benzyl radical C₆H₅CH₂• is extensively resonance-stabilized over the aromatic ring.",
  },
  {
    chapter: "Basic Principles of Organic Chemistry",
    text: "In Lassaigne's test for nitrogen, the Prussian blue colour is due to:",
    options: ["Na₄[Fe(CN)₆]", "Fe₄[Fe(CN)₆]₃", "Fe(SCN)₃", "Na₂[Fe(CN)₅NO]"],
    answer: "B",
    explanation: "Ferric ferrocyanide, Fe₄[Fe(CN)₆]₃, produces the characteristic Prussian blue precipitate.",
  },
  {
    chapter: "Hydrocarbons",
    text: "Which reagent distinguishes terminal alkynes (e.g. propyne) from internal alkynes (2-butyne)?",
    options: ["Br₂ in CCl₄", "Ammoniacal AgNO₃ (Tollens' reagent)", "H₂ / Ni", "O₃ / Zn-H₂O"],
    answer: "B",
    explanation: "Terminal alkynes have an acidic ≡C–H proton and form a white silver acetylide precipitate.",
  },
  {
    chapter: "Hydrocarbons",
    text: "Anti-Markovnikov addition of HBr to propene in presence of benzoyl peroxide proceeds via:",
    options: ["Carbocation intermediate", "Carbanion intermediate", "Free radical mechanism", "Cyclic bromonium ion"],
    answer: "C",
    explanation: "Peroxide effect (Kharasch effect) occurs by a free-radical chain mechanism (only for HBr).",
  },
  {
    chapter: "Hydrocarbons",
    text: "Which species is aromatic according to Hückel's (4n + 2) π-electron rule?",
    options: ["Cyclobutadiene", "Cyclopentadienyl anion", "Cyclooctatetraene", "Cyclopropenyl anion"],
    answer: "B",
    explanation: "Cyclopentadienyl anion is planar, cyclic, conjugated, and has 6 π-electrons (n = 1).",
  },
  {
    chapter: "Chemical Bonding",
    text: "Which pair has identical molecular shape and hybridization on the central atom?",
    options: ["SF₄ and CH₄", "CO₂ and BeCl₂", "NH₃ and BF₃", "H₂O and CO₂"],
    answer: "B",
    explanation: "Both CO₂ and BeCl₂ are sp hybridized and linear (180°).",
  },
  {
    chapter: "Some Basic Concepts of Chemistry",
    text: "Which quantity changes when a solution is diluted with pure solvent at constant temperature?",
    options: ["Moles of solute", "Molarity", "Molar mass of solute", "Mass of solute"],
    answer: "B",
    explanation: "Dilution increases solution volume while solute moles stay constant, lowering molarity.",
  },
];

const c11HardComputed: McqDraft[] = Array.from({ length: 35 }, (_, i) => {
  const kind = i % 7;
  const k = Math.floor(i / 7); // 0..4
  if (kind === 0) {
    // Limiting reagent: N2 + 3H2 -> 2NH3. Say 1 mol N2 with (2 + k*0.5)? Wait keep clean integer moles:
    // A + 2B -> C: nA mol A + nB mol B -> max C = min(nA, nB/2)
    const nA = 3 + k;
    const nB = 4 + k; // nB/2 = 2 + 0.5k < nA
    const prod = nB / 2;
    return computedMcq(
      "Some Basic Concepts of Chemistry",
      `For A + 2B → C, ${nA} mol of A reacts with ${nB} mol of B. Maximum moles of C formed:`,
      prod,
      [nA, nB, nA + nB],
      fmt("mol", 1),
      i,
      `B requires 1:2 ratio; ${nB}/2 = ${prod} < ${nA}, so B is limiting and yields ${prod} mol C.`,
    );
  }
  if (kind === 1) {
    // Graham's law: r1/r2 = sqrt(M2/M1) -> CH4 (16) vs gas M2 = 64 -> r1/r2 = 2; vary M1: He(4), CH4(16), O2(32), SO2(64)
    const pairs = [
      { g1: "He (M=4)", g2: "CH₄ (M=16)", ratio: 2 },
      { g1: "H₂ (M=2)", g2: "O₂ (M=32)", ratio: 4 },
      { g1: "He (M=4)", g2: "SO₂ (M=64)", ratio: 4 },
      { g1: "CH₄ (M=16)", g2: "SO₂ (M=64)", ratio: 2 },
      { g1: "H₂ (M=2)", g2: "He (M=4)", ratio: 1.41 },
    ];
    const p = pairs[k];
    return computedMcq(
      "States of Matter",
      `By Graham's law at same T and P, find ratio of effusion rates r(${p.g1}) / r(${p.g2}).`,
      p.ratio,
      [1 / p.ratio, p.ratio * p.ratio, p.ratio * 2],
      fmt("", 2),
      i,
      `r₁/r₂ = √(M₂/M₁) = ${p.ratio}.`,
    );
  }
  if (kind === 2) {
    // Empirical formula percentage: %C and %H -> e.g. CH2O, C2H4O, etc. Better: %mass of element in compound!
    // Mass % of C in CH4 (12/16=75%), C2H6 (24/30=80%), C2H4 (24/28=85.7%), C2H2 (24/26=92.3%), C3H8 (36/44=81.8%)
    const hydrocarbons = [
      { f: "CH₄", pct: 75.0 },
      { f: "C₂H₆", pct: 80.0 },
      { f: "C₂H₄", pct: 85.7 },
      { f: "C₂H₂", pct: 92.3 },
      { f: "C₃H₈", pct: 81.8 },
    ];
    const hc = hydrocarbons[k];
    return computedMcq(
      "Some Basic Concepts of Chemistry",
      `Calculate the percentage by mass of carbon in ${hc.f} (C = 12, H = 1).`,
      hc.pct,
      [100 - hc.pct, hc.pct / 2, 50],
      fmt("%", 1),
      i,
      `Mass % C = (mass of C / molar mass of ${hc.f}) × 100 = ${hc.pct.toFixed(1)}%.`,
    );
  }
  if (kind === 3) {
    // Mole fraction in binary mixture: n1 moles A, n2 moles B -> xA = n1 / (n1 + n2)
    const n1 = 1 + k;
    const n2 = 4 - (k % 3);
    const xA = n1 / (n1 + n2);
    return computedMcq(
      "States of Matter",
      `A gas mixture contains ${n1} mol N₂ and ${n2} mol O₂. Find the mole fraction of N₂.`,
      xA,
      [n2 / (n1 + n2), n1 / n2, 1 / n1],
      fmt("", 2),
      i,
      `x(N₂) = ${n1} / (${n1} + ${n2}) = ${xA.toFixed(2)}.`,
    );
  }
  if (kind === 4) {
    // de Broglie or Bohr energy E_n = -13.6 / n^2 for H atom -> ionization energy from n = k+1
    const n = k + 1; // 1..5
    const ie = 13.6 / (n * n);
    return computedMcq(
      "Structure of Atom",
      `What is the energy required to remove the electron from n = ${n} state of a hydrogen atom?`,
      ie,
      [13.6 / n, 13.6 * n, ie * 2],
      fmt("eV", 2),
      i,
      `Binding energy at level n is 13.6/n² = 13.6/${n * n} = ${ie.toFixed(2)} eV.`,
    );
  }
  if (kind === 5) {
    // Equivalent mass / n-factor in redox: KMnO4 (M=158) in acid (n=5) -> 31.6; K2Cr2O7 (M=294, n=6) -> 49; etc.
    const redoxCases = [
      { label: "KMnO₄ (M=158) in acidic medium (→ Mn²⁺)", ans: 31.6, exp: "n-factor = 5, so Eq. wt = 158/5 = 31.6." },
      { label: "KMnO₄ (M=158) in neutral medium (→ MnO₂)", ans: 52.7, exp: "n-factor = 3, so Eq. wt = 158/3 = 52.7." },
      { label: "K₂Cr₂O₇ (M=294) in acidic medium (→ Cr³⁺)", ans: 49.0, exp: "n-factor = 6, so Eq. wt = 294/6 = 49.0." },
      { label: "H₂C₂O₄ (M=90) oxidized to CO₂", ans: 45.0, exp: "n-factor = 2, so Eq. wt = 90/2 = 45.0." },
      { label: "FeSO₄ (M=152) oxidized to Fe³⁺", ans: 152.0, exp: "n-factor = 1, so Eq. wt = 152/1 = 152.0." },
    ];
    const rc = redoxCases[k];
    return computedMcq(
      "Redox Reactions",
      `Find the equivalent weight of ${rc.label}.`,
      rc.ans,
      [rc.ans * 2, rc.ans / 2, rc.ans + 20],
      fmt("", 1),
      i,
      rc.exp,
    );
  }
  // Hybridized orbitals / lone pairs on central atom
  const lpCases = [
    { mol: "NH₃", ans: 1, exp: "N has 5 valence e⁻; 3 form N–H bonds, leaving 1 lone pair." },
    { mol: "H₂O", ans: 2, exp: "O has 6 valence e⁻; 2 form O–H bonds, leaving 2 lone pairs." },
    { mol: "XeF₄", ans: 2, exp: "Xe has 8 valence e⁻; 4 form Xe–F bonds, leaving 2 lone pairs." },
    { mol: "XeF₂", ans: 3, exp: "Xe has 8 valence e⁻; 2 form Xe–F bonds, leaving 3 lone pairs." },
    { mol: "ClF₃", ans: 2, exp: "Cl has 7 valence e⁻; 3 form Cl–F bonds, leaving 2 lone pairs." },
  ];
  const lc = lpCases[k];
  return computedMcq(
    "Chemical Bonding",
    `How many lone pairs of electrons are present on the central atom of ${lc.mol}?`,
    lc.ans,
    [0, lc.ans === 1 ? 2 : 1, lc.ans + 2],
    fmt("", 0),
    i,
    lc.exp,
  );
});

// ============================================================================
// MHT-CET CLASS 12 CHEMISTRY — BASIC (50 Qs)
// Official Class 12 chapters: Solid State, Solutions, Ionic Equilibria,
// Chemical Thermodynamics, Electrochemistry, Chemical Kinetics,
// Elements of Groups 16 17 and 18, Transition and Inner Transition Elements,
// Coordination Compounds, Halogen Derivatives, Alcohols Phenols and Ethers,
// Aldehydes Ketones and Carboxylic Acids, Amines, Biomolecules,
// Introduction to Polymer Chemistry, Green Chemistry and Nanochemistry
// ============================================================================
const c12BasicConceptual: McqDraft[] = [
  {
    chapter: "Solid State",
    text: "Which type of crystal defect lowers the overall density of an ionic solid?",
    options: ["Frenkel defect", "Schottky defect", "Interstitial defect", "Metal excess defect"],
    answer: "B",
    explanation: "Schottky defect creates equal cation and anion vacancies, decreasing crystal density.",
  },
  {
    chapter: "Solid State",
    text: "How many atoms belong to one unit cell of a body-centred cubic (BCC) lattice?",
    options: ["1", "2", "4", "6"],
    answer: "B",
    explanation: "BCC has 8 corner atoms (8 × 1/8 = 1) plus 1 body-centre atom = 2 atoms.",
  },
  {
    chapter: "Solutions",
    text: "Which of the following is NOT a colligative property?",
    options: ["Boiling point elevation", "Freezing point depression", "Osmotic pressure", "Refractive index"],
    answer: "D",
    explanation: "Colligative properties depend only on solute particle number; refractive index does not.",
  },
  {
    chapter: "Ionic Equilibria",
    text: "According to Brønsted–Lowry concept, an acid is a species that:",
    options: ["Accepts a proton", "Donates a proton", "Donates an electron pair", "Produces OH⁻ only"],
    answer: "B",
    explanation: "A Brønsted–Lowry acid is a proton (H⁺) donor.",
  },
  {
    chapter: "Chemical Thermodynamics",
    text: "For a process to be spontaneous at constant temperature and pressure, ΔG must be:",
    options: ["Positive", "Negative", "Zero", "Infinite"],
    answer: "B",
    explanation: "At constant T and P, ΔG < 0 indicates a spontaneous process.",
  },
  {
    chapter: "Electrochemistry",
    text: "In an electrochemical (galvanic) cell, reduction always takes place at the:",
    options: ["Anode", "Cathode", "Salt bridge", "External wire"],
    answer: "B",
    explanation: "By universal definition, reduction occurs at the cathode and oxidation at the anode.",
  },
  {
    chapter: "Chemical Kinetics",
    text: "What is the SI unit of rate of a chemical reaction?",
    options: ["mol L⁻¹ s⁻¹", "s⁻¹", "L mol⁻¹ s⁻¹", "mol s"],
    answer: "A",
    explanation: "Reaction rate is change in molar concentration per unit time (mol·L⁻¹·s⁻¹).",
  },
  {
    chapter: "Elements of Groups 16, 17 and 18",
    text: "Which halogen is liquid at room temperature and atmospheric pressure?",
    options: ["Fluorine", "Chlorine", "Bromine", "Iodine"],
    answer: "C",
    explanation: "F₂ and Cl₂ are gases, Br₂ is a reddish-brown liquid, and I₂ is a solid at 25 °C.",
  },
  {
    chapter: "Elements of Groups 16, 17 and 18",
    text: "Which noble gas is the most abundant in Earth's dry atmosphere?",
    options: ["Helium", "Neon", "Argon", "Xenon"],
    answer: "C",
    explanation: "Argon makes up ~0.93% of dry air, making it the most abundant noble gas.",
  },
  {
    chapter: "Transition and Inner Transition Elements",
    text: "Why do transition metals commonly exhibit variable oxidation states?",
    options: ["Small atomic size only", "Comparable energies of (n−1)d and ns orbitals", "Absence of d-electrons", "High electronegativity"],
    answer: "B",
    explanation: "Small energy gap between (n−1)d and ns subshells allows both to participate in bonding.",
  },
  {
    chapter: "Coordination Compounds",
    text: "What is the coordination number of platinum in [Pt(NH₃)₂Cl₂]?",
    options: ["2", "4", "6", "0"],
    answer: "B",
    explanation: "Two monodentate NH₃ and two Cl⁻ ligands form 4 coordinate bonds to Pt.",
  },
  {
    chapter: "Halogen Derivatives",
    text: "Which reagent is used in the Finkelstein reaction to prepare alkyl iodides?",
    options: ["AgF", "NaI in dry acetone", "SOCl₂", "PCl₅"],
    answer: "B",
    explanation: "Halogen exchange R–X + NaI → R–I + NaX precipitates NaCl/NaBr in dry acetone.",
  },
  {
    chapter: "Alcohols, Phenols and Ethers",
    text: "Which alcohol gives immediate turbidity with Lucas reagent (conc. HCl + anhydrous ZnCl₂)?",
    options: ["Primary alcohol", "Secondary alcohol", "Tertiary alcohol", "Methanol"],
    answer: "C",
    explanation: "Tertiary alcohols form stable 3° carbocations instantly, producing immediate turbidity.",
  },
  {
    chapter: "Aldehydes, Ketones and Carboxylic Acids",
    text: "Which test distinguishes aldehydes from ketones by forming a silver mirror?",
    options: ["Lucas test", "Tollens' test", "Carbylamine test", "Iodoform test"],
    answer: "B",
    explanation: "Aldehydes reduce ammoniacal AgNO₃ (Tollens' reagent) to metallic silver; ketones do not.",
  },
  {
    chapter: "Amines",
    text: "Which class of amines gives a positive carbylamine (isocyanide) test?",
    options: ["Primary amines only", "Secondary amines only", "Tertiary amines only", "Quaternary ammonium salts"],
    answer: "A",
    explanation: "Only 1° aliphatic or aromatic amines react with CHCl₃/alc. KOH to form foul-smelling isocyanides.",
  },
  {
    chapter: "Biomolecules",
    text: "Which linkage joins consecutive α-amino acids in a protein chain?",
    options: ["Glycosidic linkage", "Peptide linkage (−CONH−)", "Phosphodiester linkage", "Ester linkage"],
    answer: "B",
    explanation: "Condensation between −NH₂ and −COOH forms an amide/peptide bond.",
  },
  {
    chapter: "Biomolecules",
    text: "Which nitrogenous base is found in RNA but NOT in DNA?",
    options: ["Adenine", "Guanine", "Cytosine", "Uracil"],
    answer: "D",
    explanation: "RNA contains uracil (U) in place of thymine (T) found in DNA.",
  },
  {
    chapter: "Introduction to Polymer Chemistry",
    text: "Which monomer undergoes addition polymerization to form Teflon (PTFE)?",
    options: ["Vinyl chloride", "Tetrafluoroethene", "Styrene", "Ethene"],
    answer: "B",
    explanation: "Tetrafluoroethene (CF₂=CF₂) polymerizes to polytetrafluoroethylene (Teflon).",
  },
  {
    chapter: "Introduction to Polymer Chemistry",
    text: "Bakelite is a cross-linked polymer obtained from phenol and:",
    options: ["Acetaldehyde", "Formaldehyde", "Acetone", "Ethylene glycol"],
    answer: "B",
    explanation: "Condensation of phenol and formaldehyde yields thermosetting Bakelite.",
  },
  {
    chapter: "Green Chemistry and Nanochemistry",
    text: "One nanometre (1 nm) is equal to:",
    options: ["10⁻⁶ m", "10⁻⁹ m", "10⁻¹⁰ m", "10⁻¹² m"],
    answer: "B",
    explanation: "Nanoscale materials have dimensions between 1 and 100 nm (1 nm = 10⁻⁹ m).",
  },
  {
    chapter: "Green Chemistry and Nanochemistry",
    text: "Which metric in green chemistry measures percentage of reactant mass converted into desired product?",
    options: ["Octane number", "Atom economy", "Turnover number", "pH"],
    answer: "B",
    explanation: "Atom economy = (formula weight of desired product / sum of reactants) × 100%.",
  },
  {
    chapter: "Chemical Kinetics",
    text: "How does a positive catalyst increase the rate of a chemical reaction?",
    options: ["Increases ΔH", "Lowers activation energy E_a", "Shifts equilibrium constant K", "Increases ΔG"],
    answer: "B",
    explanation: "A catalyst provides an alternative pathway with lower activation energy.",
  },
  {
    chapter: "Solutions",
    text: "Which gas law explains why carbonated drinks fizz when opened?",
    options: ["Raoult's law", "Henry's law", "Dalton's law", "Faraday's law"],
    answer: "B",
    explanation: "Henry's law: gas solubility decreases when CO₂ partial pressure above the liquid drops.",
  },
  {
    chapter: "Alcohols, Phenols and Ethers",
    text: "Williamson's synthesis is used primarily to prepare:",
    options: ["Alkanes", "Ethers", "Carboxylic acids", "Ketones"],
    answer: "B",
    explanation: "Reaction of sodium alkoxide with an alkyl halide (R–ONa + R'–X) produces ethers.",
  },
  {
    chapter: "Halogen Derivatives",
    text: "DDT and Freons are examples of:",
    options: ["Polyhalogen compounds", "Monohaloalkanes", "Carbohydrates", "Polypeptides"],
    answer: "A",
    explanation: "Both DDT and CFCs (Freons) contain multiple halogen atoms per molecule.",
  },
];

const c12BasicComputed: McqDraft[] = Array.from({ length: 25 }, (_, i) => {
  const kind = i % 5;
  const k = Math.floor(i / 5);
  if (kind === 0) {
    // pH = -log10[H+] for 10^-n M HCl
    const ph = 1 + k;
    return computedMcq(
      "Ionic Equilibria",
      `Calculate the pH of an aqueous 10⁻${ph} M HCl solution at 298 K.`,
      ph,
      [14 - ph, ph * 2, ph + 7],
      fmt("", 0),
      i,
      `HCl is a strong monoprotic acid: [H⁺] = 10⁻${ph} M ⇒ pH = −log₁₀(10⁻${ph}) = ${ph}.`,
    );
  }
  if (kind === 1) {
    // First-order t1/2 = 0.693 / k -> pick k so clean
    const kVal = [0.693, 0.3465, 0.231, 0.1386, 0.0693][k];
    const tHalf = 0.693 / kVal;
    return computedMcq(
      "Chemical Kinetics",
      `A first-order reaction has rate constant k = ${kVal} s⁻¹. Find its half-life.`,
      tHalf,
      [1 / kVal, tHalf * 2, tHalf / 2],
      fmt("s", 1),
      i,
      `t₁/₂ = 0.693 / k = 0.693 / ${kVal} = ${tHalf.toFixed(1)} s.`,
    );
  }
  if (kind === 2) {
    // E°cell = E°cathode - E°anode
    const ec = [0.80, 0.34, 1.36, 0.77, 1.51][k];
    const ea = [-0.76, -0.76, -0.25, -0.44, -0.13][k];
    const eCell = ec - ea;
    return computedMcq(
      "Electrochemistry",
      `Given E°_cathode = +${ec.toFixed(2)} V and E°_anode = ${ea.toFixed(2)} V, find E°_cell.`,
      eCell,
      [ec + ea, ea - ec, eCell / 2],
      fmt("V", 2),
      i,
      `E°_cell = E°_cathode − E°_anode = ${ec.toFixed(2)} − (${ea.toFixed(2)}) = ${eCell.toFixed(2)} V.`,
    );
  }
  if (kind === 3) {
    // Crystal atoms in FCC (4), BCC (2), SC (1) or packing efficiency
    const lattices = [
      { name: "simple cubic", ans: 52.4 },
      { name: "body-centred cubic (BCC)", ans: 68.0 },
      { name: "face-centred cubic (FCC)", ans: 74.0 },
      { name: "hexagonal close-packed (HCP)", ans: 74.0 },
      { name: "diamond cubic", ans: 34.0 },
    ];
    // avoid duplicate 74.0 -> replace index 3 with coordination number of BCC=8!
    const items = [
      { q: "What is the packing efficiency (%) of a simple cubic unit cell?", ans: 52.4, unit: "%", exp: "Simple cubic packing efficiency = (π/6)×100 ≈ 52.4%." },
      { q: "What is the packing efficiency (%) of a body-centred cubic (BCC) unit cell?", ans: 68.0, unit: "%", exp: "BCC packing efficiency = (√3 π/8)×100 ≈ 68.0%." },
      { q: "What is the packing efficiency (%) of a face-centred cubic (FCC) unit cell?", ans: 74.0, unit: "%", exp: "FCC packing efficiency = (π/(3√2))×100 ≈ 74.0%." },
      { q: "How many atoms are present per unit cell in a face-centred cubic (FCC) crystal?", ans: 4, unit: "", exp: "8 corners (1) + 6 faces (3) = 4 atoms per FCC unit cell." },
      { q: "What is the coordination number of each sphere in a BCC crystal lattice?", ans: 8, unit: "", exp: "The body-centre atom touches all 8 corner atoms, so CN = 8." },
    ];
    const it = items[k];
    return computedMcq(
      "Solid State",
      it.q,
      it.ans,
      it.unit ? [40.0, 60.0, 82.0] : [2, 6, 12],
      fmt(it.unit, 1),
      i,
      it.exp,
    );
  }
  // ΔU = q + w (IUPAC convention)
  const q = 200 + 50 * k;
  const w = -(50 + 20 * k); // work done BY system => negative in IUPAC
  const dU = q + w;
  return computedMcq(
    "Chemical Thermodynamics",
    `A system absorbs ${q} J heat and does ${-w} J work on surroundings. Change in internal energy ΔU:`,
    dU,
    [q - w, -dU, -w],
    fmt("J", 0),
    i,
    `By IUPAC first law, ΔU = q + w = ${q} + (${w}) = ${dU} J.`,
  );
});

// ============================================================================
// MHT-CET CLASS 12 CHEMISTRY — MODERATE (50 Qs)
// ============================================================================
const c12ModerateConceptual: McqDraft[] = [
  {
    chapter: "Solutions",
    text: "Which aqueous solution has the highest boiling point (assuming complete dissociation)?",
    options: ["0.1 M glucose", "0.1 M NaCl", "0.1 M BaCl₂", "0.1 M Al₂(SO₄)₃"],
    answer: "D",
    explanation: "Al₂(SO₄)₃ gives i = 5 ions per formula unit, producing the largest ΔT_b.",
  },
  {
    chapter: "Solutions",
    text: "A solution that obeys Raoult's law over the entire range of concentration has:",
    options: ["ΔH_mix > 0", "ΔV_mix < 0", "ΔH_mix = 0 and ΔV_mix = 0", "Positive azeotrope"],
    answer: "C",
    explanation: "Ideal solutions have equal A-A, B-B, A-B interactions, so ΔH_mix = 0 and ΔV_mix = 0.",
  },
  {
    chapter: "Ionic Equilibria",
    text: "An acidic buffer solution can be prepared by mixing aqueous solutions of:",
    options: ["HCl and NaCl", "CH₃COOH and CH₃COONa", "NH₄OH and NaOH", "NaOH and NaCl"],
    answer: "B",
    explanation: "An acidic buffer combines a weak acid (CH₃COOH) and its salt with a strong base.",
  },
  {
    chapter: "Electrochemistry",
    text: "On diluting an aqueous weak electrolyte solution, its molar conductivity Λ_m:",
    options: ["Decreases sharply", "Increases sharply due to higher degree of ionization", "Remains constant", "Becomes zero"],
    answer: "B",
    explanation: "By Ostwald's dilution law, dilution increases dissociation α, raising Λ_m steeply.",
  },
  {
    chapter: "Chemical Kinetics",
    text: "What is the unit of rate constant k for a second-order reaction?",
    options: ["s⁻¹", "mol L⁻¹ s⁻¹", "L mol⁻¹ s⁻¹", "L² mol⁻² s⁻¹"],
    answer: "C",
    explanation: "For rate = k[A]², units of k are (mol·L⁻¹·s⁻¹)/(mol·L⁻¹)² = L·mol⁻¹·s⁻¹.",
  },
  {
    chapter: "Elements of Groups 16, 17 and 18",
    text: "Which hydride of Group 16 has the highest boiling point due to strong hydrogen bonding?",
    options: ["H₂O", "H₂S", "H₂Se", "H₂Te"],
    answer: "A",
    explanation: "Extensive intermolecular H-bonding gives H₂O an anomalously high boiling point (373 K).",
  },
  {
    chapter: "Elements of Groups 16, 17 and 18",
    text: "Which oxoacid of chlorine is the strongest acid in aqueous solution?",
    options: ["HClO", "HClO₂", "HClO₃", "HClO₄"],
    answer: "D",
    explanation: "Acid strength rises with Cl oxidation state (+7 in HClO₄) and resonance stabilization of ClO₄⁻.",
  },
  {
    chapter: "Transition and Inner Transition Elements",
    text: "Lanthanoid contraction occurs mainly because of:",
    options: ["Strong shielding by 4f electrons", "Poor shielding by 4f electrons", "Increase in principal shell", "Loss of d-electrons"],
    answer: "B",
    explanation: "Diffuse 4f orbitals shield nuclear charge poorly, pulling outer shells closer across the series.",
  },
  {
    chapter: "Coordination Compounds",
    text: "Which isomerism is shown by the pair [Co(NH₃)₅Br]SO₄ and [Co(NH₃)₅SO₄]Br?",
    options: ["Linkage isomerism", "Ionization isomerism", "Hydrate isomerism", "Optical isomerism"],
    answer: "B",
    explanation: "They exchange counter-ion and ligand, yielding different ions in aqueous solution.",
  },
  {
    chapter: "Halogen Derivatives",
    text: "SN2 substitution at a chiral carbon proceeds with:",
    options: ["Retention of configuration", "Inversion of configuration (Walden inversion)", "Complete racemization", "Carbocation rearrangement"],
    answer: "B",
    explanation: "Backside nucleophilic attack in a single concerted step inverts stereochemistry.",
  },
  {
    chapter: "Halogen Derivatives",
    text: "Which alkyl halide reacts fastest by SN1 mechanism?",
    options: ["CH₃Cl", "CH₃CH₂Cl", "(CH₃)₂CHCl", "(CH₃)₃CBr"],
    answer: "D",
    explanation: "SN1 rate depends on carbocation stability (3° > 2° > 1°) and better leaving group (Br⁻).",
  },
  {
    chapter: "Alcohols, Phenols and Ethers",
    text: "Phenol reacts with bromine water at room temperature to form a white precipitate of:",
    options: ["2-Bromophenol", "4-Bromophenol", "2,4,6-Tribromophenol", "Bromobenzene"],
    answer: "C",
    explanation: "In polar water, phenoxide formation strongly activates ortho/para positions to trisubstitution.",
  },
  {
    chapter: "Alcohols, Phenols and Ethers",
    text: "In Kolbe's reaction, sodium phenoxide reacts with CO₂ followed by acidification to give:",
    options: ["Salicylaldehyde", "Salicylic acid", "Benzoic acid", "Phthalic acid"],
    answer: "B",
    explanation: "Electrophilic carboxylation at the ortho position yields 2-hydroxybenzoic (salicylic) acid.",
  },
  {
    chapter: "Aldehydes, Ketones and Carboxylic Acids",
    text: "Which compound undergoes Cannizzaro reaction when treated with concentrated NaOH?",
    options: ["Ethanal", "Propanal", "Benzaldehyde", "Acetone"],
    answer: "C",
    explanation: "Aldehydes lacking α-hydrogens (like HCHO, C₆H₅CHO) undergo Cannizzaro disproportionation.",
  },
  {
    chapter: "Aldehydes, Ketones and Carboxylic Acids",
    text: "Clemmensen reduction converts a carbonyl (>C=O) group to >CH₂ using:",
    options: ["NH₂NH₂ / KOH", "Zn-Hg / conc. HCl", "LiAlH₄", "NaBH₄"],
    answer: "B",
    explanation: "Zinc amalgam with concentrated HCl reduces aldehydes/ketones to alkanes.",
  },
  {
    chapter: "Amines",
    text: "In the Hoffmann bromamide degradation, an amide RCONH₂ with Br₂/KOH yields an amine with:",
    options: ["One more carbon", "Same number of carbons", "One fewer carbon", "Two fewer carbons"],
    answer: "C",
    explanation: "The carbonyl carbon is eliminated as carbonate, producing RNH₂ (one carbon less).",
  },
  {
    chapter: "Amines",
    text: "Gabriel phthalimide synthesis is exclusively suited for preparing:",
    options: ["Aromatic primary amines", "Aliphatic primary amines", "Secondary amines", "Tertiary amines"],
    answer: "B",
    explanation: "Phthalimide anion performs SN2 on primary alkyl halides; aryl halides do not undergo SN2.",
  },
  {
    chapter: "Biomolecules",
    text: "Sucrose on acid hydrolysis gives an equimolar mixture of:",
    options: ["Glucose and galactose", "Glucose and fructose", "Two molecules of glucose", "Fructose and mannose"],
    answer: "B",
    explanation: "Sucrose is a non-reducing disaccharide composed of α-D-glucose and β-D-fructose.",
  },
  {
    chapter: "Introduction to Polymer Chemistry",
    text: "Nylon-6,6 is synthesized by condensation polymerization of hexamethylenediamine and:",
    options: ["Terephthalic acid", "Adipic acid", "Caprolactam", "Sebacic acid"],
    answer: "B",
    explanation: "6-carbon diamine + 6-carbon adipic acid gives polyamide Nylon-6,6.",
  },
  {
    chapter: "Green Chemistry and Nanochemistry",
    text: "Which technique uses electron beams to image surface topography of nanoparticles at atomic scale?",
    options: ["UV-Vis spectroscopy", "Scanning Electron Microscopy (SEM)", "Paper chromatography", "Conductometry"],
    answer: "B",
    explanation: "SEM/TEM characterize nanoscale morphology and particle sizes directly.",
  },
];

const c12ModerateComputed: McqDraft[] = Array.from({ length: 30 }, (_, i) => {
  const kind = i % 6;
  const k = Math.floor(i / 6); // 0..4
  if (kind === 0) {
    // Boiling point elevation: dTb = i * Kb * m; Kb = 0.52 K kg/mol
    const m = 1 + 0.5 * k;
    const dTb = 2 * 0.52 * m; // NaCl i = 2
    return computedMcq(
      "Solutions",
      `Calculate boiling point elevation ΔT_b for ${m} molal aqueous NaCl (i=2, K_b=0.52 K·kg/mol).`,
      dTb,
      [0.52 * m, dTb * 2, dTb / 4],
      fmt("K", 2),
      i,
      `ΔT_b = i·K_b·m = 2 × 0.52 × ${m} = ${dTb.toFixed(2)} K.`,
    );
  }
  if (kind === 1) {
    // Spin-only magnetic moment mu = sqrt(n(n+2)) BM
    const n = 1 + k; // 1..5
    const mu = Math.sqrt(n * (n + 2));
    return computedMcq(
      "Transition and Inner Transition Elements",
      `Find spin-only magnetic moment of a transition metal ion having ${n} unpaired electron(s).`,
      mu,
      [n, n + 1, Math.sqrt(n)],
      fmt("BM", 2),
      i,
      `μ = √(n(n+2)) = √(${n}×${n + 2}) = ${mu.toFixed(2)} BM.`,
    );
  }
  if (kind === 2) {
    // Faraday electrolysis: mass of Ag (108 g/mol, n=1) deposited by Q = 9650 * (k+1) C
    const mult = k + 1;
    const q = 9650 * mult;
    const mass = 108 * (q / 96500);
    return computedMcq(
      "Electrochemistry",
      `What mass of Ag (M = 108 g/mol) deposits when ${q} C passes through AgNO₃ (F = 96500 C)?`,
      mass,
      [mass * 2, mass / 2, 108 / mult],
      fmt("g", 1),
      i,
      `n(e⁻) = ${q}/96500 = ${(q / 96500).toFixed(1)} mol ⇒ mass = ${(q / 96500).toFixed(1)}×108 = ${mass.toFixed(1)} g.`,
    );
  }
  if (kind === 3) {
    // First order: time for 75% (2*t1/2), 87.5% (3*t1/2), 93.75% (4*t1/2), 96.875% (5*t1/2), 50% (t1/2)
    const pctCases = [
      { pct: "75%", nHalf: 2 },
      { pct: "87.5%", nHalf: 3 },
      { pct: "93.75%", nHalf: 4 },
      { pct: "96.875%", nHalf: 5 },
      { pct: "99.9%", nHalf: 10 },
    ];
    const pc = pctCases[k];
    const tHalf = 10;
    const ans = pc.nHalf * tHalf;
    return computedMcq(
      "Chemical Kinetics",
      `A first-order reaction has half-life 10 min. Time needed for ${pc.pct} completion is about:`,
      ans,
      [ans / 2, ans + 15, ans * 2],
      fmt("min", 0),
      i,
      `${pc.pct} completion corresponds to ~${pc.nHalf} half-lives = ${pc.nHalf} × 10 = ${ans} min.`,
    );
  }
  if (kind === 4) {
    // pH + pOH = 14 -> given pOH = 2..6, find pH
    const poh = 2 + k;
    const ph = 14 - poh;
    return computedMcq(
      "Ionic Equilibria",
      `At 298 K, an aqueous base solution has [OH⁻] = 10⁻${poh} M. What is its pH?`,
      ph,
      [poh, 7 + poh, 14 + poh],
      fmt("", 0),
      i,
      `pOH = ${poh}, and pH + pOH = 14 ⇒ pH = 14 − ${poh} = ${ph}.`,
    );
  }
  // Atom economy % = (MW_desired / MW_total_reactants) * 100
  const cases = [
    { prod: 60, react: 100 },
    { prod: 80, react: 100 },
    { prod: 75, react: 150 },
    { prod: 90, react: 120 },
    { prod: 45, react: 90 },
  ];
  const c = cases[k];
  const ae = (c.prod / c.react) * 100;
  return computedMcq(
    "Green Chemistry and Nanochemistry",
    `If formula mass of desired product is ${c.prod} and total reactants mass is ${c.react}, atom economy:`,
    ae,
    [100 - ae, ae / 2, (c.react / c.prod) * 10],
    fmt("%", 1),
    i,
    `Atom economy = (${c.prod}/${c.react}) × 100 = ${ae.toFixed(1)}%.`,
  );
});

// ============================================================================
// MHT-CET CLASS 12 CHEMISTRY — HARD (50 Qs)
// ============================================================================
const c12HardConceptual: McqDraft[] = [
  {
    chapter: "Solid State",
    text: "In an FCC lattice of edge length a, the atomic radius r is related to a by:",
    options: ["r = a/2", "r = √3 a/4", "r = a/(2√2)", "r = a/√2"],
    answer: "C",
    explanation: "Along the face diagonal, 4r = √2 a, hence r = √2 a/4 = a/(2√2).",
  },
  {
    chapter: "Solutions",
    text: "A mixture of ethanol and acetone shows positive deviation from Raoult's law because:",
    options: ["Stronger solute-solvent H-bonds form", "Acetone breaks H-bonds between ethanol molecules", "Volume decreases on mixing", "Enthalpy of mixing is negative"],
    answer: "B",
    explanation: "Acetone weakens ethanol-ethanol hydrogen bonds, increasing escaping tendency (ΔH_mix > 0).",
  },
  {
    chapter: "Ionic Equilibria",
    text: "Aqueous solution of ammonium acetate (weak acid + weak base with K_a ≈ K_b) is:",
    options: ["Strongly acidic", "Strongly basic", "Nearly neutral (pH ≈ 7)", "A strong electrolyte precipitant"],
    answer: "C",
    explanation: "Since K_a(CH₃COOH) ≈ K_b(NH₃) ≈ 1.8×10⁻⁵, pH = 7 + ½(pK_a − pK_b) ≈ 7.",
  },
  {
    chapter: "Chemical Thermodynamics",
    text: "When ΔH > 0 and ΔS > 0 for a process, it becomes spontaneous:",
    options: ["At all temperatures", "At low temperatures only", "At high temperatures where TΔS > ΔH", "Never"],
    answer: "C",
    explanation: "ΔG = ΔH − TΔS turns negative once T > ΔH/ΔS.",
  },
  {
    chapter: "Electrochemistry",
    text: "In a H₂–O₂ fuel cell operating with alkaline electrolyte, the reaction at the anode is:",
    options: ["O₂ + 2H₂O + 4e⁻ → 4OH⁻", "2H₂ + 4OH⁻ → 4H₂O + 4e⁻", "H₂O → H₂ + ½O₂", "2H⁺ + 2e⁻ → H₂"],
    answer: "B",
    explanation: "Hydrogen is oxidized at the anode to water in basic medium.",
  },
  {
    chapter: "Chemical Kinetics",
    text: "In the Arrhenius equation k = A e^(−E_a/RT), a plot of ln k versus 1/T gives a straight line with slope:",
    options: ["E_a/R", "−E_a/R", "−E_a/(2.303R)", "ln A"],
    answer: "B",
    explanation: "ln k = ln A − (E_a/R)(1/T), so slope is −E_a/R.",
  },
  {
    chapter: "Coordination Compounds",
    text: "Which complex is diamagnetic and inner-orbital (d²sp³ hybridized)?",
    options: ["[CoF₆]³⁻", "[Co(NH₃)₆]³⁺", "[FeF₆]³⁻", "[NiCl₄]²⁻"],
    answer: "B",
    explanation: "NH₃ is a strong-field ligand pairing all 6 d-electrons of Co³⁺ (t₂g⁶), giving d²sp³.",
  },
  {
    chapter: "Coordination Compounds",
    text: "What is the IUPAC name of K₃[Fe(C₂O₄)₃]?",
    options: ["Potassium trioxalatoferrate(III)", "Tripotassium trioxalatoiron(II)", "Potassium oxalatoferrate(III)", "Potassium tris(oxalate)iron(III)"],
    answer: "A",
    explanation: "Three bidentate oxalato ligands with K⁺ counter-ions give Fe(+3): potassium trioxalatoferrate(III).",
  },
  {
    chapter: "Aldehydes, Ketones and Carboxylic Acids",
    text: "In Hell–Volhard–Zelinsky (HVZ) reaction, carboxylic acids with α-hydrogen react with Br₂/red P to give:",
    options: ["Acyl bromides", "α-Bromocarboxylic acids", "β-Bromocarboxylic acids", "Alkyl bromides"],
    answer: "B",
    explanation: "HVZ selectively halogenates the α-carbon of carboxylic acids.",
  },
  {
    chapter: "Amines",
    text: "Why is aniline a much weaker base than methylamine in aqueous solution?",
    options: ["Inductive donation by phenyl ring", "Delocalization of nitrogen lone pair into benzene ring", "Aniline is insoluble in water", "Methylamine lacks hydrogen bonding"],
    answer: "B",
    explanation: "Resonance spreads the −NH₂ lone pair over the ring, making it less available for protonation.",
  },
  {
    chapter: "Amines",
    text: "Hinsberg's reagent used to distinguish 1°, 2°, and 3° amines is:",
    options: ["Benzoyl chloride", "Benzenesulphonyl chloride", "Acetyl chloride", "Nitrous acid"],
    answer: "B",
    explanation: "C₆H₅SO₂Cl forms alkali-soluble sulfonamides with 1°, insoluble with 2°, and no reaction with 3°.",
  },
  {
    chapter: "Alcohols, Phenols and Ethers",
    text: "When anisole (C₆H₅OCH₃) is heated with excess HI, the major products are:",
    options: ["Iodobenzene and methanol", "Phenol and iodomethane", "Phenol and methane", "Benzene and methanol"],
    answer: "B",
    explanation: "The sp² C_aryl–O bond is stronger, so I⁻ attacks the methyl carbon to give phenol + CH₃I.",
  },
  {
    chapter: "Biomolecules",
    text: "Mutarotation of D-glucose in aqueous solution results from interconversion between:",
    options: ["D-glucose and D-fructose", "α-D-glucose and β-D-glucose anomers", "D-glucose and D-galactose", "Starch and cellulose"],
    answer: "B",
    explanation: "Ring opening equilibrates α- and β-anomers to an equilibrium optical rotation of +52.5°.",
  },
  {
    chapter: "Transition and Inner Transition Elements",
    text: "Why does Zn²⁺ form mostly colourless compounds in aqueous solution?",
    options: ["High oxidation state", "Completely filled 3d¹⁰ subshell (no d–d transitions)", "Empty 4s orbital", "Paramagnetism"],
    answer: "B",
    explanation: "With a d¹⁰ configuration, no d–d electronic transitions can absorb visible light.",
  },
  {
    chapter: "Elements of Groups 16, 17 and 18",
    text: "The geometry of XeF₄ according to VSEPR theory is:",
    options: ["Tetrahedral", "Square planar", "See-saw", "Octahedral"],
    answer: "B",
    explanation: "XeF₄ has 4 bond pairs and 2 lone pairs (sp³d²), placing F atoms in a square plane.",
  },
];

const c12HardComputed: McqDraft[] = Array.from({ length: 35 }, (_, i) => {
  const kind = i % 7;
  const k = Math.floor(i / 7); // 0..4
  if (kind === 0) {
    // Solubility product Ksp of AB type = s^2 -> given s, find Ksp, or given Ksp = 10^-(2m), find s = 10^-m
    const m = 4 + k;
    return computedMcq(
      "Ionic Equilibria",
      `For sparingly soluble salt AgCl, K_sp = 10⁻${2 * m}. Find molar solubility s (in 10⁻${m} M).`,
      1,
      [0.5, 2, 10],
      fmt("", 1),
      i,
      `K_sp = s² = 10⁻${2 * m} ⇒ s = 1 × 10⁻${m} M.`,
    );
  }
  if (kind === 1) {
    // Osmotic pressure pi = CRT -> T = 300 K, R = 0.082 L atm / mol K -> pick C so clean or ask ratio
    const c = 0.1 * (k + 1); // 0.1..0.5 M
    const pi = c * 0.082 * 300; // 2.46, 4.92, 7.38, 9.84, 12.3
    return computedMcq(
      "Solutions",
      `Find osmotic pressure of ${c.toFixed(1)} M urea at 300 K (R = 0.082 L·atm/mol·K).`,
      pi,
      [pi * 2, pi / 2, c * 300],
      fmt("atm", 2),
      i,
      `π = CRT = ${c.toFixed(1)} × 0.082 × 300 = ${pi.toFixed(2)} atm.`,
    );
  }
  if (kind === 2) {
    // Nernst at 298 K: E = E0 - (0.0591/2) log10(Q) for Q = 10^(2p) => E = E0 - 0.0591*p
    const e0 = 1.10;
    const p = k + 1; // 1..5 -> Q = 10^2, 10^4...
    const e = e0 - 0.059 * p;
    return computedMcq(
      "Electrochemistry",
      `At 298 K, E° = 1.10 V, n = 2, reaction quotient Q = 10^${2 * p}. Find E_cell (use 0.059 V).`,
      e,
      [e0 + 0.059 * p, e0 - 0.0295 * p, e0],
      fmt("V", 3),
      i,
      `E = 1.10 − (0.059/2)log(10^${2 * p}) = 1.10 − 0.059×${p} = ${e.toFixed(3)} V.`,
    );
  }
  if (kind === 3) {
    // Rate law: Rate = k[A]^2[B]. If [A] multiplied by m and [B] by n -> factor = m^2 * n
    const m = 2 + (k % 2);
    const n = 2 + Math.floor(k / 2);
    const factor = m * m * n;
    return computedMcq(
      "Chemical Kinetics",
      `For rate = k[A]²[B], if [A] becomes ${m}× and [B] becomes ${n}×, rate increases by factor:`,
      factor,
      [m * n, m + n, m * n * n],
      fmt("×", 0),
      i,
      `New rate factor = (${m})² × (${n}) = ${factor}×.`,
    );
  }
  if (kind === 4) {
    // Gibbs free energy: dG = dH - T dS (dH in kJ, dS in J/K, T in K)
    const dH = 30 + 10 * k; // kJ
    const dS = 100; // J/K = 0.1 kJ/K
    const t = 400 + 50 * k;
    const dG = dH - (t * dS) / 1000;
    return computedMcq(
      "Chemical Thermodynamics",
      `Given ΔH = ${dH} kJ and ΔS = 100 J/K at T = ${t} K, calculate ΔG (in kJ).`,
      dG,
      [dH + (t * dS) / 1000, -dG, dH - t * dS],
      fmt("kJ", 1),
      i,
      `ΔG = ΔH − TΔS = ${dH} − ${t}×0.100 = ${dG.toFixed(1)} kJ.`,
    );
  }
  if (kind === 5) {
    // Effective atomic number (EAN) = Z - ox + 2 * CN
    const eanCases = [
      { complex: "[Fe(CN)₆]⁴⁻ (Z_Fe = 26)", ans: 36, exp: "EAN = 26 − 2 + 2(6) = 36." },
      { complex: "[Co(NH₃)₆]³⁺ (Z_Co = 27)", ans: 36, exp: "EAN = 27 − 3 + 2(6) = 36." },
      { complex: "[Ni(CO)₄] (Z_Ni = 28)", ans: 36, exp: "EAN = 28 − 0 + 2(4) = 36." },
      { complex: "[Pt(NH₃)₆]⁴⁺ (Z_Pt = 78)", ans: 86, exp: "EAN = 78 − 4 + 2(6) = 86." },
      { complex: "[Cr(CO)₆] (Z_Cr = 24)", ans: 36, exp: "EAN = 24 − 0 + 2(6) = 36." },
    ];
    // wait 4 of them have 36, make questions ask oxidation state OR vary metals cleanly!
    const oxCases = [
      { complex: "Fe in K₄[Fe(CN)₆]", ans: 2, exp: "4(+1) + Fe + 6(−1) = 0 ⇒ Fe = +2." },
      { complex: "Fe in K₃[Fe(CN)₆]", ans: 3, exp: "3(+1) + Fe + 6(−1) = 0 ⇒ Fe = +3." },
      { complex: "Ni in [Ni(CO)₄]", ans: 0, exp: "CO is neutral and complex is neutral ⇒ Ni = 0." },
      { complex: "Pt in [Pt(NH₃)₂Cl₂]", ans: 2, exp: "Pt + 2(0) + 2(−1) = 0 ⇒ Pt = +2." },
      { complex: "Cu in [Cu(NH₃)₄]SO₄", ans: 2, exp: "SO₄²⁻ gives +2 on [Cu(NH₃)₄]²⁺ ⇒ Cu = +2." },
    ];
    // Actually EAN with varying answers: [Cu(NH3)4]2+ (29-2+8=35), [Fe(CN)6]3- (26-3+12=35? no), let's use oxState for k=0..4 with unique complexes & format +ox!
    const oc = oxCases[k];
    return computedMcq(
      "Coordination Compounds",
      `Find the oxidation state of ${oc.complex}.`,
      oc.ans,
      [oc.ans + 1, oc.ans + 2, oc.ans === 0 ? 1 : 0],
      (v) => (v > 0 ? `+${v}` : String(v)),
      i,
      oc.exp,
    );
  }
  // BCC/FCC edge length / radius: a = 4r/sqrt(3) or edge = 2r or r = a/(2 sqrt(2))
  const a = 200 + 50 * k; // pm in simple cubic -> r = a/2
  const r = a / 2;
  return computedMcq(
    "Solid State",
    `A metal crystallizes in a simple cubic lattice with edge length ${a} pm. Atomic radius r is:`,
    r,
    [a, a / 4, (a * Math.SQRT2) / 4],
    fmt("pm", 1),
    i,
    `In simple cubic lattice, atoms touch along the edge: a = 2r ⇒ r = ${a}/2 = ${r} pm.`,
  );
});

export const mhtCetChemistryBank: QuestionBankItem[] = [
  ...buildMcqGroup("mht-chem-11-basic", "MHT_CET", "CLASS_11", "Chemistry", "BASIC", [
    ...c11BasicConceptual,
    ...c11BasicComputed,
  ]),
  ...buildMcqGroup("mht-chem-11-mod", "MHT_CET", "CLASS_11", "Chemistry", "MODERATE", [
    ...c11ModerateConceptual,
    ...c11ModerateComputed,
  ]),
  ...buildMcqGroup("mht-chem-11-hard", "MHT_CET", "CLASS_11", "Chemistry", "HARD", [
    ...c11HardConceptual,
    ...c11HardComputed,
  ]),
  ...buildMcqGroup("mht-chem-12-basic", "MHT_CET", "CLASS_12", "Chemistry", "BASIC", [
    ...c12BasicConceptual,
    ...c12BasicComputed,
  ]),
  ...buildMcqGroup("mht-chem-12-mod", "MHT_CET", "CLASS_12", "Chemistry", "MODERATE", [
    ...c12ModerateConceptual,
    ...c12ModerateComputed,
  ]),
  ...buildMcqGroup("mht-chem-12-hard", "MHT_CET", "CLASS_12", "Chemistry", "HARD", [
    ...c12HardConceptual,
    ...c12HardComputed,
  ]),
];
