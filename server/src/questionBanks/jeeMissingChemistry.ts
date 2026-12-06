import { buildMcqGroup, buildNumericDraft, computedMcq, type McqDraft } from "./helpers.js";
import type { QuestionBankItem } from "./types.js";

const fmt = (unit: string, dp = 2) => (v: number) => {
  const num = Number.isInteger(v) ? String(v) : Number(v.toFixed(dp)).toString();
  return unit ? `${num} ${unit}` : num;
};

// ============================================================================
// JEE MAIN CLASS 12 CHEMISTRY — BASIC (50 Qs)
// Official NTA active chapters: Solutions, Electrochemistry, Chemical Kinetics,
// p-Block Elements, d- and f-Block Elements, Coordination Compounds,
// Haloalkanes & Haloarenes, Alcohols Phenols & Ethers,
// Aldehydes Ketones & Carboxylic Acids, Amines, Biomolecules
// ============================================================================
const jeeMain12BasicConceptual: McqDraft[] = [
  {
    chapter: "Solutions",
    text: "Which concentration unit of a solution remains invariant with temperature changes?",
    options: ["Molarity (M)", "Molality (m)", "Formality (F)", "Volume percentage (v/v)"],
    answer: "B",
    explanation: "Molality is moles of solute per kg of solvent; mass does not vary with temperature.",
  },
  {
    chapter: "Solutions",
    text: "At constant temperature, Henry's law states that solubility of a gas in a liquid is proportional to:",
    options: ["Molar mass of gas", "Partial pressure of the gas above the solution", "Density of solvent", "Viscosity of liquid"],
    answer: "B",
    explanation: "By Henry's law, p = K_H · x, so mole-fraction solubility rises with partial pressure.",
  },
  {
    chapter: "Electrochemistry",
    text: "In a standard hydrogen electrode (SHE) at 298 K, the assigned standard electrode potential is:",
    options: ["+1.00 V", "0.00 V", "-0.76 V", "+0.34 V"],
    answer: "B",
    explanation: "By IUPAC convention, SHE is assigned E° = 0.00 V at all temperatures.",
  },
  {
    chapter: "Electrochemistry",
    text: "Kohlrausch's law of independent migration of ions applies strictly at:",
    options: ["1 M concentration", "Infinite dilution (zero concentration)", "Saturation point", "Molten state only"],
    answer: "B",
    explanation: "At infinite dilution interionic attractions vanish, making Λ°_m additive over ions.",
  },
  {
    chapter: "Chemical Kinetics",
    text: "Which reaction order has a half-life t_{1/2} completely independent of initial concentration?",
    options: ["Zero order", "First order", "Second order", "Third order"],
    answer: "B",
    explanation: "For first-order kinetics, t_{1/2} = ln(2)/k, independent of [A]₀.",
  },
  {
    chapter: "Chemical Kinetics",
    text: "According to collision theory, only those molecular collisions yield products that possess:",
    options: ["Low kinetic energy", "Energy ≥ threshold energy and proper orientation", "Zero activation energy", "Equal masses"],
    answer: "B",
    explanation: "Effective collisions require both sufficient energy (E ≥ E_a) and favourable orientation.",
  },
  {
    chapter: "p-Block Elements",
    text: "Which Group 15 hydride is the strongest reducing agent among NH₃, PH₃, AsH₃, SbH₃?",
    options: ["NH₃", "PH₃", "AsH₃", "SbH₃"],
    answer: "D",
    explanation: "E–H bond dissociation enthalpy decreases down Group 15, making SbH₃ strongest reducer.",
  },
  {
    chapter: "p-Block Elements",
    text: "Which halogen possesses the highest negative electron gain enthalpy in the periodic table?",
    options: ["Fluorine", "Chlorine", "Bromine", "Iodine"],
    answer: "B",
    explanation: "Small compact 2p orbitals in F cause interelectronic repulsion, so Cl releases more energy.",
  },
  {
    chapter: "d- and f-Block Elements",
    text: "Which 3d-series element has the ground-state electronic configuration [Ar] 3d⁵ 4s¹?",
    options: ["Manganese", "Chromium", "Vanadium", "Iron"],
    answer: "B",
    explanation: "Chromium (Z = 24) adopts [Ar] 3d⁵ 4s¹ due to exchange energy stability of half-filled 3d.",
  },
  {
    chapter: "d- and f-Block Elements",
    text: "Which oxidation state is most characteristic and common across all lanthanoids?",
    options: ["+2", "+3", "+4", "+5"],
    answer: "B",
    explanation: "All lanthanoids predominantly exhibit the +3 oxidation state.",
  },
  {
    chapter: "Coordination Compounds",
    text: "According to Werner's theory, primary valency of a metal in a coordination complex corresponds to:",
    options: ["Coordination number", "Oxidation state (ionizable)", "Number of π-bonds", "Ligand denticity"],
    answer: "B",
    explanation: "Primary valency is ionizable and equals the central metal's oxidation number.",
  },
  {
    chapter: "Coordination Compounds",
    text: "EDTA⁴⁻ (ethylenediaminetetraacetate ion) acts as what type of ligand?",
    options: ["Monodentate", "Bidentate", "Hexadentate", "Ambidentate"],
    answer: "C",
    explanation: "EDTA⁴⁻ coordinates through two N atoms and four carboxylate O atoms (6 donor sites).",
  },
  {
    chapter: "Haloalkanes and Haloarenes",
    text: "Wurtz reaction treats an alkyl halide with metallic sodium in dry ether to give:",
    options: ["Alkenes", "Symmetrical higher alkanes", "Alcohols", "Aldehydes"],
    answer: "B",
    explanation: "2R–X + 2Na → R–R + 2NaX in dry ether.",
  },
  {
    chapter: "Haloalkanes and Haloarenes",
    text: "Which solvent favours SN2 nucleophilic substitution over SN1?",
    options: ["Water (polar protic)", "Formic acid (polar protic)", "DMSO or acetone (polar aprotic)", "Ethanol (polar protic)"],
    answer: "C",
    explanation: "Polar aprotic solvents leave the nucleophile unsolvated and reactive for SN2 attack.",
  },
  {
    chapter: "Alcohols, Phenols and Ethers",
    text: "Phenol is much more acidic than ethanol primarily because:",
    options: ["Phenoxide ion is resonance-stabilized", "Ethoxide ion is resonance-stabilized", "Phenol has higher molar mass", "Ethanol is sp² hybridized"],
    answer: "A",
    explanation: "Delocalization of negative charge over the benzene ring strongly stabilizes phenoxide ion.",
  },
  {
    chapter: "Alcohols, Phenols and Ethers",
    text: "Reimer–Tiemann reaction of phenol with CHCl₃ and aqueous NaOH introduces which group at ortho position?",
    options: ["−COOH", "−CHO", "−NO₂", "−CH₃"],
    answer: "B",
    explanation: "Dichlorocarbene (:CCl₂) reacts with phenoxide to yield salicylaldehyde (o-HO-C₆H₄CHO).",
  },
  {
    chapter: "Aldehydes, Ketones and Carboxylic Acids",
    text: "Rosenmund reduction converts an acyl chloride (RCOCl) into an aldehyde using:",
    options: ["LiAlH₄", "H₂ over Pd-BaSO₄", "NaBH₄", "Zn-Hg / HCl"],
    answer: "B",
    explanation: "Hydrogenation over poisoned Pd/BaSO₄ stops reduction cleanly at the aldehyde stage.",
  },
  {
    chapter: "Aldehydes, Ketones and Carboxylic Acids",
    text: "Which acid has the lowest pK_a (strongest acid) among acetic, chloroacetic, and trichloroacetic acids?",
    options: ["Acetic acid", "Chloroacetic acid", "Dichloroacetic acid", "Trichloroacetic acid"],
    answer: "D",
    explanation: "Three strongly electron-withdrawing −Cl groups stabilize trichloroacetate anion best.",
  },
  {
    chapter: "Amines",
    text: "Diazotization of aniline with NaNO₂ + HCl at 0–5 °C produces:",
    options: ["Nitrobenzene", "Benzenediazonium chloride", "Phenylhydrazine", "Azobenzene"],
    answer: "B",
    explanation: "Primary aromatic amines form stable diazonium salts (C₆H₅N₂⁺Cl⁻) at 273–278 K.",
  },
  {
    chapter: "Biomolecules",
    text: "Which vitamin is fat-soluble and essential for normal blood clotting?",
    options: ["Vitamin B₁₂", "Vitamin C", "Vitamin K", "Vitamin B₁"],
    answer: "C",
    explanation: "Vitamins A, D, E, K are fat-soluble; Vitamin K is required for prothrombin synthesis.",
  },
];

const jeeMain12BasicComputed: McqDraft[] = Array.from({ length: 30 }, (_, i) => {
  const kind = i % 6;
  const k = Math.floor(i / 6); // 0..4
  if (kind === 0) {
    // Raoult's law vapor pressure lowering: P_sol = x_solvent * P0
    const p0 = 100 + 20 * k;
    const xSolvent = 0.9;
    const pSol = p0 * xSolvent;
    return computedMcq(
      "Solutions",
      `Pure solvent has vapour pressure ${p0} mmHg. Adding non-volatile solute sets x_solvent = 0.90. P_sol:`,
      pSol,
      [p0 * 0.1, p0, pSol + 15],
      fmt("mmHg", 1),
      i,
      `By Raoult's law, P = x_solvent · P° = 0.90 × ${p0} = ${pSol} mmHg.`,
    );
  }
  if (kind === 1) {
    // Specific conductance kappa = G * G* (cell constant)
    const gStar = 0.5 + 0.25 * k;
    const cond = 0.02;
    const kappa = gStar * cond;
    return computedMcq(
      "Electrochemistry",
      `A cell with constant ${gStar.toFixed(2)} cm⁻¹ measures conductance 0.020 S. Conductivity κ is:`,
      kappa,
      [cond / gStar, gStar / cond, kappa * 10],
      fmt("S/cm", 4),
      i,
      `κ = G × G* = 0.020 × ${gStar.toFixed(2)} = ${kappa.toFixed(4)} S/cm.`,
    );
  }
  if (kind === 2) {
    // Zero-order half-life t1/2 = [A]0 / (2k)
    const a0 = 0.4 + 0.2 * k;
    const rateK = 0.02;
    const tHalf = a0 / (2 * rateK);
    return computedMcq(
      "Chemical Kinetics",
      `A zero-order reaction has k = 0.02 mol/L·s and [A]₀ = ${a0.toFixed(1)} M. Find half-life.`,
      tHalf,
      [a0 / rateK, (2 * a0) / rateK, tHalf / 2],
      fmt("s", 1),
      i,
      `For zero order, t₁/₂ = [A]₀/(2k) = ${a0.toFixed(1)} / 0.04 = ${tHalf.toFixed(1)} s.`,
    );
  }
  if (kind === 3) {
    // Coordination number in chelate/monodentate complexes
    const cnCases = [
      { cmp: "[Ni(en)₃]²⁺", ans: 6, exp: "en (ethylenediamine) is bidentate, so 3 × 2 = 6." },
      { cmp: "[Pt(NH₃)₄]²⁺", ans: 4, exp: "Four monodentate NH₃ ligands give CN = 4." },
      { cmp: "[Fe(C₂O₄)₃]³⁻", ans: 6, exp: "Oxalate (C₂O₄²⁻) is bidentate, so 3 × 2 = 6." },
      { cmp: "[Ag(CN)₂]⁻", ans: 2, exp: "Two monodentate CN⁻ ligands give CN = 2." },
      { cmp: "[Fe(CO)₅]", ans: 5, exp: "Five monodentate CO ligands give CN = 5." },
    ];
    const cc = cnCases[k];
    return computedMcq(
      "Coordination Compounds",
      `What is the coordination number of the central metal in ${cc.cmp}?`,
      cc.ans,
      [cc.ans + 2, cc.ans === 2 ? 4 : 3, cc.ans === 6 ? 8 : 6],
      fmt("", 0),
      i,
      cc.exp,
    );
  }
  if (kind === 4) {
    // Unpaired electrons in 3d ions
    const dIons = [
      { ion: "Ti³⁺ (3d¹)", ans: 1, exp: "Ti³⁺ has 1 electron in 3d orbital → 1 unpaired electron." },
      { ion: "V³⁺ (3d²)", ans: 2, exp: "V³⁺ has 2 electrons in separate 3d orbitals → 2 unpaired." },
      { ion: "Cr³⁺ (3d³)", ans: 3, exp: "Cr³⁺ has 3 electrons in separate 3d orbitals → 3 unpaired." },
      { ion: "Mn²⁺ (3d⁵)", ans: 5, exp: "Mn²⁺ has 5 electrons occupying all five 3d orbitals → 5 unpaired." },
      { ion: "Zn²⁺ (3d¹⁰)", ans: 0, exp: "Zn²⁺ has fully paired 3d¹⁰ subshell → 0 unpaired electrons." },
    ];
    const di = dIons[k];
    return computedMcq(
      "d- and f-Block Elements",
      `How many unpaired electrons are present in free gaseous ${di.ion}?`,
      di.ans,
      [di.ans + 1, di.ans + 2, di.ans === 0 ? 4 : 0],
      fmt("", 0),
      i,
      di.exp,
    );
  }
  // Number of peptide bonds in a linear polypeptide of N amino acids = N - 1
  const n = 5 + 3 * k;
  return computedMcq(
    "Biomolecules",
    `How many peptide linkages connect ${n} α-amino acid residues in a single linear peptide chain?`,
    n - 1,
    [n, n + 1, n - 2],
    fmt("", 0),
    i,
    `A linear chain of N residues is joined by N − 1 = ${n} − 1 = ${n - 1} peptide bonds.`,
  );
});

// ============================================================================
// JEE MAIN CLASS 12 CHEMISTRY — MODERATE (50 Qs)
// ============================================================================
const jeeMain12ModerateConceptual: McqDraft[] = [
  {
    chapter: "Solutions",
    text: "A binary mixture of chloroform and acetone exhibits negative deviation from Raoult's law because:",
    options: ["Chloroform and acetone repel each other", "They form intermolecular hydrogen bonding", "Vapour pressure rises above ideal", "ΔH_mix is positive"],
    answer: "B",
    explanation: "H-bonding between Cl₃C–H and O=C(CH₃)₂ reduces escaping tendency, lowering vapour pressure.",
  },
  {
    chapter: "Solutions",
    text: "Which colligative property is preferred for determining molar masses of proteins/polymers?",
    options: ["Elevation in boiling point", "Depression in freezing point", "Osmotic pressure", "Relative lowering of vapour pressure"],
    answer: "C",
    explanation: "Osmotic pressure is measurable at room temperature even for very dilute macromolecular solutions.",
  },
  {
    chapter: "Electrochemistry",
    text: "Given E°(X²⁺/X) = −2.37 V, E°(Y²⁺/Y) = −0.44 V, E°(Z⁺/Z) = +0.80 V, strongest reducing agent is:",
    options: ["X", "Y", "Z", "Z⁺"],
    answer: "A",
    explanation: "More negative reduction potential means stronger tendency to oxidize (stronger reducing agent).",
  },
  {
    chapter: "Chemical Kinetics",
    text: "If temperature of a reaction rises by 10 K near 300 K and rate doubles, the activation energy is ~:",
    options: ["5 kJ/mol", "53 kJ/mol", "150 kJ/mol", "530 kJ/mol"],
    answer: "B",
    explanation: "From ln 2 = (E_a/R)(10/(300×310)), E_a ≈ 53.6 kJ/mol.",
  },
  {
    chapter: "p-Block Elements",
    text: "Which xenon fluoride has a distorted octahedral (capped octahedral) geometry?",
    options: ["XeF₂", "XeF₄", "XeF₆", "XeOF₄"],
    answer: "C",
    explanation: "XeF₆ has 6 bond pairs and 1 stereochemically active lone pair (sp³d³), distorted octahedral.",
  },
  {
    chapter: "d- and f-Block Elements",
    text: "Why is Ce⁴⁺ a good oxidizing agent in aqueous solution?",
    options: ["Ce⁴⁺ gains an electron easily to reach stable Ce³⁺", "Ce⁴⁺ has d¹⁰ configuration", "Ce⁴⁺ is strongly basic", "Ce⁴⁺ is volatile"],
    answer: "A",
    explanation: "Ce³⁺ (4f¹) is the most stable lanthanoid state, so Ce⁴⁺ (E° = +1.74 V) readily oxidizes.",
  },
  {
    chapter: "Coordination Compounds",
    text: "According to Crystal Field Theory, the energy splitting Δ_t in tetrahedral complexes relates to Δ_o as:",
    options: ["Δ_t = Δ_o", "Δ_t = (4/9)Δ_o", "Δ_t = (9/4)Δ_o", "Δ_t = (1/2)Δ_o"],
    answer: "B",
    explanation: "Fewer ligands (4 vs 6) and indirect orbital approach yield Δ_t ≈ (4/9)Δ_o.",
  },
  {
    chapter: "Coordination Compounds",
    text: "Which complex exhibits geometrical (cis–trans) isomerism?",
    options: ["[Co(NH₃)₆]³⁺", "[Pt(NH₃)₂Cl₂] (square planar)", "[Ni(CO)₄]", "[Fe(CN)₆]³⁻"],
    answer: "B",
    explanation: "Square planar MA₂B₂ ([Pt(NH₃)₂Cl₂]) exists as cis (cisplatin) and trans isomers.",
  },
  {
    chapter: "Haloalkanes and Haloarenes",
    text: "Chlorobenzene undergoes nucleophilic substitution much slower than ethyl chloride because:",
    options: ["C–Cl bond in chlorobenzene has partial double-bond character", "Chlorobenzene is lighter", "Chlorobenzene lacks π-electrons", "Phenyl cation is very stable"],
    answer: "A",
    explanation: "Resonance delocalizes Cl lone pair into the ring, strengthening C–Cl bond and sp² C resists SN2.",
  },
  {
    chapter: "Alcohols, Phenols and Ethers",
    text: "Dehydration of butan-2-ol with concentrated H₂SO₄ at 443 K gives as major product:",
    options: ["But-1-ene", "But-2-ene", "Butane", "Diethyl ether"],
    answer: "B",
    explanation: "By Saytzeff's rule, acid-catalyzed dehydration favours the more substituted alkene (but-2-ene).",
  },
  {
    chapter: "Aldehydes, Ketones and Carboxylic Acids",
    text: "Which compound gives a yellow precipitate of iodoform (CHI₃) with I₂ / NaOH?",
    options: ["Pentan-3-one", "Pentan-2-one", "Benzaldehyde", "Methanal"],
    answer: "B",
    explanation: "Methyl ketones (CH₃CO–R) like pentan-2-one give a positive iodoform test.",
  },
  {
    chapter: "Aldehydes, Ketones and Carboxylic Acids",
    text: "Aldol condensation occurs in aldehydes or ketones containing at least one:",
    options: ["Aromatic ring", "α-Hydrogen atom", "Halogen atom", "Nitro group"],
    answer: "B",
    explanation: "Base abstracts an acidic α-H to form an enolate nucleophile for aldol addition.",
  },
  {
    chapter: "Amines",
    text: "Among CH₃NH₂, (CH₃)₂NH, and (CH₃)₃N in aqueous solution, which is the strongest base?",
    options: ["CH₃NH₂", "(CH₃)₂NH", "(CH₃)₃N", "NH₃"],
    answer: "B",
    explanation: "Combined +I, solvation, and steric factors make (CH₃)₂NH (2°) strongest in water.",
  },
  {
    chapter: "Amines",
    text: "Sandmeyer reaction converts benzenediazonium chloride to chlorobenzene using:",
    options: ["Cl₂ / FeCl₃", "CuCl / HCl", "HCl alone", "NaCl / H₂O"],
    answer: "B",
    explanation: "Cu(I) salts (CuCl/HCl or CuBr/HBr) replace the diazonium group via Sandmeyer reaction.",
  },
  {
    chapter: "Biomolecules",
    text: "Denaturation of a globular protein disrupts its:",
    options: ["Primary peptide sequence", "Secondary and tertiary 3D structures", "Amino acid composition", "Peptide covalent bonds"],
    answer: "B",
    explanation: "Heat or pH breaks H-bonds and hydrophobic interactions, unfolding 2°/3° structure while keeping 1° intact.",
  },
];

const jeeMain12ModerateComputed: McqDraft[] = Array.from({ length: 35 }, (_, i) => {
  const kind = i % 7;
  const k = Math.floor(i / 7); // 0..4
  if (kind === 0) {
    // Freezing point depression dTf = i * Kf * m; Kf = 1.86, CaCl2 i = 3
    const m = 0.2 * (k + 1); // 0.2..1.0
    const dTf = 3 * 1.86 * m;
    return computedMcq(
      "Solutions",
      `Find freezing point depression ΔT_f of ${m.toFixed(1)} m aqueous CaCl₂ (i=3, K_f=1.86 K·kg/mol).`,
      dTf,
      [1.86 * m, 2 * 1.86 * m, dTf / 2],
      fmt("K", 2),
      i,
      `ΔT_f = i·K_f·m = 3 × 1.86 × ${m.toFixed(1)} = ${dTf.toFixed(2)} K.`,
    );
  }
  if (kind === 1) {
    // Faraday: moles of Al deposited by 3*(k+1) Faradays -> Al3+ + 3e- -> Al => k+1 moles => (k+1)*27 g
    const faradays = 3 * (k + 1);
    const mass = 27 * (k + 1);
    return computedMcq(
      "Electrochemistry",
      `How many grams of Al (M = 27 g/mol) deposit when ${faradays} F charge passes through molten Al₂O₃?`,
      mass,
      [mass * 3, mass / 3, 27 * faradays],
      fmt("g", 1),
      i,
      `Al³⁺ + 3e⁻ → Al requires 3 F per mole; ${faradays} F deposits ${k + 1} mol = ${mass} g Al.`,
    );
  }
  if (kind === 2) {
    // First-order kinetics: k = (2.303 / t) log10(10) when [A] drops to 1/10 -> t = 2.303/k; or 90% completion = 3.32 * t1/2
    const tHalf = 5 * (k + 1); // 5, 10, 15, 20, 25 min -> time for 87.5% (3 half lives)
    const t875 = 3 * tHalf;
    return computedMcq(
      "Chemical Kinetics",
      `For a first-order reaction with t₁/₂ = ${tHalf} min, find time required for 87.5% completion.`,
      t875,
      [2 * tHalf, 4 * tHalf, tHalf * 1.75],
      fmt("min", 0),
      i,
      `12.5% remaining = (1/2)³ ⇒ 3 half-lives = 3 × ${tHalf} = ${t875} min.`,
    );
  }
  if (kind === 3) {
    // Molar conductivity Lam_m = 1000 * kappa / M
    const c = 0.05 * (k + 1); // 0.05..0.25 M
    const kappa = 0.01 * (k + 1); // S/cm -> ratio kappa/c = 0.2 => Lam_m = 200! Vary kappa independently:
    const kappas = [0.005, 0.012, 0.018, 0.032, 0.050];
    const kap = kappas[k];
    const lam = (1000 * kap) / c;
    return computedMcq(
      "Electrochemistry",
      `A ${c.toFixed(2)} M electrolyte has conductivity κ = ${kap} S/cm. Find molar conductivity Λ_m.`,
      lam,
      [lam / 10, lam * 10, kap / c],
      fmt("S·cm²/mol", 0),
      i,
      `Λ_m = 1000κ/M = 1000(${kap})/${c.toFixed(2)} = ${lam.toFixed(0)} S·cm²/mol.`,
    );
  }
  if (kind === 4) {
    // CFSE in octahedral high-spin / low-spin or t2g electrons
    const cfCases = [
      { label: "d⁴ high-spin octahedral complex", t2g: 3, eg: 1, cfse: -0.6 },
      { label: "d⁵ high-spin octahedral complex", t2g: 3, eg: 2, cfse: 0.0 },
      { label: "d⁶ low-spin octahedral complex", t2g: 6, eg: 0, cfse: -2.4 },
      { label: "d⁸ octahedral complex", t2g: 6, eg: 2, cfse: -1.2 },
      { label: "d³ octahedral complex", t2g: 3, eg: 0, cfse: -1.2 },
    ];
    // Notice d8 and d3 both -1.2; change d3 to d7 low-spin (-1.8)!
    const list = [
      { label: "d⁴ high-spin octahedral complex", ans: -0.6, exp: "t₂g³ e_g¹ ⇒ 3(−0.4) + 1(+0.6) = −0.6 Δ_o." },
      { label: "d⁵ high-spin octahedral complex", ans: 0.0, exp: "t₂g³ e_g² ⇒ 3(−0.4) + 2(+0.6) = 0.0 Δ_o." },
      { label: "d⁶ low-spin octahedral complex", ans: -2.4, exp: "t₂g⁶ e_g⁰ ⇒ 6(−0.4) = −2.4 Δ_o." },
      { label: "d⁸ octahedral complex", ans: -1.2, exp: "t₂g⁶ e_g² ⇒ 6(−0.4) + 2(+0.6) = −1.2 Δ_o." },
      { label: "d⁷ low-spin octahedral complex", ans: -1.8, exp: "t₂g⁶ e_g¹ ⇒ 6(−0.4) + 1(+0.6) = −1.8 Δ_o." },
    ];
    const item = list[k];
    return computedMcq(
      "Coordination Compounds",
      `Calculate the crystal field stabilization energy (in units of Δ_o) for a ${item.label}.`,
      item.ans,
      [item.ans + 0.6, item.ans - 0.6, 1.2],
      fmt("Δ_o", 1),
      i,
      item.exp,
    );
  }
  if (kind === 5) {
    // Isomers of C4H9Br or octahedral/coordination isomers? Let's do optical/structural isomer counts
    const isoCases = [
      { q: "How many structural isomers (including stereoisomers excluded) exist for C₃H₇Cl?", ans: 2, exp: "1-chloropropane and 2-chloropropane (2 structural isomers)." },
      { q: "How many structural isomers exist for C₄H₉Br?", ans: 4, exp: "1-bromobutane, 2-bromobutane, 1-bromo-2-methylpropane, 2-bromo-2-methylpropane (4)." },
      { q: "How many stereoisomers exist for 2-chlorobutane?", ans: 2, exp: "One chiral centre C-2 gives a pair of enantiomers (d and l): 2 stereoisomers." },
      { q: "How many isomeric monohydric alcohols have formula C₄H₁₀O?", ans: 4, exp: "Butan-1-ol, butan-2-ol, 2-methylpropan-1-ol, 2-methylpropan-2-ol (4)." },
      { q: "How many stereoisomers does [Co(en)₂Cl₂]⁺ have in total?", ans: 3, exp: "trans (optically inactive, 1) + cis pair of enantiomers (2) = 3 stereoisomers." },
    ];
    const ic = isoCases[k];
    return computedMcq(
      "Haloalkanes and Haloarenes",
      ic.q,
      ic.ans,
      [ic.ans + 1, ic.ans + 2, ic.ans === 2 ? 4 : 1],
      fmt("", 0),
      i,
      ic.exp,
    );
  }
  // ΔG° = -nFE° (in kJ) for n = 2, F = 96.5 kJ/(V mol)
  const e0 = 0.5 + 0.2 * k;
  const dg = -2 * 96.5 * e0;
  return computedMcq(
    "Electrochemistry",
    `For a 2-electron cell with E° = ${e0.toFixed(1)} V (F = 96.5 kJ/V·mol), find ΔG° in kJ/mol.`,
    dg,
    [-dg, dg / 2, 2 * dg],
    fmt("kJ", 1),
    i,
    `ΔG° = −nFE° = −2 × 96.5 × ${e0.toFixed(1)} = ${dg.toFixed(1)} kJ/mol.`,
  );
});

// ============================================================================
// JEE MAIN CLASS 12 CHEMISTRY — HARD (50 Qs: 40 MCQs + 10 NUMERICs)
// ============================================================================
const jeeMain12HardConceptual: McqDraft[] = [
  {
    chapter: "Solutions",
    text: "An aqueous solution of 0.1 m K₄[Fe(CN)₆] (100% ionized) has van 't Hoff factor i equal to:",
    options: ["2", "4", "5", "6"],
    answer: "C",
    explanation: "K₄[Fe(CN)₆] dissociates into 4 K⁺ + 1 [Fe(CN)₆]⁴⁻ = 5 ions.",
  },
  {
    chapter: "Electrochemistry",
    text: "During electrolysis of dilute aqueous H₂SO₄ using Pt electrodes, the gas evolved at the anode is:",
    options: ["H₂", "SO₂", "O₂", "H₂S"],
    answer: "C",
    explanation: "Water is oxidized at the anode (2H₂O → O₂ + 4H⁺ + 4e⁻) before SO₄²⁻.",
  },
  {
    chapter: "Chemical Kinetics",
    text: "For a reaction 2A + B → C, doubling [A] doubles rate, and doubling both [A] and [B] octuples rate. Order in B:",
    options: ["0", "1", "2", "3"],
    answer: "C",
    explanation: "Order in A is 1; 2¹ × 2^y = 8 ⇒ 2^y = 4 ⇒ order in B is 2.",
  },
  {
    chapter: "Coordination Compounds",
    text: "Which complex has zero unpaired electrons and is tetrahedral?",
    options: ["[NiCl₄]²⁻", "[Ni(CN)₄]²⁻", "[Ni(CO)₄]", "[Fe(CN)₆]⁴⁻"],
    answer: "C",
    explanation: "In [Ni(CO)₄], Ni(0) is d¹⁰ (all paired) and sp³ tetrahedral; [Ni(CN)₄]²⁻ is square planar.",
  },
  {
    chapter: "d- and f-Block Elements",
    text: "Why is E°(Mn³⁺/Mn²⁺) much more positive (+1.57 V) than E°(Cr³⁺/Cr²⁺) (−0.41 V)?",
    options: ["Mn²⁺ has stable half-filled d⁵ state", "Cr²⁺ has stable d⁵ state", "Mn³⁺ is smaller than Cr³⁺", "Cr³⁺ is unstable"],
    answer: "A",
    explanation: "Reduction of Mn³⁺ (d⁴) to half-filled Mn²⁺ (d⁵) is strongly favoured; Cr³⁺ (t₂g³) resists reduction.",
  },
  {
    chapter: "Haloalkanes and Haloarenes",
    text: "Reaction of 2-bromobutane with alcoholic KOH predominantly yields:",
    options: ["Butan-2-ol", "But-1-ene", "trans-But-2-ene", "1-Ethoxybutane"],
    answer: "C",
    explanation: "E2 dehydrohalogenation gives the more stable trans-but-2-ene (Saytzeff + low steric hindrance).",
  },
  {
    chapter: "Alcohols, Phenols and Ethers",
    text: "Acid-catalyzed dehydration of 3,3-dimethylbutan-2-ol gives predominantly 2,3-dimethylbut-2-ene via:",
    options: ["Direct E2 elimination", "1,2-methyl shift in carbocation", "Free radical rearrangement", "SN2 inversion"],
    answer: "B",
    explanation: "The initial 2° carbocation rearranges via 1,2-methyl shift to a more stable 3° carbocation.",
  },
  {
    chapter: "Aldehydes, Ketones and Carboxylic Acids",
    text: "Order of reactivity of aldehydes/ketones toward nucleophilic addition (HCHO, CH₃CHO, CH₃COCH₃) is:",
    options: ["CH₃COCH₃ > CH₃CHO > HCHO", "HCHO > CH₃CHO > CH₃COCH₃", "CH₃CHO > HCHO > CH₃COCH₃", "All equal"],
    answer: "B",
    explanation: "Fewer alkyl groups mean less steric hindrance and greater electrophilicity at carbonyl carbon.",
  },
  {
    chapter: "Amines",
    text: "Why does Friedel–Crafts acylation fail on aniline with AlCl₃?",
    options: ["Aniline is too volatile", "Aniline forms an insoluble salt with Lewis acid AlCl₃, deactivating the ring", "AlCl₃ oxidizes aniline", "−NH₂ is meta-directing"],
    answer: "B",
    explanation: "Lone pair on −NH₂ complexes with AlCl₃ forming −NH₂⁺AlCl₃⁻, which strongly deactivates the ring.",
  },
  {
    chapter: "Biomolecules",
    text: "Which statement about DNA double helix (Watson–Crick model) is correct?",
    options: ["A pairs with G via two H-bonds", "A pairs with T via two H-bonds, and G with C via three H-bonds", "Strands run parallel 5'→3'", "Contains uracil paired with adenine"],
    answer: "B",
    explanation: "Antiparallel strands obey Chargaff's complementary pairing: A=T (2 H-bonds) and G≡C (3 H-bonds).",
  },
];

const jeeMain12HardComputedMcq: McqDraft[] = Array.from({ length: 30 }, (_, i) => {
  const kind = i % 6;
  const k = Math.floor(i / 6); // 0..4
  if (kind === 0) {
    // van 't Hoff dissociation alpha = (i - 1)/(n - 1) for AB2 (n=3)
    const alpha = 0.5 + 0.1 * k; // 0.5..0.9
    const iFactor = 1 + 2 * alpha; // 2.0..2.8
    return computedMcq(
      "Solutions",
      `A weak electrolyte AB₂ is ${(alpha * 100).toFixed(0)}% dissociated in water. Find its van 't Hoff factor i.`,
      iFactor,
      [1 + alpha, 3 * alpha, 1 + 3 * alpha],
      fmt("", 2),
      i,
      `i = 1 + (n − 1)α = 1 + 2(${alpha.toFixed(1)}) = ${iFactor.toFixed(2)}.`,
    );
  }
  if (kind === 1) {
    // Log K from E0: E0 = (0.059/n) log K -> at n = 2, E0 = 0.0295 * p => log K = p
    const logK = 2 + 2 * k; // 2, 4, 6, 8, 10
    const e0 = 0.0295 * logK;
    return computedMcq(
      "Electrochemistry",
      `At 298 K, a 2-electron redox cell has E° = ${e0.toFixed(4)} V (take 2.303RT/F = 0.059 V). Find log₁₀ K_c.`,
      logK,
      [logK / 2, logK * 2, logK + 3],
      fmt("", 0),
      i,
      `log₁₀ K_c = nE° / 0.059 = 2(${e0.toFixed(4)}) / 0.059 = ${logK}.`,
    );
  }
  if (kind === 2) {
    // Kohlrausch: Lam°(CH3COOH) = Lam°(HCl) + Lam°(CH3COONa) - Lam°(NaCl)
    const lHCl = 426;
    const lNaCl = 126;
    const lNaOAc = 91 + 5 * k;
    const ans = lHCl + lNaOAc - lNaCl;
    return computedMcq(
      "Electrochemistry",
      `If Λ°_m(HCl)=426, Λ°_m(NaCl)=126, Λ°_m(CH₃COONa)=${lNaOAc} S·cm²/mol, find Λ°_m(CH₃COOH).`,
      ans,
      [lHCl + lNaOAc + lNaCl, lNaCl + lNaOAc - lHCl, ans - 50],
      fmt("S·cm²/mol", 0),
      i,
      `Λ°(CH₃COOH) = 426 + ${lNaOAc} − 126 = ${ans} S·cm²/mol.`,
    );
  }
  if (kind === 3) {
    // First-order ratio: time for 99.9% vs 50% is ~10x; or k from [A]0=0.8 -> [A]=0.2 in t=20 min -> 2 half lives -> t1/2=10!
    // Let's vary t2_percent: [A] drops from 1.6 M to 0.1 M (4 half-lives) in 4*(k+3) min -> t1/2 = k+3
    const tHalf = 4 + 2 * k;
    const totalT = 4 * tHalf;
    return computedMcq(
      "Chemical Kinetics",
      `In a first-order reaction, [A] falls from 1.6 M to 0.1 M in ${totalT} min. Find half-life t₁/₂.`,
      tHalf,
      [totalT / 2, totalT / 8, totalT / 16],
      fmt("min", 1),
      i,
      `1.6 → 0.1 M is a 16-fold drop (4 half-lives), so t₁/₂ = ${totalT}/4 = ${tHalf} min.`,
    );
  }
  if (kind === 4) {
    // Molar mass from osmotic pressure or freezing point: M2 = (Kf * w2 * 1000) / (dTf * w1)
    const dTf = 0.31 * (k + 1); // Kf = 1.86, w2 = 10 g, w1 = 1000 g => M2 = 1860 / dTf? Wait: 18.6 / dTf = 60/(k+1)
    const mSolute = 60 / (k + 1); // 60, 30, 20, 15, 12
    return computedMcq(
      "Solutions",
      `Dissolving 10 g non-electrolyte in 1 kg water lowers freezing point by ${dTf.toFixed(2)} K (K_f=1.86). Molar mass:`,
      mSolute,
      [mSolute * 2, mSolute * 3, 18.6 * dTf],
      fmt("g/mol", 1),
      i,
      `M₂ = (1.86 × 10)/(1 × ${dTf.toFixed(2)}) = ${mSolute.toFixed(1)} g/mol.`,
    );
  }
  // Spin-only magnetic moment squared or number of isomers / chiral centres in glucose (4) / fructose (3) / etc.
  const bioCounts = [
    { q: "How many chiral carbons exist in open-chain D-(+)-glucose?", ans: 4, exp: "C-2, C-3, C-4, and C-5 are chiral in open-chain D-glucose (4 chiral centres)." },
    { q: "How many chiral carbons exist in cyclic α-D-(+)-glucopyranose?", ans: 5, exp: "Cyclization creates a new chiral centre at anomeric C-1, giving 5 chiral carbons." },
    { q: "How many chiral carbons exist in open-chain D-(−)-fructose?", ans: 3, exp: "C-3, C-4, and C-5 are chiral in open-chain D-fructose (3 chiral centres)." },
    { q: "How many optical isomers exist for an aldohexose (2⁴)?", ans: 16, exp: "With 4 chiral centres, an aldohexose has 2⁴ = 16 stereoisomers." },
    { q: "How many nitrogen atoms are present in one molecule of adenine?", ans: 5, exp: "Adenine (C₅H₅N₅) is a purine base containing 5 nitrogen atoms." },
  ];
  const bc = bioCounts[k];
  return computedMcq(
    "Biomolecules",
    bc.q,
    bc.ans,
    [bc.ans + 2, bc.ans + 4, Math.max(1, bc.ans - 1)],
    fmt("", 0),
    i,
    bc.exp,
  );
});

const jeeMain12HardNumerics: QuestionBankItem[] = Array.from({ length: 10 }, (_, idx) => {
  const cases = [
    {
      chapter: "Solutions",
      text: "What is the van 't Hoff factor i for 100% dissociated aqueous BaCl₂?",
      answer: "3",
      explanation: "BaCl₂ → Ba²⁺ + 2Cl⁻ produces 3 ions per formula unit.",
    },
    {
      chapter: "Electrochemistry",
      text: "How many Faradays are required to reduce 1 mol of MnO₄⁻ to Mn²⁺ in acidic medium?",
      answer: "5",
      explanation: "Mn goes from +7 to +2, requiring 5 moles of electrons = 5 F.",
    },
    {
      chapter: "Electrochemistry",
      text: "How many Faradays are needed to reduce 1 mol of Cr₂O₇²⁻ to Cr³⁺ in acidic medium?",
      answer: "6",
      explanation: "Two Cr(+6) atoms gain 3 electrons each → 6 Faradays.",
    },
    {
      chapter: "Chemical Kinetics",
      text: "For rate = k[A]^{1/2}[B]^{3/2}, find the overall order of the reaction.",
      answer: "2",
      explanation: "Overall order = 1/2 + 3/2 = 2.",
    },
    {
      chapter: "Coordination Compounds",
      text: "Find the total number of ions produced by 1 mole of [Co(NH₃)₅Cl]Cl₂ in water.",
      answer: "3",
      explanation: "One [Co(NH₃)₅Cl]²⁺ complex cation + two Cl⁻ counter-ions = 3 ions.",
    },
    {
      chapter: "Coordination Compounds",
      text: "Find the number of unpaired electrons in [FeF₆]³⁻ (F⁻ is weak-field; Z_Fe = 26).",
      answer: "5",
      explanation: "Fe³⁺ is d⁵; weak-field F⁻ gives high-spin t₂g³ e_g² with 5 unpaired electrons.",
    },
    {
      chapter: "d- and f-Block Elements",
      text: "What is the maximum oxidation state exhibited by manganese (Z = 25) in its compounds?",
      answer: "7",
      explanation: "Mn([Ar]3d⁵4s²) uses all 7 valence electrons in MnO₄⁻ (+7).",
    },
    {
      chapter: "Aldehydes, Ketones and Carboxylic Acids",
      text: "How many α-hydrogen atoms are present in propanone (acetone, CH₃COCH₃)?",
      answer: "6",
      explanation: "Two α-CH₃ groups adjacent to the carbonyl provide 3 + 3 = 6 α-hydrogens.",
    },
    {
      chapter: "Amines",
      text: "How many primary amine structural isomers exist for molecular formula C₃H₉N?",
      answer: "2",
      explanation: "Propan-1-amine and propan-2-amine (2 primary amine isomers).",
    },
    {
      chapter: "Biomolecules",
      text: "How many hydrogen bonds hold a guanine–cytosine (G–C) base pair together in DNA?",
      answer: "3",
      explanation: "Guanine and cytosine form 3 complementary hydrogen bonds.",
    },
  ];
  return buildNumericDraft("jeem-chem-12-hard", "JEE_MAIN", "CLASS_12", "Chemistry", "HARD", 40 + idx, cases[idx]);
});

// ============================================================================
// JEE ADVANCED CLASS 11 CHEMISTRY — BASIC (50 Qs)
// Official JEE Adv Class 11 topics: Mole Concept, Atomic Structure, Periodicity,
// Chemical Bonding, States of Matter, Thermodynamics, Equilibrium, Redox,
// GOC & Hydrocarbons
// ============================================================================
const jeeAdv11BasicConceptual: McqDraft[] = [
  {
    chapter: "Mole Concept and Stoichiometry",
    text: "Which quantity changes when temperature of an aqueous solution increases from 25 °C to 60 °C?",
    options: ["Mole fraction", "Molality", "Molarity", "Mass percent"],
    answer: "C",
    explanation: "Solution volume expands on heating, decreasing molarity while mass-based units stay constant.",
  },
  {
    chapter: "Atomic Structure",
    text: "Which orbital of hydrogen has two radial nodes and zero angular nodes?",
    options: ["1s", "2s", "3s", "3p"],
    answer: "C",
    explanation: "For 3s: radial nodes = n − l − 1 = 3 − 0 − 1 = 2, angular nodes = l = 0.",
  },
  {
    chapter: "Classification and Periodicity",
    text: "Which element has the highest first ionization enthalpy among B, C, N, and O?",
    options: ["Boron", "Carbon", "Nitrogen", "Oxygen"],
    answer: "C",
    explanation: "Nitrogen (2p³) has a stable half-filled p-subshell, giving higher IE₁ than oxygen.",
  },
  {
    chapter: "Classification and Periodicity",
    text: "Which oxide is amphoteric in nature?",
    options: ["Na₂O", "Al₂O₃", "SO₃", "Cl₂O₇"],
    answer: "B",
    explanation: "Al₂O₃ reacts with both acids and strong bases, making it amphoteric.",
  },
  {
    chapter: "Chemical Bonding",
    text: "What is the bond angle in a trigonal bipyramidal molecule like PCl₅ between axial and equatorial bonds?",
    options: ["90°", "109.5°", "120°", "180°"],
    answer: "A",
    explanation: "Axial P–Cl bonds stand perpendicular (90°) to the equatorial plane.",
  },
  {
    chapter: "Chemical Bonding",
    text: "Which species has a zero dipole moment?",
    options: ["NF₃", "NH₃", "CCl₄", "CHCl₃"],
    answer: "C",
    explanation: "CCl₄ is perfectly tetrahedral and symmetric, so its four C–Cl dipoles cancel.",
  },
  {
    chapter: "States of Matter",
    text: "Under identical T and P, equal volumes of all ideal gases contain equal numbers of molecules. This is:",
    options: ["Dalton's law", "Avogadro's law", "Gay-Lussac's law", "Graham's law"],
    answer: "B",
    explanation: "Avogadro's hypothesis states V ∝ n at constant T and P.",
  },
  {
    chapter: "Chemical Thermodynamics",
    text: "Which of the following is an intensive thermodynamic property?",
    options: ["Volume", "Enthalpy", "Internal energy", "Molar heat capacity"],
    answer: "D",
    explanation: "Molar heat capacity (per mole) does not depend on system size, unlike V, H, or U.",
  },
  {
    chapter: "Chemical Thermodynamics",
    text: "In an adiabatic process carried out in a thermally insulated vessel:",
    options: ["ΔT = 0", "q = 0", "w = 0", "ΔU = 0"],
    answer: "B",
    explanation: "No heat crosses the boundary in an adiabatic process (q = 0).",
  },
  {
    chapter: "Chemical Equilibrium",
    text: "If equilibrium constant K_c >> 10³ for a reversible reaction, at equilibrium:",
    options: ["Reactants predominate", "Products predominate", "Rates become zero", "ΔG° > 0"],
    answer: "B",
    explanation: "Large K_c (> 10³) means forward reaction proceeds nearly to completion.",
  },
  {
    chapter: "Ionic Equilibrium",
    text: "What is the conjugate base of the dihydrogen phosphate ion H₂PO₄⁻?",
    options: ["H₃PO₄", "HPO₄²⁻", "PO₄³⁻", "H₂O"],
    answer: "B",
    explanation: "Removing one proton (H⁺) from H₂PO₄⁻ produces HPO₄²⁻.",
  },
  {
    chapter: "Ionic Equilibrium",
    text: "Adding solid CH₃COONa to an aqueous CH₃COOH solution suppresses ionization of acetic acid due to:",
    options: ["Dilution effect", "Common-ion effect", "Salt hydrolysis only", "Solubility product"],
    answer: "B",
    explanation: "Added acetate ions shift CH₃COOH ⇌ CH₃COO⁻ + H⁺ toward undissociated acid.",
  },
  {
    chapter: "Redox Reactions",
    text: "Which species acts strictly as an oxidizing agent and never as a reducing agent?",
    options: ["SO₂", "H₂O₂", "KMnO₄", "HNO₂"],
    answer: "C",
    explanation: "In KMnO₄, Mn is in its highest possible oxidation state (+7) and can only be reduced.",
  },
  {
    chapter: "General Organic Chemistry",
    text: "Hyperconjugation is also known as:",
    options: ["Resonance effect", "No-bond resonance", "Inductive effect", "Electromeric effect"],
    answer: "B",
    explanation: "Hyperconjugation involves σ(C–H) delocalization into adjacent empty p or π* orbitals.",
  },
  {
    chapter: "General Organic Chemistry",
    text: "Which carbon atom hybridization has the highest electronegativity?",
    options: ["sp³", "sp²", "sp", "All equal"],
    answer: "C",
    explanation: "sp carbon has 50% s-character, holding bonding electrons closest to the nucleus.",
  },
  {
    chapter: "Hydrocarbons",
    text: "Which alkane conformation of ethane has the lowest potential energy (most stable)?",
    options: ["Eclipsed", "Staggered", "Skew", "Planar"],
    answer: "B",
    explanation: "Staggered conformation minimizes torsional strain between C–H bonds.",
  },
  {
    chapter: "Hydrocarbons",
    text: "Conversion of acetylene (C₂H₂) to benzene in a red-hot iron tube at 873 K is an example of:",
    options: ["Cracking", "Cyclic trimerization", "Hydrogenation", "Halogenation"],
    answer: "B",
    explanation: "3 CH≡CH → C₆H₆ is cyclic polymerization (trimerization) of ethyne.",
  },
  {
    chapter: "Chemical Equilibrium",
    text: "Which catalyst effect is true for a reversible chemical equilibrium?",
    options: ["Increases K_c", "Decreases K_c", "Speeds both forward and reverse rates equally without altering K_c", "Shifts equilibrium toward products"],
    answer: "C",
    explanation: "A catalyst lowers activation energy of both directions equally, reaching equilibrium faster.",
  },
  {
    chapter: "Chemical Bonding",
    text: "Which bond has the shortest C–C bond length?",
    options: ["Ethane (C–C)", "Ethene (C=C)", "Ethyne (C≡C)", "Benzene (C–C)"],
    answer: "C",
    explanation: "Higher bond order (triple bond in ethyne, 1.20 Å) pulls carbon nuclei closer.",
  },
  {
    chapter: "Atomic Structure",
    text: "Heisenberg's uncertainty principle rules out the existence of:",
    options: ["Atomic orbitals", "Well-defined electron trajectories inside atoms", "Quantized energy levels", "Electron spin"],
    answer: "B",
    explanation: "Position and momentum cannot both be sharply specified simultaneously.",
  },
];

const jeeAdv11BasicComputed: McqDraft[] = Array.from({ length: 30 }, (_, i) => {
  const kind = i % 6;
  const k = Math.floor(i / 6); // 0..4
  if (kind === 0) {
    // Delta H - Delta U = Delta ng R T; for N2 + 3H2 -> 2NH3, dng = -2; vary dng cleanly!
    const reactions = [
      { eq: "N₂(g) + 3H₂(g) → 2NH₃(g)", dng: -2 },
      { eq: "2SO₂(g) + O₂(g) → 2SO₃(g)", dng: -1 },
      { eq: "PCl₅(g) → PCl₃(g) + Cl₂(g)", dng: 1 },
      { eq: "2NH₃(g) → N₂(g) + 3H₂(g)", dng: 2 },
      { eq: "H₂(g) + I₂(g) → 2HI(g)", dng: 0 },
    ];
    const r = reactions[k];
    return computedMcq(
      "Chemical Thermodynamics",
      `Find Δn_g (moles of gaseous products − reactants) for ${r.eq}.`,
      r.dng,
      [r.dng + 1, r.dng - 1, r.dng === 0 ? 2 : -r.dng],
      fmt("", 0),
      i,
      `Δn_g = Σn_g(products) − Σn_g(reactants) = ${r.dng}.`,
    );
  }
  if (kind === 1) {
    // Kp = Kc (RT)^dng -> at dng = 1, Kp/Kc = RT = 0.082 * T
    const t = 250 + 50 * k; // 250, 300, 350, 400, 450 K
    const rt = 0.082 * t;
    return computedMcq(
      "Chemical Equilibrium",
      `For PCl₅(g) ⇌ PCl₃(g) + Cl₂(g) at ${t} K, find ratio K_p / K_c (R = 0.082 L·atm/mol·K).`,
      rt,
      [1 / rt, rt * rt, t],
      fmt("", 2),
      i,
      `Δn_g = 1 ⇒ K_p / K_c = (RT)¹ = 0.082 × ${t} = ${rt.toFixed(2)}.`,
    );
  }
  if (kind === 2) {
    // pH of 10^-n M NaOH at 298 K => 14 - n
    const cExp = 1 + k; // 1..5
    const ph = 14 - cExp;
    return computedMcq(
      "Ionic Equilibrium",
      `Calculate the pH of a 10⁻${cExp} M aqueous NaOH solution at 298 K.`,
      ph,
      [cExp, 7 + cExp, 14 + cExp],
      fmt("", 0),
      i,
      `[OH⁻] = 10⁻${cExp} M ⇒ pOH = ${cExp} ⇒ pH = 14 − ${cExp} = ${ph}.`,
    );
  }
  if (kind === 3) {
    // Molarity when n moles in V litres
    const n = 2 + k;
    const v = 4;
    const m = n / v;
    return computedMcq(
      "Mole Concept and Stoichiometry",
      `Dissolving ${n} mol KCl in water produces 4.0 L solution. Find its molarity.`,
      m,
      [n * v, v / n, m * 2],
      fmt("M", 2),
      i,
      `Molarity = ${n} mol / 4.0 L = ${m.toFixed(2)} M.`,
    );
  }
  if (kind === 4) {
    // Bond order of diatomic species
    const moCases = [
      { sp: "N₂", bo: 3.0, exp: "N₂ has 10 bonding and 4 antibonding e⁻ → BO = (10−4)/2 = 3.0." },
      { sp: "O₂⁺", bo: 2.5, exp: "Removing an antibonding π* e⁻ from O₂ raises BO to 2.5." },
      { sp: "O₂⁻", bo: 1.5, exp: "Adding an antibonding π* e⁻ to O₂ lowers BO to 1.5." },
      { sp: "F₂", bo: 1.0, exp: "F₂ has single covalent bond → BO = 1.0." },
      { sp: "He₂", bo: 0.0, exp: "Equal bonding (2) and antibonding (2) e⁻ → BO = 0." },
    ];
    const mc = moCases[k];
    return computedMcq(
      "Chemical Bonding",
      `According to Molecular Orbital Theory, what is the bond order of ${mc.sp}?`,
      mc.bo,
      [mc.bo + 0.5, mc.bo === 0 ? 2.0 : 0.5, 2.0 === mc.bo ? 3.0 : 2.0],
      fmt("", 1),
      i,
      mc.exp,
    );
  }
  // Partial pressure: P_i = x_i * P_total
  const x = 0.2 + 0.1 * k;
  const pTot = 5; // atm
  const pPart = x * pTot;
  return computedMcq(
    "States of Matter",
    `A gas mixture at 5.0 atm has mole fraction ${x.toFixed(1)} of Ar. Find partial pressure of Ar.`,
    pPart,
    [pTot / x, pTot - pPart, pPart * 2],
    fmt("atm", 1),
    i,
    `By Dalton's law, P_Ar = x_Ar × P_total = ${x.toFixed(1)} × 5.0 = ${pPart.toFixed(1)} atm.`,
  );
});

// ============================================================================
// JEE ADVANCED CLASS 11 CHEMISTRY — MODERATE (50 Qs)
// ============================================================================
const jeeAdv11ModerateConceptual: McqDraft[] = [
  {
    chapter: "Chemical Thermodynamics",
    text: "Which process has ΔH = ΔU even for non-zero temperature change?",
    options: ["C(s) + O₂(g) → CO₂(g)", "2H₂(g) + O₂(g) → 2H₂O(l)", "N₂(g) + 3H₂(g) → 2NH₃(g)", "CaCO₃(s) → CaO(s) + CO₂(g)"],
    answer: "A",
    explanation: "For C(s) + O₂(g) → CO₂(g), Δn_g = 1 − 1 = 0, so ΔH = ΔU + Δn_g RT = ΔU.",
  },
  {
    chapter: "Chemical Equilibrium",
    text: "For the endothermic dissociation N₂O₄(g) ⇌ 2NO₂(g), yield of NO₂ increases upon:",
    options: ["Increasing pressure at constant T", "Decreasing temperature", "Increasing temperature and decreasing pressure", "Adding inert gas at constant volume"],
    answer: "C",
    explanation: "By Le Chatelier's principle, heating drives endothermic reaction forward and lower P favours more gas moles.",
  },
  {
    chapter: "Ionic Equilibrium",
    text: "Which aqueous salt solution has pH < 7 at 298 K?",
    options: ["CH₃COONa", "NaCl", "NH₄Cl", "KCN"],
    answer: "C",
    explanation: "NH₄Cl is a salt of strong acid (HCl) and weak base (NH₄OH); NH₄⁺ hydrolyzes to yield H₃O⁺.",
  },
  {
    chapter: "Chemical Bonding",
    text: "What is the hybridization of iodine in IF₇ and its molecular geometry?",
    options: ["sp³d², octahedral", "sp³d³, pentagonal bipyramidal", "sp³d, trigonal bipyramidal", "d²sp³, octahedral"],
    answer: "B",
    explanation: "Iodine forms 7 σ bonds with 0 lone pairs (steric number 7) → sp³d³, pentagonal bipyramidal.",
  },
  {
    chapter: "Chemical Bonding",
    text: "Among o-nitrophenol and p-nitrophenol, o-nitrophenol is more steam-volatile due to:",
    options: ["Stronger intermolecular H-bonding", "Intramolecular hydrogen bonding", "Higher molecular mass", "Ionic character"],
    answer: "B",
    explanation: "Intramolecular H-bonding in o-nitrophenol prevents molecular association, lowering boiling point.",
  },
  {
    chapter: "Classification and Periodicity",
    text: "Correct order of ionic radii among isoelectronic species N³⁻, O²⁻, F⁻, Na⁺ is:",
    options: ["Na⁺ > F⁻ > O²⁻ > N³⁻", "N³⁻ > O²⁻ > F⁻ > Na⁺", "O²⁻ > N³⁻ > F⁻ > Na⁺", "F⁻ > O²⁻ > N³⁻ > Na⁺"],
    answer: "B",
    explanation: "For isoelectronic ions (10 e⁻), radius decreases strictly as nuclear charge Z increases.",
  },
  {
    chapter: "General Organic Chemistry",
    text: "Arrange the following in decreasing order of acidity: HCOOH, CH₃COOH, C₆H₅OH, CH₃CH₂OH:",
    options: ["HCOOH > CH₃COOH > C₆H₅OH > CH₃CH₂OH", "CH₃COOH > HCOOH > C₆H₅OH > CH₃CH₂OH", "C₆H₅OH > HCOOH > CH₃COOH > CH₃CH₂OH", "CH₃CH₂OH > C₆H₅OH > CH₃COOH > HCOOH"],
    answer: "A",
    explanation: "Carboxylic acids (HCOOH > CH₃COOH) are much stronger than phenol, which is stronger than ethanol.",
  },
  {
    chapter: "General Organic Chemistry",
    text: "Which conformation of cyclohexane is the most stable (lowest energy)?",
    options: ["Boat", "Twist-boat", "Chair", "Half-chair"],
    answer: "C",
    explanation: "Chair conformation is free of angle strain and torsional strain (all C–H bonds staggered).",
  },
  {
    chapter: "Hydrocarbons",
    text: "Hydroboration–oxidation (BH₃/THF followed by H₂O₂/OH⁻) of propene gives:",
    options: ["Propan-2-ol", "Propan-1-ol", "Propane", "Propanal"],
    answer: "B",
    explanation: "Syn anti-Markovnikov hydration of propene yields propan-1-ol selectively.",
  },
  {
    chapter: "Hydrocarbons",
    text: "Birch reduction (Na / liquid NH₃ / EtOH) of but-2-yne produces:",
    options: ["Butane", "cis-But-2-ene", "trans-But-2-ene", "But-1-ene"],
    answer: "C",
    explanation: "Dissolving metal reduction proceeds via trans vinyl radical/anion intermediate to give trans-alkene.",
  },
  {
    chapter: "States of Matter",
    text: "Compressibility factor Z = PV/(nRT) for an ideal gas at all temperatures and pressures is:",
    options: ["0", "1", "Greater than 1", "Less than 1"],
    answer: "B",
    explanation: "An ideal gas obeys PV = nRT identically, so Z = 1 everywhere.",
  },
  {
    chapter: "Atomic Structure",
    text: "In Bohr's model, the velocity of an electron in the nth orbit of H-like ion scales with Z and n as:",
    options: ["Z/n", "n/Z", "Z²/n", "Z/n²"],
    answer: "A",
    explanation: "v_n = (2.18 × 10⁶ m/s) · (Z/n).",
  },
  {
    chapter: "Redox Reactions",
    text: "In the reaction 3Cl₂ + 6NaOH(hot, conc.) → 5NaCl + NaClO₃ + 3H₂O, oxidation state of Cl changes from 0 to:",
    options: ["+1 and -1", "+5 and -1", "+3 and -1", "+7 and -1"],
    answer: "B",
    explanation: "Disproportionation produces Cl⁻ (-1) and chlorate ClO₃⁻ (+5).",
  },
  {
    chapter: "Chemical Thermodynamics",
    text: "By the third law of thermodynamics, the absolute entropy of a perfectly crystalline pure substance at 0 K is:",
    options: ["Infinite", "Positive constant", "Zero", "Negative"],
    answer: "C",
    explanation: "At absolute zero, a perfect crystal has only one microstate (W = 1), so S = k_B ln 1 = 0.",
  },
  {
    chapter: "General Organic Chemistry",
    text: "Which species is anti-aromatic (cyclic, planar, fully conjugated, 4n π-electrons)?",
    options: ["Benzene", "Cyclobutadiene", "Tropylium cation", "Naphthalene"],
    answer: "B",
    explanation: "Cyclobutadiene is planar, cyclic, conjugated with 4 π-electrons (4n with n = 1).",
  },
];

const jeeAdv11ModerateComputed: McqDraft[] = Array.from({ length: 35 }, (_, i) => {
  const kind = i % 7;
  const k = Math.floor(i / 7); // 0..4
  if (kind === 0) {
    // Reversible isothermal work w = -2.303 n R T log10(V2/V1); take n=1, R=8.314, T=300 => 2.303*8.314*300 = 5744 J; or express in RT units!
    // Even cleaner: w = -nRT ln(V2/V1); with V2/V1 = 10, n=k+1, R=2 cal/molK, T=300 => w = -(k+1)*2*300*2.303 = -1381.8*(k+1) cal!
    const n = k + 1;
    const w = -n * 2 * 300 * 2.303; // cal (approx)
    return computedMcq(
      "Chemical Thermodynamics",
      `${n} mol ideal gas expands isothermally & reversibly from 1 L to 10 L at 300 K (R=2 cal/mol·K). Work w:`,
      w,
      [-w, w / 2.303, w * 2],
      fmt("cal", 0),
      i,
      `w = −2.303 nRT log₁₀(10/1) = −2.303×${n}×2×300 = ${w.toFixed(0)} cal.`,
    );
  }
  if (kind === 1) {
    // Buffer pH = pKa + log10([Salt]/[Acid]) -> pKa = 4.76, ratio = 10^(k-2)? Better: ratio = 10 for k=0.., or pKa = 4.5 + 0.1k and ratio = 10 => pH = pKa + 1!
    const pka = 4.2 + 0.2 * k;
    const ph = pka + 1;
    return computedMcq(
      "Ionic Equilibrium",
      `A buffer has weak acid (pK_a = ${pka.toFixed(1)}) with [Salt]/[Acid] = 10. Find its pH.`,
      ph,
      [pka - 1, pka, 14 - ph],
      fmt("", 1),
      i,
      `By Henderson–Hasselbalch, pH = pK_a + log₁₀(10) = ${pka.toFixed(1)} + 1 = ${ph.toFixed(1)}.`,
    );
  }
  if (kind === 2) {
    // Equilibrium constant K for reverse/scaled reaction: if A -> B has K = kVal, then 2B -> 2A has K' = 1/K^2
    const kVal = 2 + k; // 2..6
    const kNew = 1 / (kVal * kVal);
    return computedMcq(
      "Chemical Equilibrium",
      `For A(g) ⇌ B(g), K_c = ${kVal}. What is K_c' for the reaction 2B(g) ⇌ 2A(g)?`,
      kNew,
      [1 / kVal, kVal * kVal, 2 * kVal],
      fmt("", 3),
      i,
      `Reversing inverts K (1/${kVal}) and multiplying by 2 squares it: 1/${kVal}² = ${kNew.toFixed(3)}.`,
    );
  }
  if (kind === 3) {
    // Hess's law: C + O2 -> CO2 (dH1 = -393), CO + 1/2 O2 -> CO2 (dH2 = -283) -> C + 1/2 O2 -> CO = -110 kJ
    // Vary reactions parametrically: A -> B (dH1), B -> C (dH2), find A -> C = dH1 + dH2
    const dh1 = -(100 + 20 * k);
    const dh2 = 40 + 10 * k;
    const dh3 = dh1 + dh2;
    return computedMcq(
      "Chemical Thermodynamics",
      `Given A → B (ΔH = ${dh1} kJ) and B → C (ΔH = +${dh2} kJ), find ΔH for A → C.`,
      dh3,
      [dh1 - dh2, -dh3, dh2 - dh1],
      fmt("kJ", 0),
      i,
      `By Hess's law, ΔH(A→C) = ΔH₁ + ΔH₂ = ${dh1} + ${dh2} = ${dh3} kJ.`,
    );
  }
  if (kind === 4) {
    // Empirical formula molar mass ratio: CH2O (30) * (k+2) -> 60, 90, 120, 150, 180
    const mult = k + 2;
    const mm = 30 * mult;
    return computedMcq(
      "Mole Concept and Stoichiometry",
      `A compound has empirical formula CH₂O and molar mass ${mm} g/mol. Factor n in (CH₂O)_n is:`,
      mult,
      [mult + 1, Math.max(1, mult - 1), mult * 2],
      fmt("", 0),
      i,
      `Empirical mass of CH₂O = 12 + 2 + 16 = 30 g/mol ⇒ n = ${mm}/30 = ${mult}.`,
    );
  }
  if (kind === 5) {
    // K_w at 298 K: pH of 10^-8 M HCl! Wait at k=0..4, let's do pOH from [H+] = 2e-4? No, Ostwald dilution alpha = sqrt(Ka / C)
    // Pick Ka = 1e-5, C = 0.1 * (10^-k)? Pick Ka/C = 10^(-2*(k+1)) -> alpha = 10^-(k+1) => % ionization = 100 * 10^-(k+1)
    const ratios = [
      { ka: "10⁻³", c: "0.1 M", pct: 10 },
      { ka: "4×10⁻⁴", c: "0.1 M", pct: 6.32 },
      { ka: "10⁻⁵", c: "0.1 M", pct: 1.0 },
      { ka: "9×10⁻⁵", c: "0.1 M", pct: 3.0 },
      { ka: "4×10⁻⁶", c: "0.1 M", pct: 0.63 },
    ];
    const r = ratios[k];
    return computedMcq(
      "Ionic Equilibrium",
      `A 0.1 M weak acid HA has K_a = ${r.ka}. Calculate its percentage ionization.`,
      r.pct,
      [r.pct * 10, r.pct / 10, r.pct * 2],
      fmt("%", 2),
      i,
      `α ≈ √(K_a/C) = √(${r.ka}/0.1); % ionization = 100α = ${r.pct}%.`,
    );
  }
  // Radial + angular nodes in subshells: 3d(2), 4p(3), 4d(3), 5s(4), 5f(4) -> ask radial nodes specifically!
  const nodeOrbs = [
    { orb: "3d", n: 3, l: 2 },
    { orb: "4s", n: 4, l: 0 },
    { orb: "4p", n: 4, l: 1 },
    { orb: "5p", n: 5, l: 1 },
    { orb: "6s", n: 6, l: 0 },
  ];
  const no = nodeOrbs[k];
  const rad = no.n - no.l - 1;
  return computedMcq(
    "Atomic Structure",
    `How many radial (spherical) nodes does a ${no.orb} atomic orbital possess?`,
    rad,
    [no.l, no.n - 1, rad + 1],
    fmt("", 0),
    i,
    `Radial nodes = n − l − 1 = ${no.n} − ${no.l} − 1 = ${rad}.`,
  );
});

// ============================================================================
// JEE ADVANCED CLASS 11 CHEMISTRY — HARD (50 Qs: 40 MCQs + 10 NUMERICs)
// ============================================================================
const jeeAdv11HardConceptual: McqDraft[] = [
  {
    chapter: "Chemical Bonding",
    text: "Which species has a planar geometry with bond angles exactly 120° around the central atom?",
    options: ["ClF₃", "NH₃", "BCl₃", "PF₃"],
    answer: "C",
    explanation: "BCl₃ is sp² trigonal planar with three identical B–Cl bonds and 120° bond angles.",
  },
  {
    chapter: "Chemical Thermodynamics",
    text: "For free expansion of an ideal gas into vacuum under adiabatic conditions, which set holds?",
    options: ["q = 0, w = 0, ΔU = 0, ΔT = 0", "q > 0, w < 0, ΔU = 0", "q = 0, w < 0, ΔT < 0", "q = 0, w > 0, ΔT > 0"],
    answer: "A",
    explanation: "Against P_ext = 0, w = 0; adiabatic means q = 0; hence ΔU = 0 and for ideal gas ΔT = 0.",
  },
  {
    chapter: "Ionic Equilibrium",
    text: "What is the approximate pH of a 10⁻⁸ M aqueous HCl solution at 298 K (accounting for water)?",
    options: ["8.00", "7.00", "6.98", "6.00"],
    answer: "C",
    explanation: "Including water autoionization [H⁺] ≈ 1.05 × 10⁻⁷ M ⇒ pH ≈ 6.98 (< 7, acidic).",
  },
  {
    chapter: "Chemical Equilibrium",
    text: "Adding an inert gas at constant pressure to PCl₅(g) ⇌ PCl₃(g) + Cl₂(g):",
    options: ["Suppresses dissociation", "Increases dissociation of PCl₅", "Has no effect", "Decreases K_p"],
    answer: "B",
    explanation: "At constant P, adding inert gas increases volume, shifting equilibrium toward more gas moles.",
  },
  {
    chapter: "General Organic Chemistry",
    text: "Which compound exhibits tautomerism (keto–enol) to the greatest extent at equilibrium?",
    options: ["Acetone", "Acetylacetone (pentane-2,4-dione)", "Acetaldehyde", "Diethyl ether"],
    answer: "B",
    explanation: "1,3-Diketone enol form is stabilized by conjugation and intramolecular H-bonding (~76% enol).",
  },
  {
    chapter: "General Organic Chemistry",
    text: "Among aniline, p-nitroaniline, and p-methoxyaniline, decreasing basicity order is:",
    options: ["p-methoxyaniline > aniline > p-nitroaniline", "p-nitroaniline > aniline > p-methoxyaniline", "aniline > p-methoxyaniline > p-nitroaniline", "All equal"],
    answer: "A",
    explanation: "Electron-donating −OCH₃ increases basicity (+M), while −NO₂ (−M, −I) strongly reduces it.",
  },
  {
    chapter: "Hydrocarbons",
    text: "Ozonolysis (O₃, then Zn/H₂O) of 1,3-butadiene produces:",
    options: ["Only formaldehyde", "2 mol formaldehyde + 1 mol glyoxal", "Only acetaldehyde", "Succinic acid"],
    answer: "B",
    explanation: "CH₂=CH–CH=CH₂ cleaves at both double bonds to yield 2 HCHO + OHC–CHO (glyoxal).",
  },
  {
    chapter: "States of Matter",
    text: "At the Boyle temperature T_B = a/(Rb) of a real gas, the compressibility factor Z near zero pressure:",
    options: ["Equals 1 over an appreciable low-pressure range", "Is zero", "Approaches infinity", "Is negative"],
    answer: "A",
    explanation: "At T_B, attractive and repulsive second-virial contributions cancel, so the gas behaves ideally over a range of low P.",
  },
  {
    chapter: "Atomic Structure",
    text: "According to Bohr's model, total energy E_n and kinetic energy K_n of an electron in hydrogen satisfy:",
    options: ["E_n = K_n", "E_n = −K_n", "E_n = −2K_n", "E_n = K_n / 2"],
    answer: "B",
    explanation: "By the virial theorem for Coulomb force, U = −2K, so E = K + U = −K.",
  },
  {
    chapter: "Redox Reactions",
    text: "Which peroxide acts as BOTH oxidizing and reducing agent in aqueous redox reactions?",
    options: ["K₂Cr₂O₇", "H₂O₂", "F₂", "NaH"],
    answer: "B",
    explanation: "Oxygen in H₂O₂ has intermediate oxidation state −1, so it can oxidize to O₂ (0) or reduce to H₂O (−2).",
  },
];

const jeeAdv11HardComputedMcq: McqDraft[] = Array.from({ length: 30 }, (_, i) => {
  const kind = i % 6;
  const k = Math.floor(i / 6); // 0..4
  if (kind === 0) {
    // Kp for N2O4(g) <-> 2NO2(g) with degree of dissociation alpha at total pressure P: Kp = 4 alpha^2 P / (1 - alpha^2)
    // Choose alpha = 0.5 => 4(0.25)P / 0.75 = (4/3)P! Pick P = 3*(k+1) => Kp = 4*(k+1) atm!
    const p = 3 * (k + 1);
    const kp = 4 * (k + 1);
    return computedMcq(
      "Chemical Equilibrium",
      `N₂O₄(g) ⇌ 2NO₂(g) is 50% dissociated at total pressure ${p} atm. Calculate K_p.`,
      kp,
      [kp / 2, kp * 2, p],
      fmt("atm", 1),
      i,
      `K_p = 4α²P/(1 − α²) = 4(0.25)(${p})/0.75 = ${kp} atm.`,
    );
  }
  if (kind === 1) {
    // Solubility of CaF2 (AB2): Ksp = 4 s^3 -> pick s = (k+1)*10^-3 => Ksp = 4*(k+1)^3 * 10^-9 -> ask Ksp in 10^-9
    const s = k + 1;
    const kspCoeff = 4 * s * s * s;
    return computedMcq(
      "Ionic Equilibrium",
      `Molar solubility of CaF₂ in pure water is ${s}×10⁻³ M. Find K_sp (in units of 10⁻⁹).`,
      kspCoeff,
      [s * s * s, 27 * s * s * s, s * s],
      fmt("×10⁻⁹", 0),
      i,
      `K_sp = [Ca²⁺][F⁻]² = s(2s)² = 4s³ = 4(${s})³×10⁻⁹ = ${kspCoeff}×10⁻⁹.`,
    );
  }
  if (kind === 2) {
    // Entropy change of isothermal reversible expansion: dS = n R ln(V2/V1); use V2/V1 = e^(k+1) or 10 with R=8.314? Even cleaner: express in units of R!
    // dS / R = n ln(V2/V1) when V2 = e^m V1 -> dS = n*m*R -> pick n=2, m=k+1 => coeff = 2*(k+1)!
    const m = k + 1;
    const ans = 2 * m;
    return computedMcq(
      "Chemical Thermodynamics",
      `2 mol ideal gas expands isothermally & reversibly from V₁ to e^${m}·V₁. ΔS equals how many R?`,
      ans,
      [m, ans * 2, ans + 1],
      fmt("R", 0),
      i,
      `ΔS = nR ln(V₂/V₁) = 2R ln(e^${m}) = ${ans}R.`,
    );
  }
  if (kind === 3) {
    // Molarity of mixture: M1V1 + M2V2 = Mf(V1 + V2)
    const m1 = 1 + k;
    const m2 = 3 + k;
    const mf = (m1 * 100 + m2 * 100) / 200; // average!
    return computedMcq(
      "Mole Concept and Stoichiometry",
      `100 mL of ${m1} M HCl is mixed with 100 mL of ${m2} M HCl. Final HCl molarity is:`,
      mf,
      [m1 + m2, (m1 + m2) / 4, mf * 2],
      fmt("M", 1),
      i,
      `M_f = (100×${m1} + 100×${m2}) / 200 = ${mf.toFixed(1)} M.`,
    );
  }
  if (kind === 4) {
    // He+ or Li2+ photon transition or ratio of radii r_n = 0.529 * n^2 / Z Å
    const ions = [
      { label: "He⁺ (Z=2) in n=2", z: 2, n: 2, ans: 2 },   // n^2/Z = 4/2 = 2
      { label: "Li²⁺ (Z=3) in n=3", z: 3, n: 3, ans: 3 }, // 9/3 = 3
      { label: "Be³⁺ (Z=4) in n=2", z: 4, n: 2, ans: 1 }, // 4/4 = 1
      { label: "He⁺ (Z=2) in n=4", z: 2, n: 4, ans: 8 },  // 16/2 = 8
      { label: "Li²⁺ (Z=3) in n=6", z: 3, n: 6, ans: 12 },// 36/3 = 12
    ];
    const ion = ions[k];
    return computedMcq(
      "Atomic Structure",
      `The Bohr radius of ${ion.label} is how many times a₀ (ground-state H radius)?`,
      ion.ans,
      [ion.ans * 2, ion.z, ion.n * ion.z],
      fmt("a₀", 0),
      i,
      `r_n = a₀·n²/Z = a₀·${ion.n}²/${ion.z} = ${ion.ans} a₀.`,
    );
  }
  // Real gas van der Waals critical compressibility Z_c = 3/8 = 0.375, or Boyle temp / critical ratios -> vary Boyle temp T_B / T_c = 27/8 = 3.375!
  // Better: pH of salt hydrolysis / titration or pOH: 0.1 M weak acid (pKa = 4+k) + 0.05 M NaOH -> half equivalence -> pH = pKa!
  const pka = 4.0 + 0.5 * k;
  return computedMcq(
    "Ionic Equilibrium",
    `100 mL of 0.1 M weak acid (pK_a=${pka.toFixed(1)}) is mixed with 50 mL of 0.1 M NaOH. Resulting pH:`,
    pka,
    [pka + 1, pka - 1, 7.0],
    fmt("", 1),
    i,
    `Half-neutralization makes [Acid] = [Salt], so pH = pK_a + log(1) = ${pka.toFixed(1)}.`,
  );
});

const jeeAdv11HardNumerics: QuestionBankItem[] = Array.from({ length: 10 }, (_, idx) => {
  const cases = [
    {
      chapter: "Chemical Bonding",
      text: "Find the number of 90° F–Br–F bond angles in a BrF₅ (square pyramidal) molecule.",
      answer: "0",
      explanation: "Lone-pair repulsion pushes all equatorial F atoms slightly up (~84.8°), leaving zero exact 90° angles.",
    },
    {
      chapter: "Chemical Bonding",
      text: "How many π bonds are present in a tetracyanoethylene molecule, (CN)₂C=C(CN)₂?",
      answer: "9",
      explanation: "One C=C π bond (1) + four C≡N triple bonds (4 × 2 = 8) = 9 π bonds total.",
    },
    {
      chapter: "Atomic Structure",
      text: "How many total nodes (radial + angular) does a 4f atomic orbital have?",
      answer: "3",
      explanation: "Total nodes = n − 1 = 4 − 1 = 3.",
    },
    {
      chapter: "Mole Concept and Stoichiometry",
      text: "Find the molarity of pure water at 298 K (density = 1000 g/L, M = 18 g/mol, nearest integer).",
      answer: "55",
      explanation: "1000 / 18 = 55.55 M (accepted integer 55; commonly 55.5 M).",
    },
    {
      chapter: "Chemical Thermodynamics",
      text: "For combustion of 1 mol CH₄(g) at 298 K (CH₄ + 2O₂ → CO₂ + 2H₂O(l)), find |Δn_g|.",
      answer: "2",
      explanation: "Δn_g = 1 − (1 + 2) = −2, so |Δn_g| = 2.",
    },
    {
      chapter: "Chemical Equilibrium",
      text: "At equilibrium 2HI(g) ⇌ H₂(g) + I₂(g), initially 2 mol HI is 20% dissociated. Find 100 × K_c.",
      answer: "1.56",
      explanation: "At eq: [HI]=1.6, [H₂]=[I₂]=0.2 ⇒ K_c = (0.2×0.2)/(1.6)² = 1/64 = 0.015625 ⇒ 1.56.",
    },
    {
      chapter: "Ionic Equilibrium",
      text: "Find the pH of a neutral aqueous solution at 298 K where K_w = 1.0 × 10⁻¹⁴.",
      answer: "7",
      explanation: "[H⁺] = √K_w = 10⁻⁷ M ⇒ pH = 7.",
    },
    {
      chapter: "Redox Reactions",
      text: "Find the sum of oxidation states of all four sulfur atoms in S₄O₆²⁻ (tetrathionate ion).",
      answer: "10",
      explanation: "Sum(S) + 6(−2) = −2 ⇒ total oxidation state of 4 S atoms = +10.",
    },
    {
      chapter: "General Organic Chemistry",
      text: "How many hyperconjugable α-hydrogens stabilize the tert-butyl carbocation (CH₃)₃C⁺?",
      answer: "9",
      explanation: "Three methyl carbons attached to the sp² carbocation centre carry 3 × 3 = 9 α-H.",
    },
    {
      chapter: "Hydrocarbons",
      text: "How many moles of O₂ are consumed per mole of complete combustion of propane (C₃H₈)?",
      answer: "5",
      explanation: "C₃H₈ + 5O₂ → 3CO₂ + 4H₂O requires 5 mol O₂.",
    },
  ];
  return buildNumericDraft("jeea-chem-11-hard", "JEE_ADVANCED", "CLASS_11", "Chemistry", "HARD", 40 + idx, cases[idx]);
});

export const jeeMissingChemistryBank: QuestionBankItem[] = [
  ...buildMcqGroup("jeem-chem-12-basic", "JEE_MAIN", "CLASS_12", "Chemistry", "BASIC", [
    ...jeeMain12BasicConceptual,
    ...jeeMain12BasicComputed,
  ]),
  ...buildMcqGroup("jeem-chem-12-mod", "JEE_MAIN", "CLASS_12", "Chemistry", "MODERATE", [
    ...jeeMain12ModerateConceptual,
    ...jeeMain12ModerateComputed,
  ]),
  ...buildMcqGroup("jeem-chem-12-hard", "JEE_MAIN", "CLASS_12", "Chemistry", "HARD", [
    ...jeeMain12HardConceptual,
    ...jeeMain12HardComputedMcq,
  ]),
  ...jeeMain12HardNumerics,
  ...buildMcqGroup("jeea-chem-11-basic", "JEE_ADVANCED", "CLASS_11", "Chemistry", "BASIC", [
    ...jeeAdv11BasicConceptual,
    ...jeeAdv11BasicComputed,
  ]),
  ...buildMcqGroup("jeea-chem-11-mod", "JEE_ADVANCED", "CLASS_11", "Chemistry", "MODERATE", [
    ...jeeAdv11ModerateConceptual,
    ...jeeAdv11ModerateComputed,
  ]),
  ...buildMcqGroup("jeea-chem-11-hard", "JEE_ADVANCED", "CLASS_11", "Chemistry", "HARD", [
    ...jeeAdv11HardConceptual,
    ...jeeAdv11HardComputedMcq,
  ]),
  ...jeeAdv11HardNumerics,
];
