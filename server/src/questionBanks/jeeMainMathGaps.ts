import { buildMcqGroup, type McqDraft } from "./helpers.js";
import type { QuestionBankItem, QuestionDifficulty } from "./types.js";

const sets = "Sets";
const relations = "Relations and Functions";
const complex = "Complex Numbers";
const difficulties: QuestionDifficulty[] = ["BASIC", "MODERATE", "HARD"];
const labels = ["A", "B", "C", "D"] as const;

function mcq(
  chapter: string,
  text: string,
  correct: string,
  wrong: string[],
  seed: number,
  explanation: string,
): McqDraft {
  const choices = [correct, ...wrong].filter((value, index, all) => all.indexOf(value) === index);
  let step = 1;
  while (choices.length < 4) {
    const numericCorrect = Number(correct);
    const candidate = Number.isFinite(numericCorrect)
      ? String(numericCorrect + step)
      : `${correct} (${step})`;
    step++;
    if (!choices.includes(candidate)) choices.push(candidate);
  }
  const slot = seed % 4;
  const options = choices.slice(1, 4);
  options.splice(slot, 0, choices[0]);
  return {
    chapter,
    text,
    options: options as [string, string, string, string],
    answer: labels[slot],
    explanation,
  };
}

function setDraft(i: number, difficulty: QuestionDifficulty): McqDraft {
  const v = (Math.floor(i / 10) + 1);
  const tier = difficulties.indexOf(difficulty);
  const n = v + 3 + tier * 5;
  switch (i % 10) {
    case 0: {
      const a = 7 + v + tier;
      const b = 6 + v;
      const overlap = 2 + (v % 3);
      const answer = a + b - overlap;
      return mcq(sets, `If |A|=${a}, |B|=${b}, and |A∩B|=${overlap}, find |A∪B|.`,
        String(answer), [String(answer + overlap), String(a + b), String(answer - 1)], i,
        `Use |A∪B|=|A|+|B|−|A∩B|=${answer}.`);
    }
    case 1: {
      const answer = 2 ** n;
      return mcq(sets, `A set has ${n} elements. How many subsets does its power set contain?`,
        String(answer), [String(answer / 2), String(answer * 2), String(n * 2)], i,
        `A set with ${n} elements has 2^${n}=${answer} subsets.`);
    }
    case 2: {
      const required = 2 + (v % 2);
      const answer = 2 ** (n - required);
      return mcq(sets, `A set has ${n} elements. How many subsets contain all ${required} specified elements?`,
        String(answer), [String(2 ** n), String(2 ** (n - 1)), String(answer * 2)], i,
        `The other ${n - required} elements are independently included or excluded: 2^${n - required}=${answer}.`);
    }
    case 3: {
      const total = 24 + 2 * v + 10 * tier;
      const a = 10 + v;
      const b = 9 + v;
      const both = 3 + (v % 2);
      const answer = total - a - b + both;
      return mcq(sets, `In a group of ${total}, ${a} study A, ${b} study B, and ${both} study both. How many study neither?`,
        String(answer), [String(total - a - b), String(total - both), String(a + b - both)], i,
        `By inclusion-exclusion, neither=${total}−(${a}+${b}−${both})=${answer}.`);
    }
    case 4: {
      const universe = 18 + v + tier;
      const size = 8 + v;
      const answer = universe - size;
      return mcq(sets, `If U has ${universe} elements and A⊆U has ${size}, find |Aᶜ|.`,
        String(answer), [String(size), String(universe + size), String(answer + 1)], i,
        `|Aᶜ|=|U|−|A|=${universe}−${size}=${answer}.`);
    }
    case 5: {
      const lo = v;
      const hi = v + 7 + tier;
      const lo2 = v + 3;
      const hi2 = v + 10;
      const answer = Math.min(hi, hi2) - Math.max(lo, lo2) + 1;
      return mcq(sets, `How many integers belong to [${lo},${hi}]∩[${lo2},${hi2}]?`,
        String(answer), [String(answer + 2), String(hi - lo + 1), String(answer - 1)], i,
        `The intersection is [${lo2},${hi}], containing ${hi}−${lo2}+1=${answer} integers.`);
    }
    case 6: {
      const a = [1, 2, 3, 4 + v + 10 * tier];
      const b = [2, 4 + v + 10 * tier, 5 + v + 10 * tier];
      const answer = `{1, 3}`;
      const wrong = [`{2, ${4 + v + 10 * tier}}`, `{1, 2, 3}`, `{1, 3, ${5 + v + 10 * tier}}`];
      return mcq(sets, `For A={${a.join(",")}} and B={${b.join(",")}}, find A\\B.`,
        answer, wrong, i, `A\\B contains exactly the elements of A not present in B: {1, 3}.`);
    }
    case 7: {
      const a = 8 + v;
      const b = 7 + v + tier;
      const overlap = 2 + (v % 3);
      const answer = a + b - 2 * overlap;
      return mcq(sets, `If |A|=${a}, |B|=${b}, and |A∩B|=${overlap}, find |A△B|.`,
        String(answer), [String(a + b), String(a + b - overlap), String(2 * overlap)], i,
        `|A△B|=|A|+|B|−2|A∩B|=${answer}.`);
    }
    case 8: {
      const a = 2 + v;
      const b = 3 + v + tier;
      const answer = a * b;
      return mcq(sets, `If |A|=${a} and |B|=${b}, how many ordered pairs are in A×B?`,
        String(answer), [String(a + b), String(2 * a * b), String(answer - 1)], i,
        `|A×B|=|A||B|=${a}×${b}=${answer}.`);
    }
    default: {
      const a = 8 + v + tier * 5;
      const b = 7 + v + tier * 5;
      const c = 6 + v + tier * 5;
      const ab = 3 + tier;
      const ac = 2 + tier;
      const bc = 2 + tier;
      const triple = 1;
      const answer = a + b + c - ab - ac - bc + triple;
      return mcq(sets, `For three sets, |A|=${a}, |B|=${b}, |C|=${c}; pair intersections are ${ab}, ${ac}, ${bc}, and the triple intersection is ${triple}. Find |A∪B∪C|.`,
        String(answer), [String(a + b + c - ab - ac - bc), String(a + b + c - triple), String(answer + triple)], i,
        `Apply three-set inclusion-exclusion: sum singles−sum pairs+triple=${answer}.`);
    }
  }
}

function relationDraft(i: number, difficulty: QuestionDifficulty): McqDraft {
  const v = Math.floor(i / 10) + 1;
  const tier = difficulties.indexOf(difficulty);
  const n = 2 + v + tier * 5;
  switch (i % 10) {
    case 0: {
      const a = 2 + v;
      const b = 1 + tier;
      const x = v + 2;
      const answer = a * x + b;
      return mcq(relations, `For f(x)=${a}x+${b}, find f(${x}).`, String(answer),
        [String(a * x - b), String(a + x + b), String(answer + a)], i,
        `Substitution gives f(${x})=${a}(${x})+${b}=${answer}.`);
    }
    case 1: {
      const a = 1 + (v % 3);
      const b = 2 + v + tier * 10;
      const answer = b;
      return mcq(relations, `Find the domain of f(x)=√(x−${b}) over the reals.`,
        `[${b}, ∞)`, [`(${b}, ∞)`, `ℝ`, `(-∞, ${b}]`], i,
        `The radicand must satisfy x−${b}≥0, so x≥${b}.`);
    }
    case 2: {
      const a = 2 + v;
      const b = 1 + tier;
      const answer = 2 ** (a * b);
      return mcq(relations, `How many relations are there from an ${a}-element set to a ${b}-element set?`,
        String(answer), [String(a * b), String(2 ** (a + b)), String(a ** b)], i,
        `A relation is any subset of the ${a * b} ordered pairs, giving 2^${a * b}=${answer}.`);
    }
    case 3: {
      const domain = 2 + v;
      const codomain = 2 + tier;
      const answer = codomain ** domain;
      return mcq(relations, `How many functions map a ${domain}-element set into a ${codomain}-element set?`,
        String(answer), [String(domain ** codomain), String(domain * codomain), String(answer + codomain)], i,
        `Each of ${domain} inputs has ${codomain} independent output choices: ${codomain}^${domain}=${answer}.`);
    }
    case 4: {
      const m = 4 + v + tier * 5;
      const r = 2 + (v % 2);
      const answer = Array.from({ length: r }, (_, j) => m - j).reduce((p, q) => p * q, 1);
      return mcq(relations, `How many one-to-one functions map a ${r}-element set into a ${m}-element set?`,
        String(answer), [String(m ** r), String(m * r), String(answer / r)], i,
        `Choose distinct images in order: ${m}P${r}=${answer}.`);
    }
    case 5: {
      const a = 1 + v;
      const b = 2 + tier;
      const x = 1 + v + tier;
      const first = 2 * x + a;
      const answer = first * 3 + b;
      return mcq(relations, `Let f(x)=2x+${a} and g(x)=3x+${b}. Find (g∘f)(${x}).`,
        String(answer), [String(3 * x + b), String(first + b), String(answer - 3)], i,
        `f(${x})=${first}; then g(${first})=3(${first})+${b}=${answer}.`);
    }
    case 6: {
      const a = 2 + v;
      const b = 1 + tier;
      const y = 2 + v + tier;
      const answer = (y - b) / a;
      const formatted = Number.isInteger(answer) ? String(answer) : `${y - b}/${a}`;
      const alternatives = [String(y + b), String(y / a), String((y - b + 1) / a)];
      return mcq(relations, `If f(x)=${a}x+${b}, find f⁻¹(${y}).`, formatted, alternatives, i,
        `Solve y=${a}x+${b} for x: f⁻¹(${y})=(${y}−${b})/${a}=${formatted}.`);
    }
    case 7: {
      const answer = tier === 0 ? "equivalence relation" : "equivalence relation";
      return mcq(relations, `On integers, define aRb when ${n} divides a−b. Which property set does R have?`,
        answer, ["reflexive only", "symmetric but not transitive", "neither symmetric nor transitive"], i,
        `Congruence modulo ${n} is reflexive, symmetric, and transitive; hence it is an equivalence relation.`);
    }
    case 8: {
      const a = 2 + v;
      const b = 1 + tier;
      return mcq(relations, `For f(x)=2x+${b} with domain {1,2,…,${a}}, how many distinct values are in its range?`,
        String(a), [String(2 * a + b), String(a + 1), String(a - 1)], i,
        `The linear function is injective, so each of the ${a} inputs has a distinct image. Answer: ${a}.`);
    }
    default: {
      const a = 2 + v;
      const b = 1 + tier;
      const y = 3 + v;
      const answer = (y - b) / a;
      const val = Number.isInteger(answer) ? String(answer) : `${y - b}/${a}`;
      return mcq(relations, `If f(x)=${a}x+${b}, evaluate (f⁻¹∘f)(${y}).`,
        String(y), [val, String(y + 1), String(a * y + b)], i,
        `f is invertible, so f⁻¹(f(${y}))=${y}.`);
    }
  }
}

function complexDraft(i: number, difficulty: QuestionDifficulty): McqDraft {
  const v = Math.floor(i / 10) + 1;
  const tier = difficulties.indexOf(difficulty);
  const a = 1 + v + tier;
  const b = 2 + (v % 4);
  switch (i % 10) {
    case 0: {
      const c = 2 + tier;
      const d = 1 + v;
      const answer = `${a + c} + ${b + d}i`;
      return mcq(complex, `For z₁=${a}+${b}i and z₂=${c}+${d}i, find z₁+z₂.`,
        answer, [`${a + c} + ${b - d}i`, `${a - c} + ${b + d}i`, `${a + c + b + d}i`], i,
        `Add real and imaginary parts separately: z₁+z₂=${answer}.`);
    }
    case 1: {
      const c = 1 + (v % 3);
      const d = 2 + tier;
      const real = a * c - b * d;
      const imag = a * d + b * c;
      const answer = `${real} + ${imag}i`;
      return mcq(complex, `Multiply (${a}+${b}i)(${c}+${d}i).`, answer,
        [`${real} − ${imag}i`, `${a * c + b * d} + ${imag}i`, `${real} + ${a * d - b * c}i`], i,
        `Expand and use i²=−1: real part ${real}, imaginary part ${imag}.`);
    }
    case 2: {
      const answer = `${a} − ${b}i`;
      return mcq(complex, `Find the conjugate of ${a}+${b}i.`, answer,
        [`−${a} + ${b}i`, `${b} + ${a}i`, `${a} + ${b}i`], i,
        `Complex conjugation changes the sign of the imaginary part only.`);
    }
    case 3: {
      const exponent = 4 * v + 1 + tier;
      const answer = ["1", "i", "−1", "−i"][exponent % 4];
      return mcq(complex, `Evaluate i^${exponent}.`, answer, ["1", "i", "−1", "−i"].filter(x => x !== answer), i,
        `Powers of i repeat every four; ${exponent} mod 4 is ${exponent % 4}.`);
    }
    case 4: {
      const answer = a * a + b * b;
      return mcq(complex, `If z=${a}+${b}i, find z·z̄.`, String(answer),
        [String(a * a - b * b), String(2 * a * b), String(answer + 1)], i,
        `z·z̄=|z|²=${a}²+${b}²=${answer}.`);
    }
    case 5: {
      const answer = `${b} − ${a}i`;
      return mcq(complex, `Simplify (${a}+${b}i)/i.`, answer,
        [`${b} + ${a}i`, `${a} − ${b}i`, `−${b} + ${a}i`], i,
        `1/i=−i, so (${a}+${b}i)/i=${b}−${a}i.`);
    }
    case 6: {
      const answer = a * a - b * b;
      return mcq(complex, `Find Re[(${a}+${b}i)²].`, String(answer),
        [String(a * a + b * b), String(2 * a * b), String(b * b - a * a)], i,
        `The square is (a²−b²)+2abi, so its real part is ${a}²−${b}²=${answer}.`);
    }
    case 7: {
      const real = 3 + v + tier * 5;
      return mcq(complex, `If z+z̄=${2 * real}, find Re(z).`, String(real),
        [String(2 * real), String(-real), "0"], i,
        `For z=x+iy, z+z̄=2x; hence x=${real}.`);
    }
    case 8: {
      const radius = 2 + v + tier;
      return mcq(complex, `The locus |z−(${a}+${b}i)|=${radius} is a circle. Find its radius.`,
        String(radius), [String(radius * 2), String(radius ** 2), String(radius - 1)], i,
        `In |z−z₀|=r, the radius is r=${radius}.`);
    }
    default: {
      const m = 3 + v + tier * 5;
      const answer = `0`;
      return mcq(complex, `Let ω be a non-real cube root of unity. Find 1+ω+ω²+…+ω^${3 * m - 1}.`,
        answer, ["1", String(m), String(-1)], i,
        `Powers repeat in blocks of three, and 1+ω+ω²=0; each block sums to zero.`);
    }
  }
}

function group(chapter: string, difficulty: QuestionDifficulty, prefix: string): QuestionBankItem[] {
  const drafts = Array.from({ length: 50 }, (_, i) =>
    chapter === sets ? setDraft(i, difficulty)
      : chapter === relations ? relationDraft(i, difficulty)
        : complexDraft(i, difficulty));
  return buildMcqGroup(prefix, "JEE_MAIN", "CLASS_11", "Mathematics", difficulty, drafts);
}

export const jeeMainMathGaps: QuestionBankItem[] = difficulties.flatMap((difficulty) => [
  ...group(sets, difficulty, `jee-main-math-sets-${difficulty.toLowerCase()}`),
  ...group(relations, difficulty, `jee-main-math-relations-${difficulty.toLowerCase()}`),
  ...group(complex, difficulty, `jee-main-math-complex-${difficulty.toLowerCase()}`),
]);

export default jeeMainMathGaps;
