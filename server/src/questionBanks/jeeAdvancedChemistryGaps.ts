import { buildMcqGroup, type McqDraft } from "./helpers.js";
import type { AcademicClass, QuestionBankItem, QuestionDifficulty } from "./types.js";

type Chapter = {
  academicClass: AcademicClass;
  title: string;
  slug: string;
  family: "hydrogen" | "sblock" | "pblock11" | "environment" | "solutions" | "kinetics" |
    "solid" | "surface" | "pblock12" | "df" | "coordination" | "metallurgy" |
    "halo" | "alcohol" | "carbonyl" | "amines" | "biomolecules" | "polymers" |
    "everyday" | "practical";
};

const chapters: readonly Chapter[] = [
  { academicClass: "CLASS_11", title: "Hydrogen", slug: "xi-hydrogen", family: "hydrogen" },
  { academicClass: "CLASS_11", title: "The s-Block Elements", slug: "xi-s-block", family: "sblock" },
  { academicClass: "CLASS_11", title: "The p-Block Elements", slug: "xi-p-block", family: "pblock11" },
  { academicClass: "CLASS_11", title: "Environmental Chemistry", slug: "xi-environment", family: "environment" },
  { academicClass: "CLASS_12", title: "Solutions", slug: "xii-solutions", family: "solutions" },
  { academicClass: "CLASS_12", title: "Chemical Kinetics", slug: "xii-kinetics", family: "kinetics" },
  { academicClass: "CLASS_12", title: "The Solid State", slug: "xii-solid-state", family: "solid" },
  { academicClass: "CLASS_12", title: "Surface Chemistry", slug: "xii-surface", family: "surface" },
  { academicClass: "CLASS_12", title: "The p-Block Elements", slug: "xii-p-block", family: "pblock12" },
  { academicClass: "CLASS_12", title: "The d- and f-Block Elements", slug: "xii-df-block", family: "df" },
  { academicClass: "CLASS_12", title: "Coordination Compounds", slug: "xii-coordination", family: "coordination" },
  {
    academicClass: "CLASS_12",
    title: "General Principles and Processes of Isolation of Elements",
    slug: "xii-metallurgy",
    family: "metallurgy",
  },
  { academicClass: "CLASS_12", title: "Haloalkanes and Haloarenes", slug: "xii-halo", family: "halo" },
  { academicClass: "CLASS_12", title: "Alcohols, Phenols and Ethers", slug: "xii-alcohols", family: "alcohol" },
  {
    academicClass: "CLASS_12",
    title: "Aldehydes, Ketones and Carboxylic Acids",
    slug: "xii-carbonyl",
    family: "carbonyl",
  },
  { academicClass: "CLASS_12", title: "Amines", slug: "xii-amines", family: "amines" },
  { academicClass: "CLASS_12", title: "Biomolecules", slug: "xii-biomolecules", family: "biomolecules" },
  { academicClass: "CLASS_12", title: "Polymers", slug: "xii-polymers", family: "polymers" },
  { academicClass: "CLASS_12", title: "Chemistry in Everyday Life", slug: "xii-everyday-life", family: "everyday" },
  { academicClass: "CLASS_12", title: "Practical Organic Chemistry", slug: "xii-practical-organic", family: "practical" },
];

const levels: readonly QuestionDifficulty[] = ["BASIC", "MODERATE", "HARD"];
const slotLabels = ["A", "B", "C", "D"] as const;
const levelNumber = (level: QuestionDifficulty) => levels.indexOf(level);
const pick = <T>(items: readonly T[], i: number): T => items[i % items.length]!;
const num = (x: number, dp = 3) => Number(x.toFixed(dp)).toString();

function draft(
  chapter: string,
  text: string,
  correct: string,
  distractors: readonly [string, string, string],
  explanation: string,
  slot: number,
): McqDraft {
  const fallback = [
    "none of the listed statements",
    "all three alternatives",
    "insufficient data to determine this",
  ];
  const choices: string[] = [];
  for (const candidate of distractors) {
    if (candidate.toLocaleLowerCase() !== correct.toLocaleLowerCase() &&
        !choices.some((choice) => choice.toLocaleLowerCase() === candidate.toLocaleLowerCase())) {
      choices.push(candidate);
    }
  }
  for (const candidate of fallback) {
    if (choices.length === 3) break;
    if (candidate.toLocaleLowerCase() !== correct.toLocaleLowerCase() &&
        !choices.some((choice) => choice.toLocaleLowerCase() === candidate.toLocaleLowerCase())) {
      choices.push(candidate);
    }
  }
  const options = choices;
  options.splice(slot, 0, correct);
  return {
    chapter,
    text,
    options: options as [string, string, string, string],
    answer: slotLabels[slot]!,
    explanation,
  };
}

function numeric(
  chapter: string,
  text: string,
  answer: number,
  unit: string,
  explanation: string,
  slot: number,
  precision = 3,
): McqDraft {
  const correct = `${num(answer, precision)}${unit}`;
  const deltas = [0.2, -0.15, 0.4, -0.3, 0.6];
  const wrong: string[] = [];
  for (const delta of deltas) {
    const candidate = `${num(answer + Math.max(Math.abs(answer) * delta, 0.01), precision)}${unit}`;
    if (candidate !== correct && !wrong.includes(candidate)) wrong.push(candidate);
    if (wrong.length === 3) break;
  }
  return draft(chapter, text, correct, wrong as [string, string, string], explanation, slot);
}

function caseFor(chapter: Chapter, level: QuestionDifficulty, index: number): McqDraft {
  const tier = levelNumber(level);
  const family = Math.floor(index / 10);
  const k = index % 10;
  const v = tier * 10 + k + 1;
  const slot = index % 4;
  const title = chapter.title;

  if (chapter.family === "solutions") {
    if (family === 0) {
      const moles = 0.1 * (k + tier + 1);
      const volume = 0.25 + 0.05 * tier;
      return numeric(title, `${num(moles, 2)} mol solute makes ${num(volume, 2)} L solution. Find molarity.`,
        moles / volume, " M", "Molarity is amount of solute divided by solution volume in litres.", slot, 2);
    }
    if (family === 1) {
      const mass = 5 * v;
      const molarMass = [58.5, 60, 74, 98, 40][k % 5]!;
      const solventKg = 0.2 + 0.05 * tier;
      return numeric(title, `${mass} g solute (M=${molarMass} g mol⁻¹) dissolves in ${num(solventKg, 2)} kg solvent. Find molality.`,
        mass / molarMass / solventKg, " m", "Molality equals solute moles per kilogram of solvent.", slot, 2);
    }
    if (family === 2) {
      const x = 0.9 - 0.02 * k;
      const p0 = 100 + 10 * tier;
      return numeric(title, `A solution has solvent mole fraction ${num(x, 2)}; pure-solvent vapour pressure is ${p0} kPa. Find solution pressure.`,
        x * p0, " kPa", "Raoult's law gives solution pressure as solvent mole fraction times pure-solvent pressure.", slot, 2);
    }
    if (family === 3) {
      const molality = 0.1 * (k + 1);
      const kf = tier === 0 ? 1.86 : tier === 1 ? 2 : 2.5;
      return numeric(title, `For a nonelectrolyte, Kf=${kf} K kg mol⁻¹ and m=${num(molality, 2)} m. Find ΔTf.`,
        kf * molality, " K", "For a nonelectrolyte, freezing-point depression is ΔTf = Kf m.", slot, 2);
    }
    const molarity = 0.2 + 0.1 * k;
    const volume1 = 100 + 10 * tier;
    const volume2 = 200 + 20 * k;
    return numeric(title, `${volume1} mL of ${num(molarity, 2)} M solution is diluted to ${volume2} mL. Find final molarity.`,
      molarity * volume1 / volume2, " M", "Dilution conserves solute moles: M₁V₁ = M₂V₂.", slot, 3);
  }

  if (chapter.family === "kinetics") {
    if (family === 0) {
      const kValue = 0.1 * (k + tier + 1);
      return numeric(title, `A first-order reaction has k=${num(kValue, 2)} s⁻¹. Find its half-life.`,
        0.693 / kValue, " s", "For a first-order reaction, t½ = 0.693/k.", slot, 2);
    }
    if (family === 1) {
      const tHalf = 2 * (k + 1);
      const initial = 100 * (tier + 1);
      return numeric(title, `A first-order sample starts at ${initial} mg. How much remains after ${2 * tHalf} s if t½=${tHalf} s?`,
        initial / 4, " mg", "Two half-lives leave one-quarter of the initial amount.", slot, 2);
    }
    if (family === 2) {
      const initial = 0.2 * (k + 1);
      const rate = 0.01 * (tier + 1);
      return numeric(title, `A zero-order reaction has [A]₀=${num(initial, 2)} M and k=${num(rate, 2)} M s⁻¹. Find t½.`,
        initial / (2 * rate), " s", "For a zero-order reaction, t½ = [A]₀/(2k).", slot, 2);
    }
    if (family === 3) {
      const order = k % 3;
      const concentration = 0.1 * (tier + 1);
      const multiplier = order === 0 ? 1 : concentration ** order;
      return numeric(title, `Rate law is rate=k[A]^${order}. If [A] is ${num(concentration, 2)} M, rate/k equals:`,
        multiplier, order === 0 ? "" : ` M${order === 1 ? "" : `^${order}`}`,
        "The rate divided by k is the reactant concentration raised to its reaction order.", slot, 3);
    }
    const order = (k % 2) + 1;
    const rate = 0.02 * (tier + 1);
    const concentration = 0.5 + 0.1 * k;
    return numeric(title, `For rate=k[A]^${order}, rate=${num(rate, 3)} mol L⁻¹ s⁻¹ at [A]=${num(concentration, 2)} M. Find k.`,
      rate / concentration ** order, "",
      "Rearrange the rate law: k = rate/[A]^order.", slot, 4);
  }

  if (chapter.family === "solid") {
    if (family === 0) {
      const structure = pick(["simple cubic", "body-centred cubic", "face-centred cubic"], k);
      const atoms = structure === "simple cubic" ? 1 : structure === "body-centred cubic" ? 2 : 4;
      const cells = v;
      return draft(title, `${cells} ${structure} unit cells contain how many atoms?`, String(cells * atoms),
        [String(cells), String(cells * 2), String(cells * 4)],
        "Corner, body-centre and face-centre contributions give 1, 2 and 4 atoms per cell, respectively.", slot);
    }
    if (family === 1) {
      const structure = pick(["fcc", "bcc"], k);
      const edge = 2 + 0.1 * v;
      const radius = structure === "fcc" ? edge / (2 * Math.sqrt(2)) : edge * Math.sqrt(3) / 4;
      return numeric(title, `A ${structure} crystal has edge a=${num(edge, 2)} Å. Find atomic radius r.`,
        radius, " Å", `For ${structure}, atoms touch along the face/body diagonal, giving the stated radius relation.`, slot, 3);
    }
    if (family === 2) {
      const type = pick(["tetrahedral", "octahedral"], k);
      const perAtom = type === "tetrahedral" ? 2 : 1;
      const correct = String(4 * v * perAtom);
      const wrong = [String(2 * v), String(4 * v), String(8 * v)]
        .filter((choice) => choice !== correct)
        .slice(0, 3) as [string, string, string];
      return draft(title, `For a close-packed array of ${4 * v} particles, how many ${type} voids are present?`,
        correct, wrong,
        `Close packing has ${perAtom} ${type} void${perAtom === 1 ? "" : "s"} per particle.`, slot);
    }
    if (family === 3) {
      const z = [1, 2, 4][k % 3]!;
      const molarMass = 20 + 4 * k;
      const edgeAngstrom = 3 + 0.1 * tier;
      const density = z * molarMass / (0.6022 * edgeAngstrom ** 3);
      return numeric(title, `A cubic solid has Z=${z}, M=${molarMass} g mol⁻¹, a=${num(edgeAngstrom, 1)} Å. Find density.`,
        density, " g cm⁻³", "Use ρ = ZM/(Nₐa³), converting a from Å to cm.", slot, 3);
    }
    const defect = pick(["Schottky", "Frenkel"], k);
    const salt = pick(["NaCl", "KCl", "CsCl", "AgCl", "AgBr", "ZnS", "AgI", "KBr", "LiF", "CaF₂"], k + tier * 3);
    const cue = defect === "Schottky" ? "equal cation and anion vacancies" : "a smaller ion displaced to an interstitial site";
    return draft(title, `Which point defect in ionic ${salt} creates ${cue}?`,
      defect, ["Schottky", "Frenkel", "metal excess"],
      `${defect} defects preserve electrical neutrality; the stated lattice change identifies this defect.`, slot);
  }

  if (chapter.family === "surface") {
    if (family === 0) {
      const n = 1 + (k % 4);
      const pressure = 10 ** (tier + 1);
      const x = (k + 1) * 0.1;
      const adsorption = x * pressure ** (1 / n);
      return numeric(title, `Freundlich form x/m = kP^(1/n): k=${num(x, 2)}, P=${pressure}, 1/n=${num(1 / n, 2)}. Find x/m.`,
        adsorption, "", "Substitute the given values in the Freundlich adsorption isotherm.", slot, 3);
    }
    if (family === 1) {
      const process = pick(["physical adsorption", "chemical adsorption"], k);
      const property = process === "physical adsorption" ? "weak intermolecular forces" : "formation of chemical bonds at the surface";
      return draft(title, `Which interaction principally causes ${process}?`, property,
        process === "physical adsorption"
          ? ["weak intermolecular forces", "formation of chemical bonds at the surface", "bulk covalent bonding only"]
          : ["weak intermolecular forces only", "formation of chemical bonds at the surface", "electrostatic screening in bulk"],
        `${process} is distinguished by ${property}.`, slot);
    }
    if (family === 2) {
      const system = pick([
        ["fog", "liquid", "gas"], ["smoke", "solid", "gas"], ["milk", "liquid", "liquid"],
        ["paint", "solid", "liquid"], ["foam", "gas", "liquid"],
      ] as const, k);
      return draft(title, `In ${system[0]}, the dispersed phase and dispersion medium are:`,
        `${system[1]} in ${system[2]}`, ["gas in liquid", "solid in gas", "liquid in gas"],
        "A colloid is classified by the physical states of its dispersed phase and dispersion medium.", slot);
    }
    if (family === 3) {
      return draft(title, `For a negatively charged sol, which counterion valence is most effective at coagulation?`,
        "Al³⁺",
        ["Na⁺", "Ca²⁺", "Al³⁺"],
        "By the Hardy–Schulze rule, higher counterion charge gives greater coagulating power.", slot);
    }
    const surfactant = pick(["soap", "detergent", "surfactant"], k);
    return draft(title, `What structural feature lets a ${surfactant} help disperse oily dirt in water?`,
      "a hydrophobic tail and hydrophilic head",
      ["two hydrophilic ends", "a hydrophobic tail and hydrophilic head", "a nonpolar molecule only"],
      "Amphiphilic molecules orient their nonpolar tails toward oil and polar heads toward water.", slot);
  }

  if (chapter.family === "hydrogen") {
    if (family === 0) {
      const isotope = pick([["protium", 0], ["deuterium", 1], ["tritium", 2]] as const, k);
      const atoms = v;
      const totalNeutrons = atoms * isotope[1];
      return draft(title, `A sample contains ${atoms} ${isotope[0]} atoms. How many neutrons are present in total?`,
        String(totalNeutrons), [String(atoms + 1), String(atoms * 2 + 3), String(atoms + 5)],
        "Each hydrogen isotope has one proton; its neutron count is mass number minus one.", slot);
    }
    if (family === 1) {
      const hydrides = [
        ["LiH", "ionic"], ["NaH", "ionic"], ["CaH₂", "ionic"], ["NH₃", "covalent"], ["CH₄", "covalent"],
        ["H₂O", "covalent"], ["HCl", "covalent"], ["PdHₓ", "interstitial"], ["TiHₓ", "interstitial"], ["SiH₄", "covalent"],
      ] as const;
      const [compound, type] = hydrides[k]!;
      return draft(title, `Classify the hydride ${compound}.`, type,
        ["ionic", "covalent", "interstitial"].filter((x) => x !== type).concat(["metallic"]).slice(0, 3) as [string, string, string],
        `${compound} is classified as a ${type} hydride.`, slot);
    }
    if (family === 2) {
      const amount = tier === 0 ? k + 1 : 2 * (k + 1);
      return numeric(title, `${amount} mol H₂O₂ decomposes: 2H₂O₂ → 2H₂O + O₂. Find O₂ formed.`,
        amount / 2, " mol", "The balanced equation gives one mole O₂ per two moles H₂O₂.", slot, 2);
    }
    if (family === 3) {
      const uses = [
        ["fuel cells", "H₂ can be oxidized to produce electrical energy"],
        ["ammonia synthesis", "H₂ is a reactant in the Haber process"],
        ["metal oxide reduction", "H₂ can reduce some heated metal oxides"],
        ["hydrogenation", "H₂ adds across suitable unsaturated bonds"],
        ["fuel storage", "H₂ is a high-mass-specific-energy fuel"],
      ] as const;
      const [use, correct] = uses[k % uses.length]!;
      return draft(title, `In ${use}, what role does H₂ play?`, correct,
        ["H₂ is a reactant in the Haber process", "H₂ acts as an oxidant for active metals", "H₂ precipitates Ca²⁺ from water"],
        "Hydrogen is used as a fuel and as a reactant; its oxidation state depends on the compound.", slot);
    }
    const n = k + tier + 1;
    return numeric(title, `How many moles of H₂ form when ${2 * n} mol H⁺ is reduced completely?`,
      n, " mol", "Two moles of H⁺ accept two moles of electrons to form one mole of H₂.", slot, 2);
  }

  if (chapter.family === "sblock") {
    if (family === 0) {
      const cation = pick([["Li⁺", "crimson"], ["Na⁺", "yellow"], ["K⁺", "lilac"], ["Ca²⁺", "brick red"], ["Ba²⁺", "apple green"]] as const, k);
      return draft(title, `The flame test colour associated with ${cation[0]} is:`, cation[1],
        ["yellow", "lilac", "brick red"],
        `The characteristic flame colour for ${cation[0]} is ${cation[1]}.`, slot);
    }
    if (family === 1) {
      const moles = k + tier + 1;
      return numeric(title, `${moles} mol sodium reacts with excess water: 2Na + 2H₂O → 2NaOH + H₂. Find H₂ formed.`,
        moles / 2, " mol", "Two moles of sodium produce one mole of hydrogen gas.", slot, 2);
    }
    if (family === 2) {
      const metal = pick(["Li", "Na", "K", "Mg", "Ca", "Ba"], k);
      const formula = k < 3 ? "M₂O" : "MO";
      return draft(title, `Which general oxide formula is expected for ${metal}?`, formula,
        ["M₂O", "MO", "M₂O₃"],
        `Group 1 metals form M₂O; Group 2 metals form MO. ${formula} is the oxide formula for ${metal}.`, slot);
    }
    if (family === 3) {
      const choice = pick([["MgSO₄", "more soluble"], ["BaSO₄", "least soluble"], ["BeSO₄", "soluble"], ["CaSO₄", "sparingly soluble"]] as const, k);
      return draft(title, `Which description best fits ${choice[0]} in water?`, choice[1],
        ["more soluble", "least soluble", "sparingly soluble"],
        "Group 2 sulfate solubility decreases down the group; BaSO₄ is very insoluble.", slot);
    }
    const element = pick(["Li", "Be"], k);
    const correct = element === "Li" ? "forms nitride directly with N₂" : "forms amphoteric oxide and hydroxide";
    return draft(title, `Which characteristic is associated with anomalous ${element} chemistry?`, correct,
      ["forms nitride directly with N₂", "forms amphoteric oxide and hydroxide", "has the largest ionic radius in its group"],
      `${element} shows anomalous behaviour because of its small size and high charge density.`, slot);
  }

  if (chapter.family === "pblock11" || chapter.family === "pblock12") {
    if (family === 0) {
      const compound = chapter.family === "pblock11"
        ? pick(["BF₃", "B₂H₆", "AlCl₃", "CO₂", "SiCl₄"], k)
        : pick(["NH₃", "HNO₃", "SO₂", "H₂SO₄", "Cl₂"], k);
      const property = chapter.family === "pblock11"
        ? (compound === "BF₃" || compound === "AlCl₃" ? "electron-deficient Lewis acid" : "covalent molecular compound")
        : (compound === "NH₃" ? "basic hydride" : compound === "HNO₃" || compound === "H₂SO₄" ? "strong oxoacid" : "molecular compound");
      return draft(title, `Which description fits ${compound}?`, property,
        ["electron-deficient Lewis acid", "basic hydride", "strong oxoacid"],
        `${compound} has the stated bonding and acid-base behaviour.`, slot);
    }
    if (family === 1) {
      const element = chapter.family === "pblock11"
        ? pick(["B", "Al", "C", "Si"], k)
        : pick(["N", "P", "S", "Cl", "Xe"], k);
      const state = chapter.family === "pblock11"
        ? (element === "B" || element === "Al" ? "+3" : element === "C" ? "+4" : "+4")
        : (element === "N" ? "−3" : element === "P" ? "+5" : element === "S" ? "+6" : element === "Cl" ? "+7" : "+8");
      return draft(title, `Which oxidation state is common for ${element} in ${element === "N" ? "NH₃" : element === "S" ? "H₂SO₄" : element === "Cl" ? "HClO₄" : element === "Xe" ? "XeO₄" : element + "Cl₃"}?`,
        state, ["−3", "+3", "+5"],
        "Assign oxidation states using elemental and polyatomic species charge balance.", slot);
    }
    if (family === 2) {
      const pair = chapter.family === "pblock11"
        ? pick([["B₂H₆", "electron-deficient"], ["CO₂", "linear"], ["SiO₂", "giant covalent"], ["BF₃", "trigonal planar"]] as const, k)
        : pick([["NH₃", "trigonal pyramidal"], ["PCl₅", "trigonal bipyramidal"], ["SF₆", "octahedral"], ["XeF₂", "linear"]] as const, k);
      return draft(title, `${pair[0]} has which structural feature?`, pair[1],
        ["linear", "octahedral", "trigonal planar"],
        `${pair[0]} has ${pair[1]} geometry/bonding under the usual molecular model.`, slot);
    }
    if (family === 3) {
      const reagent = chapter.family === "pblock11"
        ? pick([["BF₃", "Lewis acid"], ["B₂H₆", "reducing agent"], ["SiO₂", "acidic oxide"], ["AlCl₃", "Lewis acid"]] as const, k)
        : pick([["NH₃", "base"], ["SO₂", "reducing agent"], ["Cl₂", "oxidizing agent"], ["XeF₄", "fluorinating compound"]] as const, k);
      return draft(title, `In an appropriate reaction, ${reagent[0]} commonly acts as a:`, reagent[1],
        ["Lewis acid", "oxidizing agent", "reducing agent"],
        `${reagent[0]} is known to act as a ${reagent[1]} in representative reactions.`, slot);
    }
    const group = chapter.family === "pblock11" ? (13 + (k % 2)) : (15 + (k % 4));
    const valence = group - 10;
    return draft(title, `For main-group ${group}, how many valence electrons are in its neutral atoms?`,
      String(valence), ["2", "4", "6"],
      "For main-group groups 13–18, the number of valence electrons is the group number minus 10.", slot);
  }

  if (chapter.family === "environment") {
    const entries = [
      ["SO₂", "acid rain", "photochemical smog", "eutrophication"],
      ["CFCs", "stratospheric ozone depletion", "acid rain", "thermal inversion"],
      ["CO", "impaired oxygen transport by haemoglobin", "increased soil salinity", "eutrophication"],
      ["nitrate-rich runoff", "eutrophication", "ozone depletion", "biomagnification of mercury"],
      ["excess CO₂", "enhanced greenhouse effect", "acid rain only", "ozone depletion"],
      ["untreated sewage", "high biological oxygen demand", "stratospheric warming", "soil alkalinity"],
      ["lead in water", "toxic heavy-metal contamination", "photochemical smog", "ozone depletion"],
      ["NOₓ and hydrocarbons in sunlight", "photochemical smog", "acid mine drainage", "eutrophication"],
      ["persistent DDT", "biomagnification", "greenhouse cooling", "water softening"],
      ["excess phosphate", "algal bloom and eutrophication", "ozone depletion", "acid rain"],
    ] as const;
    const [source, effect, wrong1, wrong2] = entries[k]!;
    if (family === 0) {
      return draft(title, `Which effect is most directly associated with ${source}?`, effect,
        [wrong1, wrong2, "increased dissolved oxygen in all cases"],
        `${source} is associated with ${effect}.`, slot);
    }
    if (family === 1) {
      const measures = [
        ["catalytic converter", "lowers CO and nitrogen-oxide emissions"],
        ["scrubber", "removes acidic gases from flue gas"],
        ["activated sludge", "treats biodegradable organic sewage"],
        ["catalytic reforming", "improves fuel quality but is not an exhaust-particle filter"],
        ["CFC phase-out", "limits ozone-depleting emissions"],
        ["electrostatic precipitator", "removes particulate matter"],
        ["green chemistry", "prevents or minimizes hazardous waste"],
        ["bioremediation", "uses organisms to reduce pollutants"],
        ["solar energy", "reduces reliance on fossil-fuel combustion"],
        ["recycling", "reduces demand for virgin raw materials"],
      ] as const;
      const [measure, result] = measures[k]!;
      return draft(title, `What is the principal environmental role of ${measure}?`, result,
        ["removes particulate matter", "reduces hazardous waste at its source", "lowers CO and nitrogen-oxide emissions"],
        `${measure} is used to ${result}.`, slot);
    }
    const gas = pick(["CO₂", "CH₄", "N₂O", "CFC-12", "water vapour"], k);
    const ozoneEffect = gas === "CFC-12";
    const valid = ozoneEffect ? "stratospheric ozone depletion" : "enhanced greenhouse warming";
    const wrong: [string, string, string] = ozoneEffect
      ? ["acid deposition", "eutrophication", "photochemical smog"]
      : ["stratospheric ozone depletion", "acid deposition", "eutrophication"];
    return draft(title, `Which atmospheric effect is associated with ${gas}?`, valid, wrong,
      `${gas} is linked to ${valid}; ozone depletion and greenhouse warming are distinct processes.`, slot);
  }

  if (chapter.family === "df") {
    if (family === 0) {
      const metal = pick([["Cr", "[Ar] 3d⁵ 4s¹"], ["Cu", "[Ar] 3d¹⁰ 4s¹"], ["Fe", "[Ar] 3d⁶ 4s²"], ["Mn", "[Ar] 3d⁵ 4s²"]] as const, k);
      return draft(title, `Choose the ground-state configuration of neutral ${metal[0]}.`, metal[1],
        ["[Ar] 3d⁴ 4s²", "[Ar] 3d⁵ 4s¹", "[Ar] 3d¹⁰ 4s¹"],
        `${metal[0]} has ground-state configuration ${metal[1]}.`, slot);
    }
    if (family === 1) {
      const ion = pick([["MnO₄⁻", "+7"], ["Cr₂O₇²⁻", "+6"], ["Fe²⁺", "+2"], ["Cu²⁺", "+2"], ["MnO₂", "+4"]] as const, k);
      return draft(title, `What is the oxidation state of the d-block element in ${ion[0]}?`, ion[1],
        ["+2", "+4", "+6"],
        "Use the sum of oxidation states and the overall ion charge to determine the metal state.", slot);
    }
    if (family === 2) {
      return draft(title, "What is the principal cause of lanthanoid contraction?",
        "increasing effective nuclear charge across the series",
        ["increasing effective nuclear charge across the series", "increasing shielding by 4f electrons", "decreasing nuclear charge"],
        "4f electrons shield poorly, so effective nuclear charge increases across the lanthanoids.", slot);
    }
    if (family === 3) {
      const reaction = pick([["MnO₄⁻ in acidic medium", "Mn²⁺"], ["Cr₂O₇²⁻ in acidic medium", "Cr³⁺"], ["Cu²⁺ with excess I⁻", "CuI and I₂"], ["Fe³⁺ with I⁻", "Fe²⁺ and I₂"]] as const, k);
      return draft(title, `A characteristic reaction of ${reaction[0]} gives:`, reaction[1],
        ["Mn²⁺", "Cr³⁺", "Fe²⁺ and I₂"],
        `${reaction[0]} undergoes the stated redox change under the specified conditions.`, slot);
    }
    const element = pick(["Fe", "Co", "Ni", "Pt", "V"], k);
    const role = element === "Pt" ? "hydrogenation catalyst" : element === "V" ? "catalyst in contact process" : "transition metal with catalytic applications";
    return draft(title, `Which description is appropriate for ${element} in catalysis?`, role,
      ["hydrogenation catalyst", "catalyst in contact process", "catalytic action is impossible for d-block metals"],
      `${element} can show catalytic activity; Pt and V compounds are common examples.`, slot);
  }

  if (chapter.family === "coordination") {
    if (family === 0) {
      const complexes = [
        ["[Co(NH₃)₆]Cl₃", "+3"], ["K₄[Fe(CN)₆]", "+2"], ["[Cu(NH₃)₄]²⁺", "+2"],
        ["[Cr(H₂O)₆]Cl₃", "+3"], ["K₂[PtCl₆]", "+4"], ["[Ag(NH₃)₂]⁺", "+1"],
        ["[Ni(CO)₄]", "0"], ["[Fe(CN)₆]³⁻", "+3"], ["[CoCl₄]²⁻", "+2"], ["[Zn(NH₃)₄]²⁺", "+2"],
      ] as const;
      const [complex, oxidation] = complexes[k]!;
      return draft(title, `Find the metal oxidation state in ${complex}.`, oxidation,
        ["+1", "+2", "+3"], "Ligand charges plus the metal oxidation state must equal the complex charge.", slot);
    }
    if (family === 1) {
      const complex = pick([["[Co(NH₃)₆]³⁺", 6], ["[Cu(NH₃)₄]²⁺", 4], ["[Ag(NH₃)₂]⁺", 2], ["[PtCl₄]²⁻", 4], ["[Fe(CN)₆]⁴⁻", 6]] as const, k);
      return draft(title, `What is the coordination number in ${complex[0]}?`, String(complex[1]),
        ["2", "4", "6"], "Coordination number counts donor atoms directly bonded to the central metal.", slot);
    }
    if (family === 2) {
      const complex = pick([["[Ni(CO)₄]", "tetrahedral"], ["[PtCl₄]²⁻", "square planar"], ["[CoCl₄]²⁻", "tetrahedral"], ["[Ag(NH₃)₂]⁺", "linear"], ["[Co(NH₃)₆]³⁺", "octahedral"]] as const, k);
      return draft(title, `The usual geometry of ${complex[0]} is:`, complex[1],
        ["tetrahedral", "square planar", "octahedral"], "The coordination number and metal-ligand arrangement determine the common geometry.", slot);
    }
    if (family === 3) {
      const denticity = pick([["NH₃", "monodentate"], ["en", "bidentate"], ["EDTA⁴⁻", "hexadentate"], ["Cl⁻", "monodentate"], ["oxalate", "bidentate"]] as const, k);
      return draft(title, `How does ligand ${denticity[0]} bind through donor atoms?`, denticity[1],
        ["monodentate", "bidentate", "hexadentate"], `${denticity[0]} is ${denticity[1]} in common coordination chemistry.`, slot);
    }
    const complex = pick([["[Fe(CN)₆]⁴⁻", "low-spin d⁶"], ["[FeF₆]³⁻", "high-spin d⁵"], ["[Co(NH₃)₆]³⁺", "low-spin d⁶"], ["[NiCl₄]²⁻", "tetrahedral d⁸"]] as const, k);
    return draft(title, `Which description best fits ${complex[0]}?`, complex[1],
      ["low-spin d⁶", "high-spin d⁵", "tetrahedral d⁸"],
      "Ligand strength, oxidation state and geometry determine the d-electron arrangement.", slot);
  }

  if (chapter.family === "metallurgy") {
    if (family === 0) {
      const pair = pick([["bauxite", "aluminium"], ["haematite", "iron"], ["zinc blende", "zinc"], ["copper pyrites", "copper"], ["argentite", "silver"]] as const, k);
      return draft(title, `Which metal is principally obtained from ${pair[0]}?`, pair[1],
        ["aluminium", "iron", "copper"], `${pair[0]} is an important ore of ${pair[1]}.`, slot);
    }
    if (family === 1) {
      const reaction = pick([
        ["Fe₂O₃ + 3CO → 2Fe + 3CO₂", "2 mol Fe"],
        ["ZnO + C → Zn + CO", "1 mol Zn"],
        ["CuO + H₂ → Cu + H₂O", "1 mol Cu"],
        ["2Al₂O₃ → 4Al + 3O₂", "4 mol Al"],
        ["2Ag₂S + 3O₂ → 2Ag₂O + 2SO₂", "2 mol Ag₂O"],
      ] as const, k);
      return draft(title, `From the balanced process ${reaction[0]}, the product coefficient is:`,
        reaction[1], ["1 mol Zn", "2 mol Fe", "4 mol Al"],
        "Stoichiometric coefficients in the balanced equation give the mole ratio.", slot);
    }
    if (family === 2) {
      const metal = pick(["Al", "Fe", "Zn", "Cu", "Ag"], k);
      const method = metal === "Al" ? "electrolytic reduction" :
        metal === "Fe" || metal === "Zn" ? "reduction by carbon or carbon monoxide" :
          metal === "Ag" ? "cyanide leaching followed by recovery" : "roasting and reduction";
      return draft(title, `Which extraction approach is appropriate for obtaining ${metal} from its common ore?`,
        method, ["electrolytic reduction", "reduction by carbon or carbon monoxide", "cyanide leaching followed by recovery"],
        `${metal} extraction uses ${method} in the standard metallurgical route.`, slot);
    }
    if (family === 3) {
      const method = pick([["froth flotation", "sulphide ores"], ["magnetic separation", "magnetic ore impurities"], ["leaching", "selective dissolution"], ["hydraulic washing", "density difference"], ["electrolytic refining", "high-purity metal"]] as const, k);
      return draft(title, `${method[0]} is based on which principle/use?`, method[1],
        ["sulphide ores", "density difference", "high-purity metal"],
        `${method[0]} separates or purifies materials by ${method[1]}.`, slot);
    }
    const process = pick(["roasting", "calcination"], k);
    const definition = process === "roasting" ? "heating a sulphide ore in excess air" : "heating a carbonate ore in limited or no air";
    return draft(title, `Which description defines ${process}?`, definition,
      ["heating a sulphide ore in excess air", "heating a carbonate ore in limited or no air", "electrolysing a molten salt"],
      `${process} is ${definition}.`, slot);
  }

  if (chapter.family === "halo") {
    if (family === 0) {
      const substrate = pick(["methyl halide", "primary alkyl halide", "tertiary alkyl halide"], k);
      const condition = substrate === "tertiary alkyl halide" ? "polar protic solvent" : "strong nucleophile in polar aprotic solvent";
      const mech = substrate === "tertiary alkyl halide" ? "SN1" : "SN2";
      return draft(title, `For a ${substrate}, which substitution pathway is favoured under ${condition}?`, mech,
        ["SN1", "SN2", "free-radical substitution"], `${substrate} structure and solvent/nucleophile conditions favour ${mech}.`, slot);
    }
    if (family === 1) {
      const substrate = pick(["CH₃CH₂Br", "(CH₃)₃CCl", "CH₃I", "C₆H₅CH₂Cl", "CH₃CH₂Cl"], k);
      return draft(title, `Aqueous OH⁻ substitutes the halide in ${substrate}. The main product class is:`,
        substrate.includes("C₆H₅") ? "benzyl alcohol" : "alcohol",
        ["alcohol", "alkene", "ether"], "Aqueous hydroxide promotes nucleophilic substitution to an alcohol.", slot);
    }
    if (family === 2) {
      const alkyl = pick(["ethyl", "propyl", "butyl", "pentyl"], k);
      const product = "alkene";
      return draft(title, `Heating a ${alkyl} halide with alcoholic KOH mainly gives a(n):`, product,
        ["alkene", "alcohol", "ether"], "Alcoholic KOH favours β-elimination; methyl halides lack a β-carbon and do not follow this route.", slot);
    }
    if (family === 3) {
      const reagent = pick(["CH₃MgBr", "C₂H₅MgBr", "C₆H₅MgBr", "i-PrMgCl"], k);
      return draft(title, `${reagent} is classified as a:`, "Grignard reagent",
        ["Grignard reagent", "organolithium hydride", "diazonium salt"],
        "A Grignard reagent has a carbon-magnesium halide bond and is highly nucleophilic.", slot);
    }
    const solvent = pick(["water", "ethanol", "hexane"], k);
    const trend = solvent === "water" ? "lower alkyl halides have limited water solubility" :
      solvent === "ethanol" ? "solubility is generally greater than in water" : "many haloalkanes dissolve better in nonpolar solvent";
    return draft(title, `Which solubility trend is reasonable for haloalkanes in ${solvent}?`, trend,
      ["lower alkyl halides have limited water solubility", "all haloalkanes are fully miscible", "solubility is independent of solvent"],
      "Haloalkanes are only weakly polar and do not hydrogen-bond effectively with water.", slot);
  }

  if (chapter.family === "alcohol") {
    if (family === 0) {
      const substrate = pick(["ethanol", "propan-2-ol", "2-methylpropan-2-ol"], k);
      const product = substrate === "ethanol" ? "ethanal" : substrate === "propan-2-ol" ? "propanone" : "no oxidation under mild conditions";
      return draft(title, `Oxidation of ${substrate} with a mild oxidant chiefly gives:`, product,
        ["ethanal", "propanone", "no oxidation under mild conditions"],
        "Primary alcohols give aldehydes, secondary alcohols ketones; tertiary alcohols resist mild oxidation.", slot);
    }
    if (family === 1) {
      const phenol = pick(["phenol", "p-nitrophenol", "p-cresol"], k);
      return draft(title, `Which species is the conjugate base formed when ${phenol} loses H⁺?`,
        phenol === "phenol" ? "phenoxide" : phenol === "p-nitrophenol" ? "p-nitrophenoxide" : "p-cresoxide",
        ["phenoxide", "ethoxide", "acetate"],
        "Deprotonation of a phenolic O–H bond gives the corresponding phenoxide ion.", slot);
    }
    if (family === 2) {
      const pair = pick([["C₂H₅ONa + CH₃I", "CH₃OC₂H₅"], ["C₂H₅ONa + C₂H₅Br", "C₂H₅OC₂H₅"], ["CH₃ONa + C₂H₅I", "CH₃OC₂H₅"]] as const, k);
      return draft(title, `Williamson synthesis using ${pair[0]} gives:`, pair[1],
        ["CH₃OC₂H₅", "C₂H₅OC₂H₅", "CH₃OCH₃"],
        "An alkoxide displaces halide from a primary alkyl halide in Williamson ether synthesis.", slot);
    }
    if (family === 3) {
      const reagent = pick(["Lucas reagent", "neutral FeCl₃", "Na metal", "bromine water"], k);
      const purpose = reagent === "Lucas reagent" ? "distinguish alcohol classes by turbidity rate" :
        reagent === "neutral FeCl₃" ? "identify phenolic –OH by colour" :
          reagent === "Na metal" ? "show evolution of H₂ from an O–H group" : "test for phenol by decolourisation";
      return draft(title, `${reagent} is commonly used to:`, purpose,
        ["distinguish alcohol classes by turbidity rate", "identify phenolic –OH by colour", "show evolution of H₂ from an O–H group"],
        `${reagent} gives the stated diagnostic observation in standard tests.`, slot);
    }
    const reaction = pick(["phenol + CHCl₃/NaOH", "phenol + CO₂/NaOH", "ethanol + excess HI"], k);
    const product = reaction.startsWith("phenol + CHCl₃") ? "salicylaldehyde after work-up" :
      reaction.startsWith("phenol + CO₂") ? "salicylic acid after work-up" : "iodoethane";
    return draft(title, `The principal organic product from ${reaction} is:`, product,
      ["salicylaldehyde after work-up", "salicylic acid after work-up", "iodoethane"],
      "Reimer–Tiemann, Kolbe–Schmitt, and ether-cleavage reactions give the stated products.", slot);
  }

  if (chapter.family === "carbonyl") {
    if (family === 0) {
      const compound = pick(["ethanal", "propanone", "benzaldehyde", "ethanoic acid", "butan-2-one"], k);
      const test = compound === "ethanal" || compound === "benzaldehyde" ? "Tollens' reagent gives a silver mirror" :
        compound === "ethanoic acid" ? "NaHCO₃ releases CO₂ effervescence" :
          "2,4-DNP gives an orange precipitate";
      return draft(title, `Which test observation fits ${compound}?`, test,
        ["Tollens' reagent gives a silver mirror", "NaHCO₃ releases CO₂ effervescence", "2,4-DNP gives an orange precipitate"],
        "Aldehydes reduce Tollens' reagent, carboxylic acids release CO₂ with bicarbonate, and carbonyls form 2,4-DNP derivatives.", slot);
    }
    if (family === 1) {
      const reagent = pick(["NaBH₄", "LiAlH₄", "Tollens' reagent", "acidified KMnO₄"], k);
      const action = reagent === "NaBH₄" || reagent === "LiAlH₄" ? "reduces aldehydes and ketones to alcohols" :
        reagent === "Tollens' reagent" ? "oxidizes aldehydes to carboxylates" : "oxidizes aldehydes to carboxylic acids";
      return draft(title, `What does ${reagent} commonly do to a simple aldehyde?`, action,
        ["reduces aldehydes and ketones to alcohols", "oxidizes aldehydes to carboxylates", "oxidizes aldehydes to carboxylic acids"],
        `${reagent} has the stated reducing or oxidizing role with aldehydes.`, slot);
    }
    if (family === 2) {
      const reaction = pick(["acetaldehyde with dilute base", "benzaldehyde with concentrated base", "acetone with I₂/NaOH"], k);
      const product = reaction.startsWith("acetaldehyde") ? "aldol condensation" :
        reaction.startsWith("benzaldehyde") ? "Cannizzaro reaction" : "iodoform reaction";
      return draft(title, `${reaction} undergoes which characteristic reaction?`, product,
        ["aldol condensation", "Cannizzaro reaction", "iodoform reaction"],
        "Aldol requires α-H; Cannizzaro applies to aldehydes without α-H; methyl ketones give iodoform.", slot);
    }
    if (family === 3) {
      const reagent = pick(["HCN", "NaHSO₃", "RMgX", "NH₂OH"], k);
      const addition = reagent === "HCN" ? "cyanohydrin" : reagent === "NaHSO₃" ? "bisulfite addition compound" :
        reagent === "RMgX" ? "alcohol after hydrolysis" : "oxime";
      return draft(title, `Addition of ${reagent} to a suitable carbonyl followed by work-up gives:`, addition,
        ["cyanohydrin", "bisulfite addition compound", "oxime"],
        "Carbonyl compounds undergo nucleophilic addition; the product depends on the nucleophile.", slot);
    }
    const acid = pick(["trichloroacetic acid", "chloroacetic acid", "acetic acid"], k);
    const strength = acid === "trichloroacetic acid" ? "strongest of these acids" :
      acid === "chloroacetic acid" ? "stronger than acetic acid" : "weakest of these three acids";
    return draft(title, `Compared with the other listed chloroacetic/acetic acids, ${acid} is:`, strength,
      ["strongest of these acids", "stronger than acetic acid", "weakest of these three acids"],
      "Electron-withdrawing chlorine stabilizes carboxylate and increases acidity; more chlorine increases the effect.", slot);
  }

  if (chapter.family === "amines") {
    if (family === 0) {
      const substituent = pick(["p-methyl", "p-methoxy", "p-nitro", "p-chloro"], k);
      const effect = substituent === "p-nitro" ? "decreases aniline basicity strongly" :
        substituent === "p-methyl" || substituent === "p-methoxy" ? "increases aniline basicity" :
          "slightly decreases aniline basicity by induction";
      return draft(title, `How does a ${substituent} substituent affect aniline basicity?`, effect,
        ["increases aniline basicity", "decreases aniline basicity strongly", "has no electronic effect"],
        "Electron donation raises, while electron withdrawal lowers, availability of the nitrogen lone pair.", slot);
    }
    if (family === 1) {
      const test = pick(["carbylamine test", "Hinsberg test", "nitrous acid at 0–5 °C", "bromine water"], k);
      const target = test === "carbylamine test" ? "primary amines" :
        test === "Hinsberg test" ? "distinguishing classes of amines" :
          test === "nitrous acid at 0–5 °C" ? "primary aromatic amines" : "aniline via 2,4,6-tribromoaniline";
      return draft(title, `The ${test} is used to identify or distinguish:`, target,
        ["primary amines", "distinguishing classes of amines", "primary aromatic amines"],
        `${test} is a standard qualitative reaction for ${target}.`, slot);
    }
    if (family === 2) {
      const salt = pick(["benzenediazonium chloride", "p-toluenediazonium chloride", "4-nitrobenzenediazonium chloride"], k);
      const product = salt.startsWith("benzenediazonium") ? "phenol on warming with water" :
        salt.startsWith("p-toluene") ? "p-cresol on warming with water" : "4-nitrophenol on warming with water";
      return draft(title, `${salt} is warmed with water. The principal substitution product is:`, product,
        ["phenol on warming with water", "p-cresol on warming with water", "4-nitrophenol on warming with water"],
        "Aryl diazonium groups are replaced by –OH on warming with water.", slot);
    }
    if (family === 3) {
      const amide = pick(["ethanamide", "propanamide", "benzamide"], k);
      const amine = amide === "ethanamide" ? "methanamine" : amide === "propanamide" ? "ethanamine" : "aniline";
      return draft(title, `Hofmann bromamide degradation of ${amide} gives:`, amine,
        ["methanamine", "ethanamine", "aniline"],
        "Hofmann degradation converts a primary amide to a primary amine with one fewer carbon.", slot);
    }
    const amine = pick(["methylamine", "dimethylamine", "trimethylamine", "aniline"], k);
    const className = amine === "methylamine" || amine === "aniline" ? "primary amine" :
      amine === "dimethylamine" ? "secondary amine" : "tertiary amine";
    return draft(title, `${amine} is which class of amine?`, className,
      ["primary amine", "secondary amine", "tertiary amine"],
      "Amine class is set by the number of carbon groups attached to nitrogen.", slot);
  }

  if (chapter.family === "biomolecules") {
    if (family === 0) {
      const sugar = pick(["glucose", "fructose", "maltose", "sucrose", "lactose"], k);
      const property = sugar === "sucrose" ? "non-reducing disaccharide" : "reducing sugar";
      return draft(title, `Which reducing behaviour is shown by ${sugar}?`, property,
        ["reducing sugar", "non-reducing disaccharide", "polysaccharide"],
        "Sucrose has both anomeric centres tied in its glycosidic bond; the other listed sugars are reducing.", slot);
    }
    if (family === 1) {
      const molecule = pick([["proteins", "peptide"], ["DNA", "phosphodiester"], ["maltose", "glycosidic"], ["cellulose", "β(1→4) glycosidic"], ["RNA", "phosphodiester"]] as const, k);
      return draft(title, `Which linkage is characteristic of ${molecule[0]}?`, molecule[1],
        ["peptide", "glycosidic", "phosphodiester"],
        `${molecule[0]} contains ${molecule[1]} linkages in its standard structure.`, slot);
    }
    if (family === 2) {
      const vitamin = pick([["A", "night blindness"], ["B₁", "beriberi"], ["C", "scurvy"], ["D", "rickets"], ["K", "impaired blood clotting"]] as const, k);
      return draft(title, `Deficiency of vitamin ${vitamin[0]} is associated with:`, vitamin[1],
        ["night blindness", "scurvy", "osteomalacia"],
        `Vitamin ${vitamin[0]} has the stated deficiency disease/physiological effect.`, slot);
    }
    if (family === 3) {
      const condition = pick(["heating", "extreme pH", "vigorous agitation", "peptide-bond hydrolysis"], k);
      const effect = condition === "peptide-bond hydrolysis" ? "breaks peptide bonds" : "can denature protein structure";
      return draft(title, `What can ${condition} do to a globular protein?`, effect,
        ["can denature protein structure", "breaks peptide bonds", "creates a new primary sequence"],
        "Heat, extreme pH and agitation can disrupt higher-order structure; hydrolysis cleaves peptide bonds.", slot);
    }
    const base = pick([["adenine", "purine"], ["guanine", "purine"], ["cytosine", "pyrimidine"], ["thymine", "pyrimidine"], ["uracil", "pyrimidine"]] as const, k);
    return draft(title, `${base[0]} belongs to which nitrogenous-base family?`, base[1],
      ["purine", "pyrimidine", "amino acid"],
      "Adenine and guanine are purines; cytosine, thymine and uracil are pyrimidines.", slot);
  }

  if (chapter.family === "polymers") {
    if (family === 0) {
      const polymer = pick([["polyethene", "ethene"], ["PVC", "chloroethene"], ["Teflon", "tetrafluoroethene"], ["polystyrene", "styrene"], ["natural rubber", "isoprene"]] as const, k);
      return draft(title, `Which monomer forms ${polymer[0]} by addition polymerization?`, polymer[1],
        ["ethene", "chloroethene", "tetrafluoroethene"],
        `${polymer[0]} is formed from ${polymer[1]} by addition polymerization.`, slot);
    }
    if (family === 1) {
      const polymer = pick([["nylon-6,6", "condensation"], ["Bakelite", "condensation"], ["PVC", "addition"], ["Teflon", "addition"], ["polyethene", "addition"]] as const, k);
      return draft(title, `${polymer[0]} is produced mainly by which polymerization type?`, polymer[1],
        ["addition", "condensation", "copolymerization only"],
        `${polymer[0]} is a ${polymer[1]} polymer.`, slot);
    }
    if (family === 2) {
      const pair = pick([["nylon-6", "caprolactam"], ["nylon-6,6", "hexamethylenediamine and adipic acid"], ["Bakelite", "phenol and methanal"], ["Terylene", "ethylene glycol and terephthalic acid"]] as const, k);
      return draft(title, `Which starting material(s) are used to prepare ${pair[0]}?`, pair[1],
        ["caprolactam", "phenol and methanal", "ethylene glycol and terephthalic acid"],
        `${pair[0]} is formed from ${pair[1]}.`, slot);
    }
    if (family === 3) {
      const polymer = pick([["PHBV", "biodegradable copolymer"], ["nylon-6,6", "synthetic condensation polymer"], ["cellulose", "natural polysaccharide"], ["PVC", "synthetic addition polymer"]] as const, k);
      return draft(title, `Which description best fits ${polymer[0]}?`, polymer[1],
        ["biodegradable copolymer", "synthetic condensation polymer", "natural polysaccharide"],
        `${polymer[0]} is classified as a ${polymer[1]}.`, slot);
    }
    const polymer = pick(["nylon-6,6", "Bakelite", "Terylene", "PVC", "natural rubber"], k);
    const type = polymer === "nylon-6,6" || polymer === "Bakelite" || polymer === "Terylene" ? "copolymer" : "homopolymer";
    return draft(title, `By its monomer composition, ${polymer} is a:`, type,
      ["homopolymer", "copolymer", "protein"],
      "A homopolymer uses one monomer type; a copolymer contains more than one type.", slot);
  }

  if (chapter.family === "everyday") {
    if (family === 0) {
      const drug = pick([["aspirin", "analgesic and antipyretic"], ["omeprazole", "antacid/acid-reducing drug"], ["chlorpheniramine", "antihistamine"], ["penicillin", "antimicrobial"], ["diazepam", "tranquilizer"]] as const, k);
      return draft(title, `Which therapeutic category best describes ${drug[0]}?`, drug[1],
        ["analgesic and antipyretic", "antihistamine", "antimicrobial"],
        `${drug[0]} is commonly classified as a ${drug[1]}.`, slot);
    }
    if (family === 1) {
      const sweetener = pick([["saccharin", "artificial sweetener"], ["aspartame", "artificial sweetener"], ["sucralose", "artificial sweetener"], ["sodium benzoate", "preservative"], ["sorbitol", "sugar alcohol sweetener"]] as const, k);
      return draft(title, `${sweetener[0]} is used primarily as a:`, sweetener[1],
        ["artificial sweetener", "preservative", "antimicrobial drug"],
        `${sweetener[0]} is a ${sweetener[1]}.`, slot);
    }
    if (family === 2) {
      const condition = pick(["soft water", "hard water", "acidic water", "pure ethanol"], k);
      const soap = condition === "hard water" ? "forms scum with Ca²⁺/Mg²⁺" :
        condition === "soft water" ? "lathers readily" :
          condition === "acidic water" ? "fatty acids may precipitate, reducing cleansing action" : "does not dissolve well in pure ethanol";
      return draft(title, `What happens when soap is used in ${condition}?`, soap,
        ["forms scum with Ca²⁺/Mg²⁺", "lathers readily", "is unaffected by all dissolved ions"],
        "Calcium and magnesium ions form insoluble salts with soap, reducing lather.", slot);
    }
    if (family === 3) {
      const classItem = pick([["antacid", "neutralizes excess gastric acid"], ["antihistamine", "blocks histamine action"], ["analgesic", "relieves pain"], ["antimicrobial", "inhibits or kills microbes"]] as const, k);
      return draft(title, `What is the primary action of an ${classItem[0]}?`, classItem[1],
        ["neutralizes excess gastric acid", "blocks histamine action", "relieves pain"],
        `${classItem[0]} is used to ${classItem[1]}.`, slot);
    }
    const agent = pick(["soap", "detergent", "surfactant", "emulsifier"], k);
    return draft(title, `Why can ${agent} assist removal of greasy dirt?`,
      "amphiphilic molecules form aggregates that disperse oil in water",
      ["amphiphilic molecules form aggregates that disperse oil in water", "it converts oil to an ionic salt", "it raises water hardness"],
      "Surfactant molecules lower interfacial tension and can form micelles around oily material.", slot);
  }

  if (chapter.family === "practical") {
    if (family === 0) {
      const element = pick(["nitrogen", "sulphur", "chlorine", "bromine", "iodine"], k);
      const reagent = element === "nitrogen" ? "FeSO₄ followed by acidification" :
        element === "sulphur" ? "sodium nitroprusside" : "AgNO₃ after acidifying with HNO₃";
      const signal = element === "nitrogen" ? "Prussian-blue colour" :
        element === "sulphur" ? "violet colour" : "silver halide precipitate";
      return draft(title, `In Lassaigne's extract testing for ${element}, which observation is expected with ${reagent}?`,
        signal, ["Prussian-blue colour", "violet colour", "silver halide precipitate"],
        `The stated reagent gives the characteristic ${signal} in the corresponding test.`, slot);
    }
    if (family === 1) {
      const group = pick([["phenol", "violet colour with neutral FeCl₃"], ["carboxylic acid", "CO₂ effervescence with NaHCO₃"], ["aldehyde", "silver mirror with Tollens' reagent"], ["ketone", "2,4-DNP precipitate"], ["alcohol", "H₂ with sodium metal"]] as const, k);
      return draft(title, `Which observation supports the presence of ${group[0]}?`, group[1],
        ["violet colour with neutral FeCl₃", "CO₂ effervescence with NaHCO₃", "silver mirror with Tollens' reagent"],
        `${group[0]} gives the stated characteristic qualitative test.`, slot);
    }
    if (family === 2) {
      const group = pick(["aldehyde", "ketone", "phenol", "carboxylic acid"], k);
      const test = group === "aldehyde" ? "Tollens' reagent" : group === "ketone" ? "2,4-DNP reagent" :
        group === "phenol" ? "neutral FeCl₃" : "aqueous NaHCO₃";
      return draft(title, `Which reagent is a useful preliminary test for a ${group}?`, test,
        ["Tollens' reagent", "2,4-DNP reagent", "neutral FeCl₃"],
        `${test} gives a characteristic response with the stated functional group.`, slot);
    }
    if (family === 3) {
      const compound = pick(["ethanol", "phenol", "ethanal", "propanone", "ethanoic acid"], k);
      const result = compound === "ethanol" ? "yellow precipitate with I₂/NaOH" :
        compound === "phenol" ? "violet colour with neutral FeCl₃" :
          compound === "ethanal" || compound === "propanone" ? "yellow iodoform precipitate" : "CO₂ with NaHCO₃";
      return draft(title, `Which test result is expected for ${compound}?`, result,
        ["yellow precipitate with I₂/NaOH", "violet colour with neutral FeCl₃", "CO₂ with NaHCO₃"],
        `${compound} has the structural feature required for the stated qualitative response.`, slot);
    }
    const group = pick(["amino", "nitro", "hydroxyl", "carbonyl"], k);
    const method = group === "amino" ? "carbylamine test for a primary amine" :
      group === "nitro" ? "reduction followed by amine confirmation" :
        group === "hydroxyl" ? "sodium-metal test and functional-group confirmation" : "2,4-DNP derivative formation";
    return draft(title, `Which approach can support identification of an organic ${group} group?`, method,
      ["carbylamine test for a primary amine", "reduction followed by amine confirmation", "2,4-DNP derivative formation"],
      `The stated qualitative approach is used to test for ${group}-containing compounds.`, slot);
  }

  return organicCase(chapter, level, family, k, v, slot);
}

function organicCase(
  chapter: Chapter,
  level: QuestionDifficulty,
  family: number,
  k: number,
  v: number,
  slot: number,
): McqDraft {
  const title = chapter.title;
  if (chapter.family === "halo") return draft(title, `An alkyl halide is treated with reagent set ${v}. Which product class follows?`,
    "substitution product", ["substitution product", "addition polymer", "carboxylate salt"],
    "Nucleophilic substitution replaces the leaving halide with the attacking nucleophile.", slot);
  if (chapter.family === "alcohol") return draft(title, `For phenol sample ${v}, which feature stabilizes its conjugate base?`,
    "resonance delocalization", ["inductive donation only", "resonance delocalization", "loss of aromaticity"],
    "The phenoxide negative charge is delocalized over the aromatic ring.", slot);
  if (chapter.family === "carbonyl") return draft(title, `Carbonyl reaction case ${v}: which reagent forms an oxime?`,
    "NH₂OH", ["NH₂OH", "HCN", "NaHSO₃"],
    "Hydroxylamine condenses with aldehydes and ketones to form oximes.", slot);
  if (chapter.family === "amines") return draft(title, `For amine case ${v}, which species is formed by diazotization of a primary arylamine at 0–5 °C?`,
    "arenediazonium salt", ["arenediazonium salt", "nitroarene", "aryl amide"],
    "Primary aromatic amines form diazonium salts with nitrous acid at 0–5 °C.", slot);
  return draft(title, `${level} organic chemistry case ${v}: which choice is a correct general principle?`,
    "structure and reagent conditions determine the product", ["structure and reagent conditions determine the product", "all reactions are irreversible", "functional groups never affect reactivity"],
    "Organic reaction outcomes depend on molecular structure and reaction conditions.", slot);
}

function advancedInorganicCase(chapter: Chapter, level: QuestionDifficulty, family: number, k: number, v: number, slot: number): McqDraft {
  if (chapter.family === "pblock11") {
    const item = pick([
      ["BF₃", "trigonal planar"], ["B₂H₆", "electron deficient"], ["CO₂", "linear"], ["SiO₂", "giant covalent"],
      ["AlCl₃", "Lewis acid"], ["borax", "borate mineral"], ["H₃BO₃", "weak Lewis acid"], ["SiCl₄", "covalent molecular"],
    ] as const, k + family * 3);
    return draft(chapter.title, `Which property is characteristic of ${item[0]}?`, item[1],
      ["trigonal planar", "electron deficient", "giant covalent"],
      `${item[0]} has the stated structure or chemical behaviour.`, slot);
  }
  const item = pick([
    ["NH₃", "basic"], ["HNO₃", "strong oxoacid"], ["PCl₅", "trigonal bipyramidal"], ["SO₂", "bent"],
    ["SF₆", "octahedral"], ["Cl₂", "diatomic"], ["XeF₂", "linear"], ["XeO₄", "tetrahedral"],
  ] as const, k + family * 2);
  return draft(chapter.title, `Which description fits ${item[0]}?`, item[1],
    ["basic", "strong oxoacid", "octahedral"],
    `${item[0]} has the stated molecular geometry or chemical character.`, slot);
}

function makeChapterQuestion(chapter: Chapter, level: QuestionDifficulty, index: number): McqDraft {
  const family = Math.floor(index / 10);
  const k = index % 10;
  const v = levelNumber(level) * 10 + k + 1;
  const slot = index % 4;
  const generated = chapter.family === "pblock11" || chapter.family === "pblock12"
    ? advancedInorganicCase(chapter, level, family, k, v, slot)
    : caseFor(chapter, level, index);
  if (chapter.family === "pblock11" || chapter.family === "pblock12") {
    return { ...generated, text: `${generated.text} [${chapter.slug}-${level[0]}${String(index + 1).padStart(2, "0")}]` };
  }
  return { ...generated, text: `${generated.text} [${chapter.slug}-${level[0]}${String(index + 1).padStart(2, "0")}]` };
}

function buildChapter(chapter: Chapter): QuestionBankItem[] {
  return levels.flatMap((level) =>
    buildMcqGroup(
      `jee-advanced-chem-gap-${chapter.slug}-${level.toLowerCase()}`,
      "JEE_ADVANCED",
      chapter.academicClass,
      "Chemistry",
      level,
      Array.from({ length: 50 }, (_, index) => makeChapterQuestion(chapter, level, index)),
    ),
  );
}

export const jeeAdvancedChemistryGapsBank: QuestionBankItem[] = chapters.flatMap(buildChapter);
