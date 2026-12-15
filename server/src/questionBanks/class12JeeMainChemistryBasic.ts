import type { OptionLabel, QuestionBankItem, QuestionType } from "./types.js";

// Class 12 JEE Main Chemistry (Basic) question bank.
// 11 chapter sections, 25 questions each: 20 MCQs followed by 5 numerical/integer questions.
// Difficulty: BASIC. Marking: +4 correct; -1 incorrect MCQ; 0 for incorrect/unattempted numerical.
// Every question includes a concise explanation for the post-submission review screen.

export type AuthoredQuestion = {
  number: number;
  type: QuestionType;
  text: string;
  options: { label: OptionLabel; text: string }[];
  answer: string;
  explanation: string;
};

export type AuthoredChapter = {
  number: number;
  title: string;
  slug: string;
  questions: AuthoredQuestion[];
};

type QuestionSeed =
  | {
      type: "MCQ";
      text: string;
      options: [string, string, string, string];
      answer: OptionLabel;
      explanation: string;
    }
  | {
      type: "NUMERIC";
      text: string;
      answer: string;
      explanation: string;
    };

function m(
  text: string,
  options: [string, string, string, string],
  answer: OptionLabel,
  explanation: string,
): QuestionSeed {
  return { type: "MCQ", text, options, answer, explanation };
}

function n(text: string, answer: string, explanation: string): QuestionSeed {
  return { type: "NUMERIC", text, answer, explanation };
}

const rawChapters: { title: string; slug: string; questions: QuestionSeed[] }[] = [
  {
    title: "Solutions",
    slug: "solutions",
    questions: [
      m("A homogeneous mixture of two or more components is called a:", ["suspension", "colloid", "solution", "emulsion"], "C", "A solution is a homogeneous mixture at the molecular or ionic level."),
      m("The SI unit of molarity is:", ["mol kg⁻¹", "mol L⁻¹", "g L⁻¹", "L mol⁻¹"], "B", "Molarity is the number of moles of solute per litre of solution, so its unit is mol L⁻¹."),
      m("Molarity changes with temperature mainly because:", ["the number of moles changes", "the volume of the solution changes", "the molar mass changes", "the solute evaporates"], "B", "Volume expands or contracts with temperature, while the amount of solute remains the same."),
      m("The unit of molality is:", ["mol L⁻¹", "g mol⁻¹", "mol kg⁻¹", "kg mol⁻¹"], "C", "Molality is moles of solute per kilogram of solvent, so the unit is mol kg⁻¹."),
      m("In a binary solution, the sum of the mole fractions of solute and solvent is:", ["0", "1", "2", "100"], "B", "Mole fractions are fractions of the total number of moles, so they add up to one."),
      m("For dilute aqueous solutions, molality is approximately equal to:", ["molarity", "normality", "mass percentage", "ppm"], "A", "In dilute aqueous solution, 1 kg of water is close to 1 L of solution, so molality ≈ molarity."),
      m("Henry's law states that the solubility of a gas in a liquid is proportional to its:", ["molar mass", "partial pressure", "temperature", "volume"], "B", "At constant temperature, dissolved gas concentration is proportional to the gas partial pressure above the liquid."),
      m("According to Raoult's law, the relative lowering of vapour pressure equals the:", ["mole fraction of solvent", "mole fraction of solute", "molality of solute", "molarity of solute"], "B", "For a non-volatile solute, (p° − p)/p° equals the mole fraction of the solute."),
      m("Which of the following is a colligative property?", ["Viscosity", "Osmotic pressure", "Surface tension", "Density"], "B", "Osmotic pressure depends on the number of solute particles, not their identity."),
      m("Which of the following is NOT a colligative property?", ["Elevation in boiling point", "Depression in freezing point", "Osmotic pressure", "Vapour pressure of the pure solvent"], "D", "Colligative properties include boiling-point elevation, freezing-point depression, osmotic pressure, and relative lowering of vapour pressure."),
      m("The elevation in boiling point is given by:", ["ΔTb = Kb m", "ΔTb = Kf m", "ΔTb = Kb/m", "ΔTb = m/Kb"], "A", "ΔTb = Kb m, where Kb is the ebullioscopic constant and m is molality."),
      m("The depression in freezing point is given by:", ["ΔTf = Kb m", "ΔTf = Kf m", "ΔTf = Kf/m", "ΔTf = m/Kf"], "B", "ΔTf = Kf m, where Kf is the cryoscopic constant and m is molality."),
      m("The van't Hoff factor for NaCl that dissociates completely into two ions is:", ["0.5", "1", "2", "3"], "C", "One NaCl formula unit gives two particles, Na⁺ and Cl⁻, so i = 2."),
      m("The van't Hoff factor for glucose in water is:", ["0", "1", "2", "3"], "B", "Glucose does not dissociate or associate appreciably, so i = 1."),
      m("Two solutions are isotonic when they have the same:", ["mass", "volume", "osmotic pressure", "boiling point"], "C", "Isotonic solutions have equal osmotic pressure at the same temperature."),
      m("The osmotic pressure of a solution is given by:", ["π = CRT", "π = C/RT", "π = RT/C", "π = CR/T"], "A", "Osmotic pressure π = CRT, where C is molar concentration, R is the gas constant, and T is temperature."),
      m("Reverse osmosis is mainly used for:", ["making alloys", "desalination of seawater", "electroplating", "distillation of crude oil"], "B", "Reverse osmosis forces water through a semipermeable membrane, leaving dissolved salts behind."),
      m("Colligative properties depend mainly on the:", ["nature of the solute", "colour of the solution", "number of solute particles", "size of the container"], "C", "Colligative properties depend on the number of dissolved particles, not their chemical identity."),
      m("An azeotropic mixture is one that:", ["boils at a constant temperature", "has no vapour pressure", "contains only one component", "freezes at 0 °C"], "A", "An azeotrope distils at constant composition and constant boiling temperature."),
      m("The solubility of most solid solutes in water generally increases with:", ["decreasing pressure", "increasing temperature", "increasing particle size", "decreasing volume"], "B", "For most solids, dissolution is endothermic, so solubility rises with temperature."),
      n("0.5 mol of solute is dissolved to make 500 mL of solution. Find the molarity in mol L⁻¹.", "1", "Molarity = moles/volume in litres = 0.5/0.500 = 1 M."),
      n("18 g of glucose (molar mass 180 g mol⁻¹) is dissolved in 1 kg of water. Find the molality.", "0.1", "Moles of glucose = 18/180 = 0.1 mol; molality = 0.1 mol/1 kg = 0.1 m."),
      n("A solution has molality 0.1 m and Kb = 0.52 K kg mol⁻¹. Find the elevation in boiling point in °C.", "0.052", "ΔTb = Kb × m = 0.52 × 0.1 = 0.052 °C."),
      n("Find the osmotic pressure of 0.1 M solution at 300 K. Use R = 0.0821 L atm K⁻¹ mol⁻¹.", "2.46", "π = CRT = 0.1 × 0.0821 × 300 = 2.463 atm ≈ 2.46 atm."),
      n("A solution contains 1 mol solute and 9 mol solvent. Find the mole fraction of solute.", "0.1", "Total moles = 10; mole fraction of solute = 1/10 = 0.1."),
    ],
  },
  {
    title: "Electrochemistry",
    slug: "electrochemistry",
    questions: [
      m("The SI unit of conductance is:", ["ohm", "siemens", "volt", "coulomb"], "B", "Conductance is the reciprocal of resistance, and its SI unit is the siemens (S)."),
      m("An electrolytic cell converts:", ["chemical energy into electrical energy", "electrical energy into chemical energy", "heat into light", "light into electricity"], "B", "An electrolytic cell uses an external supply of electricity to drive a non-spontaneous chemical reaction."),
      m("Which of the following is a strong electrolyte?", ["Acetic acid", "NH₄OH", "NaCl", "H₂CO₃"], "C", "NaCl dissociates almost completely in water, so it is a strong electrolyte."),
      m("Which of the following is a weak electrolyte?", ["NaCl", "HCl", "Acetic acid", "KNO₃"], "C", "Acetic acid ionises only partially in water, so it is a weak electrolyte."),
      m("Kohlrausch's law relates to:", ["molar conductivity at infinite dilution", "rate of a reaction", "pH of a buffer", "Faraday's first law"], "A", "Kohlrausch's law states that limiting molar conductivity is the sum of the limiting ionic conductivities."),
      m("Faraday's first law of electrolysis states that the mass deposited is proportional to:", ["current only", "time only", "quantity of charge passed", "electrode area"], "C", "The mass deposited or liberated is proportional to the total charge Q = It."),
      m("One Faraday is equal to approximately:", ["96500 C", "965 C", "9.65 C", "9650 C"], "A", "One faraday is the charge on one mole of electrons, about 96500 C mol⁻¹."),
      m("Oxidation always occurs at the:", ["cathode", "anode", "salt bridge", "voltmeter"], "B", "Oxidation is loss of electrons and occurs at the anode in both galvanic and electrolytic cells."),
      m("Reduction always occurs at the:", ["anode", "cathode", "ammeter", "electrolyte surface only"], "B", "Reduction is gain of electrons and takes place at the cathode."),
      m("In a galvanic cell, electrons flow through the external circuit from:", ["cathode to anode", "anode to cathode", "salt bridge to cathode", "cathode to salt bridge"], "B", "Electrons are released at the anode and travel through the wire to the cathode."),
      m("The standard electrode potential of the standard hydrogen electrode is taken as:", ["+1.00 V", "−1.00 V", "0.00 V", "+0.50 V"], "C", "The standard hydrogen electrode is the reference electrode and is assigned 0.00 V."),
      m("The standard cell potential is calculated as:", ["E°cathode + E°anode", "E°cathode − E°anode", "E°anode − E°cathode", "E°cathode × E°anode"], "B", "E°cell = E°cathode − E°anode, using reduction potentials for both electrodes."),
      m("The Nernst equation contains the term:", ["RT/nF ln Q", "nF/RT ln Q", "RTF/n ln Q", "nRT/F Q"], "A", "E = E° − (RT/nF) ln Q, which is the Nernst equation."),
      m("A cell reaction is spontaneous when the cell potential is:", ["negative", "zero", "positive", "imaginary"], "C", "A positive cell potential corresponds to a negative Gibbs energy change, so the reaction is spontaneous."),
      m("The relation between standard Gibbs energy and standard cell potential is:", ["ΔG° = nFE°", "ΔG° = −nFE°", "ΔG° = −nF/E°", "ΔG° = nE°/F"], "B", "ΔG° = −nFE°, where n is the number of electrons transferred."),
      m("The conductivity of an electrolyte increases with temperature because:", ["ions become heavier", "ion mobility increases", "the solvent disappears", "the cell potential becomes zero"], "B", "Higher temperature lowers viscosity and increases ionic mobility, raising conductivity."),
      m("The unit of molar conductivity is:", ["S cm⁻¹", "S cm² mol⁻¹", "S mol cm⁻²", "mol S⁻¹ cm⁻¹"], "B", "Molar conductivity Λm = κ × 1000/M and has units S cm² mol⁻¹."),
      m("In a lead storage battery, the anode is made of:", ["PbO₂", "Pb", "H₂SO₄", "PbSO₄ only"], "B", "The negative electrode (anode during discharge) of a lead storage battery is lead metal."),
      m("A hydrogen-oxygen fuel cell produces:", ["ammonia", "water", "methane", "carbon dioxide"], "B", "Hydrogen is oxidised and oxygen is reduced; the overall product is water."),
      m("Rusting of iron is an example of:", ["electrochemical corrosion", "nuclear fission", "photolysis", "sublimation"], "A", "Rusting involves anodic oxidation of iron and cathodic reduction of oxygen in the presence of moisture."),
      n("Find the charge in coulombs carried by 0.5 mol of electrons.", "48250", "Q = nF = 0.5 × 96500 = 48250 C."),
      n("Find the mass of silver deposited by 1 F of charge. Molar mass of Ag = 108 g mol⁻¹.", "108", "Ag⁺ + e⁻ → Ag, so 1 mol Ag is deposited by 1 F; mass = 108 g."),
      n("For a Zn-Cu cell, E°(Zn²⁺/Zn) = −0.76 V and E°(Cu²⁺/Cu) = +0.34 V. Find E°cell in volts.", "1.10", "E°cell = E°cathode − E°anode = 0.34 − (−0.76) = 1.10 V."),
      n("If conductivity is 0.01 S cm⁻¹ at 0.1 mol L⁻¹, find molar conductivity in S cm² mol⁻¹.", "100", "Λm = κ × 1000/M = 0.01 × 1000/0.1 = 100 S cm² mol⁻¹."),
      n("For n = 2 and E° = 1.10 V, find ΔG° in kJ mol⁻¹. Use F = 96500 C mol⁻¹.", "-212.3", "ΔG° = −nFE° = −2 × 96500 × 1.10 = −212300 J = −212.3 kJ mol⁻¹."),
    ],
  },
  {
    title: "Chemical Kinetics",
    slug: "chemical-kinetics",
    questions: [
      m("The unit of rate of reaction is:", ["mol L⁻¹ s⁻¹", "mol L s", "L mol⁻¹ s⁻¹", "s⁻¹"], "A", "Reaction rate is change in concentration per unit time, so the unit is mol L⁻¹ s⁻¹."),
      m("The order of a reaction is determined by the:", ["balanced equation only", "experimental rate law", "molecular mass", "catalyst used"], "B", "Order is the sum of concentration exponents in the experimentally determined rate law."),
      m("Molecularity of an elementary reaction is the:", ["number of products", "number of reacting species in the step", "overall order", "rate constant"], "B", "Molecularity counts the reacting species that collide in an elementary step."),
      m("The unit of rate constant for a zero-order reaction is:", ["s⁻¹", "mol L⁻¹ s⁻¹", "L mol⁻¹ s⁻¹", "L² mol⁻² s⁻¹"], "B", "For zero order, rate = k, so k has the same unit as rate: mol L⁻¹ s⁻¹."),
      m("The unit of rate constant for a first-order reaction is:", ["s⁻¹", "mol L⁻¹ s⁻¹", "L mol⁻¹ s⁻¹", "mol L⁻² s⁻¹"], "A", "For first order, rate = k[A], so k has units of s⁻¹."),
      m("The half-life of a first-order reaction is:", ["proportional to initial concentration", "independent of initial concentration", "proportional to concentration squared", "always zero"], "B", "For first order, t₁/₂ = 0.693/k, which does not contain the initial concentration."),
      m("For a first-order reaction, t₁/₂ is equal to:", ["0.693/k", "k/0.693", "1/k²", "2k"], "A", "The integrated first-order equation gives t₁/₂ = 0.693/k."),
      m("If the concentration of a first-order reactant is doubled, the rate becomes:", ["half", "the same", "double", "four times"], "C", "For first order, rate ∝ [A], so doubling [A] doubles the rate."),
      m("For a zero-order reaction, a plot of concentration versus time is:", ["a straight line with negative slope", "a curve with increasing slope", "a horizontal line", "a parabola"], "A", "For zero order, [A] = [A]₀ − kt, so the graph is linear with slope −k."),
      m("The Arrhenius equation is:", ["k = A e^(−Ea/RT)", "k = A e^(Ea/RT)", "k = RT e^(−Ea/A)", "k = A + Ea/RT"], "A", "The Arrhenius equation relates rate constant to activation energy: k = A e^(−Ea/RT)."),
      m("A catalyst increases the rate of reaction by:", ["increasing the activation energy", "lowering the activation energy", "changing the equilibrium constant", "consuming the reactants"], "B", "A catalyst provides an alternative path with lower activation energy."),
      m("For most reactions, an increase in temperature:", ["decreases the rate", "increases the rate", "has no effect", "stops the reaction"], "B", "Higher temperature increases the fraction of molecules with energy above the activation energy."),
      m("Activation energy is the:", ["energy released in a reaction", "minimum energy required for a reaction", "total energy of products", "energy of the catalyst"], "B", "Only molecules with energy at least equal to Ea can overcome the energy barrier."),
      m("The rate-determining step of a multistep reaction is the:", ["fastest step", "slowest step", "first step always", "last step always"], "B", "The slowest elementary step controls the overall rate of the reaction."),
      m("Average rate of a reaction is expressed as:", ["change in concentration divided by time", "time divided by concentration", "concentration multiplied by time", "rate constant divided by time"], "A", "Average rate = Δ[concentration]/Δt over a chosen time interval."),
      m("Which statement is correct?", ["Order is always a whole number", "Molecularity can be fractional", "Order can be fractional but molecularity is a whole number", "Order and molecularity are always equal"], "C", "Order is experimental and may be fractional; molecularity of an elementary step is a whole number."),
      m("For a first-order reaction, the integrated rate equation is:", ["k = (2.303/t) log[a/(a−x)]", "k = (a−x)/t", "k = t log a", "k = (a+x)/t"], "A", "The integrated first-order equation is k = (2.303/t) log(a/(a−x))."),
      m("The unit of rate constant for a second-order reaction is:", ["s⁻¹", "mol L⁻¹ s⁻¹", "L mol⁻¹ s⁻¹", "L² mol⁻² s⁻¹"], "C", "For second order, rate = k[A]², so k has units L mol⁻¹ s⁻¹."),
      m("A photochemical reaction is initiated by:", ["heat", "light", "a catalyst", "pressure"], "B", "Photochemical reactions absorb light and use that energy to start the reaction."),
      m("An enzyme is an example of a:", ["biological catalyst", "strong electrolyte", "reducing agent", "inorganic pigment"], "A", "Enzymes are biological catalysts that speed up specific biochemical reactions."),
      n("A first-order reaction has t₁/₂ = 10 min. Find k in min⁻¹.", "0.0693", "k = 0.693/t₁/₂ = 0.693/10 = 0.0693 min⁻¹."),
      n("A first-order reaction is 50% complete in 20 min. Find the time in minutes for 75% completion.", "40", "75% completion requires two half-lives: 2 × 20 = 40 min."),
      n("A zero-order reaction proceeds at 0.02 mol L⁻¹ s⁻¹. Find the time in seconds to consume 0.1 mol L⁻¹.", "5", "For zero order, t = Δ[A]/k = 0.1/0.02 = 5 s."),
      n("A first-order reaction has k = 0.01 s⁻¹. Find its half-life in seconds.", "69.3", "t₁/₂ = 0.693/k = 0.693/0.01 = 69.3 s."),
      n("The rate of a reaction is proportional to [A]². By what factor does the rate increase when [A] is doubled?", "4", "Rate ∝ [A]², so doubling [A] multiplies the rate by 2² = 4."),
    ],
  },
  {
    title: "p-Block Elements: Class XII Focus (Groups 15-18)",
    slug: "p-block-elements-class-xii-focus-groups-15-18",
    questions: [
      m("The general valence-shell electronic configuration of Group 15 elements is:", ["ns²np²", "ns²np³", "ns²np⁴", "ns²np⁵"], "B", "Group 15 elements have five valence electrons: ns²np³."),
      m("The most abundant gas in Earth's atmosphere is:", ["oxygen", "nitrogen", "carbon dioxide", "argon"], "B", "Nitrogen makes up about 78% of the atmosphere by volume."),
      m("The Haber process is used to manufacture:", ["nitric acid", "ammonia", "sulphuric acid", "ozone"], "B", "The Haber process combines nitrogen and hydrogen to form ammonia."),
      m("The catalyst used in the Haber process is:", ["platinum", "vanadium pentoxide", "iron", "nickel"], "C", "Finely divided iron with promoters is used to catalyse ammonia synthesis."),
      m("The Ostwald process converts ammonia into:", ["nitrogen", "nitric oxide", "ammonium chloride", "nitrous oxide"], "B", "Ammonia is catalytically oxidised to nitric oxide over a platinum catalyst."),
      m("The molecular formula of white phosphorus is:", ["P₂", "P₃", "P₄", "P₆"], "C", "White phosphorus exists as tetrahedral P₄ molecules."),
      m("Compared with white phosphorus, red phosphorus is:", ["more reactive", "less reactive", "a gas", "an oxidising agent only"], "B", "Red phosphorus has a polymeric structure and is much less reactive than white phosphorus."),
      m("The general valence-shell configuration of Group 16 elements is:", ["ns²np²", "ns²np³", "ns²np⁴", "ns²np⁵"], "C", "Group 16 elements have six valence electrons: ns²np⁴."),
      m("The most abundant element in Earth's crust is:", ["silicon", "oxygen", "aluminium", "iron"], "B", "Oxygen is the most abundant element in Earth's crust, mainly present in oxides and silicates."),
      m("The chemical formula of ozone is:", ["O₂", "O₃", "O₄", "O₂O"], "B", "Ozone is an allotrope of oxygen with the formula O₃."),
      m("Rhombic and monoclinic sulphur are examples of:", ["isomers", "allotropes", "isotopes", "polymers"], "B", "Both are different structural forms of the same element sulphur."),
      m("The catalyst used in the Contact process for H₂SO₄ manufacture is:", ["Fe", "V₂O₅", "Pt", "Ni"], "B", "Vanadium pentoxide catalyses the oxidation of SO₂ to SO₃ in the Contact process."),
      m("The general valence-shell configuration of Group 17 elements is:", ["ns²np³", "ns²np⁴", "ns²np⁵", "ns²np⁶"], "C", "Group 17 halogens have seven valence electrons: ns²np⁵."),
      m("The most electronegative element in the periodic table is:", ["chlorine", "fluorine", "bromine", "oxygen"], "B", "Fluorine has the highest electronegativity of all elements."),
      m("Among the halogens, the highest boiling point is shown by:", ["fluorine", "chlorine", "bromine", "iodine"], "D", "Iodine has the largest and most polarisable molecules, giving the strongest dispersion forces."),
      m("The chemical formula of bleaching powder is:", ["CaCl₂", "CaO", "Ca(OCl)Cl", "CaCO₃"], "C", "Bleaching powder is calcium hypochlorite chloride, Ca(OCl)Cl."),
      m("The general valence-shell configuration of noble gases is:", ["ns²np⁴", "ns²np⁵", "ns²np⁶", "ns²np⁷"], "C", "Noble gases (except helium) have a complete octet: ns²np⁶."),
      m("The most abundant noble gas in the atmosphere is:", ["helium", "neon", "argon", "xenon"], "C", "Argon is the most abundant noble gas in air."),
      m("Which of the following is a compound of xenon?", ["XeF₂", "XeCl", "XeO₄ only", "Xe₂F"], "A", "Xenon forms stable fluorides such as XeF₂, XeF₄, and XeF₆."),
      m("Which of the following is an interhalogen compound?", ["ClF", "HCl", "NaCl", "ClO₂"], "A", "An interhalogen compound contains two different halogens, such as ClF."),
      n("Find the oxidation state of phosphorus in H₃PO₄.", "5", "Let x be the oxidation state of P: 3(+1) + x + 4(−2) = 0, so x = +5."),
      n("Find the oxidation state of sulphur in H₂SO₄.", "6", "2(+1) + x + 4(−2) = 0, so x = +6."),
      n("How many valence electrons does a chlorine atom have?", "7", "Chlorine has the configuration [Ne]3s²3p⁵, giving seven valence electrons."),
      n("Find the molar mass of H₂SO₄ in g mol⁻¹.", "98", "H₂SO₄: 2(1) + 32 + 4(16) = 98 g mol⁻¹."),
      n("How many oxygen atoms are present in one molecule of ozone?", "3", "The molecular formula of ozone is O₃, so it contains three oxygen atoms."),
    ],
  },
  {
    title: "The d- and f-Block Elements",
    slug: "d-and-f-block-elements",
    questions: [
      m("Transition elements are characterised by:", ["completely filled d orbitals", "partially filled d orbitals", "empty d orbitals only", "no d orbitals"], "B", "Transition metals have partially filled d orbitals in the atom or in one of their common oxidation states."),
      m("The general outer electronic configuration of transition metals is:", ["(n−1)d¹⁰ns⁰", "(n−1)d¹⁻¹⁰ns¹⁻²", "nd¹⁻¹⁰(n+1)s¹", "(n+1)d¹⁻¹⁰ns²"], "B", "Transition metals have (n−1)d¹⁻¹⁰ns¹⁻² configurations."),
      m("The highest oxidation state shown by manganese is:", ["+2", "+4", "+6", "+7"], "D", "Manganese has configuration 3d⁵4s² and can lose all seven valence electrons, giving +7 in KMnO₄."),
      m("The colour of potassium permanganate solution is:", ["blue", "green", "purple", "colourless"], "C", "KMnO₄ solutions are intensely purple due to charge-transfer and d-d transitions."),
      m("The colour of potassium dichromate crystals is:", ["orange", "white", "green", "blue"], "A", "Potassium dichromate, K₂Cr₂O₇, is orange-red."),
      m("The oxidation state of chromium in K₂Cr₂O₇ is:", ["+3", "+4", "+6", "+7"], "C", "2(+1) + 2x + 7(−2) = 0, so 2x = 12 and x = +6."),
      m("The oxidation state of manganese in KMnO₄ is:", ["+2", "+4", "+6", "+7"], "D", "+1 + x + 4(−2) = 0, so x = +7."),
      m("Lanthanides involve filling of the:", ["3d subshell", "4d subshell", "4f subshell", "5f subshell"], "C", "Lanthanides are the 4f-block elements."),
      m("Actinides involve filling of the:", ["4f subshell", "5f subshell", "5d subshell", "6s subshell"], "B", "Actinides are the 5f-block elements."),
      m("Lanthanoid contraction is mainly due to:", ["poor shielding by 4f electrons", "large size of 5d electrons", "high nuclear charge only", "absence of f electrons"], "A", "The 4f electrons shield the nuclear charge poorly, so effective nuclear charge increases across the series."),
      m("The most common stable oxidation state of lanthanides is:", ["+1", "+2", "+3", "+7"], "C", "Most lanthanides commonly show the +3 oxidation state."),
      m("Zinc is not considered a typical transition element because:", ["it has no d electrons", "its d subshell is completely filled in the atom and Zn²⁺", "it is a non-metal", "it cannot form ions"], "B", "Zn has a filled 3d¹⁰ configuration, so its d electrons do not participate in typical transition-metal behaviour."),
      m("Transition metals show variable oxidation states because:", ["s and d electrons have similar energies", "they have no valence electrons", "they are always monovalent", "their d orbitals are always full"], "A", "Both ns and (n−1)d electrons can participate in bonding, allowing several oxidation states."),
      m("Transition metals are good catalysts mainly because they:", ["have fixed oxidation states", "show variable oxidation states and surface adsorption", "are non-metals", "have complete d subshells"], "B", "Variable oxidation states and adsorption on their surfaces help catalyse reactions."),
      m("Paramagnetism of transition-metal ions is due to:", ["paired electrons", "unpaired electrons", "filled d orbitals", "nuclear spin only"], "B", "Unpaired electrons have magnetic moments that make the species paramagnetic."),
      m("The oxidation state of iron in Fe₂O₃ is:", ["+1", "+2", "+3", "+4"], "C", "2x + 3(−2) = 0, so x = +3."),
      m("The oxidation state of copper in CuSO₄ is:", ["+1", "+2", "+3", "+4"], "B", "CuSO₄ contains Cu²⁺, so copper is in the +2 state."),
      m("Which silver salt is used in black-and-white photography?", ["AgClO₄", "AgBr", "Ag₂SO₄", "AgNO₃"], "B", "Silver bromide is light-sensitive and decomposes to silver on exposure, forming the photographic image."),
      m("Steel is mainly an alloy of iron with:", ["carbon", "oxygen", "nitrogen", "sulphur only"], "A", "Steel is an alloy of iron containing a small percentage of carbon."),
      m("Manganese steel is known for being:", ["soft and brittle", "hard and wear-resistant", "a non-metal", "completely non-magnetic"], "B", "Addition of manganese makes steel hard and resistant to wear."),
      n("Find the oxidation state of chromium in CrO₃.", "6", "x + 3(−2) = 0, so x = +6."),
      n("How many unpaired electrons are present in Fe³⁺ (d⁵)?", "5", "Fe³⁺ has a 3d⁵ configuration; all five d electrons are unpaired according to Hund's rule."),
      n("Find the oxidation state of manganese in MnO₂.", "4", "x + 2(−2) = 0, so x = +4."),
      n("How many d electrons are present in Zn²⁺?", "10", "Zn has 3d¹⁰4s²; removing two 4s electrons gives Zn²⁺ with 3d¹⁰, i.e. 10 d electrons."),
      n("Find the oxidation state of cerium in Ce(SO₄)₂.", "4", "x + 2(−2) = 0, so x = +4."),
    ],
  },
  {
    title: "Coordination Compounds",
    slug: "coordination-compounds",
    questions: [
      m("A ligand in a coordination compound donates:", ["a proton", "an electron pair", "a neutron", "a photon"], "B", "A ligand acts as a Lewis base and donates an electron pair to the central metal ion."),
      m("The central metal ion in a complex acts as a:", ["Lewis base", "Lewis acid", "Brønsted acid", "reducing agent only"], "B", "The metal ion accepts electron pairs from ligands, so it is a Lewis acid."),
      m("The coordination number of cobalt in [Co(NH₃)₆]³⁺ is:", ["3", "4", "6", "8"], "C", "Six NH₃ ligands are directly bonded to cobalt, so the coordination number is 6."),
      m("EDTA is an example of a:", ["monodentate ligand", "bidentate ligand", "hexadentate ligand", "ambidentate ligand"], "C", "EDTA can bind through six donor atoms, so it is hexadentate."),
      m("The oxalate ion C₂O₄²⁻ is a:", ["monodentate ligand", "bidentate ligand", "tridentate ligand", "hexadentate ligand"], "B", "Oxalate binds through two oxygen atoms, so it is bidentate."),
      m("Which ligand is ambidentate?", ["NH₃", "SCN⁻", "H₂O", "C₂O₄²⁻"], "B", "SCN⁻ can bind through either sulphur or nitrogen, so it is ambidentate."),
      m("The overall charge on the complex [Fe(CN)₆]⁴⁻ is:", ["−2", "−3", "−4", "0"], "C", "The formula shows a charge of −4; Fe²⁺ and six CN⁻ give 2 − 6 = −4."),
      m("The IUPAC name of [Co(NH₃)₆]Cl₃ is:", ["hexaamminecobalt(III) chloride", "hexaamminecobalt(II) chloride", "cobalt hexaammine trichloride", "trichlorohexaamminecobalt(III)"], "A", "The complex cation is [Co(NH₃)₆]³⁺, named hexaamminecobalt(III); the counter-ion is chloride."),
      m("The primary valence of a metal in a complex is its:", ["coordination number", "oxidation state", "atomic number", "number of ligands"], "B", "Primary valence corresponds to the oxidation state of the central metal."),
      m("The secondary valence of a metal in a complex is its:", ["oxidation state", "coordination number", "atomic mass", "number of counter-ions"], "B", "Secondary valence is the number of ligand donor atoms attached to the metal."),
      m("Which complex can show cis-trans isomerism?", ["[Co(en)₃]³⁺", "[Pt(NH₃)₂Cl₂]", "[Ni(CO)₄]", "[Fe(CN)₆]³⁻"], "B", "Square-planar [Pt(NH₃)₂Cl₂] can have cis and trans arrangements."),
      m("Which complex can show optical isomerism?", ["[Co(en)₃]³⁺", "[Pt(NH₃)₂Cl₂]", "[Ni(CO)₄]", "[Cu(NH₃)₄]²⁺"], "A", "The octahedral tris(ethylenediamine)cobalt(III) complex exists as non-superimposable mirror images."),
      m("The colour of transition-metal complexes is usually explained by:", ["crystal field splitting", "Boyle's law", "Henry's law", "Le Chatelier's principle"], "A", "d-d transitions between split d orbitals absorb visible light and give colour."),
      m("Which ligand is a strong-field ligand?", ["F⁻", "Cl⁻", "CN⁻", "H₂O"], "C", "CN⁻ produces a large crystal-field splitting and is a strong-field ligand."),
      m("The geometry of [Ni(CO)₄] is:", ["square planar", "tetrahedral", "octahedral", "linear"], "B", "Nickel tetracarbonyl is tetrahedral and diamagnetic."),
      m("The geometry of [Cu(NH₃)₄]²⁺ is:", ["tetrahedral", "square planar", "octahedral", "trigonal planar"], "B", "Tetraamminecopper(II) ion has a square-planar arrangement."),
      m("The effective atomic number (EAN) rule corresponds to:", ["18 electrons", "8 electrons", "2 electrons", "32 electrons"], "A", "The EAN rule states that stable complexes often have 18 electrons around the metal centre."),
      m("A homoleptic complex contains:", ["different types of ligands", "only one type of ligand", "no ligands", "only neutral ligands"], "B", "Homoleptic complexes have identical ligands attached to the metal."),
      m("Which is a heteroleptic complex?", ["[Co(NH₃)₆]³⁺", "[Co(NH₃)₄Cl₂]⁺", "[Ni(CO)₄]", "[Fe(CN)₆]⁴⁻"], "B", "[Co(NH₃)₄Cl₂]⁺ contains two different ligand types, so it is heteroleptic."),
      m("The chelate effect refers to:", ["decreased stability with ring-forming ligands", "increased stability of complexes with chelating ligands", "loss of colour on heating", "formation of only ionic bonds"], "B", "Chelating ligands form rings and generally give more stable complexes."),
      n("Find the oxidation state of iron in [Fe(CN)₆]³⁻.", "3", "x + 6(−1) = −3, so x = +3."),
      n("Find the oxidation state of cobalt in [Co(NH₃)₆]Cl₃.", "3", "The complex cation must balance three chloride ions, so cobalt is +3."),
      n("Find the coordination number of iron in [Fe(CN)₆]⁴⁻.", "6", "Six cyanide ligands are attached to iron, so the coordination number is 6."),
      n("How many ligands are attached to copper in [Cu(NH₃)₄]²⁺?", "4", "Four ammonia ligands coordinate to the copper ion."),
      n("Find the oxidation state of platinum in [PtCl₆]²⁻.", "4", "x + 6(−1) = −2, so x = +4."),
    ],
  },
  {
    title: "Haloalkanes and Haloarenes",
    slug: "haloalkanes-and-haloarenes",
    questions: [
      m("The general formula of an alkyl halide is:", ["R-OH", "R-X", "R-CHO", "R-COOH"], "B", "Alkyl halides contain a halogen atom X attached to an alkyl group R."),
      m("Which compound is a primary alkyl halide?", ["CH₃CH₂Cl", "(CH₃)₂CHCl", "(CH₃)₃CCl", "C₆H₅Cl"], "A", "In CH₃CH₂Cl, the carbon bearing chlorine is attached to only one other carbon."),
      m("SN1 reactions are favoured by:", ["primary halides", "secondary halides", "tertiary halides", "aryl halides"], "C", "Tertiary carbocations are relatively stable, so tertiary halides favour the SN1 pathway."),
      m("SN2 reactions are favoured by:", ["tertiary halides", "primary halides", "aryl halides", "vinyl halides"], "B", "Primary halides have little steric hindrance, favouring backside attack in SN2."),
      m("The SN2 mechanism proceeds in:", ["one step", "two steps", "three steps", "four steps"], "A", "SN2 is a concerted one-step reaction with simultaneous bond breaking and bond making."),
      m("The rate of an SN1 reaction depends on the concentration of:", ["alkyl halide only", "nucleophile only", "both alkyl halide and nucleophile", "catalyst only"], "A", "SN1 is first order, so its rate depends only on the substrate concentration."),
      m("Haloarenes are less reactive than haloalkanes towards nucleophilic substitution because:", ["the C-X bond has partial double-bond character", "the halogen is a poor leaving group only", "the ring is saturated", "they have no π electrons"], "A", "Resonance gives the C-X bond partial double-bond character, making it harder to break."),
      m("The Finkelstein reaction converts an alkyl chloride or bromide into:", ["an alcohol", "an alkyl iodide", "an alkene", "an amine"], "B", "Treatment with NaI in dry acetone exchanges the halogen for iodine."),
      m("The Swarts reaction is used to prepare:", ["alkyl fluorides", "alkyl iodides", "aryl chlorides", "alcohols"], "A", "AgF or Hg₂F₂ converts alkyl chlorides/bromides into alkyl fluorides."),
      m("The Wurtz reaction uses sodium metal in dry ether to form:", ["an alkene", "an alkane", "an alcohol", "an amine"], "B", "Two alkyl halides couple to form a higher alkane in the Wurtz reaction."),
      m("The general formula of a Grignard reagent is:", ["R-MgX", "R-NaX", "R-LiCl", "R-X₂"], "A", "A Grignard reagent is an alkylmagnesium halide, R-MgX."),
      m("Haloalkanes generally have boiling points higher than the corresponding alkanes because:", ["they are ionic", "they have stronger intermolecular forces", "they contain hydrogen bonds", "they are polymeric"], "B", "The polar C-X bond strengthens dipole-dipole interactions, raising the boiling point."),
      m("In the C-X bond of an alkyl halide, the carbon atom is:", ["δ−", "δ+", "neutral", "always negative"], "B", "The halogen is more electronegative, so carbon acquires a partial positive charge."),
      m("Hydrolysis of a tertiary alkyl halide mainly follows:", ["SN2", "SN1", "electrophilic addition", "free-radical substitution"], "B", "A stable tertiary carbocation intermediate favours SN1 hydrolysis."),
      m("Chlorination of benzene requires:", ["a Lewis acid catalyst", "a strong base", "water only", "sodium metal"], "A", "A Lewis acid such as AlCl₃ polarises Cl₂ and generates an electrophile for ring substitution."),
      m("Chlorofluorocarbons cause environmental damage mainly by:", ["acid rain", "ozone depletion", "global cooling", "eutrophication"], "B", "CFCs release chlorine radicals that destroy stratospheric ozone."),
      m("DDT is an example of a:", ["fertiliser", "insecticide", "detergent", "fuel"], "B", "DDT (dichlorodiphenyltrichloroethane) is a chlorinated insecticide."),
      m("The molecular formula of chloroform is:", ["CH₂Cl₂", "CHCl₃", "CCl₄", "CH₃Cl"], "B", "Chloroform is trichloromethane, CHCl₃."),
      m("The iodoform test uses:", ["I₂ and NaOH", "HCl and ZnCl₂", "AgNO₃ and NH₃", "KMnO₄ and H₂SO₄"], "A", "Methyl ketones and ethanol give a yellow precipitate of CHI₃ with iodine and alkali."),
      m("Haloarenes typically undergo:", ["nucleophilic substitution readily", "electrophilic substitution", "only addition reactions", "no reactions"], "B", "The aromatic ring undergoes electrophilic substitution while the C-X bond is retained."),
      n("How many structural isomers are possible for C₄H₉Cl?", "4", "The four isomeric butyl chlorides are 1-chlorobutane, 2-chlorobutane, 1-chloro-2-methylpropane, and 2-chloro-2-methylpropane."),
      n("How many hydrogen atoms are present in CH₃CH₂Br?", "5", "CH₃CH₂Br contains three hydrogens on the first carbon and two on the second, giving 5."),
      n("Find the oxidation state of carbon in CH₃Cl.", "-2", "Carbon is bonded to three H atoms (+3 total) and one Cl (−1); for neutrality, C = −2."),
      n("Find the molar mass of CH₃Cl in g mol⁻¹.", "50.5", "CH₃Cl: 12 + 3(1) + 35.5 = 50.5 g mol⁻¹."),
      n("How many halogen atoms are present in CH₂Cl₂?", "2", "Dichloromethane contains two chlorine atoms."),
    ],
  },
  {
    title: "Alcohols, Phenols and Ethers",
    slug: "alcohols-phenols-and-ethers",
    questions: [
      m("The general formula of an alcohol is:", ["R-CHO", "R-OH", "R-COOH", "R-O-R'"], "B", "Alcohols contain a hydroxyl group, −OH, attached to a carbon atom."),
      m("Oxidation of a primary alcohol gives:", ["a ketone", "an aldehyde", "an ether", "an ester"], "B", "Primary alcohols are oxidised first to aldehydes and then to carboxylic acids."),
      m("Oxidation of a secondary alcohol gives:", ["an aldehyde", "a ketone", "a carboxylic acid", "an ether"], "B", "The −OH carbon in a secondary alcohol has one hydrogen, so oxidation gives a ketone."),
      m("Tertiary alcohols are resistant to oxidation because:", ["the −OH carbon has no hydrogen", "they are ionic", "they contain no carbon", "they are aromatic"], "A", "Oxidation at the carbinol carbon requires a C-H bond, which a tertiary alcohol lacks."),
      m("The Lucas test uses:", ["HCl and anhydrous ZnCl₂", "NaOH and I₂", "KMnO₄ and H₂SO₄", "AgNO₃ and NH₃"], "A", "The Lucas reagent is concentrated HCl with anhydrous ZnCl₂; tertiary alcohols react fastest."),
      m("Phenol is acidic because:", ["the phenoxide ion is resonance-stabilised", "it contains a carboxyl group", "it is a strong electrolyte", "it has no hydrogen"], "A", "The negative charge on phenoxide is delocalised into the ring, stabilising the conjugate base."),
      m("Phenol does not liberate CO₂ from sodium bicarbonate because it is:", ["stronger than carbonic acid", "weaker than carbonic acid", "a base", "an oxidising agent"], "B", "Phenol is a weaker acid than carbonic acid, so it cannot displace CO₂ from bicarbonate."),
      m("Phenol gives a violet colour with:", ["FeCl₃ solution", "NaCl solution", "CuSO₄ solution", "AgNO₃ solution"], "A", "Phenol forms a coloured iron-phenoxide complex with neutral FeCl₃."),
      m("The Williamson synthesis is used to prepare:", ["alcohols", "ethers", "aldehydes", "amines"], "B", "An alkyl halide reacts with a sodium alkoxide to form an ether."),
      m("Ethers are cleaved by:", ["HI", "NaCl", "H₂O only", "CO₂"], "A", "Hot concentrated HI cleaves the C-O bond to give an alcohol/iodoalkane."),
      m("Ethanol heated with concentrated H₂SO₄ at about 170 °C gives:", ["ethene", "ethane", "ethyl ether", "ethanal"], "A", "At high temperature, acid-catalysed dehydration of ethanol gives ethene."),
      m("Methanol is toxic mainly because it is metabolised to:", ["formaldehyde and formic acid", "ethanol", "glucose", "urea"], "A", "Methanol oxidation produces formaldehyde and formic acid, which cause severe toxicity."),
      m("Glycerol contains how many hydroxyl groups?", ["1", "2", "3", "4"], "C", "Glycerol is propane-1,2,3-triol and has three −OH groups."),
      m("Ethylene glycol is commonly used as:", ["an antifreeze", "a fertiliser", "an explosive", "a drying agent"], "A", "Ethylene glycol lowers the freezing point of water and is used in antifreeze."),
      m("Phenol is used as a:", ["disinfectant/antiseptic", "fuel", "fertiliser", "catalyst"], "A", "Phenol has antiseptic properties and is used in dilute solutions as a disinfectant."),
      m("Anisole is:", ["methoxybenzene", "ethoxybenzene", "phenol", "benzyl alcohol"], "A", "Anisole is C₆H₅OCH₃, also called methoxybenzene."),
      m("Alcohols have higher boiling points than corresponding alkanes because:", ["they are ionic", "they form intermolecular hydrogen bonds", "they have lower molar mass", "they are aromatic"], "B", "The −OH group forms hydrogen bonds, increasing intermolecular attraction."),
      m("Dehydration of an alcohol is catalysed by:", ["acid", "base only", "water", "NaCl"], "A", "Acid catalyses protonation of −OH, making water a leaving group and forming an alkene."),
      m("Esterification involves reaction of a carboxylic acid with:", ["an alcohol", "an amine", "an alkene", "a halogen"], "A", "A carboxylic acid and an alcohol form an ester, usually in the presence of an acid catalyst."),
      m("Ethers are:", ["completely non-polar", "slightly polar", "strong electrolytes", "always ionic"], "B", "The C-O-C linkage has a small dipole moment, so ethers are slightly polar."),
      n("How many hydroxyl groups are present in glycerol?", "3", "Glycerol is propane-1,2,3-triol, so it has three hydroxyl groups."),
      n("Find the molar mass of ethanol (C₂H₅OH) in g mol⁻¹.", "46", "C₂H₅OH: 2(12) + 6(1) + 16 = 46 g mol⁻¹."),
      n("Find the oxidation state of carbon in CH₃OH.", "-2", "3(+1) + x + (−2) + (+1) = 0, so x = −2."),
      n("How many carbon atoms are present in anisole?", "7", "Anisole is C₆H₅OCH₃, containing six ring carbons and one methyl carbon, total 7."),
      n("What is the molecular formula of diethyl ether?", "C4H10O", "Diethyl ether is CH₃CH₂OCH₂CH₃, which is C₄H₁₀O."),
    ],
  },
  {
    title: "Aldehydes, Ketones and Carboxylic Acids",
    slug: "aldehydes-ketones-and-carboxylic-acids",
    questions: [
      m("The general formula of an aldehyde is:", ["R-CO-R'", "R-CHO", "R-COOH", "R-OH"], "B", "An aldehyde contains a carbonyl group bonded to at least one hydrogen: R-CHO."),
      m("The general formula of a ketone is:", ["R-CHO", "R-CO-R'", "R-COOH", "R-O-R'"], "B", "A ketone has a carbonyl carbon bonded to two carbon-containing groups."),
      m("Tollens' reagent gives a silver mirror with:", ["ketones", "aldehydes", "ethers", "alcohols"], "B", "Aldehydes reduce ammoniacal silver nitrate to metallic silver."),
      m("Fehling's solution is reduced by:", ["aldehydes", "ketones", "ethers", "tertiary alcohols"], "A", "Aldehydes reduce Cu(II) in Fehling's solution to red Cu₂O."),
      m("Benedict's test is used to detect:", ["reducing sugars/aldehydes", "ketones only", "ethers", "carboxylic acids"], "A", "Benedict's reagent is reduced by reducing sugars and aldehydes."),
      m("The iodoform test is given by:", ["methyl ketones", "all ketones", "all aldehydes", "ethers"], "A", "Compounds containing the CH₃CO− group give a yellow iodoform precipitate with I₂/NaOH."),
      m("Aldehydes are generally more reactive than ketones towards nucleophilic addition because:", ["aldehydes have more steric hindrance", "aldehydes have less steric hindrance and less electron donation", "ketones lack a carbonyl group", "aldehydes are aromatic"], "B", "Two alkyl groups in a ketone hinder attack and donate electron density, reducing reactivity."),
      m("Formaldehyde is a:", ["gas at room temperature", "solid at room temperature", "metal", "strong acid"], "A", "Formaldehyde, HCHO, is a colourless gas at ordinary temperature."),
      m("The simplest ketone is:", ["acetone", "acetophenone", "benzophenone", "butanone"], "A", "Acetone, CH₃COCH₃, is the simplest ketone."),
      m("The Cannizzaro reaction is shown by aldehydes that:", ["have an alpha hydrogen", "lack an alpha hydrogen", "contain a carboxyl group", "are aromatic only"], "B", "Aldehydes without alpha hydrogens undergo disproportionation in strong alkali."),
      m("The aldol condensation requires:", ["an alpha hydrogen", "no alpha hydrogen", "a carboxyl group", "a halogen atom"], "A", "An enolate formed at the alpha carbon attacks another carbonyl molecule in aldol condensation."),
      m("A carboxylic acid reacts with an alcohol in the presence of an acid catalyst to form:", ["an ester", "an amine", "an alkene", "an ether only"], "A", "This is esterification, producing an ester and water."),
      m("The IUPAC name of acetic acid is:", ["methanoic acid", "ethanoic acid", "propanoic acid", "butanoic acid"], "B", "Acetic acid has two carbon atoms and is ethanoic acid, CH₃COOH."),
      m("Carboxylic acids are acidic because:", ["the carboxylate ion is resonance-stabilised", "they contain a hydroxyl group only", "they are ionic solids", "they have no hydrogen"], "A", "The conjugate base is stabilised by equivalent resonance forms over the two oxygen atoms."),
      m("Which acid reduces Tollens' reagent?", ["Acetic acid", "Formic acid", "Benzoic acid", "Oxalic acid"], "B", "Formic acid, HCOOH, contains an aldehyde-like hydrogen and reduces Tollens' reagent."),
      m("Ketones are not easily oxidised by mild oxidising agents because:", ["they lack an aldehyde hydrogen", "they contain no oxygen", "they are ionic", "they are aromatic"], "A", "Mild oxidation of aldehydes involves the −CHO hydrogen; ketones do not have this hydrogen."),
      m("A ketone reacts with HCN to form:", ["a cyanohydrin", "an amine", "an ester", "an alkene"], "A", "Cyanide adds across the carbonyl group, giving a cyanohydrin."),
      m("Reduction of an aldehyde with H₂/Ni gives:", ["a primary alcohol", "a secondary alcohol", "a ketone", "an acid"], "A", "The carbonyl group is reduced to −CH₂OH, a primary alcohol."),
      m("Reduction of a ketone with H₂/Ni gives:", ["a primary alcohol", "a secondary alcohol", "an aldehyde", "an ether"], "B", "Reduction of the carbonyl carbon in a ketone gives a secondary alcohol."),
      m("An acid anhydride reacts with water to give:", ["two carboxylic acid molecules", "an aldehyde", "an alcohol", "an amine"], "A", "Hydrolysis of an acid anhydride produces the corresponding carboxylic acids."),
      n("Find the molar mass of acetic acid (CH₃COOH) in g mol⁻¹.", "60", "CH₃COOH: 2(12) + 4(1) + 2(16) = 60 g mol⁻¹."),
      n("How many carbon atoms are present in acetone?", "3", "Acetone is CH₃COCH₃, so it contains three carbon atoms."),
      n("Find the oxidation state of the carbonyl carbon in formaldehyde (HCHO).", "0", "Carbon is bonded to two H atoms (+2 total) and one O (−2); for neutrality, C = 0."),
      n("How many oxygen atoms are present in one molecule of acetic acid?", "2", "CH₃COOH contains one carbonyl oxygen and one hydroxyl oxygen, total 2."),
      n("Find the mass in grams of 0.1 mol of acetic acid. Molar mass = 60 g mol⁻¹.", "6", "Mass = moles × molar mass = 0.1 × 60 = 6 g."),
    ],
  },
  {
    title: "Amines",
    slug: "amines",
    questions: [
      m("Amines are organic derivatives of:", ["water", "ammonia", "methane", "carbon dioxide"], "B", "Amines can be regarded as ammonia molecules in which one or more hydrogens are replaced by alkyl or aryl groups."),
      m("A primary amine contains:", ["one alkyl group attached to nitrogen", "two alkyl groups attached to nitrogen", "three alkyl groups attached to nitrogen", "no nitrogen"], "A", "In a primary amine, RNH₂, one hydrogen of ammonia is replaced by an organic group."),
      m("Amines are basic because:", ["the nitrogen atom has a lone pair", "they contain oxygen", "they are aromatic", "they are ionic"], "A", "The lone pair on nitrogen can accept a proton, making amines Lewis and Brønsted bases."),
      m("Aromatic amines are generally less basic than aliphatic amines because:", ["the lone pair is delocalised into the ring", "they contain no nitrogen", "they are stronger acids", "they have no hydrogen"], "A", "Delocalisation of the nitrogen lone pair into the aromatic ring reduces its availability for protonation."),
      m("Aniline is less basic than methylamine mainly because:", ["the phenyl group donates electron density strongly", "the lone pair on nitrogen is delocalised into the benzene ring", "aniline has no nitrogen", "methylamine is aromatic"], "B", "Resonance delocalisation in aniline lowers electron density on nitrogen."),
      m("Gabriel phthalimide synthesis is used to prepare:", ["primary amines", "secondary amines", "tertiary amines", "quaternary salts only"], "A", "Gabriel synthesis converts alkyl halides into primary amines without forming secondary or tertiary amines."),
      m("Hofmann bromamide rearrangement produces an amine with:", ["one carbon more than the amide", "one carbon less than the amide", "the same number of carbons", "no nitrogen"], "B", "The amide is converted to a primary amine containing one fewer carbon atom."),
      m("Reduction of nitrobenzene with Sn/HCl gives:", ["aniline", "phenol", "benzene", "benzoic acid"], "A", "Nitrobenzene is reduced to phenylamine, commonly called aniline."),
      m("Amines react with acids to form:", ["salts", "ethers", "aldehydes", "alkenes"], "A", "The basic nitrogen accepts a proton, forming an ammonium salt."),
      m("The Hinsberg test uses:", ["benzenesulfonyl chloride", "bromine water", "Fehling's solution", "Tollens' reagent"], "A", "Benzenesulfonyl chloride distinguishes primary, secondary, and tertiary amines."),
      m("Diazotisation of aniline gives:", ["benzenediazonium salt", "phenol", "nitrobenzene", "benzoic acid"], "A", "Aniline reacts with nitrous acid at low temperature to form a diazonium salt."),
      m("Aniline reacts with bromine water to give:", ["2,4,6-tribromoaniline", "bromobenzene", "benzoic acid", "phenol"], "A", "The −NH₂ group activates the ring, giving rapid tribromination at the 2, 4, and 6 positions."),
      m("Amides are less basic than amines because:", ["the nitrogen lone pair is delocalised onto the carbonyl oxygen", "amides contain no nitrogen", "amides are aromatic", "amides have no hydrogen"], "A", "Resonance with the carbonyl group reduces the availability of the nitrogen lone pair."),
      m("A tertiary amine contains:", ["no hydrogen atom attached to nitrogen", "one hydrogen attached to nitrogen", "two hydrogens attached to nitrogen", "no nitrogen"], "A", "In R₃N, all three hydrogens of ammonia are replaced, so nitrogen bears no N-H bond."),
      m("Amines have higher boiling points than alkanes of similar molar mass because:", ["they form intermolecular hydrogen bonds", "they are ionic", "they have no dipole moment", "they are aromatic"], "A", "N-H bonds allow primary and secondary amines to form hydrogen bonds."),
      m("Methylamine is a:", ["gas at room temperature", "solid at room temperature", "metal", "strong acid"], "A", "Methylamine, CH₃NH₂, is a colourless gas with a fishy odour."),
      m("Aniline is an example of:", ["an aromatic amine", "an aliphatic amine", "an amide", "a nitro compound"], "A", "Aniline has an −NH₂ group directly attached to a benzene ring."),
      m("Coupling of a diazonium salt with phenol produces:", ["an azo dye", "an alcohol", "an amide", "an alkane"], "A", "Phenol couples with diazonium salts to give coloured azo compounds."),
      m("Amines act as Lewis bases because they:", ["donate an electron pair", "accept an electron pair", "donate a proton", "accept a proton only"], "A", "A Lewis base donates an electron pair; the nitrogen lone pair serves this role."),
      m("Nitration of aniline gives a poor yield unless the −NH₂ group is protected because:", ["the amino group is oxidised", "aniline is an acid", "the ring is saturated", "nitration requires water only"], "A", "Strong nitrating acid oxidises the amino group, so it is usually acetylated first."),
      n("Find the molar mass of methylamine (CH₃NH₂) in g mol⁻¹.", "31", "CH₃NH₂: 12 + 3(1) + 14 + 2(1) = 31 g mol⁻¹."),
      n("How many hydrogen atoms are present in ethylamine (C₂H₅NH₂)?", "7", "Ethylamine contains five hydrogens on the ethyl group and two on nitrogen, total 7."),
      n("If Kb = 10⁻⁴ for an amine, find its pKb.", "4", "pKb = −log Kb = −log(10⁻⁴) = 4."),
      n("How many carbon atoms are present in aniline?", "6", "Aniline is C₆H₅NH₂, containing six ring carbon atoms."),
      n("Find the mass in grams of 0.1 mol of aniline. Molar mass = 93 g mol⁻¹.", "9.3", "Mass = moles × molar mass = 0.1 × 93 = 9.3 g."),
    ],
  },
  {
    title: "Biomolecules",
    slug: "biomolecules",
    questions: [
      m("Carbohydrates are commonly represented by the general formula:", ["(CH₂O)n", "(C₂H₂)n", "(CH₄)n", "(C₂H₄O)n"], "A", "Many simple carbohydrates have the empirical formula (CH₂O)n, corresponding to hydrates of carbon."),
      m("Glucose is classified as a:", ["ketohexose", "aldohexose", "pentose", "disaccharide"], "B", "Glucose is a six-carbon sugar containing an aldehyde group, so it is an aldohexose."),
      m("Fructose is classified as a:", ["aldopentose", "ketohexose", "disaccharide", "polysaccharide"], "B", "Fructose is a six-carbon sugar containing a ketone group, so it is a ketohexose."),
      m("Sucrose is an example of a:", ["monosaccharide", "disaccharide", "polysaccharide", "protein"], "B", "Sucrose is made of one glucose unit and one fructose unit, so it is a disaccharide."),
      m("Hydrolysis of sucrose gives:", ["glucose and fructose", "glucose and galactose", "only glucose", "only fructose"], "A", "Sucrose hydrolyses into equal amounts of glucose and fructose, known as invert sugar."),
      m("Starch is a polymer of:", ["amino acids", "glucose", "fatty acids", "nucleotides"], "B", "Starch is a polysaccharide made of repeated glucose units."),
      m("Cellulose is mainly a:", ["storage protein", "structural polysaccharide", "lipid", "nucleic acid"], "B", "Cellulose is a structural polysaccharide found in plant cell walls."),
      m("Glycogen is stored mainly in the:", ["liver and muscles", "bones", "blood plasma only", "brain only"], "A", "Glycogen is the animal storage polysaccharide and is stored mainly in liver and muscle tissue."),
      m("Proteins are polymers of:", ["monosaccharides", "amino acids", "fatty acids", "nucleotides"], "B", "Amino acids are joined by peptide bonds to form proteins."),
      m("The bond that links two amino acids in a protein is called a:", ["peptide bond", "glycosidic bond", "ester bond", "hydrogen bond"], "A", "The amide linkage between the carboxyl group of one amino acid and the amino group of another is a peptide bond."),
      m("Essential amino acids are those that:", ["cannot be synthesised by the human body", "are synthesised in excess", "contain no nitrogen", "are not used in proteins"], "A", "Essential amino acids must be obtained from the diet because the body cannot synthesise them."),
      m("Denaturation of a protein mainly destroys its:", ["primary structure", "secondary and tertiary structure", "peptide bonds", "amino acid composition"], "B", "Denaturation unfolds the protein, disrupting non-covalent secondary and tertiary structures while peptide bonds remain intact."),
      m("Enzymes are best described as:", ["biological catalysts", "structural carbohydrates", "nucleic acids only", "lipids"], "A", "Most enzymes are proteins that catalyse biochemical reactions."),
      m("Which set of vitamins is fat-soluble?", ["A, D, E, K", "B₁, B₂, B₆, C", "C, B₁, B₂, B₁₂", "A, C, B₁, B₂"], "A", "Vitamins A, D, E, and K are soluble in fats and oils."),
      m("Vitamin C is chemically known as:", ["ascorbic acid", "citric acid", "folic acid", "nicotinic acid"], "A", "Vitamin C is ascorbic acid, a water-soluble vitamin."),
      m("Deficiency of vitamin D can cause:", ["rickets", "scurvy", "beriberi", "night blindness"], "A", "Vitamin D is needed for calcium absorption and bone mineralisation; deficiency causes rickets in children."),
      m("The two main types of nucleic acids are:", ["DNA and RNA", "starch and glycogen", "proteins and lipids", "ATP and ADP"], "A", "Deoxyribonucleic acid (DNA) and ribonucleic acid (RNA) are the two nucleic acids."),
      m("DNA contains the sugar:", ["ribose", "deoxyribose", "glucose", "fructose"], "B", "DNA stands for deoxyribonucleic acid and contains 2-deoxyribose."),
      m("In RNA, uracil replaces:", ["adenine", "thymine", "cytosine", "guanine"], "B", "RNA contains uracil in place of the thymine found in DNA."),
      m("ATP is often called the:", ["energy currency of the cell", "building block of starch", "storage protein", "vitamin precursor"], "A", "ATP transfers chemical energy to drive cellular processes."),
      n("How many carbon atoms are present in one molecule of glucose?", "6", "Glucose has the molecular formula C₆H₁₂O₆, so it contains six carbon atoms."),
      n("How many peptide bonds are present in a tripeptide?", "2", "A tripeptide contains three amino acids joined by two peptide bonds."),
      n("Find the molar mass of glucose (C₆H₁₂O₆) in g mol⁻¹.", "180", "C₆H₁₂O₆: 6(12) + 12(1) + 6(16) = 180 g mol⁻¹."),
      n("How many strands are present in the DNA double helix?", "2", "DNA consists of two complementary strands wound around each other."),
      n("How many phosphate groups are present in one ATP molecule?", "3", "ATP is adenosine triphosphate, so it contains three phosphate groups."),
    ],
  },
];

export const class12JeeMainChemistryBasicChapters: AuthoredChapter[] = rawChapters.map(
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
          explanation: seed.explanation,
        };
      }
      return {
        number: index + 1,
        type: "NUMERIC",
        text: seed.text,
        options: [],
        answer: seed.answer,
        explanation: seed.explanation,
      };
    }),
  }),
);

function toBankItem(chapter: AuthoredChapter, question: AuthoredQuestion): QuestionBankItem {
  return {
    id: `jee-main-c12-chemistry-basic-${chapter.slug}-${String(question.number).padStart(3, "0")}`,
    exam: "JEE_MAIN",
    academicClass: "CLASS_12",
    subject: "Chemistry",
    chapter: chapter.title,
    difficulty: "BASIC",
    type: question.type,
    text: question.text,
    options: question.options,
    correctAnswer: question.answer,
    explanation: question.explanation,
    marks: 4,
    negativeMarks: question.type === "MCQ" ? 1 : 0,
  };
}

export const class12JeeMainChemistryBasicBank: QuestionBankItem[] =
  class12JeeMainChemistryBasicChapters.flatMap((chapter) =>
    chapter.questions.map((question) => toBankItem(chapter, question)),
  );
