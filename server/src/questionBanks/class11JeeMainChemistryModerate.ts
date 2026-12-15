import type { OptionLabel, QuestionBankItem, QuestionType } from "./types.js";

// Source: PREEMINENT_Class_11_JEE_Main_Chemistry_Moderate_Question_Bank.pdf
// 9 chapter sections, 25 questions each: 20 MCQs followed by 5 numerical/integer questions.
// Difficulty: MODERATE. Marking: +4 correct; -1 incorrect MCQ; 0 for incorrect/unattempted numerical.
// Question text, options, and answer keys are reproduced from the supplied PDF.
// The PDF's subscript/superscript glyphs were rendered as placeholder boxes; those were restored
// from the surrounding chemistry context (for example Na2CO3, H2SO4, Cr2O7^2-, 10^-4 M).

export type AuthoredQuestion = {
  number: number;
  type: QuestionType;
  text: string;
  options: { label: OptionLabel; text: string }[];
  answer: string;
};

export type AuthoredChapter = {
  number: number;
  title: string;
  slug: string;
  questions: AuthoredQuestion[];
};

type QuestionSeed =
  | { type: "MCQ"; text: string; options: [string, string, string, string]; answer: string }
  | { type: "NUMERIC"; text: string; answer: string };

function m(
  text: string,
  options: [string, string, string, string],
  answer: string,
): QuestionSeed {
  return { type: "MCQ", text, options, answer };
}

function n(text: string, answer: string): QuestionSeed {
  return { type: "NUMERIC", text, answer };
}

const rawChapters: { title: string; slug: string; questions: QuestionSeed[] }[] = [
  {
    title: "Some Basic Concepts of Chemistry",
    slug: "some-basic-concepts-of-chemistry",
    questions: [
      m("The number of molecules present in 0.5 mol of CO₂ is", ["6.022×10²³", "3.011×10²³", "1.204×10²⁴", "0.5×10²²"], "B"),
      m("The mass of 0.25 mol of Na₂CO₃ is (M = 106 g mol⁻¹)", ["13.25 g", "26.5 g", "53 g", "106 g"], "A"),
      m("The empirical formula of a compound containing 40% C, 6.67% H and 53.33% O is", ["CH₂O", "C₂H₄O₂", "CHO", "CH₄O"], "A"),
      m("Which sample contains the largest number of atoms?", ["1 mol He", "1 mol O₂", "1 mol H₂O", "1 mol CO₂"], "D"),
      m("For the reaction 2H₂ + O₂ → 2H₂O, the limiting reagent when 3 mol H₂ reacts with 2 mol O₂ is", ["H₂", "O₂", "H₂O", "Neither"], "A"),
      m("The molarity of a solution containing 0.2 mol solute in 500 mL solution is", ["0.1 M", "0.2 M", "0.4 M", "2.5 M"], "C"),
      m("A 10 g sample of CaCO₃ (M=100) contains", ["0.01 mol", "0.1 mol", "1 mol", "10 mol"], "B"),
      m("The percentage by mass of oxygen in H₂SO₄ (M=98) is approximately", ["16.3%", "32.7%", "65.3%", "81.6%"], "C"),
      m("At STP, 11.2 L of an ideal gas corresponds approximately to", ["0.25 mol", "0.5 mol", "1 mol", "2 mol"], "B"),
      m("The total number of significant figures in 0.02050 is", ["2", "3", "4", "5"], "C"),
      m("If 4 mol N₂ reacts with 6 mol H₂, the maximum amount of NH₃ formed is", ["2 mol", "3 mol", "4 mol", "6 mol"], "C"),
      m("The equivalent mass of H₂SO₄ in complete neutralisation is (M=98)", ["98", "49", "32.7", "24.5"], "B"),
      m("A mixture contains 2 mol He and 3 mol Ne. Mole fraction of He is", ["0.2", "0.4", "0.6", "0.8"], "B"),
      m("The mass of one molecule of water is approximately", ["18 g", "18/N_A g", "N_A/18 g", "1/18 g"], "B"),
      m("Which concentration term is independent of temperature?", ["Molarity", "Normality", "Molality", "Volume percentage"], "C"),
      m("A 5% w/w NaCl solution contains", ["5 g NaCl in 100 g solution", "5 g NaCl in 100 mL solution", "5 mol NaCl in 100 g", "5 g NaCl in 100 g water"], "A"),
      m("If 2.4 g Mg reacts completely with oxygen, moles of Mg used (M=24) are", ["0.01", "0.1", "1", "10"], "B"),
      m("The law stating that a pure compound always contains elements in fixed mass ratio is", ["Law of multiple proportions", "Law of definite proportions", "Avogadro law", "Gay-Lussac law"], "B"),
      m("The number of atoms in 0.2 mol of P₄ is", ["0.2N_A", "0.4N_A", "0.8N_A", "4N_A"], "C"),
      m("When 5.6 g iron (56 g mol⁻¹) reacts with excess sulfur, moles of FeS formed are", ["0.01", "0.1", "1", "10"], "B"),
      n("Calculate moles in 9 g of water (M=18 g mol⁻¹).", "0.5"),
      n("Find molarity when 0.3 mol solute is present in 600 mL solution (mol L⁻¹).", "0.5"),
      n("Find mass in grams of 0.2 mol NaOH (M=40).", "8"),
      n("A compound has 24 g C and 4 g H. Find simplest mole ratio C:H.", "0.5"),
      n("How many moles are present in 5.6 L gas at STP (22.4 L mol⁻¹)?", "0.25"),
    ],
  },
  {
    title: "Structure of Atom",
    slug: "structure-of-atom",
    questions: [
      m("The maximum number of electrons in the shell n=3 is", ["8", "18", "32", "9"], "B"),
      m("The number of orbitals in a subshell with l=2 is", ["2", "3", "5", "7"], "C"),
      m("Which quantum number determines the orientation of an orbital?", ["Principal", "Azimuthal", "Magnetic", "Spin"], "C"),
      m("The energy of an electron in the nth Bohr orbit is proportional to", ["n²", "1/n²", "n", "1/n"], "B"),
      m("The radius of the second Bohr orbit of hydrogen is", ["a₀", "2a₀", "4a₀", "8a₀"], "C"),
      m("Which transition in hydrogen emits the highest-energy photon?", ["n=2→1", "n=3→2", "n=4→3", "n=5→4"], "A"),
      m("The de Broglie wavelength of a particle is inversely proportional to its", ["Charge", "Momentum", "Velocity squared", "Mass squared"], "B"),
      m("The number of radial nodes in a 3p orbital is", ["0", "1", "2", "3"], "B"),
      m("For a 4d orbital, the values of n and l are", ["4, 1", "4, 2", "3, 2", "4, 3"], "B"),
      m("The uncertainty principle relates uncertainty in position and", ["Charge", "Momentum", "Energy only", "Spin"], "B"),
      m("Which orbital has a spherical shape?", ["p", "d", "s", "f"], "C"),
      m("The total number of orbitals in the n=4 shell is", ["4", "8", "16", "32"], "C"),
      m("The maximum number of electrons in a d subshell is", ["2", "6", "10", "14"], "C"),
      m("Which set of quantum numbers is not possible?", ["n=2,l=1", "n=3,l=2", "n=2,l=2", "n=4,l=0"], "C"),
      m("The frequency of radiation is related to its wavelength by", ["ν=cλ", "ν=c/λ", "ν=λ/c", "ν=hc/λ"], "B"),
      m("The energy of a photon is", ["hν", "h/ν", "ν/h", "hcν"], "A"),
      m("The shape of a p orbital is commonly described as", ["Spherical", "Dumbbell", "Cloverleaf", "Circular"], "B"),
      m("The number of angular nodes in a 3d orbital is", ["0", "1", "2", "3"], "C"),
      m("An electron in a 2s orbital has how many radial nodes?", ["0", "1", "2", "3"], "B"),
      m("The Pauli exclusion principle allows a maximum of how many electrons in one orbital?", ["1", "2", "3", "4"], "B"),
      n("Find maximum electrons in n=4 shell.", "32"),
      n("How many orbitals are present in a p subshell?", "3"),
      n("Find number of radial nodes in 4s orbital.", "3"),
      n("Calculate energy in eV of hydrogen electron at n=2 (−13.6/n²). Give magnitude.", "3.4"),
      n("How many electrons can occupy a 3d subshell?", "10"),
    ],
  },
  {
    title: "Classification of Elements and Periodicity",
    slug: "classification-of-elements-and-periodicity",
    questions: [
      m("Across a period, atomic radius generally", ["Increases", "Decreases", "Remains constant", "First decreases then increases"], "B"),
      m("The most electronegative element is", ["O", "Cl", "F", "N"], "C"),
      m("Among Na, Mg, Al and Si, the largest atomic radius is", ["Na", "Mg", "Al", "Si"], "A"),
      m("The first ionisation enthalpy of Be is higher than B mainly because", ["Be has a filled 2s subshell", "B is smaller", "Be has more shells", "B has a stable p subshell"], "A"),
      m("Which has the largest ionic radius?", ["O²⁻", "F⁻", "Na⁺", "Mg²⁺"], "A"),
      m("The element with configuration [Ne]3s²3p⁵ belongs to", ["Group 15", "Group 16", "Group 17", "Group 18"], "C"),
      m("The metallic character down a group generally", ["Increases", "Decreases", "Remains same", "Becomes zero"], "A"),
      m("Which oxide is most acidic?", ["Na₂O", "MgO", "Al₂O₃", "SO₃"], "D"),
      m("The second period element with the highest electron-gain tendency among the following is", ["Li", "C", "O", "F"], "D"),
      m("Which pair is isoelectronic?", ["Na⁺ and Ne", "Na and Ne", "Cl⁻ and Ar⁺", "Mg and Ne"], "A"),
      m("The correct order of size is", ["Na⁺ > Na", "Cl⁻ > Cl", "Mg²⁺ > Mg", "F⁻ < O²⁻"], "B"),
      m("Which element has the highest first ionisation enthalpy?", ["K", "Na", "Li", "Cs"], "C"),
      m("The nature of oxides across a period changes generally from", ["Acidic to basic", "Basic to acidic", "Neutral to metallic", "Amphoteric to basic"], "B"),
      m("Which element is expected to have the most negative electron-gain enthalpy among these?", ["F", "Cl", "Br", "I"], "B"),
      m("The valence shell configuration of group 16 elements is", ["ns²np²", "ns²np³", "ns²np⁴", "ns²np⁵"], "C"),
      m("Which is an amphoteric oxide?", ["Na₂O", "SO₂", "Al₂O₃", "CO₂"], "C"),
      m("Effective nuclear charge across a period generally", ["Increases", "Decreases", "Is zero", "Remains exactly constant"], "A"),
      m("Which has the smallest radius?", ["K⁺", "Ca²⁺", "Cl⁻", "S²⁻"], "B"),
      m("The element with the highest metallic character is", ["Li", "Na", "K", "Rb"], "D"),
      m("Which property generally decreases down a group?", ["Atomic radius", "Metallic character", "Ionisation enthalpy", "Number of shells"], "C"),
      n("How many valence electrons are in a group 17 element?", "7"),
      n("For an ion with 18 electrons and charge −1, find its atomic number.", "17"),
      n("How many elements are present in the third period?", "8"),
      n("Find the number of unpaired electrons in ground-state nitrogen (Z=7).", "3"),
      n("How many shells are occupied in a period 4 element?", "4"),
    ],
  },
  {
    title: "Chemical Bonding and Molecular Structure",
    slug: "chemical-bonding-and-molecular-structure",
    questions: [
      m("The shape of NH₃ is", ["Trigonal planar", "Trigonal pyramidal", "Tetrahedral", "Linear"], "B"),
      m("The hybridisation of carbon in CH₄ is", ["sp", "sp²", "sp³", "dsp²"], "C"),
      m("The bond angle in H₂O is approximately", ["180°", "120°", "109.5°", "104.5°"], "D"),
      m("Which molecule has zero dipole moment?", ["NH₃", "H₂O", "CO₂", "SO₂"], "C"),
      m("The bond order of N₂ is", ["1", "2", "3", "2.5"], "C"),
      m("Which has the strongest hydrogen bonding between its own molecules?", ["H₂S", "HF", "HCl", "PH₃"], "B"),
      m("The geometry of BF₃ is", ["Trigonal planar", "Tetrahedral", "Pyramidal", "Bent"], "A"),
      m("The hybridisation of central atom in BeCl₂ (gaseous) is", ["sp", "sp²", "sp³", "d²sp³"], "A"),
      m("Which species is paramagnetic?", ["N₂", "O₂", "CO₂", "CH₄"], "B"),
      m("The formal charge on nitrogen in NH₄⁺ is", ["+1", "0", "−1", "+2"], "A"),
      m("The number of sigma bonds in ethene (C₂H₄) is", ["4", "5", "6", "1"], "B"),
      m("Which bond is most polar?", ["H–F", "H–Cl", "H–Br", "H–I"], "A"),
      m("The shape of SF₆ is", ["Tetrahedral", "Octahedral", "Trigonal bipyramidal", "Square planar"], "B"),
      m("The bond order of O₂⁺ is", ["1.5", "2", "2.5", "3"], "C"),
      m("Which molecule has a bent shape?", ["CO₂", "BeCl₂", "SO₂", "BF₃"], "C"),
      m("The number of lone pairs on central atom in XeF₂ is", ["1", "2", "3", "4"], "C"),
      m("The strongest intermolecular force in liquid water is", ["London dispersion", "Hydrogen bonding", "Dipole-induced dipole", "Ion-dipole"], "B"),
      m("Which has sp² hybridised carbon atoms?", ["Ethane", "Ethene", "Ethene and ethyne", "Methane"], "B"),
      m("The bond angle in a linear molecule is", ["90°", "109.5°", "120°", "180°"], "D"),
      m("The resonance structures of a molecule differ in", ["Positions of nuclei", "Arrangement of electrons", "Number of atoms", "Molecular formula"], "B"),
      n("Find the number of lone pairs on N in NH₃.", "1"),
      n("Find the bond order of O₂ using MO theory.", "2"),
      n("How many sigma bonds are present in C₂H₆?", "7"),
      n("Find the number of lone pairs on Xe in XeF₂.", "3"),
      n("How many pi bonds are present in C₂H₂?", "2"),
    ],
  },
  {
    title: "Chemical Thermodynamics",
    slug: "chemical-thermodynamics",
    questions: [
      m("For an exothermic reaction, ∆H is", ["Positive", "Negative", "Zero", "Always equal to ∆S"], "B"),
      m("At constant pressure, heat exchanged equals", ["∆U", "∆H", "∆G", "−∆S"], "B"),
      m("The SI unit of molar entropy is", ["J mol⁻¹ K⁻¹", "J mol K", "kJ mol⁻¹", "Pa"], "A"),
      m("For an ideal gas, internal energy depends only on", ["Pressure", "Volume", "Temperature", "Density"], "C"),
      m("A spontaneous process at constant T and P has", ["∆G < 0", "∆G > 0", "∆G = 0 always", "∆H > 0 always"], "A"),
      m("The relation between ∆H and ∆U for gaseous reactions is", ["∆H=∆U+∆n_gRT", "∆H=∆U−RT", "∆H=∆U/RT", "∆H=∆U"], "A"),
      m("If a system absorbs 200 J heat and does 50 J work, ∆U is", ["150 J", "250 J", "−150 J", "−250 J"], "A"),
      m("The enthalpy of formation of an element in its standard state is", ["Zero", "Positive", "Negative", "Infinite"], "A"),
      m("A process with ∆H<0 and ∆S>0 is", ["Spontaneous at all temperatures", "Never spontaneous", "Spontaneous only at high T", "At equilibrium always"], "A"),
      m("For an endothermic reaction, heat is", ["Released", "Absorbed", "Always zero", "Converted entirely to work"], "B"),
      m("The unit of heat capacity is", ["J K⁻¹", "J mol⁻¹", "K J⁻¹", "W K⁻¹"], "A"),
      m("Hess's law is based on the fact that enthalpy is a", ["Path function", "State function", "Vector", "Dimensionless quantity"], "B"),
      m("For an ideal gas in an isothermal process, ∆U is", ["Zero", "Positive", "Negative", "Infinite"], "A"),
      m("If ∆H=−40 kJ mol⁻¹ and ∆S=−100 J mol⁻¹ K⁻¹, ∆G at 300 K is", ["−10 kJ mol⁻¹", "−70 kJ mol⁻¹", "+10 kJ mol⁻¹", "−40 kJ mol⁻¹"], "A"),
      m("The standard state pressure commonly used is", ["1 bar", "1 atm exactly", "10 bar", "100 bar"], "A"),
      m("A state function depends on", ["Path followed", "Initial and final states", "Rate of process", "External shape only"], "B"),
      m("For a cyclic process, change in internal energy is", ["Zero", "Positive", "Negative", "Equal to heat always"], "A"),
      m("Which is an intensive property?", ["Mass", "Volume", "Temperature", "Internal energy"], "C"),
      m("The heat absorbed at constant volume is equal to", ["∆H", "∆U", "∆G", "T∆S always"], "B"),
      m("For a spontaneous process, entropy of the universe", ["Increases", "Decreases", "Remains zero", "Is always constant"], "A"),
      n("A system absorbs 500 J heat and does 180 J work. Find ∆U in J.", "320"),
      n("At constant pressure, heat absorbed is 2.5 kJ. Find ∆H in kJ.", "2.5"),
      n("Calculate ∆G (kJ mol⁻¹) for ∆H=−20 kJ mol⁻¹, ∆S=−50 J mol⁻¹ K⁻¹ at 300 K.", "-5"),
      n("A process releases 1250 J heat. Give q in J.", "-1250"),
      n("For a cyclic process, find ∆U in kJ.", "0"),
    ],
  },
  {
    title: "Equilibrium",
    slug: "equilibrium",
    questions: [
      m("For aA+bB ⇌ cC+dD, Kc is", ["[C]^c[D]^d/[A]^a[B]^b", "[A]^a[B]^b/[C]^c[D]^d", "Products + reactants", "Always one"], "A"),
      m("A catalyst changes", ["Equilibrium constant", "Equilibrium composition", "Rate of forward and reverse reactions", "∆G°"], "C"),
      m("For an exothermic equilibrium, increasing temperature shifts equilibrium", ["Forward", "Backward", "No change", "To more moles always"], "B"),
      m("The pH of 10⁻³ M HCl is approximately", ["1", "2", "3", "11"], "C"),
      m("At 25°C, pH + pOH equals", ["7", "10", "14", "1"], "C"),
      m("For a weak acid, degree of ionisation generally increases on", ["Dilution", "Adding common ion", "Increasing concentration", "Adding strong acid"], "A"),
      m("The conjugate base of H₂CO₃ after loss of one proton is", ["CO₃²⁻", "HCO₃⁻", "H₂CO₃", "CO₂"], "B"),
      m("For N₂ + 3H₂ ⇌ 2NH₃, increasing pressure shifts equilibrium", ["Right", "Left", "No change", "Both directions equally"], "A"),
      m("The solubility product of AgCl is", ["[Ag⁺][Cl⁻]", "[Ag⁺]+[Cl⁻]", "[AgCl]", "[Ag⁺]/[Cl⁻]"], "A"),
      m("A buffer solution resists change in", ["pH", "Volume", "Mass", "Temperature"], "A"),
      m("The pH of a neutral solution at 25°C is", ["0", "7", "10", "14"], "B"),
      m("For a reaction at equilibrium, ∆G is", ["Zero", "Positive", "Negative", "Equal to ∆H"], "A"),
      m("If Qc < Kc, the reaction proceeds", ["Forward", "Backward", "Not at all", "Only after catalyst"], "A"),
      m("Which salt gives an acidic aqueous solution?", ["NaCl", "NH₄Cl", "CH₃COONa", "KNO₃"], "B"),
      m("A strong acid in dilute aqueous solution is", ["Almost completely ionised", "Not ionised", "Weakly ionised", "Insoluble"], "A"),
      m("The common-ion effect generally", ["Suppresses ionisation", "Increases ionisation", "Has no effect", "Changes Kc"], "A"),
      m("For a gaseous equilibrium, Kp=Kc(RT)^", ["∆n_g", "−∆n_g", "1/∆n_g", "T"], "A"),
      m("The pOH of a solution with [OH⁻]=10⁻⁴ M is", ["4", "10", "7", "14"], "A"),
      m("Which is a Lewis acid?", ["NH₃", "BF₃", "OH⁻", "Cl⁻"], "B"),
      m("The equilibrium constant for a reverse reaction is", ["K", "1/K", "K²", "√K"], "B"),
      n("Find pH of 10⁻⁴ M HCl (strong acid).", "4"),
      n("Find pOH if pH=9 at 25°C.", "5"),
      n("For [H⁺]=10⁻⁶ M, find pH.", "6"),
      n("If Kc=4 for forward reaction, find Kc for reverse reaction.", "0.25"),
      n("Find [OH⁻] in mol L⁻¹ when pOH=3.", "0.001"),
    ],
  },
  {
    title: "Redox Reactions",
    slug: "redox-reactions",
    questions: [
      m("Oxidation is", ["Loss of electrons", "Gain of electrons", "Gain of protons only", "Loss of neutrons"], "A"),
      m("The oxidation number of sulfur in H₂SO₄ is", ["+4", "+6", "+2", "−2"], "B"),
      m("In a redox reaction, the oxidising agent is", ["Reduced", "Oxidised", "Neither", "Always a metal"], "A"),
      m("The oxidation number of Mn in KMnO₄ is", ["+2", "+4", "+6", "+7"], "D"),
      m("Which is a disproportionation reaction?", ["2H₂O₂ → 2H₂O + O₂", "HCl + NaOH → NaCl + H₂O", "NaCl → Na + Cl₂", "CaCO₃ → CaO + CO₂"], "A"),
      m("The oxidation number of oxygen in peroxides is", ["−2", "−1", "0", "+1"], "B"),
      m("The equivalent factor for Fe²⁺ → Fe³⁺ is", ["1", "2", "3", "5"], "A"),
      m("Which species acts as a reducing agent?", ["Species that gets oxidised", "Species that gets reduced", "Species with zero charge only", "Any catalyst"], "A"),
      m("The oxidation number of chromium in Cr₂O₇²⁻ is", ["+3", "+4", "+6", "+7"], "C"),
      m("In H₂ + Cl₂ → 2HCl, hydrogen is", ["Oxidised", "Reduced", "Unchanged", "A catalyst"], "A"),
      m("The sum of oxidation numbers in a neutral molecule is", ["Zero", "+1", "−1", "Equal to number of atoms"], "A"),
      m("The oxidation number of nitrogen in NH₃ is", ["−3", "−2", "+3", "+5"], "A"),
      m("Which is not a redox reaction?", ["AgNO₃ + NaCl → AgCl + NaNO₃", "Zn + CuSO₄ → ZnSO₄ + Cu", "2Mg + O₂ → 2MgO", "2KClO₃ → 2KCl + 3O₂"], "A"),
      m("In the reaction 2FeCl₂ + Cl₂ → 2FeCl₃, chlorine is", ["Oxidised", "Reduced", "Unchanged", "Disproportionated"], "B"),
      m("The oxidation number of carbon in CO₂ is", ["+2", "+4", "−4", "0"], "B"),
      m("A reducing agent causes", ["Reduction of another species", "Oxidation of itself never", "No electron transfer", "Only proton transfer"], "A"),
      m("The oxidation number of hydrogen in metal hydrides is", ["+1", "−1", "0", "+2"], "B"),
      m("Which element has oxidation number zero?", ["O₂", "H₂O", "NaCl", "CO₂"], "A"),
      m("The n-factor for MnO₄⁻ → Mn²⁺ in acidic medium is", ["2", "3", "5", "7"], "C"),
      m("The oxidation number of chlorine in HClO₄ is", ["+1", "+3", "+5", "+7"], "D"),
      n("Find oxidation number of Mn in KMnO₄.", "7"),
      n("Find oxidation number of Cr in Cr₂O₇²⁻.", "6"),
      n("Find oxidation number of S in SO₃.", "6"),
      n("How many electrons are gained by one MnO₄⁻ ion to form Mn²⁺ in acidic medium?", "5"),
      n("Find oxidation number of N in NH₃.", "-3"),
    ],
  },
  {
    title: "Organic Chemistry – Basic Principles and Techniques",
    slug: "organic-chemistry-basic-principles-and-techniques",
    questions: [
      m("The IUPAC name of CH₃CH₂CH₃ is", ["Propane", "Ethane", "Butane", "Propene"], "A"),
      m("The functional group in aldehydes is", ["−CHO", "−COOH", "−OH", "−O−"], "A"),
      m("Homolytic bond cleavage produces", ["Free radicals", "Carbocations only", "Anions only", "Neutral molecules only"], "A"),
      m("The most stable simple carbocation among these is", ["CH₃⁺", "C₂H₅⁺", "(CH₃)₂CH⁺", "(CH₃)₃C⁺"], "D"),
      m("The inductive effect is transmitted through", ["Sigma bonds", "Pi bonds only", "Hydrogen bonds", "Space only"], "A"),
      m("Which is an electrophile?", ["OH⁻", "NH₃", "BF₃", "CH₃⁺"], "C"),
      m("The number of sigma bonds in ethane is", ["6", "7", "8", "1"], "B"),
      m("A nucleophile is a species that", ["Donates an electron pair", "Accepts an electron pair", "Always has positive charge", "Has no lone pair"], "A"),
      m("The IUPAC name of CH₃COCH₃ is", ["Propanone", "Propanal", "Ethanal", "Butanone"], "A"),
      m("Which effect stabilises a carbocation by electron donation through sigma bonds?", ["+I effect", "−I effect", "−M effect", "Steric effect"], "A"),
      m("The general formula of an open-chain alkane is", ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙHₙ"], "A"),
      m("Which is a correct pair of functional group and class?", ["−OH: alcohol", "−CHO: ketone", "−COOH: ether", "−NH₂: ester"], "A"),
      m("The hybridisation of carbon in a carbon-carbon triple bond is", ["sp", "sp²", "sp³", "dsp²"], "A"),
      m("The electron-withdrawing inductive effect is represented by", ["+I", "−I", "+M", "Hyperconjugation"], "B"),
      m("Which intermediate is electron-deficient and positively charged?", ["Carbanion", "Carbocation", "Free radical", "Carbene"], "B"),
      m("The IUPAC name of CH₃CH(CH₃)CH₃ is", ["2-methylpropane", "Butane", "2-methylbutane", "Propane"], "A"),
      m("Which technique separates components based on different adsorption/partition?", ["Chromatography", "Distillation only", "Crystallisation only", "Sublimation only"], "A"),
      m("The molecular formula of ethanol is", ["C₂H₆O", "C₂H₅O", "CH₄O", "C₂H₄O"], "A"),
      m("A free radical contains", ["An unpaired electron", "A lone pair only", "A vacant orbital only", "A complete octet always"], "A"),
      m("Which is the strongest acid among these?", ["CH₃COOH", "C₂H₅OH", "CH₄", "NH₃"], "A"),
      n("How many sigma bonds are present in ethane?", "7"),
      n("Find number of carbon atoms in 2,2-dimethylpropane.", "5"),
      n("How many pi bonds are present in ethene?", "1"),
      n("Find degree of unsaturation for C₂H₄.", "1"),
      n("How many structural isomers does propane have?", "1"),
    ],
  },
  {
    title: "Hydrocarbons",
    slug: "hydrocarbons",
    questions: [
      m("The general formula of an alkene with one double bond is", ["CₙH₂ₙ", "CₙH₂ₙ₊₂", "CₙH₂ₙ₋₂", "CₙHₙ"], "A"),
      m("Addition of HBr to propene in absence of peroxide mainly gives", ["1-bromopropane", "2-bromopropane", "1,2-dibromopropane", "2-bromopropene"], "B"),
      m("Complete combustion of methane produces", ["CO₂ and H₂O", "CO and H₂", "C and H₂O", "CO₂ and H₂"], "A"),
      m("Benzene generally undergoes", ["Electrophilic substitution", "Nucleophilic addition", "Free radical polymerisation", "Elimination"], "A"),
      m("The hybridisation of each carbon in ethyne is", ["sp", "sp²", "sp³", "dsp²"], "A"),
      m("Which hydrocarbon decolourises bromine water rapidly?", ["Ethane", "Ethene", "Benzene", "Methane"], "B"),
      m("The number of pi bonds in benzene is", ["1", "2", "3", "6"], "C"),
      m("Ozonolysis of ethene followed by reductive workup gives", ["Methanal", "Ethanal", "Methanol", "Ethanoic acid"], "A"),
      m("The most stable conformation of ethane is", ["Staggered", "Eclipsed", "Fully eclipsed", "Planar"], "A"),
      m("Wurtz reaction of methyl bromide gives", ["Ethane", "Methane", "Propane", "Butane"], "A"),
      m("The major product of hydration of ethene is", ["Ethanol", "Ethanal", "Ethanoic acid", "Ethane"], "A"),
      m("Which is aromatic?", ["Cyclobutadiene", "Benzene", "Cyclooctatetraene", "Cyclopentadienyl cation"], "B"),
      m("The number of sigma bonds in ethyne (H−C≡C−H) is", ["2", "3", "4", "5"], "B"),
      m("Peroxide effect is observed prominently with", ["HBr", "HCl", "HI", "HF"], "A"),
      m("Nitration of benzene uses a mixture of", ["Conc. HNO₃ and conc. H₂SO₄", "HCl and HNO₃", "NaOH and HNO₃", "H₂ and Ni"], "A"),
      m("The IUPAC name of CH₃−C≡C−CH₃ is", ["But-1-yne", "But-2-yne", "But-1-ene", "Butane"], "B"),
      m("An alkyne contains at least", ["One triple bond", "One double bond", "Two triple bonds", "Only single bonds"], "A"),
      m("The number of structural isomers of butane is", ["1", "2", "3", "4"], "B"),
      m("Which reagent can distinguish an alkene from an alkane?", ["Bromine solution", "NaCl solution", "Water", "Dilute sugar solution"], "A"),
      m("The product of hydrogenation of ethyne with excess H₂ is", ["Ethane", "Ethene", "Ethanol", "Ethanal"], "A"),
      n("How many pi bonds are present in benzene?", "3"),
      n("Find number of sigma bonds in ethyne.", "3"),
      n("How many hydrogen atoms are present in hexane?", "14"),
      n("Find degree of unsaturation of C₆H₆.", "4"),
      n("How many moles of H₂ are needed to hydrogenate 1 mol ethyne completely to ethane?", "2"),
    ],
  },
];

export const class11JeeMainChemistryModerateChapters: AuthoredChapter[] = rawChapters.map(
  (chapter, chapterIndex) => ({
    number: chapterIndex + 1,
    title: chapter.title,
    slug: chapter.slug,
    questions: chapter.questions.map((seed, index): AuthoredQuestion => {
      if (seed.type === "MCQ") {
        return {
          number: index + 1,
          type: "MCQ",
          text: seed.text,
          options: seed.options.map((text, optionIndex) => ({
            label: (["A", "B", "C", "D"] as const)[optionIndex],
            text,
          })),
          answer: seed.answer,
        };
      }
      return {
        number: index + 1,
        type: "NUMERIC",
        text: seed.text,
        options: [],
        answer: seed.answer,
      };
    }),
  }),
);

function toBankItem(chapter: AuthoredChapter, question: AuthoredQuestion): QuestionBankItem {
  return {
    id: `jee-main-c11-chemistry-moderate-${chapter.slug}-${String(question.number).padStart(3, "0")}`,
    exam: "JEE_MAIN",
    academicClass: "CLASS_11",
    subject: "Chemistry",
    chapter: chapter.title,
    difficulty: "MODERATE",
    type: question.type,
    text: question.text,
    options: question.options,
    correctAnswer: question.answer,
    explanation: "",
    marks: 4,
    negativeMarks: question.type === "MCQ" ? 1 : 0,
  };
}

export const class11JeeMainChemistryModerateBank: QuestionBankItem[] =
  class11JeeMainChemistryModerateChapters.flatMap((chapter) =>
    chapter.questions.map((question) => toBankItem(chapter, question)),
  );
