import { buildMcqGroup, type McqDraft } from "./helpers.js";
import { questionBank as chemistryBank } from "./chemistry.js";
import { jeeMissingChemistryBank } from "./jeeMissingChemistry.js";
import { jeeMainChemistryGapsBank } from "./jeeMainChemistryGaps.js";
import { mhtCetChemistryBank } from "./mhtCetChemistry.js";
import { mhtCetChapterGaps } from "./mhtCetChapterGaps.js";
import { neetChemistryBank } from "./neetChemistry.js";
import { neetChapterGapsBank } from "./neetChapterGaps.js";
import { neetPracticalGapsBank } from "./neetPracticalGaps.js";
import type { AcademicClass, QuestionBankItem, QuestionDifficulty } from "./types.js";

type Level = QuestionDifficulty;
type Case = { prompt: string; answer: string; wrong: [string, string, string]; explanation: string };
type ChapterSpec = {
  chapter: string;
  academicClass: AcademicClass;
  slug: string;
  makeCase: (level: Level, index: number) => Case;
};

const levels: readonly Level[] = ["BASIC", "MODERATE", "HARD"];
const levelIndex = (level: Level) => levels.indexOf(level);
const fmt = (n: number, digits = 4) => Number(n.toPrecision(digits)).toString();
const pick = <T>(values: readonly T[], index: number) => values[index % values.length];

function answerAtSlot(item: Case, slot: number): McqDraft {
  const options = [...item.wrong];
  options.splice(slot, 0, item.answer);
  return {
    chapter: "",
    text: item.prompt,
    options: options as [string, string, string, string],
    answer: (["A", "B", "C", "D"] as const)[slot],
    explanation: item.explanation,
  };
}

function numeric(
  prompt: string,
  answer: number,
  wrong: number[],
  explanation: string,
  digits = 4,
): Case {
  const correct = fmt(answer, digits);
  const choices = [...new Set(wrong.map((value) => fmt(value, digits)).filter((value) => value !== correct))];
  let step = 1;
  while (choices.length < 3) {
    const candidate = fmt(answer + step * (step % 2 ? -1 : 1), digits);
    if (candidate !== correct && !choices.includes(candidate)) choices.push(candidate);
    step += 1;
  }
  return { prompt, answer: correct, wrong: choices.slice(0, 3) as [string, string, string], explanation };
}

function concept(
  prompt: string,
  answer: string,
  wrong: [string, string, string],
  explanation: string,
): Case {
  return { prompt, answer, wrong, explanation };
}

const reactions = [
  ["N₂(g) + 3H₂(g) ⇌ 2NH₃(g)", "NH₃"],
  ["2SO₂(g) + O₂(g) ⇌ 2SO₃(g)", "SO₃"],
  ["H₂(g) + I₂(g) ⇌ 2HI(g)", "HI"],
  ["PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)", "PCl₃ and Cl₂"],
  ["2NO₂(g) ⇌ N₂O₄(g)", "N₂O₄"],
  ["CO(g) + H₂O(g) ⇌ CO₂(g) + H₂(g)", "CO₂ and H₂"],
  ["2H₂S(g) ⇌ 2H₂(g) + S₂(g)", "H₂ and S₂"],
  ["2HBr(g) ⇌ H₂(g) + Br₂(g)", "H₂ and Br₂"],
  ["C(s) + CO₂(g) ⇌ 2CO(g)", "CO"],
  ["2NH₃(g) ⇌ N₂(g) + 3H₂(g)", "N₂ and H₂"],
  ["CH₄(g) + H₂O(g) ⇌ CO(g) + 3H₂(g)", "CO and H₂"],
  ["2CO(g) + O₂(g) ⇌ 2CO₂(g)", "CO₂"],
  ["N₂O₄(g) ⇌ 2NO₂(g)", "NO₂"],
  ["2SO₃(g) ⇌ 2SO₂(g) + O₂(g)", "SO₂ and O₂"],
  ["CaCO₃(s) ⇌ CaO(s) + CO₂(g)", "CO₂"],
] as const;

const eqDirectionPairs = [
  ["Q < K", "forward", "reverse", "at equilibrium"],
  ["Q > K", "reverse", "forward", "at equilibrium"],
  ["Q = K", "at equilibrium", "forward", "reverse"],
] as const;

function chemicalEquilibrium(level: Level, index: number): Case {
  const tier = levelIndex(level);
  const family = index % 10;
  const variant = Math.floor(index / 10);
  const serial = tier * 5 + variant + 1;
  if (family === 0) {
    const [reaction, product] = reactions[(serial - 1) % reactions.length]!;
    return concept(
      `For ${reaction}, which species appears in the numerator of Kc?`,
      product,
      ["the reactants only", "the catalyst only", "the pure solids only"],
      "Products enter the numerator; pure solids and liquids are omitted from the equilibrium expression.",
    );
  }
  if (family === 1) {
    const deltaN = [-2, -1, 0, 1, 2][(serial - 1) % 5]!;
    const kc = serial + 1;
    const rt = 2;
    const kp = kc * rt ** deltaN;
    return numeric(
      `For a gas reaction with Δn(g)=${deltaN}, Kc=${kc} and RT=2 in consistent units, find Kp.`,
      kp,
      [kc, kc * rt, kc / rt, kc * rt ** (deltaN + 1)],
      "Kp = Kc(RT)^Δn(g), where Δn(g) is gaseous product moles minus gaseous reactant moles.",
    );
  }
  if (family === 2) {
    const k = serial + 2;
    const multiplier = [2, 3, 4, 2, 5][variant]!;
    const scaled = k ** multiplier;
    return numeric(
      `A reaction has Kc=${k}. If every coefficient is multiplied by ${multiplier}, what is the new Kc?`,
      scaled,
      [k / multiplier, k * multiplier, 1 / scaled, k ** (multiplier - 1)],
      "Multiplying all balanced-equation coefficients by n raises the equilibrium constant to the nth power.",
    );
  }
  if (family === 3) {
    const [relation, correct, wrongA, wrongB] = eqDirectionPairs[(serial - 1) % 3]!;
    const k = 2 + serial;
    const q = relation === "Q < K" ? k / 2 : relation === "Q > K" ? k * 2 : k;
    return concept(
      `At a fixed temperature, a system has Kc=${k} and Qc=${fmt(q)}. Which statement describes its net change?`,
      correct,
      [wrongA, wrongB, "the reaction constant must change"],
      `${relation}: the system proceeds ${correct === "at equilibrium" ? "neither way overall" : `in the ${correct} direction`} until Q reaches K.`,
    );
  }
  if (family === 4) {
    const a = serial + 2;
    const b = serial + 1;
    const k = b / a;
    return numeric(
      `For A(g) ⇌ B(g), equilibrium concentrations are [A]=${a} mol L⁻¹ and [B]=${b} mol L⁻¹. Find Kc.`,
      k,
      [a / b, a + b, a - b],
      "For A ⇌ B, Kc = [B]/[A] using equilibrium concentrations.",
    );
  }
  if (family === 5) {
    const [reaction] = reactions[(serial + 3) % reactions.length]!;
    const q = serial / 10;
    const k = q * (serial % 2 ? 2 : 0.5);
    const [relation, direction] = k > q ? ["Q < K", "forward"] : k < q ? ["Q > K", "reverse"] : ["Q = K", "at equilibrium"];
    const directions = ["forward", "reverse", "at equilibrium", "the equilibrium constant changes"];
    return concept(
      `For ${reaction}, a measured reaction quotient is Qc=${fmt(q)} and Kc=${fmt(k)}. What is the spontaneous net direction?`,
      direction,
      directions.filter((choice) => choice !== direction).slice(0, 3)
        .map((choice) => choice === "at equilibrium" ? "no net change" : choice) as [string, string, string],
      `${relation}; comparison of Q with K determines the direction of net change.`,
    );
  }
  if (family === 6) {
    const endothermic = serial % 2 === 0;
    const [reaction] = reactions[(serial + 6) % reactions.length]!;
    const expected = endothermic ? "shifts it toward products" : "shifts it toward reactants";
    return concept(
      `For the ${endothermic ? "endothermic" : "exothermic"} forward reaction ${reaction}, what does heating do to the equilibrium position?`,
      expected,
      ["shifts it toward products", "shifts it toward reactants", "does not affect its position", "changes Kc but not the position"]
        .filter((choice) => choice !== expected)
        .slice(0, 3) as [string, string, string],
      "Heating favours the endothermic direction; the equilibrium constant also changes with temperature.",
    );
  }
  if (family === 7) {
    const pressureCases = [
      ["N₂(g) + 3H₂(g) ⇌ 2NH₃(g)", "toward products"],
      ["2SO₂(g) + O₂(g) ⇌ 2SO₃(g)", "toward products"],
      ["PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)", "toward reactants"],
      ["2NO₂(g) ⇌ N₂O₄(g)", "toward products"],
      ["CH₄(g) + H₂O(g) ⇌ CO(g) + 3H₂(g)", "toward reactants"],
      ["2H₂S(g) ⇌ 2H₂(g) + S₂(g)", "toward reactants"],
      ["H₂(g) + I₂(g) ⇌ 2HI(g)", "no shift"],
      ["CO(g) + H₂O(g) ⇌ CO₂(g) + H₂(g)", "no shift"],
      ["2HBr(g) ⇌ H₂(g) + Br₂(g)", "no shift"],
      ["C(s) + CO₂(g) ⇌ 2CO(g)", "toward reactants"],
      ["2CO(g) + O₂(g) ⇌ 2CO₂(g)", "toward products"],
      ["N₂O₄(g) ⇌ 2NO₂(g)", "toward reactants"],
      ["2SO₃(g) ⇌ 2SO₂(g) + O₂(g)", "toward reactants"],
      ["CaCO₃(s) ⇌ CaO(s) + CO₂(g)", "toward reactants"],
      ["2NH₃(g) ⇌ N₂(g) + 3H₂(g)", "toward reactants"],
    ] as const;
    const [reaction, expected] = pressureCases[serial - 1]!;
    return concept(
      `At constant temperature, which way does increasing pressure shift ${reaction}?`,
      expected,
      [
        "toward the side with more gas moles",
        expected === "no shift" ? "toward reactants" : "no shift",
        "toward the side containing a pure solid",
      ],
      "A pressure increase favours the side with fewer gaseous moles; if the counts are equal, there is no shift.",
    );
  }
  if (family === 8) {
    const pressure = serial % 2 === 0;
    const catalyst = serial % 3 === 0;
    const [reaction] = reactions[serial - 1]!;
    return concept(
      catalyst
        ? `A catalyst is added to the equilibrium mixture ${reaction}. What happens to its composition?`
        : `An inert gas is added to ${reaction} at constant ${pressure ? "pressure" : "volume"}. Which statement is correct?`,
      catalyst
        ? "the composition is unchanged; equilibrium is reached faster"
        : pressure ? "the volume increases and the equilibrium can shift toward more gas moles" : "the equilibrium composition is unchanged",
      [
        "the equilibrium constant necessarily doubles",
        pressure ? "the volume decreases at constant pressure" : "the equilibrium shifts toward products in every reaction",
        "a catalyst changes the equilibrium constant",
      ],
      catalyst
        ? "A catalyst changes forward and reverse rates equally and does not alter K or the equilibrium composition."
        : pressure
          ? "At constant pressure, adding inert gas expands the system and can favour the side with more gas moles."
          : "At constant volume, inert-gas addition changes total pressure but not reacting-species partial pressures.",
    );
  }
  const heterogeneous = [
    ["CaCO₃(s) ⇌ CaO(s) + CO₂(g)", "the pure-solid concentrations"],
    ["NH₄HS(s) ⇌ NH₃(g) + H₂S(g)", "the pure-solid concentration"],
    ["C(s) + CO₂(g) ⇌ 2CO(g)", "the activity of solid carbon"],
    ["MgCO₃(s) ⇌ MgO(s) + CO₂(g)", "the pure-solid concentrations"],
    ["2NaHCO₃(s) ⇌ Na₂CO₃(s) + CO₂(g) + H₂O(g)", "the pure-solid concentrations"],
    ["FeO(s) + CO(g) ⇌ Fe(s) + CO₂(g)", "the activities of pure FeO and Fe"],
    ["AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)", "the activity of solid AgCl"],
    ["PbI₂(s) ⇌ Pb²⁺(aq) + 2I⁻(aq)", "the activity of solid PbI₂"],
    ["ZnCO₃(s) ⇌ ZnO(s) + CO₂(g)", "the pure-solid concentrations"],
    ["C(s) + H₂O(g) ⇌ CO(g) + H₂(g)", "the activity of solid carbon"],
    ["BaSO₄(s) ⇌ Ba²⁺(aq) + SO₄²⁻(aq)", "the activity of solid BaSO₄"],
    ["CaF₂(s) ⇌ Ca²⁺(aq) + 2F⁻(aq)", "the activity of solid CaF₂"],
    ["FeCO₃(s) ⇌ FeO(s) + CO₂(g)", "the pure-solid concentrations"],
    ["CuO(s) + H₂(g) ⇌ Cu(s) + H₂O(g)", "the activities of pure CuO and Cu"],
    ["2HgO(s) ⇌ 2Hg(l) + O₂(g)", "the activities of pure HgO and liquid Hg"],
  ] as const;
  const [reaction, answer] = heterogeneous[serial - 1]!;
  return concept(
    `For the heterogeneous equilibrium ${reaction}, which activity is omitted from Kc?`,
    answer,
    ["the concentration of every gas", "the concentration of every dissolved ion", "the concentration of every product"],
    "The activity of a pure solid or pure liquid is constant and is not included in the equilibrium expression.",
  );
}

const strongAcids = ["HCl", "HNO₃", "HBr", "HI", "HClO₄", "H₂SO₄ (first ionisation)"] as const;
const saltNature = [
  ["NH₄Cl", "acidic", "basic", "neutral"],
  ["CH₃COONa", "basic", "acidic", "neutral"],
  ["NaCl", "neutral", "acidic", "basic"],
  ["KNO₃", "neutral", "basic", "acidic"],
  ["NH₄NO₃", "acidic", "neutral", "basic"],
  ["Na₂CO₃", "basic", "acidic", "neutral"],
  ["KCl", "neutral", "acidic", "basic"],
  ["CH₃COOK", "basic", "neutral", "acidic"],
  ["AlCl₃", "acidic", "neutral", "basic"],
  ["NaCN", "basic", "acidic", "neutral"],
  ["NH₄Br", "acidic", "basic", "neutral"],
  ["Na₂SO₄", "approximately neutral", "strongly acidic", "strongly basic"],
  ["KNO₂", "basic", "acidic", "neutral"],
  ["LiCl", "neutral", "basic", "acidic"],
  ["NaHCO₃", "slightly basic", "strongly acidic", "strongly neutral"],
] as const;

function ionicEquilibrium(level: Level, index: number): Case {
  const family = index % 10;
  const variant = Math.floor(index / 10);
  const serial = levelIndex(level) * 5 + variant + 1;
  if (family === 0) {
    const exponent = 1 + ((serial - 1) % 6);
    const acid = pick(strongAcids, Math.floor((serial - 1) / 6));
    return numeric(
      `Assuming complete first ionisation, what is the pH of ${fmt(10 ** -exponent)} M ${acid} at 25 °C?`,
      exponent,
      [exponent - 1, exponent + 1, 14 - exponent],
      `For this strong monoprotic acid, [H₃O⁺]=${fmt(10 ** -exponent)} M and pH=−log[H₃O⁺].`,
    );
  }
  if (family === 1) {
    const exponent = 1 + ((serial + 1) % 6);
    const cation = pick(["NaOH", "KOH", "LiOH", "Ba(OH)₂", "Ca(OH)₂"] as const, serial - 1);
    const hydroxidePower = cation.includes("(OH)₂") ? 10 ** -exponent * 2 : 10 ** -exponent;
    const poh = -Math.log10(hydroxidePower);
    return numeric(
      `A fully dissociated ${cation} solution gives [OH⁻]=${fmt(hydroxidePower)} M. Find its pOH.`,
      poh,
      [poh + 1, poh - 1, 14 - poh],
      "pOH = −log[OH⁻].",
    );
  }
  if (family === 2) {
    const kaPower = 5 + ((serial - 1) % 5);
    const cPower = 1 + (serial % 3);
    const h = Math.sqrt(10 ** -kaPower * 10 ** -cPower);
    return numeric(
      `For a weak monoprotic acid, Ka=10⁻${kaPower} and C=10⁻${cPower} M. Using the small-ionisation approximation, estimate pH.`,
      -Math.log10(h),
      [-Math.log10(h) + 1, -Math.log10(h) - 1, kaPower + cPower],
      "[H⁺] ≈ √(KaC); pH = −log[H⁺].",
    );
  }
  if (family === 3) {
    const pka = 3 + Math.floor((serial - 1) / 5);
    const ratio = [0.1, 0.5, 1, 2, 10][variant]!;
    const value = pka + Math.log10(ratio);
    return numeric(
      `A buffer has pKa=${pka} and [conjugate base]/[acid]=${ratio}. Find its pH.`,
      value,
      [pka - Math.log10(ratio), pka + 1, pka - 1],
      "Henderson–Hasselbalch: pH = pKa + log([base]/[acid]).",
    );
  }
  if (family === 4) {
    const pKsp = 8 + serial;
    const s = 10 ** (-pKsp / 2);
    return numeric(
      `A sparingly soluble 1:1 salt AB has Ksp=10⁻${pKsp}. Find its molar solubility in pure water.`,
      s,
      [10 ** -pKsp, 2 * s, s / 2],
      "For AB(s) ⇌ A⁺ + B⁻, Ksp=s².",
      3,
    );
  }
  if (family === 5) {
    const pKsp = 9 + serial;
    const s = (10 ** -pKsp / 4) ** (1 / 3);
    return numeric(
      `For M(OH)₂(s) ⇌ M²⁺ + 2OH⁻ with Ksp=10⁻${pKsp}, calculate s in mol L⁻¹.`,
      s,
      [s * 2, Math.sqrt(10 ** -pKsp), s / 2],
      "The ion concentrations are s and 2s, so Ksp=s(2s)²=4s³.",
      3,
    );
  }
  if (family === 6) {
    const [salt, answer, wrong1, wrong2] = saltNature[(serial - 1) % saltNature.length]!;
    const wrong = [...new Set([wrong1, wrong2, "acidic", "basic", "neutral", "strongly acidic", "strongly basic"].filter((choice) => choice !== answer))].slice(0, 3) as [string, string, string];
    return concept(
      `At 25 °C, what is the expected nature of an aqueous ${salt} solution?`,
      answer,
      wrong,
      `${salt} contains ions whose conjugate acid/base strengths determine the solution pH.`,
    );
  }
  if (family === 7) {
    const pka = 2.5 + serial * 0.3;
    return numeric(
      `At 25 °C a conjugate acid has pKa=${pka}. What is the pKb of its conjugate base?`,
      14 - pka,
      [pka, 14 + pka, 7 - pka],
      "For a conjugate acid–base pair at 25 °C, pKa + pKb = 14.",
    );
  }
  if (family === 8) {
    const salts = [
      "AgCl", "BaSO₄", "CaF₂", "PbI₂", "Mg(OH)₂", "CaCO₃", "AgBr", "SrSO₄",
      "PbSO₄", "Ca(OH)₂", "MgF₂", "ZnS", "Fe(OH)₃", "CuS", "BaCO₃",
    ] as const;
    const salt = pick(salts, serial - 1);
    return concept(
      `A solution is already saturated with ${salt}. What generally happens to its solubility when a soluble salt supplying a common ion is added?`,
      "it decreases",
      ["it increases without limit", "it remains exactly unchanged in every case", "its Ksp increases"],
      "The common-ion effect shifts dissolution toward the solid; Ksp itself is fixed at a given temperature.",
    );
  }
  const indicators = [
    ["methyl orange for a strong-acid/strong-base titration", "acidic range", "basic range", "neutral range only"],
    ["phenolphthalein for a weak-acid/strong-base titration", "basic range", "strongly acidic range", "all pH values equally"],
    ["bromothymol blue near a neutral equivalence point", "near-neutral range", "only below pH 2", "only above pH 12"],
    ["methyl red for an acidic transition", "acidic transition range", "only strongly basic solutions", "only pH 7"],
    ["phenolphthalein colour change", "colourless in acid and pink in base", "pink in acid and colourless in base", "blue in acid and yellow in base"],
    ["bromocresol green", "an acidic endpoint range", "only a strongly basic endpoint", "a redox endpoint"],
    ["thymol blue (first transition)", "a strongly acidic range", "only a neutral endpoint", "only a strongly basic range"],
    ["thymol blue (second transition)", "a strongly basic range", "only a strongly acidic endpoint", "a metal-ion flame test"],
    ["cresol red", "a transition in its stated pH range", "a fixed pH of exactly 7 in every titration", "a sulfate precipitation test"],
    ["litmus", "a broad acid/base indication, not a sharp endpoint for every titration", "a sharp endpoint for every weak-acid/weak-base titration", "a redox indicator"],
    ["phenolphthalein", "colourless in acid and pink in base", "pink in acid and colourless in base", "blue in acid and yellow in base"],
    ["methyl orange", "red in acidic solution and yellow in alkaline solution", "yellow in acid and blue in base", "colourless in all solutions"],
    ["bromothymol blue", "yellow in acid and blue in base", "blue in acid and red in base", "pink in acid and colourless in base"],
    ["bromophenol blue colour change", "yellow in acid and blue-violet at higher pH", "colourless in acid and pink in base", "blue at every pH"],
    ["starch", "forms a deep-blue complex with iodine", "turns pink in every acid", "precipitates chloride"],
  ] as const;
  const [indicator, answer, wrong1, wrong2] = indicators[(serial - 1) % indicators.length]!;
  return concept(
    `For ${indicator}, which transition or endpoint statement is correct?`,
    answer,
    [wrong1, wrong2, "a redox titration with no colour change"],
    "Choose an indicator whose colour-transition interval overlaps the steep pH change near the equivalence point.",
  );
}

const oxidationCases = [
  ["Mn", "KMnO₄", 7], ["Cr", "K₂Cr₂O₇", 6], ["S", "H₂SO₄", 6],
  ["N", "NH₄⁺", -3], ["O", "H₂O₂", -1], ["O", "OF₂", 2],
  ["C", "CO₂", 4], ["C", "CH₄", -4], ["Cl", "ClO₃⁻", 5],
  ["P", "H₃PO₄", 5], ["S", "S₂O₃²⁻ (average)", 2], ["Fe", "Fe₃O₄ (average)", 8 / 3],
  ["N", "NO₂⁻", 3], ["I", "IO₃⁻", 5], ["O", "KO₂ (average)", -0.5],
] as const;
const oxidantCases = [
  ["Zn + CuSO₄ → ZnSO₄ + Cu", "Cu²⁺", "Zn", "SO₄²⁻"],
  ["Fe₂O₃ + 3CO → 2Fe + 3CO₂", "Fe₂O₃", "CO", "Fe"],
  ["2FeCl₂ + Cl₂ → 2FeCl₃", "Cl₂", "FeCl₂", "FeCl₃"],
  ["2I⁻ + Br₂ → I₂ + 2Br⁻", "Br₂", "I⁻", "Br⁻"],
  ["2H₂S + SO₂ → 3S + 2H₂O", "SO₂", "H₂S", "S"],
  ["2Cu⁺ → Cu²⁺ + Cu", "Cu⁺", "Cu²⁺", "Cu"],
  ["2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O", "MnO₄⁻", "C₂O₄²⁻", "Mn²⁺"],
  ["Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O", "Cl₂", "Cl₂", "ClO⁻"],
  ["2Al + 3Cu²⁺ → 2Al³⁺ + 3Cu", "Cu²⁺", "Al", "Cu"],
  ["H₂ + CuO → Cu + H₂O", "CuO", "H₂", "Cu"],
  ["2Fe³⁺ + Sn²⁺ → 2Fe²⁺ + Sn⁴⁺", "Fe³⁺", "Sn²⁺", "Fe²⁺"],
  ["2Na + Cl₂ → 2NaCl", "Cl₂", "Na", "NaCl"],
  ["2Cr³⁺ + 3H₂O₂ + 10OH⁻ → 2CrO₄²⁻ + 8H₂O", "Cr³⁺", "H₂O₂", "CrO₄²⁻"],
  ["2NO₂⁻ + O₂ → 2NO₃⁻", "O₂", "NO₂⁻", "NO₃⁻"],
  ["2H₂O₂ → 2H₂O + O₂", "H₂O₂", "H₂O₂", "O₂"],
] as const;
const disproportionationCases = [
  ["Cl₂", true], ["H₂O₂", true], ["NO₂⁻", true], ["P₄", true], ["Cu⁺", true],
  ["Br₂", true], ["I₂", true], ["HNO₂", true], ["ClO⁻", true], ["MnO₄²⁻", true],
  ["Na⁺", false], ["K⁺", false], ["Ca²⁺", false], ["Zn²⁺", false], ["Ar", false],
] as const;
const nFactorCases = [
  ["Fe²⁺ → Fe³⁺", 1, 1], ["Cu → Cu²⁺", 2, 2], ["Al → Al³⁺", 3, 3],
  ["MnO₄⁻ → Mn²⁺ (acidic medium)", 5, 5], ["Cr₂O₇²⁻ → 2Cr³⁺ (acidic medium)", 6, 6],
  ["I₂ → 2I⁻", 2, 2], ["Cl₂ → 2Cl⁻", 2, 2], ["Sn²⁺ → Sn⁴⁺", 2, 2],
  ["O₂ → 2H₂O (acidic medium)", 4, 4], ["C₂O₄²⁻ → 2CO₂", 2, 2],
  ["SO₃²⁻ → SO₄²⁻", 2, 2], ["NO₂⁻ → NO₃⁻", 2, 2],
  ["2Fe³⁺ → 2Fe²⁺", 2, 1], ["2H₂O₂ → O₂ + 2H₂O", 2, 1],
  ["2S₂O₃²⁻ → S₄O₆²⁻", 2, 1],
] as const;

function redox(level: Level, index: number): Case {
  const family = index % 10;
  const variant = Math.floor(index / 10);
  const serial = levelIndex(level) * 5 + variant;
  if (family === 0) {
    const [element, formula, oxidation] = oxidationCases[(serial + variant * 2) % oxidationCases.length]!;
    return numeric(
      `For the species ${formula}, calculate the oxidation number of ${element}.`,
      oxidation,
      [oxidation + 1, oxidation - 1, oxidation + 2],
      "Apply oxidation-number rules and set their algebraic sum equal to the species charge.",
      3,
    );
  }
  if (family === 1 || family === 2) {
    const [reaction, oxidant, reductant, product] = oxidantCases[(serial + family * 3) % oxidantCases.length]!;
    const answer = family === 1 ? oxidant : reductant;
    const wrong = [...new Set([family === 1 ? reductant : oxidant, product, "the unchanged spectator ion", "water as the solvent", "a catalyst that is not present"].filter((choice) => choice !== answer))].slice(0, 3) as [string, string, string];
    return concept(
      `In ${reaction}, which reactant acts as the ${family === 1 ? "oxidising agent" : "reducing agent"}?`,
      answer,
      wrong,
      family === 1
        ? "The oxidising agent accepts electrons and is itself reduced."
        : "The reducing agent donates electrons and is itself oxidised.",
    );
  }
  if (family === 3) {
    const [species, canDisproportionate] = disproportionationCases[serial]!;
    return concept(
      `In a suitable reaction, can ${species} undergo disproportionation (the same element is oxidised and reduced)?`,
      canDisproportionate ? "yes, under suitable conditions" : "no, not as a standard disproportionation example",
      [
        canDisproportionate ? "no, because disproportionation is impossible" : "yes, under suitable conditions",
        "yes, but only if it is a catalyst",
        "only its oxidation state can increase",
      ],
      "Disproportionation requires one element in a species to form products at both higher and lower oxidation states.",
    );
  }
  if (family === 4) {
    const [reaction, electrons] = nFactorCases[serial]!;
    return numeric(
      `For the half-reaction ${reaction}, how many electrons are transferred per reaction as written?`,
      electrons,
      [electrons + 1, Math.max(0, electrons - 1), electrons * 2],
      "The electron count equals the change in oxidation number multiplied by the number of atoms undergoing that change.",
      2,
    );
  }
  if (family === 5) {
    const [equation, , nFactor] = nFactorCases[serial]!;
    return concept(
      `For the stated half-reaction ${equation}, what is the n-factor per formula unit?`,
      String(nFactor),
      [String(nFactor + 1), String(nFactor === 1 ? 0 : nFactor - 1), String(2 * nFactor + 1)],
      "The redox n-factor is the total number of electrons transferred per formula unit in the balanced half-reaction.",
    );
  }
  if (family === 6) {
    const [reaction] = oxidantCases[(serial + 5) % oxidantCases.length]!;
    return concept(
      `Which fundamental change identifies the oxidation half of ${reaction}?`,
      "an increase in oxidation number with electron loss",
      ["a decrease in oxidation number with electron loss", "gain of electrons with increasing oxidation number", "no electron transfer or oxidation-number change"],
      "Oxidation is loss of electrons and corresponds to an increase in oxidation number.",
    );
  }
  if (family === 7) {
    const medium = serial % 2 === 0 ? "acidic" : "basic";
    const incomplete = [
      "MnO₄⁻ → Mn²⁺", "Cr₂O₇²⁻ → Cr³⁺", "ClO⁻ → Cl⁻", "MnO₄⁻ → MnO₂",
      "NO₃⁻ → NO", "BrO₃⁻ → Br⁻", "ClO₃⁻ → Cl⁻", "NO₃⁻ → NH₄⁺",
      "IO₃⁻ → I₂", "CrO₄²⁻ → Cr³⁺", "NO₂⁻ → NO", "H₂O₂ → H₂O",
      "IO₃⁻ → I⁻", "O₂ → H₂O", "ClO₄⁻ → Cl⁻",
    ][serial]!;
    return concept(
      `When balancing ${incomplete} in ${medium} solution, which species is used to balance hydrogen after oxygen is balanced?`,
      medium === "acidic" ? "H⁺" : "H₂O, followed by OH⁻ as needed",
      ["H₂ gas", "O₂ gas", "electrons before balancing oxygen"],
      "In acid use H⁺; in base balance with water and then neutralise H⁺ using OH⁻.",
    );
  }
  if (family === 8) {
    const [element, formula, oxidation] = oxidationCases[(serial + 4) % oxidationCases.length]!;
    return concept(
      `Which rule is essential when checking the oxidation number of ${element} in ${formula}?`,
      `the algebraic sum must match the species charge (${fmt(oxidation)} for ${element})`,
      ["every element must have oxidation number zero", "oxygen is always −2 without exception", "hydrogen is always −1"],
      "The sum of oxidation numbers equals the net charge; peroxide, superoxide and OF₂ are useful exceptions to simple defaults.",
    );
  }
  const reaction = [
    "Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O", "2H₂O₂ → 2H₂O + O₂", "2Cu⁺ → Cu²⁺ + Cu",
    "2NO₂⁻ → NO₃⁻ + NO", "3ClO⁻ → 2Cl⁻ + ClO₃⁻", "P₄ + 3OH⁻ + 3H₂O → PH₃ + 3H₂PO₂⁻",
    "3Br₂ + 6OH⁻ → 5Br⁻ + BrO₃⁻ + 3H₂O", "3I₂ + 6OH⁻ → 5I⁻ + IO₃⁻ + 3H₂O",
    "3HNO₂ → HNO₃ + 2NO + H₂O", "3OCl⁻ → 2Cl⁻ + ClO₃⁻",
    "3MnO₄²⁻ + 2H₂O → 2MnO₄⁻ + MnO₂ + 4OH⁻", "2NO₂ + H₂O → HNO₂ + HNO₃",
    "S₂O₃²⁻ + 2H⁺ → S + SO₂ + H₂O", "3ClO₂⁻ → 2ClO₃⁻ + Cl⁻",
    "2ClO₂ + 2OH⁻ → ClO₂⁻ + ClO₃⁻ + H₂O",
  ][serial]!;
  return concept(
    `Which description applies to ${reaction}?`,
    "one reactant element undergoes both oxidation and reduction",
    ["only oxidation occurs", "only reduction occurs", "no oxidation-state change occurs"],
    "A disproportionation reaction forms products in which the same element has higher and lower oxidation states.",
  );
}

const periodicOrders = [
  ["Li, Na, K", "K > Na > Li", "Li > Na > K", "Na > Li > K"],
  ["F, Cl, Br", "Br > Cl > F", "F > Cl > Br", "Cl > F > Br"],
  ["Na, Mg, Al", "Na > Mg > Al (general atomic-size trend)", "Al > Mg > Na", "Mg > Na > Al"],
  ["C, N, O", "C > N > O (general atomic-size trend)", "O > N > C", "N > C > O"],
  ["Be, Mg, Ca", "Ca > Mg > Be", "Be > Mg > Ca", "Mg > Be > Ca"],
  ["P, S, Cl", "P > S > Cl (general atomic-size trend)", "Cl > S > P", "S > P > Cl"],
  ["K, Ca, Ga", "K > Ca > Ga (general atomic-size trend)", "Ga > Ca > K", "Ca > K > Ga"],
  ["O, S, Se", "Se > S > O", "O > S > Se", "S > O > Se"],
  ["B, Al, Ga", "Al > Ga > B (approximate covalent-size trend)", "B > Ga > Al", "Ga > Al > B"],
  ["Rb, Sr, Cs", "Cs > Rb > Sr", "Sr > Rb > Cs", "Rb > Cs > Sr"],
  ["Si, P, S", "Si > P > S", "S > P > Si", "P > Si > S"],
  ["Cl, Br, I", "I > Br > Cl", "Cl > Br > I", "Br > Cl > I"],
  ["Na, K, Rb", "Rb > K > Na", "Na > K > Rb", "K > Na > Rb"],
  ["Mg, Ca, Sr", "Sr > Ca > Mg", "Mg > Ca > Sr", "Ca > Mg > Sr"],
  ["Al, Si, P", "Al > Si > P", "P > Si > Al", "Si > Al > P"],
] as const;
const ionSequences = [
  ["N³⁻, O²⁻, F⁻, Na⁺", "N³⁻ > O²⁻ > F⁻ > Na⁺", "Na⁺ > F⁻ > O²⁻ > N³⁻", "O²⁻ > N³⁻ > F⁻ > Na⁺"],
  ["O²⁻, F⁻, Na⁺, Mg²⁺", "O²⁻ > F⁻ > Na⁺ > Mg²⁺", "Mg²⁺ > Na⁺ > F⁻ > O²⁻", "F⁻ > O²⁻ > Na⁺ > Mg²⁺"],
  ["S²⁻, Cl⁻, K⁺, Ca²⁺", "S²⁻ > Cl⁻ > K⁺ > Ca²⁺", "Ca²⁺ > K⁺ > Cl⁻ > S²⁻", "Cl⁻ > S²⁻ > K⁺ > Ca²⁺"],
  ["P³⁻, S²⁻, Cl⁻, Ar", "P³⁻ > S²⁻ > Cl⁻ > Ar", "Ar > Cl⁻ > S²⁻ > P³⁻", "S²⁻ > P³⁻ > Cl⁻ > Ar"],
  ["Al³⁺, Mg²⁺, Na⁺, F⁻", "F⁻ > Na⁺ > Mg²⁺ > Al³⁺", "Al³⁺ > Mg²⁺ > Na⁺ > F⁻", "Na⁺ > F⁻ > Mg²⁺ > Al³⁺"],
  ["Ca²⁺, K⁺, Cl⁻, S²⁻", "S²⁻ > Cl⁻ > K⁺ > Ca²⁺", "Ca²⁺ > K⁺ > Cl⁻ > S²⁻", "Cl⁻ > S²⁻ > Ca²⁺ > K⁺"],
  ["O²⁻, Ne, Na⁺, Mg²⁺", "O²⁻ > Ne > Na⁺ > Mg²⁺", "Mg²⁺ > Na⁺ > Ne > O²⁻", "Ne > O²⁻ > Na⁺ > Mg²⁺"],
  ["F⁻, Ne, Na⁺, Al³⁺", "F⁻ > Ne > Na⁺ > Al³⁺", "Al³⁺ > Na⁺ > Ne > F⁻", "Ne > F⁻ > Na⁺ > Al³⁺"],
  ["Cl⁻, Ar, K⁺, Ca²⁺", "Cl⁻ > Ar > K⁺ > Ca²⁺", "Ca²⁺ > K⁺ > Ar > Cl⁻", "Ar > Cl⁻ > K⁺ > Ca²⁺"],
  ["S²⁻, Ar, K⁺, Ca²⁺", "S²⁻ > Ar > K⁺ > Ca²⁺", "Ca²⁺ > K⁺ > Ar > S²⁻", "Ar > S²⁻ > K⁺ > Ca²⁺"],
  ["N³⁻, O²⁻, F⁻, Ne", "N³⁻ > O²⁻ > F⁻ > Ne", "Ne > F⁻ > O²⁻ > N³⁻", "O²⁻ > N³⁻ > F⁻ > Ne"],
  ["P³⁻, S²⁻, Cl⁻, K⁺", "P³⁻ > S²⁻ > Cl⁻ > K⁺", "K⁺ > Cl⁻ > S²⁻ > P³⁻", "S²⁻ > P³⁻ > Cl⁻ > K⁺"],
  ["Na⁺, Mg²⁺, Al³⁺, Si⁴⁺", "Na⁺ > Mg²⁺ > Al³⁺ > Si⁴⁺", "Si⁴⁺ > Al³⁺ > Mg²⁺ > Na⁺", "Mg²⁺ > Na⁺ > Al³⁺ > Si⁴⁺"],
  ["K⁺, Ca²⁺, Sc³⁺, Ar", "K⁺ > Ca²⁺ > Sc³⁺ > Ar", "Ar > Sc³⁺ > Ca²⁺ > K⁺", "Ca²⁺ > K⁺ > Sc³⁺ > Ar"],
  ["Br⁻, Kr, Rb⁺, Sr²⁺", "Br⁻ > Kr > Rb⁺ > Sr²⁺", "Sr²⁺ > Rb⁺ > Kr > Br⁻", "Kr > Br⁻ > Rb⁺ > Sr²⁺"],
] as const;
const configurations = [
  ["[Ne]3s¹", "period 3, group 1", "period 2, group 1", "period 3, group 2"],
  ["[Ne]3s²3p⁵", "period 3, group 17", "period 2, group 17", "period 3, group 15"],
  ["[Ar]4s²", "period 4, group 2", "period 3, group 2", "period 4, group 12"],
  ["[He]2s²2p³", "period 2, group 15", "period 3, group 15", "period 2, group 13"],
  ["[Ar]3d¹⁰4s²4p¹", "period 4, group 13", "period 4, group 3", "period 3, group 13"],
  ["[Ne]3s²3p²", "period 3, group 14", "period 2, group 14", "period 3, group 12"],
  ["[Kr]5s¹", "period 5, group 1", "period 4, group 1", "period 5, group 2"],
  ["[Ar]3d⁵4s²", "period 4, group 7", "period 4, group 5", "period 3, group 7"],
  ["[He]2s²", "period 2, group 2", "period 2, group 12", "period 3, group 2"],
  ["[Ne]3s²3p⁶", "period 3, group 18", "period 2, group 18", "period 3, group 16"],
  ["[Ar]3d¹⁰4s²4p⁵", "period 4, group 17", "period 4, group 15", "period 3, group 17"],
  ["[Kr]4d¹⁰5s²5p²", "period 5, group 14", "period 5, group 12", "period 4, group 14"],
  ["[Ne]3s²3p¹", "period 3, group 13", "period 2, group 13", "period 3, group 11"],
  ["[Ar]3d¹⁰4s²", "period 4, group 12", "period 4, group 2", "period 3, group 12"],
  ["[He]2s²2p⁶", "period 2, group 18", "period 2, group 16", "period 3, group 18"],
] as const;
const ionisationCases = [
  ["Be and B", "Be", "Be's filled 2s subshell is relatively stable"],
  ["N and O", "N", "N has a relatively stable half-filled 2p subshell"],
  ["Mg and Al", "Mg", "Al loses a higher-energy 3p electron"],
  ["P and S", "P", "S has a paired 3p electron, increasing repulsion"],
  ["Zn and Ga", "Zn", "Zn's filled 3d and 4s subshells are relatively stable"],
  ["B and C", "C", "first ionisation enthalpy generally rises across this period segment"],
  ["C and N", "N", "first ionisation enthalpy generally rises across this period segment"],
  ["O and F", "F", "first ionisation enthalpy generally rises across this period segment"],
  ["Na and Mg", "Mg", "effective nuclear charge generally rises across the period"],
  ["Al and Si", "Si", "effective nuclear charge generally rises across the period"],
  ["Si and P", "P", "effective nuclear charge generally rises across the period"],
  ["S and Cl", "Cl", "effective nuclear charge generally rises across the period"],
  ["K and Ca", "Ca", "effective nuclear charge generally rises across the period"],
  ["Ca and Sc", "Sc", "the first ionisation enthalpy rises from Ca to Sc"],
  ["Ga and Ge", "Ge", "first ionisation enthalpy generally rises across the period"],
] as const;
const electronGainCases = [
  ["F and Cl", "Cl", "the compact F 2p shell has greater electron–electron repulsion"],
  ["O and S", "S", "the compact O 2p shell has greater electron–electron repulsion"],
  ["Cl and Br", "Cl", "Cl generally has the more negative electron-gain enthalpy"],
  ["N and P", "P", "the half-filled N 2p subshell disfavors accepting an electron"],
  ["F and Ne", "F", "the noble-gas Ne has a filled valence shell"],
  ["Br and I", "Br", "Br generally has the more negative electron-gain enthalpy"],
  ["C and Si", "Si", "Si generally has a more negative first electron-gain enthalpy"],
  ["S and Se", "S", "S generally has a more negative first electron-gain enthalpy"],
  ["Cl and Ar", "Cl", "Ar has a filled valence shell"],
  ["O and F", "F", "F generally has the more negative electron-gain enthalpy"],
  ["P and S", "S", "S generally has the more negative electron-gain enthalpy"],
  ["B and C", "C", "C generally has the more negative first electron-gain enthalpy"],
  ["I and At", "I", "I generally has the more negative first electron-gain enthalpy"],
  ["N and O", "O", "N has a relatively stable half-filled p subshell"],
  ["S and Cl", "Cl", "Cl generally has the more negative electron-gain enthalpy"],
] as const;
const electronegativityCases = [
  ["Li and F", "F"], ["C and O", "O"], ["N and Cl", "N"],
  ["Na and Mg", "Mg"], ["S and O", "O"], ["K and Br", "Br"],
  ["Si and P", "P"], ["B and F", "F"], ["C and N", "N"],
  ["Al and Cl", "Cl"], ["P and S", "S"], ["H and F", "F"],
  ["Mg and S", "S"], ["Li and O", "O"], ["C and F", "F"],
] as const;
const oxideCases = [
  ["Na₂O", "basic"], ["K₂O", "basic"], ["MgO", "basic"], ["CaO", "basic"],
  ["Al₂O₃", "amphoteric"], ["ZnO", "amphoteric"], ["BeO", "amphoteric"],
  ["CO₂", "acidic"], ["SO₂", "acidic"], ["SO₃", "acidic"],
  ["P₄O₁₀", "acidic"], ["N₂O₅", "acidic"], ["SiO₂", "acidic"],
  ["SnO₂", "amphoteric"], ["Cr₂O₃", "amphoteric"],
] as const;

function periodicity(level: Level, index: number): Case {
  const family = index % 10;
  const variant = Math.floor(index / 10);
  const serial = levelIndex(level) * 5 + variant;
  if (family === 0 || family === 1) {
    const [elements, correct, wrong1, wrong2] = periodicOrders[(serial + family * 4) % periodicOrders.length]!;
    return concept(
      `Arrange the elements ${elements} in ${family === 0 ? "decreasing" : "increasing"} approximate atomic radius.`,
      family === 0 ? correct : correct.split(" > ").reverse().join(" < "),
      [wrong1, wrong2, elements.split(", ").join(" = ")],
      "Across a period atomic size generally decreases; down a group it generally increases, with known subshell exceptions.",
    );
  }
  if (family === 2) {
    const [ions, order, wrong1, wrong2] = ionSequences[(serial + variant) % ionSequences.length]!;
    const wrong = [...new Set([wrong1, wrong2, ions.split(", ").reverse().join(" > "), ions.split(", ").join(" = "), `all ${ions} ions have equal radii`].filter((choice) => choice !== order))].slice(0, 3) as [string, string, string];
    return concept(
      `Which order gives decreasing ionic radius for the isoelectronic series ${ions}?`,
      order,
      wrong,
      "In an isoelectronic series, radius decreases as nuclear charge increases.",
    );
  }
  if (family === 3) {
    const [configuration, answer, wrong1, wrong2] = configurations[(serial + 2 * variant) % configurations.length]!;
    return concept(
      `An element has valence configuration ${configuration}. Which period and group does it occupy?`,
      answer,
      [wrong1, wrong2, "period 1, group 18"],
      "The highest principal quantum number gives the period; valence-shell configuration identifies the group.",
    );
  }
  if (family === 4) {
    const [pair, answer, reason] = ionisationCases[serial]!;
    return concept(
      `Which element has the greater first ionisation enthalpy in the pair ${pair}?`,
      answer,
      [pair.split(" and ").find((element) => element !== answer)!, "both have exactly equal values", "the element with the larger atomic radius"],
      `${reason}.`,
    );
  }
  if (family === 5) {
    const [pair, element, reason] = electronGainCases[serial]!;
    return concept(
      `For the pair ${pair}, which element generally has the more negative first electron-gain enthalpy?`,
      element,
      [pair.split(" and ").find((member) => member !== element)!, "their values must be identical", "neither value depends on electronic configuration"],
      `${reason}.`,
    );
  }
  if (family === 6) {
    const [pair, answer] = electronegativityCases[serial]!;
    return concept(
      `Which element is more electronegative in the pair ${pair}?`,
      `${answer} (Pauling scale)`,
      [`${pair.split(" and ").find((member) => member !== answer)} (Pauling scale)`, "both have identical electronegativity", "electronegativity is defined only for noble gases"],
      "Electronegativity generally increases across a period and decreases down a group.",
    );
  }
  if (family === 7) {
    const metallic = ["Na", "K", "Mg", "Ca", "Al", "Li", "Rb", "Sr", "Ba", "Cs", "Be", "Ga", "In", "Sn", "Pb"][serial]!;
    return concept(
      `For the metallic element ${metallic}, which description best fits its general periodic character?`,
      "it tends to form cations by losing valence electrons",
      ["it tends to form anions by gaining several electrons", "it has a complete valence shell like a noble gas", "it cannot conduct in the solid state"],
      "Metallic character is associated with electron loss, cation formation and electrical conductivity.",
    );
  }
  if (family === 8) {
    const [oxide, answer] = oxideCases[serial]!;
    return concept(
      `Classify the predominant acid–base character of ${oxide}.`,
      answer,
      [answer === "basic" ? "acidic" : "basic", answer === "amphoteric" ? "neutral" : "amphoteric", "a noble-gas oxide"],
      "Metal oxides are commonly basic, non-metal oxides acidic, and some borderline oxides are amphoteric.",
    );
  }
  const [configuration, answer] = configurations[(serial + 7) % configurations.length]!;
  const correctBlock = configuration.includes("d") ? "d-block" : configuration.includes("p") ? "p-block" : "s-block";
  return concept(
    `Which block contains an element with valence configuration ${configuration}?`,
    correctBlock,
    (["s-block", "p-block", "d-block", "f-block"] as const).filter((block) => block !== correctBlock).slice(0, 3) as [string, string, string],
    "The differentiating electron identifies the block: s, p, d or f.",
  );
}

const organicNaming = [
  ["CH₃CH₂CH₃", "propane"], ["CH₃CH₂OH", "ethanol"], ["CH₃CHO", "ethanal"],
  ["CH₃COCH₃", "propanone"], ["CH₃COOH", "ethanoic acid"], ["CH₃CH₂Cl", "chloroethane"],
  ["CH₃CH=CH₂", "prop-1-ene"], ["CH₃C≡CH", "prop-1-yne"], ["CH₃OCH₃", "methoxymethane"],
  ["CH₃CH₂NH₂", "ethanamine"], ["CH₃CH₂CH₂OH", "propan-1-ol"], ["(CH₃)₂CHOH", "propan-2-ol"],
  ["CH₃CH₂CHO", "propanal"], ["CH₃CH₂COOH", "propanoic acid"], ["CH₃CHClCH₃", "2-chloropropane"],
] as const;
const purification = [
  ["a soluble solid from an insoluble impurity", "crystallisation", "simple distillation", "steam distillation"],
  ["two miscible liquids with close boiling points", "fractional distillation", "filtration", "sublimation"],
  ["a volatile solid mixed with a non-volatile solid", "sublimation", "separating funnel", "fractional distillation"],
  ["a coloured mixture of soluble dyes", "paper chromatography", "steam distillation", "centrifugation"],
  ["an organic liquid from an aqueous layer", "separating funnel", "sublimation", "paper chromatography"],
  ["a volatile, water-insoluble compound from plant material", "steam distillation", "simple filtration", "crystallisation"],
  ["a solid product from mother liquor", "crystallisation", "fractional distillation", "separating funnel"],
  ["a liquid with dissolved non-volatile impurities", "simple distillation", "paper chromatography", "sublimation"],
  ["trace coloured impurities from a solid", "adsorption on a suitable adsorbent", "separating funnel", "steam distillation"],
  ["components with different distribution between two phases", "chromatography", "filtration", "ordinary decantation"],
  ["two immiscible liquid layers", "separating funnel", "fractional distillation", "sublimation"],
  ["a solid that decomposes near its boiling point", "vacuum distillation", "paper chromatography", "simple filtration"],
  ["a compound and a small amount of insoluble dust", "filtration", "steam distillation", "fractional distillation"],
  ["purity of an organic solid by its melting behaviour", "melting-point determination", "flame test", "conductivity measurement"],
  ["identity of a liquid organic compound from its boiling behaviour", "boiling-point determination", "paper chromatography", "sublimation"],
] as const;

function generalOrganic(level: Level, index: number): Case {
  const family = index % 10;
  const variant = Math.floor(index / 10);
  const serial = levelIndex(level) * 5 + variant;
  if (family === 0) {
    const [formula, name] = organicNaming[(serial + variant * 3) % organicNaming.length]!;
    return concept(
      `Choose the preferred IUPAC name for ${formula}.`,
      name,
      ["the corresponding higher homologue", "the name with a non-lowest locant", "the name using an incorrect principal suffix"],
      "Select the longest appropriate parent chain and use the functional-group priority and lowest-locant rules.",
    );
  }
  if (family === 1) {
    const [sample, method, wrong1, wrong2] = purification[(serial + 2 * variant) % purification.length]!;
    return concept(
      `Which method is most suitable for separating ${sample}?`,
      method,
      [wrong1, wrong2, "simple decantation in every case"],
      "Separation method depends on volatility, solubility, phase behaviour and adsorption differences.",
    );
  }
  if (family === 2) {
    const acidChoices = [
      ["CH₃COOH, C₆H₅OH, C₂H₅OH", "CH₃COOH > C₆H₅OH > C₂H₅OH", "C₂H₅OH > C₆H₅OH > CH₃COOH", "C₆H₅OH > C₂H₅OH > CH₃COOH"],
      ["HCOOH, CH₃COOH, C₆H₅OH", "HCOOH > CH₃COOH > C₆H₅OH", "C₆H₅OH > HCOOH > CH₃COOH", "CH₃COOH > HCOOH > C₆H₅OH"],
      ["p-nitrophenol, phenol, p-cresol", "p-nitrophenol > phenol > p-cresol", "p-cresol > phenol > p-nitrophenol", "phenol > p-nitrophenol > p-cresol"],
      ["CF₃COOH, CH₃COOH, C₂H₅OH", "CF₃COOH > CH₃COOH > C₂H₅OH", "C₂H₅OH > CH₃COOH > CF₃COOH", "CH₃COOH > CF₃COOH > C₂H₅OH"],
      ["aniline, ammonia, methylamine (basicity)", "methylamine > ammonia > aniline", "aniline > ammonia > methylamine", "ammonia > aniline > methylamine"],
      ["trichloroacetic acid, dichloroacetic acid, acetic acid", "trichloroacetic > dichloroacetic > acetic acid", "acetic > trichloroacetic > dichloroacetic acid", "dichloroacetic > acetic > trichloroacetic acid"],
      ["benzoic acid, phenol, ethanol", "benzoic acid > phenol > ethanol", "ethanol > phenol > benzoic acid", "phenol > benzoic acid > ethanol"],
      ["p-chlorophenol, phenol, p-methoxyphenol", "p-chlorophenol > phenol > p-methoxyphenol", "p-methoxyphenol > phenol > p-chlorophenol", "phenol > p-chlorophenol > p-methoxyphenol"],
      ["p-nitrobenzoic acid, benzoic acid, p-methylbenzoic acid", "p-nitrobenzoic > benzoic > p-methylbenzoic acid", "p-methylbenzoic > benzoic > p-nitrobenzoic acid", "benzoic > p-nitrobenzoic > p-methylbenzoic acid"],
      ["formic acid, phenol, water", "formic acid > phenol > water", "water > phenol > formic acid", "phenol > formic acid > water"],
      ["ethylamine, ammonia, aniline (basicity)", "ethylamine > ammonia > aniline", "aniline > ammonia > ethylamine", "ammonia > aniline > ethylamine"],
      ["p-cyanobenzoic acid, benzoic acid, p-methoxybenzoic acid", "p-cyanobenzoic > benzoic > p-methoxybenzoic acid", "p-methoxybenzoic > benzoic > p-cyanobenzoic acid", "benzoic > p-cyanobenzoic > p-methoxybenzoic acid"],
      ["phenol, cyclohexanol, ethanol", "phenol > cyclohexanol > ethanol", "ethanol > cyclohexanol > phenol", "cyclohexanol > phenol > ethanol"],
      ["chloroacetic acid, acetic acid, ethanol", "chloroacetic acid > acetic acid > ethanol", "ethanol > acetic acid > chloroacetic acid", "acetic acid > chloroacetic acid > ethanol"],
      ["p-nitrobenzoic acid, p-methylbenzoic acid, phenol", "p-nitrobenzoic > p-methylbenzoic > phenol", "phenol > p-methylbenzoic > p-nitrobenzoic", "p-methylbenzoic > p-nitrobenzoic > phenol"],
    ] as const;
    const [set, answer, wrong1, wrong2] = acidChoices[serial]!;
    return concept(
      `For the set ${set}, which ordering best reflects the stated acid/base-strength trend?`,
      answer,
      [wrong1, wrong2, "the order is determined only by molecular mass"],
      "Compare stability of the conjugate ions; resonance and inductive effects alter acidity and basicity.",
    );
  }
  if (family === 3) {
    const carbocations = [
      ["CH₃⁺, CH₃CH₂⁺, (CH₃)₂CH⁺, (CH₃)₃C⁺", "(CH₃)₃C⁺ > (CH₃)₂CH⁺ > CH₃CH₂⁺ > CH₃⁺", "CH₃⁺ > CH₃CH₂⁺ > (CH₃)₂CH⁺ > (CH₃)₃C⁺", "all have equal stability"],
      ["benzyl, allyl, ethyl carbocations", "benzyl and allyl are resonance-stabilised relative to ethyl", "ethyl is always most stable", "resonance destabilises both benzyl and allyl"],
      ["CH₃⁺, CH₂=CHCH₂⁺, C₆H₅CH₂⁺", "C₆H₅CH₂⁺ is strongly resonance stabilised", "CH₃⁺ is most stable", "all are equally stabilised"],
      ["primary, secondary and tertiary alkyl radicals", "tertiary > secondary > primary (usual alkyl-radical trend)", "primary > secondary > tertiary", "radicals have no stability trend"],
      ["primary, secondary and tertiary alkyl carbanions", "methyl/primary is generally more stable than tertiary", "tertiary is always most stable", "all carbanions have identical stability"],
      ["allyl and vinyl carbocations", "allyl is resonance stabilised; vinyl is comparatively unstable", "vinyl is always more stable", "they have identical resonance"],
      ["benzyl and phenyl radicals", "benzyl is resonance stabilised relative to phenyl", "phenyl is always more stable", "neither can exist as an intermediate"],
      ["CH₃CH₂⁺ and CH₂=CHCH₂⁺", "the allyl cation is resonance stabilised", "the ethyl cation has more resonance", "both are equally resonance stabilised"],
      ["tert-butyl and methyl radicals", "tert-butyl is stabilised by hyperconjugation", "methyl is stabilised by more alkyl groups", "radical stability is independent of substitution"],
      ["benzyl carbanion and methyl carbanion", "benzyl carbanion is resonance stabilised", "methyl carbanion has more resonance", "both are equivalent by symmetry"],
      ["tert-butyl and ethyl carbocations", "tert-butyl is more stable by +I and hyperconjugation", "ethyl is more stable because it has fewer hydrogens", "they have equal stability"],
      ["allyl radical and ethyl radical", "allyl is resonance stabilised", "ethyl has greater resonance", "neither radical is stabilised"],
      ["cyclopropylmethyl and methyl carbocations", "cyclopropylmethyl has additional delocalisation stabilisation", "methyl is always more stable", "both are ordinary primary carbocations"],
      ["benzyl and tert-butyl carbocations", "benzyl is strongly resonance stabilised", "tert-butyl has resonance with no π system", "both have no stabilisation"],
      ["secondary and primary alkyl carbanions", "primary is generally more stable because alkyl groups donate electron density", "secondary is always more stable by hyperconjugation", "they have identical stability"],
      ["phenoxy and ethoxide anions", "phenoxide is resonance stabilised", "ethoxide is resonance stabilised across an aromatic ring", "both are neutral radicals"],
    ] as const;
    const [species, answer, wrong1, wrong2] = carbocations[serial]!;
    return concept(
      `Which statement best describes relative intermediate stability for ${species}?`,
      answer,
      [wrong1, wrong2, "stability is independent of resonance and substitution"],
      "Resonance delocalisation and substituent effects determine the stability of reactive intermediates.",
    );
  }
  if (family === 4) {
    const effects = [
      ["CH₃CH₂⁺ versus (CH₃)₃C⁺", "hyperconjugation and the +I effect stabilise the tertiary carbocation"],
      ["CH₃COO⁻", "resonance delocalises negative charge over two oxygen atoms"],
      ["CH₃CH₂OH versus CF₃CH₂OH", "the −I effect of CF₃ stabilises the conjugate base and increases acidity"],
      ["benzyl carbocation", "resonance delocalises the positive charge into the aromatic ring"],
      ["CH₃CH₂NH₂", "the ethyl group donates electron density by the +I effect"],
      ["CH₃CH₂Cl", "chlorine withdraws electron density through the −I effect"],
      ["CH₃COCH₃", "the carbonyl group withdraws electron density inductively"],
      ["phenoxide ion", "resonance delocalises negative charge into the aromatic ring"],
      ["CH₃CH₂• versus (CH₃)₃C•", "hyperconjugation stabilises the more substituted alkyl radical"],
      ["CH₃COOH versus ClCH₂COOH", "the chlorine −I effect stabilises the conjugate base"],
      ["p-nitrophenoxide ion", "the nitro substituent can stabilise charge by resonance and induction"],
      ["CH₃CH₂⁺", "adjacent C–H sigma bonds provide hyperconjugative donation"],
      ["CH₃CH₂O⁻", "the electron-releasing ethyl group destabilises the negative charge by +I effect"],
      ["CH₃NH₂", "the methyl group donates electron density by the +I effect"],
      ["carboxylate ion RCOO⁻", "equivalent resonance contributors distribute charge across both oxygens"],
    ] as const;
    const [example, answer] = effects[serial]!;
    return concept(
      `For ${example}, which electronic effect gives the stated stabilisation or property?`,
      answer,
      ["only the −I effect of an adjacent electron-releasing group", "steric repulsion without electron redistribution", "a change in the atomic number"],
      "Inductive, resonance and hyperconjugative effects describe distinct routes for electron-density redistribution.",
    );
  }
  if (family === 5) {
    const tests = [
      ["nitrogen in an organic compound by the classical sodium-fusion method", "Prussian-blue test after conversion to cyanide", "limewater test", "Baeyer test"],
      ["sulfur in an organic compound after sodium fusion", "violet/purple complex with sodium nitroprusside", "brick-red precipitate with Fehling solution", "silver mirror test"],
      ["halogen in an organic compound after sodium fusion", "AgNO₃ precipitation after acidifying the extract with HNO₃", "BaCl₂ precipitation without preparation", "2,4-DNP test"],
      ["carbon and hydrogen in an organic compound", "oxidation to CO₂ and H₂O followed by detection", "flame colour alone", "formation of an azo dye"],
      ["nitrogen and sulfur together in a sodium-fusion extract", "blood-red thiocyanate complex with Fe³⁺", "silver mirror formation", "effervescence with NaHCO₃ only"],
      ["a saturated hydrocarbon", "combustion gives CO₂ and H₂O; unsaturation tests are negative under the stated conditions", "silver mirror with Tollens reagent", "violet FeCl₃ complex"],
      ["an alkene", "decolourisation of bromine solution under suitable conditions", "no reaction with any oxidising agent", "blue-black iodine-starch complex"],
      ["a terminal alkyne", "formation of a precipitate with ammoniacal AgNO₃ under suitable conditions", "bicarbonate effervescence", "Fehling's brick-red precipitate"],
      ["a carbonyl compound", "2,4-DNP derivative formation", "yellow flame as a unique test", "white AgCl without halide reagent"],
      ["a phenolic compound", "a coloured complex with neutral ferric chloride may form", "CO₂ effervescence with NaHCO₃ in every phenol", "brown ring test"],
      ["a carboxylic acid", "CO₂ effervescence with sodium bicarbonate", "blue-black colour with iodine", "white AgCl precipitate"],
      ["an aldehyde", "Tollens reagent may produce a silver mirror", "bromine water gives AgBr", "NaHCO₃ gives H₂"],
      ["a reducing sugar", "Fehling solution can form brick-red Cu₂O on heating", "methyl orange turns blue", "BaSO₄ dissolves"],
      ["an ester", "hydrolysis can yield an alcohol and a carboxylic acid/carboxylate", "AgNO₃ instantly proves every ester", "iodoform test is positive for every ester"],
      ["a primary amine", "carbylamine reaction with CHCl₃ and alcoholic KOH can give an isocyanide", "bicarbonate releases CO₂", "2,4-DNP forms a carbonyl derivative"],
      ["a methyl ketone", "the iodoform test can produce yellow CHI₃", "ammonium molybdate gives a yellow phosphate precipitate", "bromine water gives AgBr"],
    ] as const;
    const [target, answer, wrong1, wrong2] = tests[serial]!;
    return concept(
      `Which classical qualitative-analysis approach helps detect ${target}?`,
      answer,
      [wrong1, wrong2, "measure the sample's melting point alone"],
      "Elemental qualitative analysis converts covalently bound elements into ionic species that give characteristic tests.",
    );
  }
  if (family === 6) {
    const pairs = [
      ["pentane and 2-methylbutane", "chain isomerism", "position isomerism", "functional-group isomerism"],
      ["propan-1-ol and propan-2-ol", "position isomerism", "chain isomerism", "metamerism"],
      ["ethanol and dimethyl ether", "functional-group isomerism", "geometrical isomerism", "optical isomerism"],
      ["but-1-ene and but-2-ene", "position isomerism", "chain isomerism", "functional-group isomerism"],
      ["butan-1-ol and ethoxyethane", "functional-group isomerism", "geometrical isomerism", "chain isomerism"],
      ["butane and 2-methylpropane", "chain isomerism", "position isomerism", "functional-group isomerism"],
      ["propanal and propanone", "functional-group isomerism", "chain isomerism", "geometrical isomerism"],
      ["1-chloropropane and 2-chloropropane", "position isomerism", "chain isomerism", "functional-group isomerism"],
      ["but-1-ene and 2-methylprop-1-ene", "chain isomerism", "position isomerism", "functional-group isomerism"],
      ["ethylamine and dimethylamine", "metamerism", "geometrical isomerism", "optical isomerism"],
      ["pentan-1-ol and pentan-2-ol", "position isomerism", "chain isomerism", "functional-group isomerism"],
      ["ethanal and ethenol", "tautomerism", "chain isomerism", "metamerism"],
      ["butan-1-ol and 2-methylpropan-1-ol", "chain isomerism", "position isomerism", "functional-group isomerism"],
      ["propan-1-amine and propan-2-amine", "position isomerism", "chain isomerism", "functional-group isomerism"],
      ["propanone and propanal", "functional-group isomerism", "metamerism", "geometrical isomerism"],
    ] as const;
    const [pair, answer, wrong1, wrong2] = pairs[serial]!;
    return concept(
      `What type of structural isomerism is illustrated by ${pair}?`,
      answer,
      [wrong1, wrong2, "conformational isomerism only"],
      "Structural isomers have the same molecular formula but different connectivity or functional-group placement.",
    );
  }
  if (family === 7) {
    const methods = [
      ["separating components by their different partition between stationary and mobile phases", "chromatography", "sublimation", "simple distillation"],
      ["using selective dissolution to separate a mixture of solids", "differential extraction", "fractional distillation", "steam distillation"],
      ["determining a pure solid's melting point", "identity and purity check", "elemental nitrogen test", "molar-mass measurement only"],
      ["measuring a liquid's boiling point at a stated pressure", "a physical constant useful in identification and purity assessment", "proof that it is chemically pure", "a qualitative halogen test"],
      ["using a derivative with a characteristic melting point", "supporting identification of an organic compound", "determining its atomic number", "measuring solution pH"],
      ["extracting a solute from water into an immiscible organic solvent", "liquid–liquid extraction", "sublimation", "fractional distillation"],
      ["separating a volatile compound from non-volatile material under reduced pressure", "vacuum distillation", "paper chromatography", "ordinary filtration"],
      ["checking the number of components in a small sample", "thin-layer chromatography", "burette titration", "simple crystallisation only"],
      ["isolating a volatile oil that is steam-distillable", "steam distillation", "fractional crystallisation", "filtration"],
      ["removing an insoluble solid from a liquid", "filtration", "fractional distillation", "chromatography in every case"],
      ["separating a mixture of solids with different solubilities", "fractional crystallisation", "simple distillation", "separating funnel"],
      ["determining whether a sample melts over a narrow range", "assessing its purity", "measuring its pH", "detecting nitrogen by sodium fusion"],
      ["separating a liquid from a dissolved non-volatile solute", "simple distillation", "paper chromatography", "sublimation"],
      ["comparing relative movement of solutes on an adsorbent", "chromatography", "acid–base titration", "steam distillation"],
      ["separating two immiscible liquids", "a separating funnel", "fractional distillation", "sublimation"],
      ["purifying a solid that sublimes on heating", "sublimation", "separating funnel", "simple distillation"],
    ] as const;
    const [method, answer, wrong1, wrong2] = methods[serial]!;
    return concept(
      `In organic characterisation, what is the purpose of ${method}?`,
      answer,
      [wrong1, wrong2, "it replaces all chemical tests and spectra"],
      "Physical constants and characteristic derivatives provide evidence for identity and purity, not absolute proof by themselves.",
    );
  }
  if (family === 8) {
    const reactionTypes = [
      ["CH₃Br + OH⁻ → CH₃OH + Br⁻", "nucleophilic substitution", "electrophilic addition", "free-radical polymerisation"],
      ["CH₂=CH₂ + Br₂ → BrCH₂CH₂Br", "electrophilic addition", "nucleophilic substitution", "elimination"],
      ["CH₃CH₂Br → CH₂=CH₂ + HBr", "elimination", "addition", "condensation"],
      ["benzene + Br₂ (FeBr₃) → bromobenzene + HBr", "electrophilic aromatic substitution", "nucleophilic addition", "radical elimination"],
      ["CH₃COCl + NH₃ → CH₃CONH₂ + HCl", "nucleophilic acyl substitution", "electrophilic addition", "homolytic cleavage"],
      ["CH₃CH₂OH + HBr → CH₃CH₂Br + H₂O", "nucleophilic substitution", "electrophilic addition", "free-radical substitution"],
      ["CH₃CH=CH₂ + H₂ → CH₃CH₂CH₃", "addition", "elimination", "aromatic substitution"],
      ["CH₃CH₂CH₃ + Cl₂ (hν) → chlorinated products + HCl", "free-radical substitution", "electrophilic addition", "nucleophilic acyl substitution"],
      ["CH₃CHO + HCN → CH₃CH(OH)CN", "nucleophilic addition", "electrophilic substitution", "elimination"],
      ["CH₃CH₂Cl + OH⁻ → CH₃CH₂OH + Cl⁻", "nucleophilic substitution", "electrophilic addition", "radical chain propagation"],
      ["CH₃CH₂OH → CH₂=CH₂ + H₂O", "elimination", "addition", "substitution"],
      ["benzene + CH₃COCl/AlCl₃ → acetophenone", "electrophilic aromatic substitution", "nucleophilic addition", "radical polymerisation"],
      ["CH₃COOH + CH₃OH ⇌ CH₃COOCH₃ + H₂O", "condensation/esterification", "electrophilic addition", "free-radical substitution"],
      ["CH₃CH₂Br + NH₃ → CH₃CH₂NH₂ + HBr", "nucleophilic substitution", "electrophilic aromatic substitution", "oxidation"],
      ["CH₃COCH₃ + H₂/Ni → CH₃CHOHCH₃", "reduction by addition of hydrogen", "elimination", "free-radical substitution"],
    ] as const;
    const [equation, answer, wrong1, wrong2] = reactionTypes[serial]!;
    return concept(
      `Classify the principal reaction type in ${equation}.`,
      answer,
      [wrong1, wrong2, "nuclear transmutation"],
      "Classify an organic reaction by the bond changes and the attacking species/mechanism.",
    );
  }
  const [formula, answer] = organicNaming[(serial + 5) % organicNaming.length]!;
  return concept(
    `Which functional group determines the principal suffix in the IUPAC name of ${formula}?`,
    formula.includes("COOH") ? "carboxylic acid" : formula.includes("CHO") ? "aldehyde" : formula.includes("CO") ? "ketone" : formula.includes("OH") ? "alcohol" : formula.includes("NH₂") ? "amine" : formula.includes("≡") ? "alkyne" : formula.includes("=") ? "alkene" : formula.includes("Cl") ? "halo substituent (prefix)" : formula.includes("O") ? "ether (alkoxy prefix)" : "alkane",
    ["the longest substituent only", "the least important functional group", "the halogen in every case"],
    "The senior functional group sets the suffix; lower-priority groups are named as prefixes.",
  );
}

const hydrocarbonProducts = [
  ["propene + HBr (no peroxide)", "2-bromopropane", "1-bromopropane", "1,2-dibromopropane"],
  ["but-1-ene + H₂O/H⁺", "butan-2-ol (major)", "butan-1-ol (major)", "butane"],
  ["ethyne + excess H₂/Ni", "ethane", "ethene only", "ethanal"],
  ["prop-1-yne + H₂O/H₂SO₄, HgSO₄", "propanone", "propanal", "propan-1-ol"],
  ["but-2-ene + Br₂/CCl₄", "2,3-dibromobutane", "1,2-dibromobutane", "butane"],
  ["ethene + cold dilute alkaline KMnO₄", "ethane-1,2-diol", "ethanol", "ethanoic acid"],
  ["propene + HBr/peroxide", "1-bromopropane", "2-bromopropane", "1,2-dibromopropane"],
  ["cyclohexene + H₂/Ni", "cyclohexane", "benzene", "cyclohexanol"],
  ["ethyne + one equivalent H₂/Lindlar catalyst", "ethene", "ethane", "ethanal"],
  ["propene + O₃ followed by reductive work-up", "ethanal and methanal", "propanone only", "propanoic acid"],
  ["benzene + CH₃Cl/AlCl₃", "methylbenzene", "chlorobenzene", "ethylbenzene"],
  ["toluene + Br₂/FeBr₃", "mainly ortho- and para-bromotoluene", "only meta-bromotoluene", "benzyl bromide only"],
  ["benzene + conc. HNO₃/H₂SO₄", "nitrobenzene", "aniline", "benzoic acid"],
  ["benzene + CH₃COCl/AlCl₃", "acetophenone", "benzaldehyde", "ethylbenzene"],
  ["2-methylpropene + H₂O/H⁺", "2-methylpropan-2-ol", "2-methylpropan-1-ol", "2-methylpropane"],
] as const;
const hydrocarbonNames = [
  ["CH₃CH₂CH₂CH₃", "butane", "2-methylpropane", "but-1-ene"],
  ["CH₃CH(CH₃)CH₃", "2-methylpropane", "butane", "2-methylbutane"],
  ["CH₃CH₂CH=CH₂", "but-1-ene", "but-2-ene", "but-1-yne"],
  ["CH₃C≡CCH₃", "but-2-yne", "but-1-yne", "but-2-ene"],
  ["C₆H₆", "benzene", "cyclohexane", "hex-1-yne"],
  ["CH₃CH=CHCH₃", "but-2-ene", "but-1-ene", "but-2-yne"],
  ["CH₃CH₂C≡CH", "but-1-yne", "but-2-yne", "but-1-ene"],
  ["(CH₃)₃CH", "2-methylpropane", "pentane", "2-methylbutane"],
  ["CH₂=C(CH₃)₂", "2-methylprop-1-ene", "but-2-ene", "2-methylpropane"],
  ["CH₃CH₂CH₂CH₂CH₃", "pentane", "2-methylbutane", "2,2-dimethylpropane"],
  ["CH₃C(CH₃)₂CH₃", "2,2-dimethylpropane", "pentane", "2-methylbutane"],
  ["CH₃CH₂CH=CHCH₃", "pent-2-ene", "pent-1-ene", "pent-2-yne"],
  ["CH₃CH₂C≡CCH₃", "pent-2-yne", "pent-1-yne", "pent-2-ene"],
  ["C₆H₅CH₃", "methylbenzene", "ethylbenzene", "cyclohexene"],
  ["(CH₃)₃CC₆H₅", "tert-butylbenzene", "methylbenzene", "styrene"],
] as const;
const directingEffects = [
  ["–OH", "ortho/para directing and activating", "meta directing and deactivating", "meta directing and activating"],
  ["–NO₂", "meta directing and deactivating", "ortho/para directing and activating", "ortho/para directing and deactivating"],
  ["–CH₃", "ortho/para directing and activating", "meta directing and deactivating", "meta directing and activating"],
  ["–COOH", "meta directing and deactivating", "ortho/para directing and activating", "ortho/para directing and deactivating"],
  ["–Cl", "ortho/para directing but deactivating", "meta directing and activating", "ortho/para directing and strongly activating"],
  ["–NH₂", "ortho/para directing and activating", "meta directing and deactivating", "meta directing and activating"],
  ["–CHO", "meta directing and deactivating", "ortho/para directing and activating", "para directing and activating"],
  ["–OCH₃", "ortho/para directing and activating", "meta directing and deactivating", "meta directing and activating"],
  ["–CN", "meta directing and deactivating", "ortho/para directing and activating", "para directing and deactivating"],
  ["–Br", "ortho/para directing but deactivating", "meta directing and activating", "ortho/para directing and strongly activating"],
  ["–COCH₃", "meta directing and deactivating", "ortho/para directing and activating", "para directing and strongly activating"],
  ["–C₂H₅", "ortho/para directing and activating", "meta directing and deactivating", "meta directing and activating"],
  ["–SO₃H", "meta directing and deactivating", "ortho/para directing and activating", "para directing and activating"],
  ["–F", "ortho/para directing but deactivating", "meta directing and activating", "ortho/para directing and strongly activating"],
  ["–CCl₃", "meta directing and deactivating", "ortho/para directing and activating", "para directing and deactivating"],
] as const;

function hydrocarbons(level: Level, index: number): Case {
  const family = index % 10;
  const variant = Math.floor(index / 10);
  const serial = levelIndex(level) * 5 + variant;
  if (family === 0 || family === 1) {
    const [reaction, answer, wrong1, wrong2] = hydrocarbonProducts[(serial + family * 4) % hydrocarbonProducts.length]!;
    return concept(
      family === 0
        ? `Predict the principal product for ${reaction}.`
        : `Under the stated conditions for ${reaction}, which product is expected to predominate?`,
      answer,
      [wrong1, wrong2, "no reaction under the stated conditions"],
      "Apply the stated reagent and conditions to the unsaturated or aromatic substrate.",
    );
  }
  if (family === 2) {
    const [formula, answer, wrong1, wrong2] = hydrocarbonNames[(serial + 3 * variant) % hydrocarbonNames.length]!;
    return concept(
      `Select the correct IUPAC or retained name for the hydrocarbon ${formula}.`,
      answer,
      [wrong1, wrong2, "the name of its constitutional isomer"],
      "Choose the longest parent chain containing the multiple bond and assign the lowest possible locant.",
    );
  }
  if (family === 3) {
    const [substituent, answer, wrong1, wrong2] = directingEffects[(serial + 2 * variant) % directingEffects.length]!;
    return concept(
      `In electrophilic substitution of a monosubstituted benzene, the ${substituent} group is generally`,
      answer,
      [wrong1, wrong2, "incapable of influencing orientation"],
      "Electron donation generally activates and directs ortho/para; strong electron withdrawal commonly directs meta. Halogens are deactivating ortho/para directors.",
    );
  }
  if (family === 4) {
    const carbonCount = 2 + serial;
    const alkaneFormula = `C${carbonCount}H${2 * carbonCount + 2}`;
    return numeric(
      `An acyclic saturated hydrocarbon has formula ${alkaneFormula}. How many degrees of unsaturation does the formula indicate?`,
      0,
      [1, 2, carbonCount],
      "An acyclic alkane follows CₙH₂ₙ₊₂ and has zero rings or π bonds.",
      2,
    );
  }
  if (family === 5) {
    const carbonCount = 2 + serial;
    const expected = 3 * carbonCount + 1;
    return numeric(
      `For an acyclic alkane C${carbonCount}H${2 * carbonCount + 2}, how many total C–H plus C–C sigma bonds are present?`,
      expected,
      [2 * carbonCount + 2, 4 * carbonCount, 3 * carbonCount],
      "An acyclic alkane has 2n+2 C–H bonds and n−1 C–C bonds, totalling 3n+1 sigma bonds.",
      2,
    );
  }
  if (family === 6) {
    const [reaction] = hydrocarbonProducts[(serial + 9) % hydrocarbonProducts.length]!;
    const aromaticSubstitution = reaction.includes("FeBr₃") || reaction.includes("AlCl₃") ||
      reaction.includes("HNO₃/H₂SO₄");
    return concept(
      `Which broad reaction class best describes the transformation ${reaction}?`,
      aromaticSubstitution ? "electrophilic substitution on an aromatic ring" : "addition or cleavage of a π bond under the stated conditions",
      ["free-radical substitution of an alkane in every case", "nucleophilic acyl substitution", "condensation with water elimination"],
      "The substrate and reagent conditions distinguish addition across a π bond from aromatic substitution.",
    );
  }
  if (family === 7) {
    const [substrate, product] = hydrocarbonProducts[(serial + 11) % hydrocarbonProducts.length]!;
    return concept(
      `Which statement is true for the reaction ${substrate}?`,
      `the expected major product is ${product}`,
      ["the substrate must first become an alkane", "the reaction changes no covalent bond", "the product is always a carboxylic acid"],
      "The reagent's selectivity and the hydrocarbon's structure determine the major product.",
    );
  }
  if (family === 8) {
    const terminal = [
      "ethyne", "propyne", "but-1-yne", "pent-1-yne", "hex-1-yne",
      "hept-1-yne", "oct-1-yne", "non-1-yne", "dec-1-yne", "3-methylbut-1-yne",
      "3-methylpent-1-yne", "4-methylpent-1-yne", "3,3-dimethylbut-1-yne",
      "4,4-dimethylpent-1-yne", "3-ethylpent-1-yne",
    ][serial]!;
    return concept(
      `Why is the terminal hydrogen of ${terminal} more acidic than a hydrogen attached to an sp³ carbon?`,
      "its conjugate base places the lone pair in an sp orbital with greater s character",
      ["the sp carbon has less s character", "the alkyne has no π bonds", "the conjugate base is stabilised by a free proton"],
      "Greater s character holds electron density closer to the nucleus and stabilises the acetylide anion.",
    );
  }
  const orientations = [
    ["toluene", "ortho and para"], ["ethylbenzene", "ortho and para"],
    ["phenol", "ortho and para"], ["nitrobenzene", "meta"], ["chlorobenzene", "ortho and para"],
    ["anisole", "ortho and para"], ["benzoic acid", "meta"], ["aniline", "ortho and para"],
    ["benzaldehyde", "meta"], ["ethyl benzoate", "meta"], ["bromobenzene", "ortho and para"],
    ["acetophenone", "meta"],     ["tert-butylbenzene", "ortho and para"], ["nitrotoluene (nitro group)", "meta"],
    ["phenetole", "ortho and para"],
  ] as const;
  const [molecule, answer] = orientations[serial]!;
  return concept(
    `What is the principal orientation pattern for electrophilic substitution on ${molecule} (ignoring steric effects)?`,
    answer,
    ["meta only", "ipso only", "equal probability at all ring positions"],
    answer === "meta"
      ? "Strongly electron-withdrawing groups such as nitro, carbonyl and carboxyl groups direct electrophiles predominantly to meta."
      : "Halogens and electron-donating substituents generally direct ortho/para; steric effects can favour para.",
  );
}

const anionTests = [
  ["Cl⁻ in an AgNO₃ test", "white AgCl precipitate soluble in dilute NH₃", "black Ag₂S precipitate", "yellow BaCrO₄ precipitate"],
  ["Br⁻", "cream AgBr precipitate, partly soluble in concentrated NH₃", "white AgCl soluble in dilute NH₃", "no precipitate with AgNO₃"],
  ["I⁻", "yellow AgI precipitate insoluble in NH₃", "white AgCl soluble in dilute NH₃", "brown Fe³⁺ thiocyanate complex"],
  ["SO₄²⁻", "white BaSO₄ precipitate insoluble in dilute acid", "yellow AgI precipitate", "effervescence of NH₃"],
  ["CO₃²⁻", "effervescence of CO₂ with dilute acid; gas turns limewater milky", "H₂S smell on acidification", "yellow flame"],
  ["S²⁻", "H₂S evolves on acidification and blackens lead acetate paper", "CO₂ turns limewater milky", "brown iodine vapour only"],
  ["NO₃⁻", "brown-ring test at the FeSO₄/H₂SO₄ interface", "white AgCl precipitate", "violet complex with nitroprusside"],
  ["CH₃COO⁻", "vinegar-like acetic-acid odour on warming with acid", "white BaSO₄ precipitate", "yellow AgI precipitate"],
  ["PO₄³⁻", "yellow precipitate with ammonium molybdate in nitric acid", "black precipitate with AgNO₃", "brown ring at an interface"],
  ["C₂O₄²⁻", "white CaC₂O₄ precipitate; acidified permanganate is decolourised on warming", "blue CuS precipitate", "yellow flame"],
  ["Cl⁻ after oxidation", "chlorine gas gives a blue colour with starch–iodide paper after oxidation", "H₂S gives a brown ring", "CO₂ forms a silver mirror"],
  ["SO₃²⁻", "SO₂ evolves with dilute acid and decolourises acidified permanganate", "NH₃ gives a white precipitate", "AgCl dissolves in water"],
  ["NO₂⁻", "brown fumes of NO₂ on acidification", "white AgBr soluble in dilute NH₃", "CO₂ turns limewater milky"],
  ["F⁻", "CaF₂ may precipitate with Ca²⁺; fluoride etches glass under suitable conditions", "yellow AgI precipitate", "H₂S evolves with acid"],
  ["NH₄⁺", "NH₃ is released on warming with strong base and moist red litmus turns blue", "CO₂ evolves with acid", "AgCl precipitates"],
] as const;
const flameTests = [
  ["Na⁺ in a clean chloride sample", "intense yellow", "lilac", "brick red"],
  ["K⁺ in a clean chloride sample", "lilac (view through cobalt glass if Na⁺ is present)", "intense yellow", "apple green"],
  ["Ca²⁺ in a clean chloride sample", "brick red", "crimson", "blue-green"],
  ["Ba²⁺ in a clean chloride sample", "apple green", "yellow", "lilac"],
  ["Cu²⁺ in a clean sulfate sample", "blue-green", "brick red", "colourless"],
  ["Li⁺ in a clean chloride sample", "crimson red", "yellow", "apple green"],
  ["Sr²⁺ in a clean chloride sample", "crimson", "blue-green", "lilac"],
  ["Cs⁺ in a clean chloride sample", "blue-violet", "yellow", "brick red"],
  ["Rb⁺ in a clean chloride sample", "red-violet", "yellow", "apple green"],
  ["Na⁺ in a clean nitrate sample", "yellow", "blue-violet", "crimson"],
  ["K⁺ in a clean nitrate sample", "lilac", "brick red", "blue-green"],
  ["Ca²⁺ in a clean nitrate sample", "brick red", "yellow", "lilac"],
  ["Ba²⁺ in a clean nitrate sample", "apple green", "crimson", "blue-violet"],
  ["Cu²⁺ in a clean chloride sample", "blue-green", "yellow", "brick red"],
  ["Li⁺ in a clean nitrate sample", "crimson red", "lilac", "apple green"],
] as const;
const functionalTests = [
  ["a carboxylic acid", "effervescence of CO₂ with aqueous NaHCO₃", "silver mirror with Tollens reagent", "orange precipitate with 2,4-DNP only"],
  ["an aldehyde", "silver mirror with Tollens reagent (for suitable aldehydes)", "effervescence with NaHCO₃", "blue precipitate with neutral FeCl₃"],
  ["a carbonyl group", "orange/yellow precipitate with 2,4-DNP", "violet colour with neutral FeCl₃ in every case", "white AgCl with AgNO₃"],
  ["a methyl ketone", "iodoform test gives yellow CHI₃ precipitate", "brown ring with FeSO₄", "effervescence with NaHCO₃"],
  ["a phenolic –OH group", "coloured complex with neutral FeCl₃ (many phenols)", "silver mirror with Tollens reagent", "yellow AgI precipitate"],
  ["an alkene", "decolourisation of bromine solution under suitable conditions", "violet FeCl₃ complex", "CO₂ effervescence with bicarbonate"],
  ["a primary amine", "carbylamine test gives an offensive isocyanide odour", "silver mirror with Tollens reagent", "yellow 2,4-DNP precipitate"],
  ["a starch sample", "blue-black colour with iodine solution", "brick-red precipitate with Fehling solution", "violet colour with nitroprusside"],
  ["a reducing sugar", "brick-red Cu₂O with heated Fehling solution", "white AgCl with AgNO₃", "yellow precipitate with 2,4-DNP"],
  ["an ester", "fruity odour; hydrolysis yields an alcohol and carboxylate/acid", "silver mirror in every case", "CO₂ with bicarbonate at room temperature"],
  ["a primary alcohol", "oxidation can give an aldehyde then a carboxylic acid", "it always gives a carboxylate directly without oxidation", "it gives AgCl with AgNO₃"],
  ["a tertiary alcohol", "resists mild oxidation because the carbon bearing –OH has no hydrogen", "readily oxidises to an aldehyde with PCC", "gives a bicarbonate effervescence"],
  ["an aromatic primary amine", "diazotisation followed by coupling can form a coloured azo dye", "yellow iodoform precipitate in every case", "white BaSO₄ precipitate"],
  ["a haloalkane", "halide ion can be detected after hydrolysis/appropriate treatment with AgNO₃", "silver mirror without reaction", "orange 2,4-DNP precipitate"],
  ["a phenol", "bromine water may decolourise and form a white tribromophenol precipitate", "CO₂ effervescence with NaHCO₃", "brown ring with FeSO₄"],
] as const;
const indicatorData = [
  ["strong acid versus strong base", "methyl orange or phenolphthalein can be chosen because the pH jump is steep", "starch is the acid–base indicator", "no indicator can work"],
  ["weak acid versus strong base", "phenolphthalein is generally suitable", "methyl orange is always the best choice", "litmus has a sharp endpoint at every pH"],
  ["strong acid versus weak base", "methyl orange is generally suitable", "phenolphthalein is always the best choice", "phenolphthalein and methyl orange are redox indicators"],
  ["weak acid versus weak base", "a visual indicator is usually unsuitable because the pH jump is small", "any indicator gives a sharp endpoint", "phenolphthalein is compulsory"],
  ["permanganate redox titration", "KMnO₄ often acts as its own indicator", "methyl orange is required", "starch must be added before every reaction"],
  ["iodometric titration", "starch is added near the endpoint to detect iodine", "phenolphthalein signals the endpoint", "litmus is the only possible indicator"],
  ["acid–base titration near neutral equivalence", "bromothymol blue changes near the relevant pH range", "starch changes at pH 7", "no colour indicator can be used"],
  ["weak acid versus strong base near equivalence", "choose a transition range on the steep basic-side pH jump", "choose a transition below pH 2", "choose an indicator with no transition"],
  ["strong acid versus weak base near equivalence", "choose a transition range on the steep acidic-side pH jump", "choose only a high-pH transition", "choose an indicator that reacts with the analyte"],
  ["complexometric EDTA titration", "a metallochromic indicator can show the metal–indicator displacement", "litmus measures the metal concentration directly", "starch is always required"],
  ["acid–base titration", "the indicator's transition interval should overlap the endpoint pH change", "the indicator should have the same colour at all pH values", "the indicator must precipitate the analyte"],
  ["iodine endpoint", "starch–iodine blue colour disappears when iodine is consumed", "methyl red becomes a silver mirror", "phenolphthalein becomes a yellow precipitate"],
  ["strong acid versus strong base near equivalence", "the endpoint is near the steep pH change, not necessarily exactly pH 7 for every system", "the endpoint is always pH 1", "the equivalence volume depends on indicator colour only"],
  ["weak base versus strong acid", "use an indicator with a transition in the acidic endpoint region", "use an indicator that changes only above pH 11", "use starch as a universal pH probe"],
  ["redox titration with dichromate", "a suitable redox indicator or external endpoint method is used", "phenolphthalein always gives the endpoint", "methyl orange reacts stoichiometrically with Cr₂O₇²⁻"],
] as const;

function practicalChemistry(level: Level, index: number): Case {
  const family = index % 10;
  const variant = Math.floor(index / 10);
  const serial = levelIndex(level) * 5 + variant;
  if (family === 0) {
    const [ion, answer, wrong1, wrong2] = anionTests[(serial + variant * 2) % anionTests.length]!;
    return concept(
      `In a qualitative test, which observation supports the presence of ${ion}?`,
      answer,
      [wrong1, wrong2, "a colourless flame with no other reaction"],
      "Use the specified confirmatory observation and account for the reagent and medium.",
    );
  }
  if (family === 1) {
    const [ion, answer, wrong1, wrong2] = flameTests[(serial + 3 * variant) % flameTests.length]!;
    return concept(
      `What characteristic flame colour is expected for a clean sample containing ${ion}?`,
      answer,
      [wrong1, wrong2, "no flame colour for every metal ion"],
      "Flame colours arise from characteristic electronic transitions; contamination can mask weak colours.",
    );
  }
  if (family === 2) {
    const [group, answer, wrong1, wrong2] = functionalTests[(serial + variant) % functionalTests.length]!;
    return concept(
      `Which observation is the most suitable preliminary test for ${group}?`,
      answer,
      [wrong1, wrong2, "a flame colour alone uniquely proves the group"],
      "Functional-group tests are interpreted with appropriate controls and, where needed, a confirmatory test.",
    );
  }
  if (family === 3) {
    const [system, answer, wrong1, wrong2] = indicatorData[(serial + variant * 2) % indicatorData.length]!;
    return concept(
      `For ${system}, which endpoint-indicator statement is most appropriate?`,
      answer,
      [wrong1, wrong2, "indicator choice cannot affect endpoint visibility"],
      "Indicator selection depends on the pH or potential transition range and the titration curve near equivalence.",
    );
  }
  if (family === 4) {
    const volume = 10 + serial * 5;
    const molarity = (serial + 1) / 20;
    const moles = volume / 1000 * molarity;
    return numeric(
      `${volume} mL of a ${fmt(molarity)} M solution is pipetted into a flask. How many moles of solute were transferred?`,
      moles,
      [molarity * volume, moles * 1000, moles / 10],
      "Moles transferred equal molarity multiplied by volume in litres.",
      3,
    );
  }
  if (family === 5) {
    const titre = 10 + serial * 2;
    const cA = (serial + 2) / 100;
    const cB = 0.1;
    const molesA = cA * titre / 1000;
    const volumeB = molesA / cB * 1000;
    return numeric(
      `${titre} mL of ${fmt(cA)} M monoprotic acid neutralises what volume (mL) of 0.100 M NaOH?`,
      volumeB,
      [titre / 2, titre * 2, cA * titre],
      "For a monoprotic acid, cAVA = cBVB at equivalence.",
      3,
    );
  }
  if (family === 6) {
    const method = [
      ["a burette for delivery", "deliver a variable measured volume while reading the meniscus"],
      ["a volumetric pipette for transfer", "transfer a fixed, calibrated volume accurately"],
      ["a volumetric flask for preparation", "prepare a solution to a calibrated final volume"],
      ["a wash bottle", "rinse the flask walls with distilled water without changing analyte moles"],
      ["a conical flask for swirling", "swirl a reaction mixture while limiting splashing"],
      ["a funnel", "guide liquid into narrow-neck glassware"],
      ["a measuring cylinder", "measure a volume less accurately than a volumetric pipette"],
      ["a balance", "measure mass rather than solution volume"],
      ["a dropper", "add indicator in small drops"],
      ["a white tile", "make a faint endpoint colour easier to observe"],
      ["a burette for titre calculation", "read delivered volume as final minus initial reading"],
      ["a volumetric pipette after draining", "allow residual liquid to drain without blowing out its calibrated tip"],
      ["a volumetric flask at its mark", "make the final meniscus coincide with the calibration mark"],
      ["a conical flask holding analyte", "hold the analyte during titration rather than serve as the volume standard"],
      ["a funnel before initial reading", "remove it from a burette before taking the initial reading"],
    ] as const;
    const [glassware, correct] = method[(serial + variant) % method.length]!;
    return concept(
      `What is the primary use or correct handling of ${glassware} in volumetric analysis?`,
      correct,
      ["use it as a substitute for a calibrated balance", "heat it directly to red heat during titration", "read its volume without observing the meniscus"],
      "Use calibrated volumetric apparatus as designed and read liquid levels at eye height.",
    );
  }
  if (family === 7) {
    const inference = [
      ["a white precipitate forms with Ba²⁺ and remains insoluble in dilute acid", "sulfate is indicated", "nitrate is confirmed", "ammonium is confirmed"],
      ["a gas turns limewater milky", "CO₂ is present among the evolved products", "H₂ is confirmed", "O₂ is confirmed"],
      ["a brown ring forms at the liquid interface after the prescribed reagents", "nitrate is indicated", "chloride is confirmed", "carbonate is confirmed"],
      ["a pungent gas turns moist red litmus blue on warming with alkali", "ammonia is evolved, supporting NH₄⁺", "carbon dioxide is evolved", "chlorine is evolved"],
      ["a black precipitate forms with lead acetate paper after acidification", "sulfide is indicated", "sulfate is confirmed", "fluoride is confirmed"],
      ["an orange precipitate forms with 2,4-DNP", "a carbonyl compound is indicated", "an alkane is confirmed", "a carboxylate is confirmed"],
      ["a yellow precipitate forms in the iodoform test", "a suitable methyl-carbonyl or related group is indicated", "a sulfate ion is confirmed", "every alcohol is confirmed"],
      ["a violet colour appears with neutral FeCl₃", "a phenolic/enolic group may be present", "an alkane is confirmed", "chloride is confirmed"],
      ["an AgCl precipitate dissolves in dilute NH₃", "chloride is supported", "iodide is confirmed", "sulfide is confirmed"],
      ["effervescence with NaHCO₃ releases a gas that turns limewater milky", "a carboxylic acid is supported", "an amine is confirmed", "an alkene is confirmed"],
      ["a pale-yellow AgBr precipitate dissolves only in concentrated NH₃ to a limited extent", "bromide is supported", "chloride is confirmed", "sulfate is confirmed"],
      ["an AgI precipitate remains insoluble in aqueous ammonia", "iodide is supported", "nitrate is confirmed", "carbonate is confirmed"],
      ["acidified permanganate is decolourised as SO₂ is passed through", "sulfite is indicated", "sulfate is confirmed", "chloride is confirmed"],
      ["a yellow precipitate forms with ammonium molybdate in nitric acid", "phosphate is indicated", "carbonate is confirmed", "bromide is confirmed"],
      ["a brick-red precipitate forms when Fehling solution is heated with the sample", "a reducing substance such as a reducing sugar is indicated", "a tertiary amine is confirmed", "a sulfate ion is confirmed"],
    ] as const;
    const [observation, answer, wrong1, wrong2] = inference[(serial + variant * 3) % inference.length]!;
    return concept(
      `A practical test gives this observation: ${observation}. Which inference is best supported?`,
      answer,
      [wrong1, wrong2, "the observation uniquely identifies every possible impurity"],
      "A qualitative observation supports an inference but should be interpreted with the full procedure and confirmatory tests.",
    );
  }
  if (family === 8) {
    const safeHandling = [
      ["concentrated sulfuric acid", "add acid slowly to water with stirring, never water to acid"],
      ["a volatile organic solvent", "work away from ignition sources and use suitable ventilation"],
      ["a burette containing alkali", "rinse it with the titrant before filling and remove air bubbles from the tip"],
      ["a hot crucible", "handle it with tongs and place it on a heat-resistant surface"],
      ["an unknown gas", "do not inhale directly; use the prescribed wafting method only if instructed"],
      ["silver nitrate solution", "avoid skin and clothing contact because it can stain and irritate"],
      ["a volatile acid", "use appropriate ventilation and avoid direct inhalation"],
      ["a reaction mixture that may spatter", "heat gently with suitable eye protection and a controlled setup"],
      ["a sodium-fusion extract", "follow the supervised microscale procedure and keep reactive sodium controlled"],
      ["glass tubing", "inspect for cracks and use suitable protection when handling"],
      ["a flammable hydrocarbon", "keep it away from flames and use an approved heating method"],
      ["a strong base", "wear eye protection and rinse accidental splashes immediately with plenty of water"],
      ["a reagent bottle", "label it and use a clean dropper to avoid contamination"],
      ["a chemical spill", "alert the supervisor and follow the specific spill procedure rather than improvising"],
      ["waste containing heavy-metal ions", "collect it in the designated hazardous-waste container"],
    ] as const;
    const [material, answer] = safeHandling[(serial + variant * 2) % safeHandling.length]!;
    return concept(
      `Which laboratory practice is appropriate when handling ${material}?`,
      answer,
      ["taste it to identify it", "mix it with an unknown reagent without instruction", "return unused reagent to its stock bottle"],
      "Follow the risk assessment, PPE requirements and disposal procedure for the specific chemical and experiment.",
    );
  }
  const unit = [5, 10, 15, 20, 25][variant]!;
  const mass = unit * (serial + 1);
  const molarMass = [18, 44, 58.5, 98, 106][variant]!;
  return numeric(
    `A ${mass} g sample has molar mass ${molarMass} g mol⁻¹. What amount of substance should a quantitative preparation account for?`,
    mass / molarMass,
    [mass * molarMass, molarMass / mass, mass / (2 * molarMass)],
    "The amount of substance is n = m/M; use consistent mass units.",
    3,
  );
}

const chapters: ChapterSpec[] = [
  { chapter: "Chemical Equilibrium", academicClass: "CLASS_11", slug: "chemical-equilibrium", makeCase: chemicalEquilibrium },
  { chapter: "Ionic Equilibrium", academicClass: "CLASS_11", slug: "ionic-equilibrium", makeCase: ionicEquilibrium },
  { chapter: "Redox Reactions", academicClass: "CLASS_11", slug: "redox-reactions", makeCase: redox },
  { chapter: "Classification and Periodicity", academicClass: "CLASS_11", slug: "classification-periodicity", makeCase: periodicity },
  { chapter: "General Organic Chemistry", academicClass: "CLASS_11", slug: "general-organic-chemistry", makeCase: generalOrganic },
  { chapter: "Hydrocarbons", academicClass: "CLASS_11", slug: "hydrocarbons", makeCase: hydrocarbons },
  { chapter: "Principles Related to Practical Chemistry", academicClass: "CLASS_12", slug: "practical-chemistry", makeCase: practicalChemistry },
];

const draftsByChapterAndLevel = chapters.map((spec, chapterIndex) => ({
  spec,
  bank: levels.flatMap((level) => {
    const drafts = Array.from({ length: 50 }, (_, index) => {
      const item = spec.makeCase(level, index);
      return answerAtSlot(item, (index + chapterIndex) % 4);
    });
    return buildMcqGroup(
      `jee-main-chem-gap-${spec.slug}-${level.toLowerCase()}`,
      "JEE_MAIN",
      spec.academicClass,
      "Chemistry",
      level,
      drafts.map((draft) => ({ ...draft, chapter: spec.chapter })),
    );
  }),
}));

export const jeeMainChemistryRemainingGaps: QuestionBankItem[] = draftsByChapterAndLevel.flatMap(({ bank }) => bank);

const allExistingChemistry = [
  ...chemistryBank,
  ...jeeMissingChemistryBank,
  ...jeeMainChemistryGapsBank,
  ...mhtCetChemistryBank,
  ...mhtCetChapterGaps,
  ...neetChemistryBank,
  ...neetChapterGapsBank,
  ...neetPracticalGapsBank,
].filter((question) => question.subject === "Chemistry");

const duplicatePrompts = new Set(
  allExistingChemistry.map((question) => question.text.trim().toLocaleLowerCase()),
);
const internalPrompts = new Set<string>();
const duplicateInternalPrompts: string[] = [];
const invalidQuestions: string[] = [];
for (const question of jeeMainChemistryRemainingGaps) {
  const prompt = question.text.trim().toLocaleLowerCase();
  if (duplicatePrompts.has(prompt)) invalidQuestions.push(`${question.id}: duplicates existing prompt "${question.text}"`);
  if (internalPrompts.has(prompt)) duplicateInternalPrompts.push(`${question.id} ("${question.text}")`);
  internalPrompts.add(prompt);
  const fields = [
    question.id, question.exam, question.academicClass, question.subject, question.chapter,
    question.difficulty, question.type, question.text, question.explanation,
    question.correctAnswer, ...question.options.flatMap((option) => [option.label, option.text]),
  ];
  if (fields.some((value) => typeof value !== "string" || value.length > 191)) {
    invalidQuestions.push(`${question.id}: a source string exceeds 191 characters`);
  }
  if (
    question.options.length !== 4 ||
    new Set(question.options.map((option) => option.text.trim().toLocaleLowerCase())).size !== 4 ||
    !question.options.some((option) => option.label === question.correctAnswer)
  ) {
    invalidQuestions.push(`${question.id}: invalid options or answer label`);
  }
}

const expectedQuestionCount = chapters.length * 3 * 50;
if (
  jeeMainChemistryRemainingGaps.length !== expectedQuestionCount ||
  invalidQuestions.length ||
  duplicateInternalPrompts.length
) {
  throw new Error(
    `JEE Main chemistry remaining-gap bank failed integrity checks: ${jeeMainChemistryRemainingGaps.length}/${expectedQuestionCount} questions; ${invalidQuestions.length} invalid (${invalidQuestions.slice(0, 100).join("; ")}); ${duplicateInternalPrompts.length} repeated prompts (${duplicateInternalPrompts.slice(0, 100).join(", ")}).`,
  );
}

for (const { spec } of draftsByChapterAndLevel) {
  const ids = new Set<string>();
  const prompts = new Set<string>();
  for (const question of jeeMainChemistryRemainingGaps.filter((item) => item.chapter === spec.chapter)) {
    ids.add(question.id);
    prompts.add(question.text.trim().toLocaleLowerCase());
  }
  if (ids.size !== 150 || prompts.size !== 150) {
    throw new Error(`Expected 150 unique items for ${spec.academicClass} ${spec.chapter}; found ${ids.size} IDs and ${prompts.size} prompts.`);
  }
  for (const difficulty of levels) {
    const group = jeeMainChemistryRemainingGaps.filter(
      (question) => question.chapter === spec.chapter && question.difficulty === difficulty,
    );
    if (group.length !== 50) {
      throw new Error(`Expected 50 ${difficulty} questions for ${spec.chapter}; found ${group.length}.`);
    }
    const positions = ["A", "B", "C", "D"].map(
      (label) => group.filter((question) => question.correctAnswer === label).length,
    );
    if (Math.max(...positions) - Math.min(...positions) > 1) {
      throw new Error(`Unbalanced answer positions for ${spec.chapter} ${difficulty}: ${positions.join(",")}.`);
    }
  }
}

if (invalidQuestions.length || duplicateInternalPrompts.length) {
  throw new Error("Unreachable chemistry gap bank validation failure.");
}
