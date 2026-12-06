import { buildMcqGroup, computedMcq, type McqDraft } from "./helpers.js";
import type { QuestionBankItem } from "./types.js";

const fmt = (unit: string, dp = 2) => (v: number) => {
  const num = Number.isInteger(v) ? String(v) : Number(v.toFixed(dp)).toString();
  return unit ? `${num} ${unit}` : num;
};

// ============================================================================
// NEET UG CLASS 11 CHEMISTRY — BASIC (50 Qs)
// Official NMC/NTA syllabus: Basic Concepts, Structure of Atom, Periodicity,
// Chemical Bonding, States of Matter, Thermodynamics, Equilibrium, Redox,
// Hydrogen, s-Block, Some p-Block (Gr 13-14), Organic Basics, Hydrocarbons,
// Environmental Chemistry
// ============================================================================
const c11BasicConceptual: McqDraft[] = [
  {
    chapter: "Some Basic Concepts of Chemistry",
    text: "Which SI base unit is used for expressing amount of substance?",
    options: ["Gram", "Kilogram", "Mole", "Litre"],
    answer: "C",
    explanation: "The mole (mol) is the SI base unit for amount of substance.",
  },
  {
    chapter: "Structure of Atom",
    text: "Cathode rays discovered in discharge-tube experiments consist of:",
    options: ["Protons", "Electrons", "Neutrons", "Alpha particles"],
    answer: "B",
    explanation: "J.J. Thomson showed cathode rays are streams of negatively charged electrons.",
  },
  {
    chapter: "Classification of Elements and Periodicity in Properties",
    text: "Elements in the modern periodic table are arranged in increasing order of their:",
    options: ["Atomic mass", "Atomic number (Z)", "Neutron number", "Mass number"],
    answer: "B",
    explanation: "Moseley's modern periodic law orders elements by atomic number (proton count).",
  },
  {
    chapter: "Classification of Elements and Periodicity in Properties",
    text: "Which element is the most electronegative on the Pauling scale?",
    options: ["Oxygen", "Chlorine", "Fluorine", "Nitrogen"],
    answer: "C",
    explanation: "Fluorine has the highest Pauling electronegativity (~3.98 / 4.0).",
  },
  {
    chapter: "Chemical Bonding and Molecular Structure",
    text: "What is the bond angle in a trigonal planar molecule such as BF₃?",
    options: ["90°", "109.5°", "120°", "180°"],
    answer: "C",
    explanation: "Three sp² bond pairs arrange symmetrically at 120° in a plane.",
  },
  {
    chapter: "States of Matter: Gases and Liquids",
    text: "The universal gas constant R in the ideal gas equation PV = nRT has value in SI units close to:",
    options: ["0.082 J/mol·K", "8.314 J/mol·K", "1.987 J/mol·K", "22.4 J/mol·K"],
    answer: "B",
    explanation: "In SI units (Pa·m³/mol·K = J/mol·K), R ≈ 8.314 J·mol⁻¹·K⁻¹.",
  },
  {
    chapter: "Thermodynamics",
    text: "An exothermic reaction is characterized by:",
    options: ["ΔH > 0", "ΔH < 0", "ΔH = 0", "Absorption of heat from surroundings"],
    answer: "B",
    explanation: "Exothermic reactions release heat to surroundings, so enthalpy change ΔH < 0.",
  },
  {
    chapter: "Equilibrium",
    text: "Pure liquid water at 298 K is neutral with pH equal to:",
    options: ["0", "1", "7", "14"],
    answer: "C",
    explanation: "At 298 K, [H⁺] = [OH⁻] = 10⁻⁷ M, giving pH = 7.",
  },
  {
    chapter: "Redox Reactions",
    text: "Oxidation number of any uncombined free element (e.g. O₂, Fe, S₈) is:",
    options: ["-1", "0", "+1", "+2"],
    answer: "B",
    explanation: "Atoms in their elemental form have oxidation state zero.",
  },
  {
    chapter: "Hydrogen",
    text: "Heavy water used as a moderator in nuclear reactors has chemical formula:",
    options: ["H₂O₂", "D₂O", "T₂O", "H₃O⁺"],
    answer: "B",
    explanation: "Deuterium oxide (D₂O, ²H₂O) is heavy water.",
  },
  {
    chapter: "s-Block Elements",
    text: "Which alkaline earth carbonate is chemically limestone / marble?",
    options: ["MgCO₃", "CaCO₃", "BaCO₃", "SrCO₃"],
    answer: "B",
    explanation: "Calcium carbonate (CaCO₃) occurs naturally as limestone, chalk, and marble.",
  },
  {
    chapter: "Some p-Block Elements",
    text: "Which allotrope of carbon conducts electricity due to delocalized π-electrons?",
    options: ["Diamond", "Graphite", "Methane", "Silicon carbide"],
    answer: "B",
    explanation: "Graphite has sp² carbon sheets with mobile π-electrons along layers.",
  },
  {
    chapter: "Some p-Block Elements",
    text: "Dry ice is the solid form of:",
    options: ["Water", "Carbon monoxide", "Carbon dioxide", "Nitrogen"],
    answer: "C",
    explanation: "Solid CO₂ sublimes directly at 1 atm without melting, earning the name dry ice.",
  },
  {
    chapter: "Organic Chemistry: Some Basic Principles and Techniques",
    text: "How many covalent bonds does carbon typically form in stable neutral organic compounds?",
    options: ["2", "3", "4", "6"],
    answer: "C",
    explanation: "Carbon is tetravalent, sharing four valence electrons to complete an octet.",
  },
  {
    chapter: "Hydrocarbons",
    text: "Which reagent decolorizes bromine water (Br₂/H₂O) rapidly at room temperature via addition?",
    options: ["Ethane", "Ethene", "Methane", "Propane"],
    answer: "B",
    explanation: "Unsaturated alkenes like ethene add Br₂ across the C=C double bond, discharging brown colour.",
  },
  {
    chapter: "Environmental Chemistry",
    text: "Depletion of the stratospheric ozone layer is caused predominantly by:",
    options: ["Nitrogen gas", "Chlorofluorocarbons (CFCs)", "Water vapour", "Argon"],
    answer: "B",
    explanation: "UV photolysis of CFCs releases Cl• radicals that catalytically destroy O₃.",
  },
  {
    chapter: "Environmental Chemistry",
    text: "Which gas is the primary contributor to anthropogenic global greenhouse warming?",
    options: ["Oxygen", "Carbon dioxide", "Argon", "Helium"],
    answer: "B",
    explanation: "CO₂ traps outgoing infrared radiation strongly and accounts for the largest warming share.",
  },
  {
    chapter: "Hydrogen",
    text: "Temporary hardness of water is caused by dissolved:",
    options: ["CaCl₂ and MgSO₄", "Ca(HCO₃)₂ and Mg(HCO₃)₂", "NaCl and KCl", "Na₂SO₄"],
    answer: "B",
    explanation: "Hydrogen carbonates (bicarbonates) of Ca²⁺ and Mg²⁺ precipitate on boiling (temporary hardness).",
  },
  {
    chapter: "Chemical Bonding and Molecular Structure",
    text: "Which bond is formed by complete transfer of valence electrons from a metal to a non-metal?",
    options: ["Covalent bond", "Ionic (electrovalent) bond", "Coordinate bond", "Metallic bond"],
    answer: "B",
    explanation: "Electron transfer creates oppositely charged ions held by electrostatic attraction.",
  },
  {
    chapter: "Some Basic Concepts of Chemistry",
    text: "What is the molar mass of calcium carbonate, CaCO₃ (Ca=40, C=12, O=16)?",
    options: ["68 g/mol", "84 g/mol", "100 g/mol", "116 g/mol"],
    answer: "C",
    explanation: "40 + 12 + 3(16) = 100 g/mol.",
  },
];

const c11BasicComputed: McqDraft[] = Array.from({ length: 30 }, (_, i) => {
  const kind = i % 6;
  const k = Math.floor(i / 6); // 0..4
  if (kind === 0) {
    // Moles in w grams of H2O (18 g/mol) -> pick multiples of 18
    const n = k + 1;
    const w = 18 * n;
    return computedMcq(
      "Some Basic Concepts of Chemistry",
      `Calculate the number of moles present in ${w} g of pure water (H₂O = 18 g/mol).`,
      n,
      [n * 2, n * 18, w / 2],
      fmt("mol", 1),
      i,
      `Moles = ${w} g / 18 g·mol⁻¹ = ${n} mol.`,
    );
  }
  if (kind === 1) {
    // Neutrons = A - Z
    const nuclides = [
      { sym: "¹²₆C", a: 12, z: 6 },
      { sym: "²³₁₁Na", a: 23, z: 11 },
      { sym: "³⁵₁₇Cl", a: 35, z: 17 },
      { sym: "⁴⁰₂₀Ca", a: 40, z: 20 },
      { sym: "⁵⁶₂₆Fe", a: 56, z: 26 },
    ];
    const nuc = nuclides[k];
    const neutrons = nuc.a - nuc.z;
    return computedMcq(
      "Structure of Atom",
      `How many neutrons are in the nucleus of ${nuc.sym}?`,
      neutrons,
      [nuc.z, nuc.a, nuc.a + nuc.z],
      fmt("", 0),
      i,
      `Neutrons N = A − Z = ${nuc.a} − ${nuc.z} = ${neutrons}.`,
    );
  }
  if (kind === 2) {
    // [H+] from pH -> [H+] = 10^-pH; ask pOH = 14 - pH
    const ph = 3 + k; // 3..7? avoid 7 if confused -> 2, 3, 4, 5, 6
    const phVal = 2 + k;
    const poh = 14 - phVal;
    return computedMcq(
      "Equilibrium",
      `An aqueous solution at 298 K has pH = ${phVal}. What is its pOH?`,
      poh,
      [phVal, 7 - phVal, 14 + phVal],
      fmt("", 0),
      i,
      `At 298 K, pH + pOH = 14 ⇒ pOH = 14 − ${phVal} = ${poh}.`,
    );
  }
  if (kind === 3) {
    // Sigma bonds in C_n H_2n+2 vs pi bonds in polyenes -> pi bonds in C_n alkynes or alkenes! Let's do C_nH_2n alkene: sigma = 3n
    const n = 2 + k; // 2..6
    const sigma = 3 * n;
    return computedMcq(
      "Organic Chemistry: Some Basic Principles and Techniques",
      `Count total sigma (σ) bonds in an acyclic mono-alkene C_${n}H_${2 * n}.`,
      sigma,
      [2 * n, 3 * n + 1, 3 * n - 1],
      fmt("", 0),
      i,
      `C–C σ bonds = ${n - 1}, C–H σ bonds = ${2 * n} (plus 1 C=C π); total σ = ${sigma}.`,
    );
  }
  if (kind === 4) {
    // STP volume of m moles of N2 -> m * 22.4 L
    const m = 2 + k;
    const vol = m * 22.4;
    return computedMcq(
      "Some Basic Concepts of Chemistry",
      `Calculate the volume occupied by ${m} mol of N₂ gas at STP (22.4 L/mol).`,
      vol,
      [vol / 2, 22.4 / m, m * 28],
      fmt("L", 1),
      i,
      `Volume at STP = n × 22.4 L = ${m} × 22.4 = ${vol.toFixed(1)} L.`,
    );
  }
  // Oxidation state of S in H2SO4 (+6), N in NH3 (-3), C in CO2 (+4), Cl in HClO3 (+5), P in H3PO4 (+5 -> pick Mn in MnO2 +4? keep all distinct: +6, -3, +4, +5, +3 for N in HNO2)
  const oxList = [
    { label: "S in H₂SO₄", ans: 6, exp: "2(+1) + S + 4(−2) = 0 ⇒ S = +6." },
    { label: "N in NH₃", ans: -3, exp: "N + 3(+1) = 0 ⇒ N = −3." },
    { label: "C in CO₂", ans: 4, exp: "C + 2(−2) = 0 ⇒ C = +4." },
    { label: "Cl in ClO₃⁻", ans: 5, exp: "Cl + 3(−2) = −1 ⇒ Cl = +5." },
    { label: "N in HNO₂", ans: 3, exp: "+1 + N + 2(−2) = 0 ⇒ N = +3." },
  ];
  const ox = oxList[k];
  return computedMcq(
    "Redox Reactions",
    `Determine the oxidation number of ${ox.label}.`,
    ox.ans,
    [ox.ans + 2, ox.ans - 2, 0],
    (v) => (v > 0 ? `+${v}` : String(v)),
    i,
    ox.exp,
  );
});

// ============================================================================
// NEET UG CLASS 11 CHEMISTRY — MODERATE (50 Qs)
// ============================================================================
const c11ModerateConceptual: McqDraft[] = [
  {
    chapter: "Classification of Elements and Periodicity in Properties",
    text: "Which is the correct order of first ionization enthalpy among Li, Be, B, C?",
    options: ["Li < B < Be < C", "Li < Be < B < C", "B < Li < Be < C", "C < Be < B < Li"],
    answer: "A",
    explanation: "Be (2s²) has a filled s-subshell and greater penetration than B (2p¹), so Be > B.",
  },
  {
    chapter: "Chemical Bonding and Molecular Structure",
    text: "Which molecule has a bent (V-shaped) geometry with two lone pairs on the central atom?",
    options: ["BeCl₂", "H₂S", "CO₂", "SO₃"],
    answer: "B",
    explanation: "Sulfur in H₂S has 2 bond pairs and 2 lone pairs (4 electron pairs), giving a bent shape.",
  },
  {
    chapter: "Chemical Bonding and Molecular Structure",
    text: "Hybridization of phosphorus in PCl₅ (gas phase) is:",
    options: ["sp³", "sp³d", "sp³d²", "dsp²"],
    answer: "B",
    explanation: "Five P–Cl σ bonds with zero lone pairs correspond to sp³d trigonal bipyramidal.",
  },
  {
    chapter: "Thermodynamics",
    text: "Enthalpy of neutralization of any strong acid with a strong base in dilute aqueous solution is ~:",
    options: ["-13.7 kJ/mol", "-57.1 kJ/mol", "+57.1 kJ/mol", "-100 kJ/mol"],
    answer: "B",
    explanation: "It always corresponds to H⁺(aq) + OH⁻(aq) → H₂O(l), releasing ~57.1 kJ/mol.",
  },
  {
    chapter: "Equilibrium",
    text: "In Haber's process N₂(g) + 3H₂(g) ⇌ 2NH₃(g) (ΔH < 0), ammonia yield is favoured by:",
    options: ["Low pressure, high temperature", "High pressure, low/optimum temperature", "Adding inert gas at constant P", "Removing N₂"],
    answer: "B",
    explanation: "Forward reaction reduces gas moles (4 → 2) and is exothermic, so high P and lower T favour NH₃.",
  },
  {
    chapter: "s-Block Elements",
    text: "Which alkali metal bicarbonate does NOT exist in the solid crystalline state?",
    options: ["NaHCO₃", "KHCO₃", "LiHCO₃", "RbHCO₃"],
    answer: "C",
    explanation: "LiHCO₃ exists only in aqueous solution due to Li⁺'s high polarizing power.",
  },
  {
    chapter: "Some p-Block Elements",
    text: "Inorganic benzene (borazine) has the chemical formula:",
    options: ["B₃N₃H₆", "B₂H₆", "BN", "H₃BO₃"],
    answer: "A",
    explanation: "Borazine (B₃N₃H₆) is isoelectronic and isostructural with benzene.",
  },
  {
    chapter: "Some p-Block Elements",
    text: "Why is SiCl₄ easily hydrolyzed by water whereas CCl₄ is not?",
    options: ["CCl₄ is ionic", "Silicon has vacant 3d orbitals to accept water lone pairs", "Carbon is larger than silicon", "Si–Cl bond is stronger"],
    answer: "B",
    explanation: "Available empty 3d orbitals on Si allow nucleophilic attack by H₂O; C lacks 2d orbitals.",
  },
  {
    chapter: "Organic Chemistry: Some Basic Principles and Techniques",
    text: "Which of the following is an electrophile?",
    options: ["NH₃", "H₂O", "BF₃", "CN⁻"],
    answer: "C",
    explanation: "BF₃ is electron-deficient (incomplete octet on B) and accepts an electron pair.",
  },
  {
    chapter: "Hydrocarbons",
    text: "Baeyer's reagent used to test unsaturation in alkenes is:",
    options: ["Acidic K₂Cr₂O₇", "Cold dilute alkaline KMnO₄", "Fehling's solution", "Lucas reagent"],
    answer: "B",
    explanation: "Alkenes decolorize purple cold dilute alkaline KMnO₄ to give vicinal diols and brown MnO₂.",
  },
  {
    chapter: "Hydrocarbons",
    text: "Nitration of benzene uses a nitrating mixture of conc. HNO₃ and conc. H₂SO₄. The active electrophile is:",
    options: ["NO₂⁻", "NO₂⁺ (nitronium ion)", "NO⁺", "HNO₃"],
    answer: "B",
    explanation: "H₂SO₄ protonates HNO₃ to generate the linear nitronium ion NO₂⁺.",
  },
  {
    chapter: "Hydrogen",
    text: "Hydrogen peroxide (H₂O₂) bleaches delicate materials such as silk and wool by:",
    options: ["Reduction", "Oxidation", "Dehydration", "Precipitation"],
    answer: "B",
    explanation: "H₂O₂ decomposes to release nascent oxygen, acting as a mild oxidative bleach.",
  },
  {
    chapter: "Structure of Atom",
    text: "Which quantum rule states that pairing of electrons in degenerate orbitals starts only after each is singly occupied?",
    options: ["Aufbau principle", "Pauli exclusion principle", "Hund's rule of maximum multiplicity", "Heisenberg principle"],
    answer: "C",
    explanation: "Hund's rule maximizes parallel-spin single occupancy across degenerate orbitals.",
  },
  {
    chapter: "Environmental Chemistry",
    text: "Photochemical smog is formed in warm, sunny climates mainly from:",
    options: ["SO₂ and soot", "NOₓ and unburnt hydrocarbons under sunlight", "CO₂ and H₂O", "CFCs and methane"],
    answer: "B",
    explanation: "Sunlight drives reactions between nitrogen oxides and VOCs to produce ozone and PAN.",
  },
  {
    chapter: "Thermodynamics",
    text: "Work done in irreversible isothermal expansion against constant external pressure P_ext is:",
    options: ["−P_ext (V₂ − V₁)", "−nRT ln(V₂/V₁)", "0", "+P_ext (V₂ − V₁)"],
    answer: "A",
    explanation: "By IUPAC convention, w = −∫ P_ext dV = −P_ext ΔV.",
  },
];

const c11ModerateComputed: McqDraft[] = Array.from({ length: 35 }, (_, i) => {
  const kind = i % 7;
  const k = Math.floor(i / 7); // 0..4
  if (kind === 0) {
    // Dilution M1 V1 = M2 V2 -> 100 mL of (k+2) M diluted to 400 mL -> M2 = (k+2)/4
    const m1 = k + 2;
    const m2 = (m1 * 100) / 400;
    return computedMcq(
      "Some Basic Concepts of Chemistry",
      `100 mL of ${m1} M H₂SO₄ is diluted with water to 400 mL. Find the new molarity.`,
      m2,
      [m1 * 4, m1 / 2, m1],
      fmt("M", 2),
      i,
      `M₁V₁ = M₂V₂ ⇒ M₂ = (${m1} × 100)/400 = ${m2.toFixed(2)} M.`,
    );
  }
  if (kind === 1) {
    // Bohr energy of He+ (Z=2): E_n = -13.6 * 4 / n^2 = -54.4 / n^2
    const n = k + 1;
    const e = (-54.4) / (n * n);
    return computedMcq(
      "Structure of Atom",
      `Calculate the energy of an electron in the n = ${n} orbit of He⁺ ion (Z = 2).`,
      e,
      [-13.6 / (n * n), -27.2 / n, -e],
      fmt("eV", 2),
      i,
      `E_n = −13.6 Z²/n² = −54.4/${n * n} = ${e.toFixed(2)} eV.`,
    );
  }
  if (kind === 2) {
    // Ideal gas density d = P M / (R T) -> or P2/P1 = T2/T1 -> let's do Charles' law V2 = V1 * T2 / T1
    const v1 = 300; // mL
    const t1 = 300; // K
    const t2 = 350 + 50 * k;
    const v2 = (v1 * t2) / t1;
    return computedMcq(
      "States of Matter: Gases and Liquids",
      `At constant pressure, 300 mL of ideal gas at 300 K is heated to ${t2} K. New volume:`,
      v2,
      [(v1 * t1) / t2, t2 - t1, v2 * 2],
      fmt("mL", 0),
      i,
      `V₂ = V₁(T₂/T₁) = 300 × (${t2}/300) = ${v2} mL.`,
    );
  }
  if (kind === 3) {
    // Ionic product Kw = [H+][OH-] = 10^-14 -> given [H+] = 10^-p, find -log[OH-] = 14 - p, or find [OH-] power!
    // Actually: pH of 0.005 M Ba(OH)2? Let's do pH of mixture: 50 mL 0.2 M HCl + 50 mL 0.1 M NaOH -> excess H+ = 5 mmol in 100 mL = 0.05 M; generalize cleanly:
    // Buffer: pH = pKa + log([Salt]/[Acid]); pKa = 4.8, ratio = [0.1, 1, 10, 100, 0.01] -> log = -1, 0, 1, 2, -2!
    const ratios = [
      { r: "1 : 10", log: -1 },
      { r: "1 : 1", log: 0 },
      { r: "10 : 1", log: 1 },
      { r: "100 : 1", log: 2 },
      { r: "1 : 100", log: -2 },
    ];
    const rc = ratios[k];
    const ph = 4.8 + rc.log;
    return computedMcq(
      "Equilibrium",
      `An acetic acid buffer (pK_a = 4.8) has [Salt] : [Acid] = ${rc.r}. Calculate its pH.`,
      ph,
      [4.8 - rc.log, 14 - ph, 7.0],
      fmt("", 1),
      i,
      `pH = 4.8 + log(${rc.r.replace(" : ", "/")}) = 4.8 + (${rc.log}) = ${ph.toFixed(1)}.`,
    );
  }
  if (kind === 4) {
    // Heat capacity q = n * C_m * dT -> C_v for monoatomic = 1.5 R = 12.47 J/mol K; keep in R units!
    // ΔU = n C_v ΔT for monoatomic (C_v = 1.5 R): n=2, dT = 100*(k+1) => ΔU/R = 300*(k+1)
    const dT = 100 * (k + 1);
    const ans = 2 * 1.5 * dT;
    return computedMcq(
      "Thermodynamics",
      `2 mol monoatomic ideal gas (C_v = 1.5R) is heated by ${dT} K. ΔU equals how many R·K?`,
      ans,
      [2 * 2.5 * dT, 1.5 * dT, ans / 2],
      fmt("R", 0),
      i,
      `ΔU = nC_vΔT = 2 × 1.5R × ${dT} = ${ans}R.`,
    );
  }
  if (kind === 5) {
    // Structural isomers of alkanes: C4H10(2), C5H12(3), C6H14(5), C7H16(9), C8H18(18)
    const alkIso = [
      { f: "C₄H₁₀", ans: 2 },
      { f: "C₅H₁₂", ans: 3 },
      { f: "C₆H₁₄", ans: 5 },
      { f: "C₇H₁₆", ans: 9 },
      { f: "C₃H₈", ans: 1 },
    ];
    const ai = alkIso[k];
    return computedMcq(
      "Hydrocarbons",
      `How many structural (constitutional) isomers exist for the alkane ${ai.f}?`,
      ai.ans,
      [ai.ans + 1, ai.ans + 3, ai.ans === 1 ? 3 : 2],
      fmt("", 0),
      i,
      `Drawing all distinct carbon skeletons for ${ai.f} yields ${ai.ans} constitutional isomer(s).`,
    );
  }
  // Equivalent mass of CaCO3 (100/2=50), NaOH (40/1=40), H2SO4 (98/2=49), H3PO4 (98/3=32.7), Al(OH)3 (78/3=26)
  const eqCases = [
    { sub: "CaCO₃ (M=100, n-factor=2)", ans: 50 },
    { sub: "NaOH (M=40, n-factor=1)", ans: 40 },
    { sub: "H₂SO₄ (M=98, basicity=2)", ans: 49 },
    { sub: "H₃PO₄ (M=98, basicity=3)", ans: 32.7 },
    { sub: "Al(OH)₃ (M=78, acidity=3)", ans: 26 },
  ];
  const ec = eqCases[k];
  return computedMcq(
    "Some Basic Concepts of Chemistry",
    `Find the equivalent weight of ${ec.sub}.`,
    ec.ans,
    [ec.ans * 2, ec.ans / 2, ec.ans + 15],
    fmt("", 1),
    i,
    `Equivalent weight = Molar mass / n-factor = ${ec.ans}.`,
  );
});

// ============================================================================
// NEET UG CLASS 11 CHEMISTRY — HARD (50 Qs)
// ============================================================================
const c11HardConceptual: McqDraft[] = [
  {
    chapter: "Chemical Bonding and Molecular Structure",
    text: "Which species does NOT exist according to Molecular Orbital Theory (bond order = 0)?",
    options: ["H₂⁺", "He₂⁺", "Be₂", "Li₂"],
    answer: "C",
    explanation: "Be₂ has 4 valence e⁻ (σ2s² σ*2s²), giving bond order (2 − 2)/2 = 0.",
  },
  {
    chapter: "Classification of Elements and Periodicity in Properties",
    text: "Correct order of negative electron gain enthalpy magnitude among Group 16 (O, S, Se, Te) is:",
    options: ["O > S > Se > Te", "S > Se > Te > O", "Te > Se > S > O", "O > Se > S > Te"],
    answer: "B",
    explanation: "Compact 2p orbitals on O cause interelectronic repulsion, making O lowest in the group.",
  },
  {
    chapter: "Equilibrium",
    text: "What happens to ionic product of water K_w when pure water is heated from 25 °C to 60 °C?",
    options: ["Decreases; pH > 7", "Increases; neutral pH drops below 7", "Remains 10⁻¹⁴", "Water turns basic"],
    answer: "B",
    explanation: "Autoionization of water is endothermic; heating raises K_w and [H⁺], lowering neutral pH below 7.",
  },
  {
    chapter: "Thermodynamics",
    text: "Standard enthalpy of formation Δ_f H° is defined as zero at 298 K and 1 bar for:",
    options: ["All gases", "Elements in their most stable reference state", "All compounds", "Water only"],
    answer: "B",
    explanation: "By convention, Δ_f H° = 0 for elements in their standard reference allotrope (e.g. C(graphite), O₂(g)).",
  },
  {
    chapter: "s-Block Elements",
    text: "Deep blue colour of alkali metals dissolved in liquid ammonia is due to:",
    options: ["Metal nitride formation", "Ammoniated (solvated) electrons", "Amide precipitation", "Hydrogen gas bubbles"],
    answer: "B",
    explanation: "Solvated electrons [e(NH₃)_y]⁻ absorb in the red region, imparting a deep blue colour.",
  },
  {
    chapter: "Some p-Block Elements",
    text: "In diborane (B₂H₆), the two bridging B–H–B bonds are:",
    options: ["2-centre 2-electron bonds", "3-centre 2-electron (banana) bonds", "Ionic bonds", "Double bonds"],
    answer: "B",
    explanation: "Each bridging H shares two electrons across three centres (B–H–B).",
  },
  {
    chapter: "Organic Chemistry: Some Basic Principles and Techniques",
    text: "Which effect operates permanently along a saturated σ-bond chain due to electronegativity difference?",
    options: ["Inductive effect", "Electromeric effect", "Resonance effect", "Hyperconjugation"],
    answer: "A",
    explanation: "The inductive effect is a permanent polarization transmitted through σ-bonds.",
  },
  {
    chapter: "Hydrocarbons",
    text: "Friedel–Crafts alkylation of benzene with 1-chloropropane and anhydrous AlCl₃ gives mainly:",
    options: ["n-Propylbenzene", "Isopropylbenzene (cumene)", "Chlorobenzene", "Allylbenzene"],
    answer: "B",
    explanation: "The primary 1-propyl carbocation rearranges via 1,2-hydride shift to more stable 2° isopropyl cation.",
  },
  {
    chapter: "Structure of Atom",
    text: "Which transition in a hydrogen atom emits a photon of the shortest wavelength?",
    options: ["n = 3 → 2", "n = 4 → 2", "n = 2 → 1", "n = ∞ → 1"],
    answer: "D",
    explanation: "Largest energy drop (∞ → 1, 13.6 eV) yields the shortest wavelength (Lyman limit).",
  },
  {
    chapter: "States of Matter: Gases and Liquids",
    text: "Units of van der Waals constant 'b' (excluded volume per mole) are:",
    options: ["atm·L²·mol⁻²", "L·mol⁻¹", "L²·mol⁻¹", "Dimensionless"],
    answer: "B",
    explanation: "Since V − nb subtracts nb from volume, b has units of volume per mole (L·mol⁻¹).",
  },
  {
    chapter: "Redox Reactions",
    text: "Which compound CANNOT act as a reducing agent because its central atom is in maximum oxidation state?",
    options: ["H₂S", "SO₂", "HNO₃", "FeSO₄"],
    answer: "C",
    explanation: "Nitrogen in HNO₃ is +5 (its maximum), so it can only accept electrons (oxidizing agent).",
  },
  {
    chapter: "Equilibrium",
    text: "Which pair of aqueous solutions forms a basic buffer?",
    options: ["NH₄OH + NH₄Cl", "NaOH + NaCl", "CH₃COOH + HCl", "NH₄Cl + HCl"],
    answer: "A",
    explanation: "A weak base (NH₄OH) mixed with its salt of a strong acid (NH₄Cl) creates a basic buffer.",
  },
  {
    chapter: "Hydrogen",
    text: "Which process removes both temporary and permanent hardness of water using ion-exchange resins?",
    options: ["Boiling", "Clark's method", "Zeolite (Permutit) or synthetic resin process", "Filtration"],
    answer: "C",
    explanation: "Cation-exchange zeolites/resins replace Ca²⁺ and Mg²⁺ with Na⁺ or H⁺.",
  },
  {
    chapter: "Hydrocarbons",
    text: "Which group is meta-directing and ring-deactivating in electrophilic aromatic substitution?",
    options: ["−OH", "−CH₃", "−NO₂", "−NH₂"],
    answer: "C",
    explanation: "Strongly electron-withdrawing −NO₂ destabilizes ortho/para σ-complexes, directing meta.",
  },
  {
    chapter: "Environmental Chemistry",
    text: "High Biological Oxygen Demand (BOD) value of a water sample indicates:",
    options: ["Very pure drinking water", "Heavy pollution with biodegradable organic waste", "High dissolved oxygen", "Absence of bacteria"],
    answer: "B",
    explanation: "Higher organic load requires more dissolved oxygen for microbial decomposition (high BOD).",
  },
];

const c11HardComputed: McqDraft[] = Array.from({ length: 35 }, (_, i) => {
  const kind = i % 7;
  const k = Math.floor(i / 7); // 0..4
  if (kind === 0) {
    // Combustion stoichiometry: CH4 + 2O2 -> CO2 + 2H2O; n moles CH4 -> 2*n moles H2O (36*n g)
    const n = k + 1;
    const massH2O = 36 * n;
    return computedMcq(
      "Some Basic Concepts of Chemistry",
      `Complete combustion of ${n} mol CH₄ with excess O₂ forms how many grams of H₂O (18 g/mol)?`,
      massH2O,
      [18 * n, 44 * n, massH2O * 2],
      fmt("g", 0),
      i,
      `CH₄ + 2O₂ → CO₂ + 2H₂O; ${n} mol CH₄ gives ${2 * n} mol H₂O = ${massH2O} g.`,
    );
  }
  if (kind === 1) {
    // pH of 0.05 M Ba(OH)2, etc. -> pOH = -log10[OH-] -> pick [OH-] = 10^-(k+1) * 1 => pH = 14 - (k+1) or 0.005 M H2SO4 => [H+] = 0.01 = 10^-2 => pH=2!
    // Mix strong acid/base: V mL of 0.2 M HCl + V mL of 0.1 M NaOH => excess [H+] = 0.05 M (pH 1.3), or use exact 10^-n M H2SO4 (0.5 * 10^-n M H2SO4 -> [H+] = 10^-n => pH = n)
    const n = k + 1; // 1..5
    return computedMcq(
      "Equilibrium",
      `Assuming complete ionization, find pH of 0.5 × 10⁻${n} M aqueous H₂SO₄ solution.`,
      n,
      [n - 1, 14 - n, n + 0.3],
      fmt("", 1),
      i,
      `[H⁺] = 2 × 0.5×10⁻${n} = 10⁻${n} M ⇒ pH = ${n}.`,
    );
  }
  if (kind === 2) {
    // Conjugate acid-base: Ka * Kb = Kw = 10^-14 -> given pKa, find pKb = 14 - pKa
    const pka = 3.5 + k;
    const pkb = 14 - pka;
    return computedMcq(
      "Equilibrium",
      `At 298 K, a weak acid HA has pK_a = ${pka.toFixed(1)}. Find pK_b of its conjugate base A⁻.`,
      pkb,
      [pka, 7 - pka, 14 + pka],
      fmt("", 1),
      i,
      `pK_a + pK_b = pK_w = 14 ⇒ pK_b = 14 − ${pka.toFixed(1)} = ${pkb.toFixed(1)}.`,
    );
  }
  if (kind === 3) {
    // Bond enthalpy: dH_rxn = sum BE(reactants) - sum BE(products)
    // H2 + Cl2 -> 2 HCl: BE(H-H)=436, BE(Cl-Cl)=242, BE(H-Cl)=431 => dH = 436+242 - 2(431) = -184 kJ! Vary BE(A-B) cleanly:
    // A2 + B2 -> 2AB: BE(A2)=400, BE(B2)=200, BE(AB)=320 + 10*k => dH = 600 - 2(320+10k) = -40 - 20k kJ!
    const beAB = 320 + 10 * k;
    const dH = 400 + 200 - 2 * beAB;
    return computedMcq(
      "Thermodynamics",
      `For A₂ + B₂ → 2AB, bond energies are A–A: 400, B–B: 200, A–B: ${beAB} kJ/mol. Find ΔH_rxn.`,
      dH,
      [-dH, 600 - beAB, dH - 100],
      fmt("kJ", 0),
      i,
      `ΔH = ΣBE(reactants) − ΣBE(products) = (400 + 200) − 2(${beAB}) = ${dH} kJ.`,
    );
  }
  if (kind === 4) {
    // Spectral lines from n = (k+3) to ground state: n(n-1)/2
    const n = k + 3; // 3..7
    const lines = (n * (n - 1)) / 2;
    return computedMcq(
      "Structure of Atom",
      `An electron in hydrogen drops from n = ${n} to ground state. Max possible emission lines:`,
      lines,
      [n - 1, n * n, lines + n],
      fmt("", 0),
      i,
      `Distinct spectral lines = n(n − 1)/2 = ${n}(${n - 1})/2 = ${lines}.`,
    );
  }
  if (kind === 5) {
    // Hybridization sp3, sp2, sp %s character
    const hybCases = [
      { h: "sp³", pct: 25 },
      { h: "sp²", pct: 33.3 },
      { h: "sp", pct: 50 },
      { h: "sp³d", pct: 20 },
      { h: "sp³d²", pct: 16.7 },
    ];
    const hc = hybCases[k];
    return computedMcq(
      "Chemical Bonding and Molecular Structure",
      `What is the percentage of s-character in an ${hc.h} hybrid orbital?`,
      hc.pct,
      [100 - hc.pct, hc.pct * 2, hc.pct / 2],
      fmt("%", 1),
      i,
      `An ${hc.h} hybrid mixes 1 s orbital with remaining orbitals → ${hc.pct}% s-character.`,
    );
  }
  // Limiting reagent moles of NH3 from N2 + 3H2 -> 2NH3: 2 mol N2 + (3 + k*0)? Better: 2 mol N2 + 3 mol H2 -> 2 mol NH3; vary H2 = 3*(k+1) mol with excess N2 -> NH3 = 2*(k+1)
  const h2 = 3 * (k + 1);
  const nh3 = 2 * (k + 1);
  return computedMcq(
    "Some Basic Concepts of Chemistry",
    `In N₂ + 3H₂ → 2NH₃, reacting ${h2} mol H₂ with excess N₂ yields how many moles of NH₃?`,
    nh3,
    [h2, h2 * 2, (3 * nh3) / 2],
    fmt("mol", 0),
    i,
    `Stoichiometry 3 H₂ : 2 NH₃ gives (${h2}/3) × 2 = ${nh3} mol NH₃.`,
  );
});

// ============================================================================
// NEET UG CLASS 12 CHEMISTRY — BASIC (50 Qs)
// Official NMC/NTA syllabus: Solid State, Solutions, Electrochemistry,
// Chemical Kinetics, Surface Chemistry, Metallurgy, p-Block (15-18), d/f-Block,
// Coordination Compounds, Haloalkanes, Alcohols/Phenols/Ethers,
// Aldehydes/Ketones/Carboxylic Acids, Amines, Biomolecules, Polymers, Everyday Life
// ============================================================================
const c12BasicConceptual: McqDraft[] = [
  {
    chapter: "Solid State",
    text: "Which defect is shown by AgBr crystals where Ag⁺ ions leave lattice sites to occupy interstitial sites?",
    options: ["Schottky defect only", "Frenkel defect", "Impurity defect", "Metal deficiency defect"],
    answer: "B",
    explanation: "Small Ag⁺ ions shift into interstitial voids creating Frenkel defects (AgBr shows both Frenkel & Schottky).",
  },
  {
    chapter: "Solutions",
    text: "If blood cells are placed in a hypertonic NaCl solution, water moves out and cells shrink. This is:",
    options: ["Endosmosis", "Plasmolysis / crenation", "Reverse osmosis", "Electrophoresis"],
    answer: "B",
    explanation: "Osmosis draws water from lower solute concentration (cell interior) to hypertonic exterior.",
  },
  {
    chapter: "Electrochemistry",
    text: "Which metal protects iron from rusting by acting as a sacrificial anode in galvanization?",
    options: ["Copper", "Zinc", "Silver", "Tin"],
    answer: "B",
    explanation: "Zinc has a more negative E° (−0.76 V) than iron (−0.44 V), oxidizing preferentially.",
  },
  {
    chapter: "Surface Chemistry",
    text: "Lyophilic colloids are much more stable than lyophobic colloids because they are:",
    options: ["Uncharged", "Extensively solvated (hydrated)", "Larger in size", "Prepared only by Bredig's arc"],
    answer: "B",
    explanation: "Strong solvent-particle affinity forms a protective solvation sheath preventing coagulation.",
  },
  {
    chapter: "General Principles and Processes of Isolation of Elements",
    text: "Froth flotation method is primarily used for concentrating:",
    options: ["Oxide ores", "Sulphide ores", "Carbonate ores", "Halide ores"],
    answer: "B",
    explanation: "Sulphide ore particles are preferentially wetted by pine oil and carried into the froth.",
  },
  {
    chapter: "p-Block Elements",
    text: "Which gas turns acidified potassium dichromate paper green?",
    options: ["CO₂", "SO₂", "N₂O", "Cl₂"],
    answer: "B",
    explanation: "SO₂ reduces orange Cr₂O₇²⁻ (+6) to green Cr³⁺ (+3).",
  },
  {
    chapter: "p-Block Elements",
    text: "Which noble gas is used in deep-sea diving cylinders mixed with O₂ to prevent 'bends'?",
    options: ["Argon", "Helium", "Neon", "Krypton"],
    answer: "B",
    explanation: "Helium has very low solubility in blood even under high pressure.",
  },
  {
    chapter: "d- and f-Block Elements",
    text: "Which metal alloy is widely used in cigarette lighters / flint sparks and contains ~95% lanthanoids?",
    options: ["Brass", "Bronze", "Mischmetall", "Duralumin"],
    answer: "C",
    explanation: "Mischmetall consists of ~95% lanthanoid metals (mostly Ce/La) and ~5% iron.",
  },
  {
    chapter: "Coordination Compounds",
    text: "Which complex is used as an anticancer chemotherapy agent?",
    options: ["Wilkinson's catalyst", "cis-[Pt(NH₃)₂Cl₂] (cisplatin)", "K₄[Fe(CN)₆]", "EDTA-Ca complex"],
    answer: "B",
    explanation: "Cisplatin binds DNA bases in cancer cells, inhibiting replication.",
  },
  {
    chapter: "Haloalkanes and Haloarenes",
    text: "Chloroform on slow oxidation in air and sunlight forms the poisonous gas:",
    options: ["Carbon monoxide", "Phosgene (COCl₂)", "Mustard gas", "Chlorine dioxide"],
    answer: "B",
    explanation: "2CHCl₃ + O₂ → 2COCl₂ + 2HCl; hence CHCl₃ is stored in dark bottles with 1% ethanol.",
  },
  {
    chapter: "Alcohols, Phenols and Ethers",
    text: "Aspirin (acetylsalicylic acid) is obtained by acetylating:",
    options: ["Phenol", "Salicylic acid", "Benzoic acid", "Benzaldehyde"],
    answer: "B",
    explanation: "Salicylic acid + acetic anhydride (H⁺) gives aspirin.",
  },
  {
    chapter: "Aldehydes, Ketones and Carboxylic Acids",
    text: "Vinegar is a dilute aqueous solution (~5–8%) of:",
    options: ["Formic acid", "Acetic (ethanoic) acid", "Oxalic acid", "Citric acid"],
    answer: "B",
    explanation: "Household vinegar contains ethanoic (acetic) acid.",
  },
  {
    chapter: "Amines",
    text: "Coupling of benzenediazonium chloride with phenol in weakly alkaline medium yields:",
    options: ["Aniline", "p-Hydroxyazobenzene (orange dye)", "Diphenyl", "Azoxybenzene"],
    answer: "B",
    explanation: "Electrophilic azo coupling gives brightly coloured p-hydroxyazobenzene.",
  },
  {
    chapter: "Biomolecules",
    text: "Deficiency of Vitamin C (ascorbic acid) leads to which disease?",
    options: ["Rickets", "Scurvy", "Beriberi", "Night blindness"],
    answer: "B",
    explanation: "Vitamin C is required for collagen synthesis; deficiency causes bleeding gums (scurvy).",
  },
  {
    chapter: "Biomolecules",
    text: "Which polysaccharide serves as the primary structural component of plant cell walls?",
    options: ["Starch", "Glycogen", "Cellulose", "Inulin"],
    answer: "C",
    explanation: "Cellulose is a linear β-1,4-linked D-glucose polymer forming rigid plant cell walls.",
  },
  {
    chapter: "Polymers",
    text: "Natural rubber is a linear polymer of:",
    options: ["Chloroprene", "cis-1,4-Polyisoprene", "Neoprene", "Styrene"],
    answer: "B",
    explanation: "Natural rubber consists of cis-polyisoprene (2-methylbuta-1,3-diene).",
  },
  {
    chapter: "Polymers",
    text: "Vulcanization improves elasticity and strength of natural rubber by heating it with:",
    options: ["Chlorine", "Sulfur", "Phosphorus", "Carbon monoxide"],
    answer: "B",
    explanation: "Sulfur forms cross-links between polyisoprene chains at reactive allylic/double-bond sites.",
  },
  {
    chapter: "Chemistry in Everyday Life",
    text: "Aspirin and paracetamol belong to which therapeutic class of drugs?",
    options: ["Antibiotics", "Antipyretics and analgesics", "Antacids", "Antiseptics"],
    answer: "B",
    explanation: "Both relieve pain (analgesics) and lower fever (antipyretics).",
  },
  {
    chapter: "Chemistry in Everyday Life",
    text: "Which artificial sweetener is unstable at cooking temperatures and therefore used only in cold foods?",
    options: ["Saccharin", "Aspartame", "Sucralose", "Alitame"],
    answer: "B",
    explanation: "Aspartame (a dipeptide ester) hydrolyzes and loses sweetness when heated.",
  },
  {
    chapter: "Chemical Kinetics",
    text: "Rate of a chemical reaction generally:",
    options: ["Decreases with rising temperature", "Increases with rising temperature", "Is independent of reactant concentration", "Equals equilibrium constant"],
    answer: "B",
    explanation: "Higher T raises the fraction of molecules possessing energy ≥ activation energy E_a.",
  },
];

const c12BasicComputed: McqDraft[] = Array.from({ length: 30 }, (_, i) => {
  const kind = i % 6;
  const k = Math.floor(i / 6); // 0..4
  if (kind === 0) {
    // Faraday 1 mol Cu2+ -> 2 F -> k+1 mol Cu requires 2*(k+1) F
    const molCu = k + 1;
    const faradays = 2 * molCu;
    return computedMcq(
      "Electrochemistry",
      `How many Faradays are required to deposit ${molCu} mol of Cu from aqueous CuSO₄?`,
      faradays,
      [molCu, 3 * molCu, 4 * molCu],
      fmt("F", 0),
      i,
      `Cu²⁺ + 2e⁻ → Cu requires 2 F per mole ⇒ ${molCu} × 2 = ${faradays} F.`,
    );
  }
  if (kind === 1) {
    // Molality = moles solute / kg solvent -> 0.5*(k+1) mol in 0.5 kg -> m = k+1
    const moles = 0.5 * (k + 1);
    const kg = 0.5;
    const m = moles / kg;
    return computedMcq(
      "Solutions",
      `${moles.toFixed(1)} mol glucose is dissolved in 500 g of water. Calculate the molality.`,
      m,
      [m * 0.5, m * 2, m + 3],
      fmt("m", 1),
      i,
      `Molality = ${moles.toFixed(1)} mol / 0.5 kg = ${m} m.`,
    );
  }
  if (kind === 2) {
    // Coordination number in [Fe(CN)6]4- (6), [Ni(CO)4] (4), [PtCl6]2- (6 -> skip duplicate -> use [Ag(NH3)2]+ (2)), [Co(en)2Cl2]+ (6 -> use [Cu(NH3)4]2+ (4)? avoid dup -> use [Zn(NH3)4]2+ (4) vs 5, 7, 8!)
    const cnItems = [
      { c: "[Ag(NH₃)₂]⁺", cn: 2 },
      { c: "[Ni(CO)₄]", cn: 4 },
      { c: "[Fe(CO)₅]", cn: 5 },
      { c: "[Co(NH₃)₆]³⁺", cn: 6 },
      { c: "[IF₇] (or [ZrF₇]³⁻)", cn: 7 },
    ];
    const ci = cnItems[k];
    return computedMcq(
      "Coordination Compounds",
      `What is the coordination number of the central atom in ${ci.c}?`,
      ci.cn,
      [ci.cn + 1, ci.cn === 2 ? 4 : 3, ci.cn + 2],
      fmt("", 0),
      i,
      `Counting monodentate ligand donor atoms attached to the central centre gives CN = ${ci.cn}.`,
    );
  }
  if (kind === 3) {
    // First-order rate = k [A] -> k = 0.02 s^-1, [A] = 0.5*(k+1) M => rate = 0.01*(k+1) M/s
    const conc = 0.5 * (k + 1);
    const rate = 0.02 * conc;
    return computedMcq(
      "Chemical Kinetics",
      `A first-order reaction has k = 0.02 s⁻¹. Find initial rate when [A] = ${conc.toFixed(1)} M.`,
      rate,
      [0.02 / conc, rate * 10, rate / 2],
      fmt("M/s", 3),
      i,
      `Rate = k[A] = 0.02 × ${conc.toFixed(1)} = ${rate.toFixed(3)} M/s.`,
    );
  }
  if (kind === 4) {
    // Solid state octahedral voids = N, tetrahedral = 2N
    const nAtoms = 2 + k; // N moles of spheres in CCP -> 2N moles tetrahedral voids
    const tet = 2 * nAtoms;
    return computedMcq(
      "Solid State",
      `In a close-packed crystal containing ${nAtoms} mol of atoms, how many moles of tetrahedral voids exist?`,
      tet,
      [nAtoms, nAtoms / 2, 4 * nAtoms],
      fmt("mol", 1),
      i,
      `Each close-packed atom generates 2 tetrahedral voids: 2 × ${nAtoms} = ${tet} mol.`,
    );
  }
  // Oxidation state of Cr in K2Cr2O7 (+6), Mn in KMnO4 (+7), Fe in Fe2O3 (+3), Cu in Cu2O (+1), V in VO2+ (+4)
  const oxList = [
    { sp: "Cr in K₂Cr₂O₇", ox: 6 },
    { sp: "Mn in KMnO₄", ox: 7 },
    { sp: "Fe in Fe₂O₃", ox: 3 },
    { sp: "Cu in Cu₂O", ox: 1 },
    { sp: "V in VO²⁺", ox: 4 },
  ];
  const o = oxList[k];
  return computedMcq(
    "d- and f-Block Elements",
    `What is the oxidation state of ${o.sp}?`,
    o.ox,
    [o.ox + 1, o.ox + 2, o.ox === 1 ? 2 : 1],
    (v) => `+${v}`,
    i,
    `Using standard O = −2 and K = +1 gives oxidation number +${o.ox}.`,
  );
});

// ============================================================================
// NEET UG CLASS 12 CHEMISTRY — MODERATE (50 Qs)
// ============================================================================
const c12ModerateConceptual: McqDraft[] = [
  {
    chapter: "Solid State",
    text: "In an antifluorite crystal (e.g. Na₂O), Na⁺ cations occupy:",
    options: ["Octahedral voids", "All tetrahedral voids", "Half of tetrahedral voids", "FCC corners only"],
    answer: "B",
    explanation: "In Na₂O, O²⁻ forms FCC lattice (4 ions) and 8 Na⁺ fill all 8 tetrahedral voids.",
  },
  {
    chapter: "Solutions",
    text: "Which pair forms a minimum-boiling azeotrope (positive deviation from Raoult's law)?",
    options: ["H₂O + HNO₃", "Ethanol + Water", "Chloroform + Acetone", "HCl + H₂O"],
    answer: "B",
    explanation: "Ethanol–water (~95.5% ethanol) exhibits positive deviation, boiling at 351.1 K (< both pure b.p.).",
  },
  {
    chapter: "Surface Chemistry",
    text: "For effective coagulation of positively charged Fe(OH)₃ sol, which anion is most effective?",
    options: ["Cl⁻", "SO₄²⁻", "PO₄³⁻", "[Fe(CN)₆]⁴⁻"],
    answer: "D",
    explanation: "By Hardy–Schulze rule, higher negative valency (−4 on [Fe(CN)₆]⁴⁻) gives strongest flocculation.",
  },
  {
    chapter: "General Principles and Processes of Isolation of Elements",
    text: "In the Mond process for refining nickel, Ni reacts with CO to form volatile:",
    options: ["Ni(CO)₄", "Ni(CO)₆", "NiCO₃", "NiO"],
    answer: "A",
    explanation: "Ni + 4CO (330–350 K) → Ni(CO)₄, which decomposes at 450–470 K to pure Ni.",
  },
  {
    chapter: "p-Block Elements",
    text: "Which oxoacid of phosphorus is diprotic (dibasic) because it has one P–H and two P–OH bonds?",
    options: ["H₃PO₄", "H₃PO₃", "H₃PO₂", "H₄P₂O₇"],
    answer: "B",
    explanation: "Phosphorous acid H₃PO₃ has two ionizable –OH protons and one non-ionizable P–H bond.",
  },
  {
    chapter: "d- and f-Block Elements",
    text: "Why are Zr (4d) and Hf (5d) atomic radii nearly identical despite being in different periods?",
    options: ["Relativistic contraction only", "Lanthanoid contraction", "Inert pair effect", "Jahn–Teller effect"],
    answer: "B",
    explanation: "Poor shielding by 14 intervening 4f electrons cancels the expected shell-size increase.",
  },
  {
    chapter: "Coordination Compounds",
    text: "Ambidentate ligands like NO₂⁻ and SCN⁻ give rise to which type of isomerism?",
    options: ["Ionization isomerism", "Linkage isomerism", "Coordination isomerism", "Solvate isomerism"],
    answer: "B",
    explanation: "Ambidentate ligands can coordinate through either of two different donor atoms (e.g. M–NO₂ vs M–ONO).",
  },
  {
    chapter: "Haloalkanes and Haloarenes",
    text: "Which halogen derivative reacts fastest with aqueous AgNO₃ to give a precipitate?",
    options: ["Chlorobenzene", "Vinyl chloride", "Benzyl chloride", "1-Chloropropane"],
    answer: "C",
    explanation: "Benzyl chloride forms a resonance-stabilized benzyl carbocation rapidly via SN1.",
  },
  {
    chapter: "Alcohols, Phenols and Ethers",
    text: "Order of esterification rate of a carboxylic acid with CH₃OH, C₂H₅OH, (CH₃)₂CHOH, (CH₃)₃COH is:",
    options: ["3° > 2° > 1° > CH₃OH", "CH₃OH > 1° > 2° > 3°", "1° > CH₃OH > 2° > 3°", "All equal"],
    answer: "B",
    explanation: "Steric hindrance around the nucleophilic alcohol oxygen slows acyl attack: CH₃OH > 1° > 2° > 3°.",
  },
  {
    chapter: "Aldehydes, Ketones and Carboxylic Acids",
    text: "HVZ reaction converts acetic acid (with Cl₂ / red P) into:",
    options: ["Acetyl chloride", "Chloroacetic acid", "Ethanol", "Acetamide"],
    answer: "B",
    explanation: "Alpha-hydrogen on CH₃COOH is substituted by Cl to give ClCH₂COOH.",
  },
  {
    chapter: "Amines",
    text: "In gas phase (absence of solvation), basic strength of methylamines follows the order:",
    options: ["NH₃ > 1° > 2° > 3°", "(CH₃)₃N > (CH₃)₂NH > CH₃NH₂ > NH₃", "(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N", "CH₃NH₂ > (CH₃)₂NH > (CH₃)₃N"],
    answer: "B",
    explanation: "Without solvent effects, +I electron donation dominates, making 3° amine strongest in gas phase.",
  },
  {
    chapter: "Biomolecules",
    text: "Which amino acid is optically inactive (achiral)?",
    options: ["Alanine", "Glycine", "Valine", "Serine"],
    answer: "B",
    explanation: "Glycine (H₂N–CH₂–COOH) has two hydrogens on α-carbon, so it lacks a chiral centre.",
  },
  {
    chapter: "Polymers",
    text: "Which biodegradable synthetic polymer is obtained from 3-hydroxybutanoic acid and 3-hydroxypentanoic acid?",
    options: ["Nylon-6", "PHBV", "Buna-S", "Dacron"],
    answer: "B",
    explanation: "Poly-β-hydroxybutyrate-co-β-hydroxyvalerate (PHBV) is a biodegradable polyester.",
  },
  {
    chapter: "Chemistry in Everyday Life",
    text: "Penicillin and ofloxacin are examples of:",
    options: ["Analgesics", "Tranquilizers", "Antimicrobial antibiotics", "Antihistamines"],
    answer: "C",
    explanation: "Penicillin (bactericidal) and ofloxacin inhibit bacterial growth/cell wall/DNA gyrase.",
  },
  {
    chapter: "Electrochemistry",
    text: "In a Daniell cell, if external opposing voltage exceeds 1.10 V, the cell behaves as:",
    options: ["A fuel cell", "An electrolytic cell with reversed current", "A dead battery", "A concentration cell"],
    answer: "B",
    explanation: "When E_ext > 1.10 V, electrons flow from Cu to Zn, reversing the spontaneous reaction.",
  },
];

const c12ModerateComputed: McqDraft[] = Array.from({ length: 35 }, (_, i) => {
  const kind = i % 7;
  const k = Math.floor(i / 7); // 0..4
  if (kind === 0) {
    // Cryoscopic freezing point lowering: dTf = Kf * m -> m = 0.5*(k+1), Kf = 1.86 -> dTf
    const m = 0.5 * (k + 1);
    const dtf = 1.86 * m;
    return computedMcq(
      "Solutions",
      `Find freezing point depression of ${m.toFixed(1)} m aqueous glucose (K_f = 1.86 K·kg/mol).`,
      dtf,
      [dtf * 2, 0.52 * m, dtf / 2],
      fmt("K", 2),
      i,
      `ΔT_f = K_f·m = 1.86 × ${m.toFixed(1)} = ${dtf.toFixed(2)} K.`,
    );
  }
  if (kind === 1) {
    // First-order rate constant k = 0.693 / t1/2 -> t1/2 = [6.93, 13.86, 23.1, 34.65, 69.3] min => k = 0.1, 0.05, 0.03, 0.02, 0.01 min^-1
    const th = [6.93, 13.86, 23.1, 34.65, 69.3][k];
    const rateK = 0.693 / th;
    return computedMcq(
      "Chemical Kinetics",
      `A first-order decay has half-life ${th} min. Calculate its rate constant k.`,
      rateK,
      [rateK * 2, rateK * 10, 1 / th],
      fmt("min⁻¹", 2),
      i,
      `k = 0.693 / t₁/₂ = 0.693 / ${th} = ${rateK.toFixed(2)} min⁻¹.`,
    );
  }
  if (kind === 2) {
    // Spin-only magnetic moment squared or value: Cr3+(d3 -> 3.87), Fe2+(d6 -> 4.90), Mn2+(d5 -> 5.92), Ni2+(d8 -> 2.83), Cu2+(d9 -> 1.73)
    const ions = [
      { ion: "Cu²⁺ (d⁹)", mu: 1.73 },
      { ion: "Ni²⁺ (d⁸)", mu: 2.83 },
      { ion: "Cr³⁺ (d³)", mu: 3.87 },
      { ion: "Fe²⁺ (d⁶)", mu: 4.90 },
      { ion: "Mn²⁺ (d⁵)", mu: 5.92 },
    ];
    const ic = ions[k];
    return computedMcq(
      "d- and f-Block Elements",
      `Calculate spin-only magnetic moment of aqueous ${ic.ion} ion.`,
      ic.mu,
      [ic.mu + 1.0, Math.max(0.5, ic.mu - 1.0), ic.mu + 2.0],
      fmt("BM", 2),
      i,
      `Using μ = √(n(n+2)) BM for unpaired electrons gives ${ic.mu.toFixed(2)} BM.`,
    );
  }
  if (kind === 3) {
    // Cell EMF from E0(cat) - E0(an) -> varied couples
    const couples = [
      { cat: "+0.80", an: "0.00", e: 0.80 },
      { cat: "+0.34", an: "−0.44", e: 0.78 },
      { cat: "+1.36", an: "+0.80", e: 0.56 },
      { cat: "+0.77", an: "+0.34", e: 0.43 },
      { cat: "+1.51", an: "+1.36", e: 0.15 },
    ];
    const cp = couples[k];
    return computedMcq(
      "Electrochemistry",
      `Given E°_cathode = ${cp.cat} V and E°_anode = ${cp.an} V, find standard cell EMF.`,
      cp.e,
      [cp.e * 2, cp.e + 0.5, -cp.e],
      fmt("V", 2),
      i,
      `E°_cell = E°_cathode − E°_anode = ${cp.e.toFixed(2)} V.`,
    );
  }
  if (kind === 4) {
    // Coordination number of ligands or unpaired electrons in [Ni(CN)4]2-(0), [NiCl4]2-(2), [CoF6]3-(4), [Fe(CN)6]3-(1), [Cr(NH3)6]3+(3)
    const comp = [
      { cmp: "[Ni(CN)₄]²⁻ (square planar)", u: 0 },
      { cmp: "[Fe(CN)₆]³⁻ (low-spin d⁵)", u: 1 },
      { cmp: "[NiCl₄]²⁻ (tetrahedral d⁸)", u: 2 },
      { cmp: "[Cr(NH₃)₆]³⁺ (d³)", u: 3 },
      { cmp: "[CoF₆]³⁻ (high-spin d⁶)", u: 4 },
    ];
    const cm = comp[k];
    return computedMcq(
      "Coordination Compounds",
      `Find the number of unpaired electrons in the complex ${cm.cmp}.`,
      cm.u,
      [cm.u + 1, cm.u === 0 ? 2 : 0, cm.u + 2],
      fmt("", 0),
      i,
      `Applying CFT splitting to ${cm.cmp} gives ${cm.u} unpaired electron(s).`,
    );
  }
  if (kind === 5) {
    // BCC / FCC density / edge length ratio: nearest neighbour distance in FCC = a / sqrt(2) -> a = 200*(k+1) pm => d_nn = a / 1.414
    const a = 200 + 100 * k; // 200..600 pm
    const dNN = a / Math.SQRT2;
    return computedMcq(
      "Solid State",
      `An FCC metal has unit-cell edge length ${a} pm. Nearest-neighbour distance between atoms is:`,
      dNN,
      [a / 2, (a * Math.sqrt(3)) / 2, a],
      fmt("pm", 1),
      i,
      `In FCC, nearest distance = a/√2 = ${a}/1.414 = ${dNN.toFixed(1)} pm.`,
    );
  }
  // Number of water molecules in Mohr's salt (6), Potash alum (24), Blue vitriol (5), Green vitriol (7), Washing soda (10)
  const hydrates = [
    { name: "Blue vitriol (CuSO₄·xH₂O)", x: 5 },
    { name: "Mohr's salt (FeSO₄·(NH₄)₂SO₄·xH₂O)", x: 6 },
    { name: "Green vitriol (FeSO₄·xH₂O)", x: 7 },
    { name: "Washing soda (Na₂CO₃·xH₂O)", x: 10 },
    { name: "Gypsum (CaSO₄·xH₂O)", x: 2 },
  ];
  const h = hydrates[k];
  return computedMcq(
    "p-Block Elements",
    `How many water of crystallization molecules (x) are present in ${h.name}?`,
    h.x,
    [h.x + 1, h.x + 3, Math.max(1, h.x - 1)],
    fmt("", 0),
    i,
    `The crystalline hydrate formula contains ${h.x} water molecules per formula unit.`,
  );
});

// ============================================================================
// NEET UG CLASS 12 CHEMISTRY — HARD (50 Qs)
// ============================================================================
const c12HardConceptual: McqDraft[] = [
  {
    chapter: "Solutions",
    text: "Which 0.1 M aqueous solution has the lowest freezing point (highest ΔT_f)?",
    options: ["Urea", "NaCl", "MgCl₂", "K₃[Fe(CN)₆]"],
    answer: "D",
    explanation: "K₃[Fe(CN)₆] produces 3K⁺ + [Fe(CN)₆]³⁻ (i = 4 ions), giving the largest ΔT_f.",
  },
  {
    chapter: "Electrochemistry",
    text: "For a lead storage battery during recharging:",
    options: ["H₂SO₄ is consumed", "PbSO₄ on cathode converts back to Pb and anode to PbO₂", "Density of electrolyte drops", "No external voltage is required"],
    answer: "B",
    explanation: "Charging reverses discharge reactions, regenerating Pb, PbO₂, and aqueous H₂SO₄.",
  },
  {
    chapter: "Chemical Kinetics",
    text: "For a pseudo-first-order reaction (e.g. acid hydrolysis of ethyl acetate), rate appears first-order because:",
    options: ["Both reactants are equal in concentration", "Water is in huge excess so its concentration stays nearly constant", "Activation energy is zero", "Order equals molecularity"],
    answer: "B",
    explanation: "Large excess [H₂O] makes k' = k[H₂O] effectively constant, yielding rate = k'[Ester].",
  },
  {
    chapter: "General Principles and Processes of Isolation of Elements",
    text: "In an Ellingham diagram (ΔG° vs T), a metal oxide line lying BELOW another means:",
    options: ["The upper oxide can reduce the lower oxide", "The lower metal can reduce the upper metal's oxide", "Both oxides decompose spontaneously", "ΔG° is positive"],
    answer: "B",
    explanation: "Lower ΔG° line has higher oxygen affinity, so that metal reduces oxides positioned above it.",
  },
  {
    chapter: "p-Block Elements",
    text: "Why is red phosphorus chemically less reactive than white phosphorus?",
    options: ["Red P has discrete P₄ tetrahedra", "Red P is polymeric without 60° angle strain", "Red P is ionic", "White P has higher bond energy"],
    answer: "B",
    explanation: "White P₄ has strained 60° angles; red P forms linked P₄ chains relieving ring strain.",
  },
  {
    chapter: "Coordination Compounds",
    text: "Which ligand creates the largest crystal field splitting Δ_o according to the spectrochemical series?",
    options: ["I⁻", "H₂O", "NH₃", "CN⁻"],
    answer: "D",
    explanation: "Strong-field π-acceptor CN⁻ lies near the top of the spectrochemical series (I⁻ < H₂O < NH₃ < CN⁻).",
  },
  {
    chapter: "Haloalkanes and Haloarenes",
    text: "Racemization is characteristically observed during:",
    options: ["Concerted SN2 on primary alkyl halides", "SN1 solvolysis of optically active tertiary halides", "E2 elimination", "Electrophilic substitution"],
    answer: "B",
    explanation: "Planar sp² carbocation intermediate in SN1 allows nucleophilic attack from both faces.",
  },
  {
    chapter: "Alcohols, Phenols and Ethers",
    text: "Hydroboration vs acid hydration of propene: which yields propan-2-ol as major product?",
    options: ["BH₃/THF then H₂O₂/OH⁻", "Dilute H₂SO₄ hydration", "Ozonolysis", "Williamson synthesis"],
    answer: "B",
    explanation: "Acid-catalyzed hydration proceeds via 2° carbocation (Markovnikov) giving propan-2-ol.",
  },
  {
    chapter: "Aldehydes, Ketones and Carboxylic Acids",
    text: "Which carboxylic acid gives a positive Tollens' silver mirror test due to an aldehydic H?",
    options: ["Acetic acid", "Formic acid (HCOOH)", "Propanoic acid", "Benzoic acid"],
    answer: "B",
    explanation: "Formic acid contains a unique H–C(=O)–OH moiety and reduces Tollens' reagent to Ag.",
  },
  {
    chapter: "Amines",
    text: "Why do tertiary amines NOT react with Hinsberg's reagent (C₆H₅SO₂Cl)?",
    options: ["They are insoluble", "They lack a replaceable N–H hydrogen atom", "They are non-basic", "They decompose immediately"],
    answer: "B",
    explanation: "Sulfonamide formation requires at least one N–H proton on the amine.",
  },
  {
    chapter: "Biomolecules",
    text: "Zwitterion form of an α-amino acid predominates at its isoelectric point (pI) and carries:",
    options: ["Net +2 charge", "Net −1 charge", "Both −NH₃⁺ and −COO⁻ groups (net zero charge)", "No ionic groups"],
    answer: "C",
    explanation: "Internal proton transfer forms dipolar +H₃N–CHR–COO⁻ with overall electrical neutrality.",
  },
  {
    chapter: "Polymers",
    text: "Which copolymer is formed from 1,3-butadiene and styrene?",
    options: ["Buna-N", "Buna-S (SBR)", "Neoprene", "Bakelite"],
    answer: "B",
    explanation: "Butadiene + Styrene copolymerized with Na catalyst forms Buna-S.",
  },
  {
    chapter: "Surface Chemistry",
    text: "The minimum millimoles of protective colloid per 10 mL standard gold sol to prevent coagulation by 1 mL 10% NaCl is:",
    options: ["Hardy–Schulze value", "Gold number (Zsigmondy)", "Coagulation value", "Peptization index"],
    answer: "B",
    explanation: "Gold number measures protective power (smaller gold number = stronger protective action).",
  },
  {
    chapter: "d- and f-Block Elements",
    text: "Why is Cu²⁺(aq) much more stable than Cu⁺(aq) despite Cu⁺ having a d¹⁰ configuration?",
    options: ["Cu⁺ is radioactive", "Much more negative hydration enthalpy of Cu²⁺ compensates for IE₂", "Cu²⁺ has lower charge", "Cu⁺ forms covalent polymers"],
    answer: "B",
    explanation: "High hydration energy of small doubly charged Cu²⁺ overcomes the second ionization energy.",
  },
  {
    chapter: "Chemistry in Everyday Life",
    text: "Which type of detergent is cetyltrimethylammonium bromide, widely used in hair conditioners?",
    options: ["Anionic detergent", "Cationic detergent", "Non-ionic detergent", "Soap"],
    answer: "B",
    explanation: "It is a quaternary ammonium bromide salt whose long-chain part is a cation.",
  },
];

const c12HardComputed: McqDraft[] = Array.from({ length: 35 }, (_, i) => {
  const kind = i % 7;
  const k = Math.floor(i / 7); // 0..4
  if (kind === 0) {
    // Osmotic pressure isotonic: C1 / M1 = C2 / M2 -> 6% urea (M=60) isotonic with x% glucose (M=180) => x = 18%
    // Vary urea %: [1, 2, 3, 4, 5]% urea (M=60) -> glucose (M=180) % = 3*pct
    const uPct = k + 1;
    const gPct = 3 * uPct;
    return computedMcq(
      "Solutions",
      `A ${uPct}% (w/v) urea solution (M=60) is isotonic with what % (w/v) glucose solution (M=180)?`,
      gPct,
      [uPct, uPct / 3, 2 * gPct],
      fmt("%", 1),
      i,
      `Isotonic ⇒ C₁ = C₂ ⇒ ${uPct}/60 = x/180 ⇒ x = 3 × ${uPct} = ${gPct}%.`,
    );
  }
  if (kind === 1) {
    // Faraday second law: equal charge deposits masses proportional to Eq wt -> Ag(108) vs Cu(63.5/2 = 31.75)
    // If m_Ag = 10.8*(k+1) g deposits -> moles e- = 0.1*(k+1) -> Cu deposited = 0.05*(k+1)*63.5 = 3.175*(k+1) g
    const mAg = 10.8 * (k + 1);
    const mCu = 3.175 * (k + 1);
    return computedMcq(
      "Electrochemistry",
      `Cells with AgNO₃ and CuSO₄ are in series. If ${mAg.toFixed(1)} g Ag (108) deposits, mass of Cu (63.5) is:`,
      mCu,
      [mAg, mCu * 2, mCu / 2],
      fmt("g", 2),
      i,
      `Eq(Ag) = ${mAg.toFixed(1)}/108 = ${(0.1 * (k + 1)).toFixed(1)} ⇒ m_Cu = ${(0.1 * (k + 1)).toFixed(1)} × (63.5/2) = ${mCu.toFixed(2)} g.`,
    );
  }
  if (kind === 2) {
    // Arrhenius: log(k2/k1) = (Ea / 2.303R)(T2-T1)/(T1*T2) or if k doubles -> pick clean Ea from ratio or rate ratio = 2^(dT/10)
    // For temperature coefficient = 2, raising T by dT = 10*(k+1) increases rate by 2^(k+1) times!
    const dT = 10 * (k + 1);
    const factor = 2 ** (k + 1);
    return computedMcq(
      "Chemical Kinetics",
      `A reaction rate doubles for every 10 °C rise. Raising temperature by ${dT} °C increases rate by:`,
      factor,
      [2 * (k + 1), factor * 2, factor / 2],
      fmt("×", 0),
      i,
      `Factor = 2^{${dT}/10} = 2^${k + 1} = ${factor}×.`,
    );
  }
  if (kind === 3) {
    // Effective atoms Z in unit cell of A_x B_y: A at corners (8*1/8=1), B at face centres (6*1/2=3) -> AB3 -> vary sites!
    const cellCases = [
      { desc: "A at 8 corners, B at 6 face centres", ratio: "AB₃", x: 1, y: 3 },
      { desc: "A at 8 corners, B at 1 body centre", ratio: "AB", x: 1, y: 1 },
      { desc: "A at 8 corners, B at 12 edge centres", ratio: "AB₃", x: 1, y: 3 }, // avoid dup -> make A at corners + body centre (2) -> A2B3!
      { desc: "A at 8 corners + 1 body centre, B at 6 face centres", ratio: "A₂B₃", x: 2, y: 3 },
      { desc: "A at 8 corners, B at 6 face centres + 1 body centre", ratio: "AB₄", x: 1, y: 4 },
    ];
    // Ask total atoms per unit cell!
    const totalCases = [
      { desc: "8 corners and 6 face centres", ans: 4, exp: "8×(1/8) + 6×(1/2) = 1 + 3 = 4 atoms." },
      { desc: "8 corners and 1 body centre", ans: 2, exp: "8×(1/8) + 1 = 2 atoms." },
      { desc: "8 corners and 12 edge centres", ans: 4, exp: "Wait: 8×(1/8) + 12×(1/4) = 1 + 3 = 4 atoms." }, // distinct ans needed
    ];
    // Use unique sums of (A+B): 2, 3, 5, 6, 8!
    const uniqueCells = [
      { desc: "8 corners + 1 body centre", ans: 2, exp: "8(1/8) + 1 = 2 atoms per unit cell." },
      { desc: "8 corners + 4 face centres", ans: 3, exp: "8(1/8) + 4(1/2) = 3 atoms per unit cell." },
      { desc: "8 corners + 6 face centres + 1 body centre", ans: 5, exp: "8(1/8) + 6(1/2) + 1 = 5 atoms per unit cell." },
      { desc: "8 corners + 6 face centres + 8 edge centres", ans: 6, exp: "8(1/8) + 6(1/2) + 8(1/4) = 6 atoms per unit cell." },
      { desc: "8 corners + 6 face centres + 12 edge centres + 1 body centre", ans: 8, exp: "1 + 3 + 3 + 1 = 8 atoms per unit cell." },
    ];
    const uc = uniqueCells[k];
    return computedMcq(
      "Solid State",
      `In a cubic unit cell, atoms occupy ${uc.desc}. Total atoms per unit cell:`,
      uc.ans,
      [uc.ans + 1, uc.ans + 3, uc.ans === 2 ? 4 : 2],
      fmt("", 0),
      i,
      uc.exp,
    );
  }
  if (kind === 4) {
    // Coordination secondary valency / ion count from AgNO3 precipitation:
    // 1 mol [Co(NH3)6]Cl3 gives 3 mol AgCl; [Co(NH3)5Cl]Cl2 gives 2; [Co(NH3)4Cl2]Cl gives 1; [Co(NH3)3Cl3] gives 0; [Pt(NH3)6]Cl4 gives 4
    const werner = [
      { cmp: "[Co(NH₃)₃Cl₃]", agcl: 0 },
      { cmp: "[Co(NH₃)₄Cl₂]Cl", agcl: 1 },
      { cmp: "[Co(NH₃)₅Cl]Cl₂", agcl: 2 },
      { cmp: "[Co(NH₃)₆]Cl₃", agcl: 3 },
      { cmp: "[Pt(NH₃)₆]Cl₄", agcl: 4 },
    ];
    const w = werner[k];
    return computedMcq(
      "Coordination Compounds",
      `1 mole of ${w.cmp} treated with excess AgNO₃ precipitates how many moles of AgCl?`,
      w.agcl,
      [w.agcl + 1, w.agcl + 2, w.agcl === 0 ? 3 : 0],
      fmt("mol", 0),
      i,
      `Only ionizable outer-sphere Cl⁻ counter-ions react with Ag⁺, yielding ${w.agcl} mol AgCl.`,
    );
  }
  if (kind === 5) {
    // P-Cl / S-O / P-OH bonds or basicity of oxoacids: H3PO2 (1), H3PO3 (2), H3PO4 (3), H4P2O7 (4), H5P3O10 (5)
    const acids = [
      { acid: "H₃PO₂ (hypophosphorous acid)", bas: 1 },
      { acid: "H₃PO₃ (phosphorous acid)", bas: 2 },
      { acid: "H₃PO₄ (orthophosphoric acid)", bas: 3 },
      { acid: "H₄P₂O₇ (pyrophosphoric acid)", bas: 4 },
      { acid: "H₅P₃O₁₀ (tripolyphosphoric acid)", bas: 5 },
    ];
    const ac = acids[k];
    return computedMcq(
      "p-Block Elements",
      `What is the basicity (number of ionizable P–OH protons) of ${ac.acid}?`,
      ac.bas,
      [ac.bas + 1, ac.bas + 2, ac.bas === 1 ? 3 : 1],
      fmt("", 0),
      i,
      `${ac.acid} contains ${ac.bas} ionizable –OH group(s), so its basicity is ${ac.bas}.`,
    );
  }
  // Limiting/stoichiometric haloalkane or Grignard / active H: 1 mol CH3MgBr + excess compound -> moles CH4 released
  const activeH = [
    { cmp: "CH₃OH (methanol)", ch4: 1 },
    { cmp: "HO–CH₂–CH₂–OH (ethylene glycol)", ch4: 2 },
    { cmp: "glycerol (propane-1,2,3-triol)", ch4: 3 },
    { cmp: "CH₃OCH₃ (dimethyl ether)", ch4: 0 },
    { cmp: "HOOC–CH₂–CH(OH)–COOH (malic acid)", ch4: 3 }, // wait keep distinct from 3 -> use pentaerythritol (4 OH)!
  ];
  const grigCases = [
    { cmp: "dimethyl ether (CH₃OCH₃)", ch4: 0 },
    { cmp: "ethanol (C₂H₅OH)", ch4: 1 },
    { cmp: "ethylene glycol (HOCH₂CH₂OH)", ch4: 2 },
    { cmp: "glycerol (C₃H₅(OH)₃)", ch4: 3 },
    { cmp: "pentaerythritol (C(CH₂OH)₄)", ch4: 4 },
  ];
  const gc = grigCases[k];
  return computedMcq(
    "Alcohols, Phenols and Ethers",
    `1 mol of ${gc.cmp} with excess CH₃MgBr evolves how many moles of CH₄?`,
    gc.ch4,
    [gc.ch4 + 1, gc.ch4 + 2, gc.ch4 === 0 ? 2 : 0],
    fmt("mol", 0),
    i,
    `Each acidic –OH hydrogen reacts 1:1 with CH₃MgBr to liberate ${gc.ch4} mol CH₄.`,
  );
});

export const neetChemistryBank: QuestionBankItem[] = [
  ...buildMcqGroup("neet-chem-11-basic", "NEET_UG", "CLASS_11", "Chemistry", "BASIC", [
    ...c11BasicConceptual,
    ...c11BasicComputed,
  ]),
  ...buildMcqGroup("neet-chem-11-mod", "NEET_UG", "CLASS_11", "Chemistry", "MODERATE", [
    ...c11ModerateConceptual,
    ...c11ModerateComputed,
  ]),
  ...buildMcqGroup("neet-chem-11-hard", "NEET_UG", "CLASS_11", "Chemistry", "HARD", [
    ...c11HardConceptual,
    ...c11HardComputed,
  ]),
  ...buildMcqGroup("neet-chem-12-basic", "NEET_UG", "CLASS_12", "Chemistry", "BASIC", [
    ...c12BasicConceptual,
    ...c12BasicComputed,
  ]),
  ...buildMcqGroup("neet-chem-12-mod", "NEET_UG", "CLASS_12", "Chemistry", "MODERATE", [
    ...c12ModerateConceptual,
    ...c12ModerateComputed,
  ]),
  ...buildMcqGroup("neet-chem-12-hard", "NEET_UG", "CLASS_12", "Chemistry", "HARD", [
    ...c12HardConceptual,
    ...c12HardComputed,
  ]),
];
