import { buildMcqGroup, type McqDraft } from "./helpers.js";
import { questionBank as coreMathBank } from "./mathematics.js";
import { jeeMainMathGaps } from "./jeeMainMathGaps.js";
import { jeeMainMathRemainingGaps } from "./jeeMainMathRemainingGaps.js";
import { mhtCetMathBank } from "./mhtCetMath.js";
import type { AcademicClass, QuestionBankItem, QuestionDifficulty } from "./types.js";

type ChapterSpec = {
  chapter: string;
  academicClass: AcademicClass;
  kind: string;
};

const chapters: ChapterSpec[] = [
  { chapter: "Sets", academicClass: "CLASS_11", kind: "SETS" },
  { chapter: "Relations and Functions", academicClass: "CLASS_11", kind: "REL_XI" },
  { chapter: "Trigonometric Functions", academicClass: "CLASS_11", kind: "TRIG" },
  { chapter: "Complex Numbers", academicClass: "CLASS_11", kind: "COMPLEX" },
  { chapter: "Permutations and Combinations", academicClass: "CLASS_11", kind: "PC" },
  { chapter: "Binomial Theorem", academicClass: "CLASS_11", kind: "BINOMIAL" },
  { chapter: "Sequences and Series", academicClass: "CLASS_11", kind: "SEQUENCE" },
  { chapter: "Straight Lines", academicClass: "CLASS_11", kind: "LINE" },
  { chapter: "Conic Sections", academicClass: "CLASS_11", kind: "CONIC" },
  { chapter: "Introduction to Three Dimensional Geometry", academicClass: "CLASS_11", kind: "3D_XI" },
  { chapter: "Limits and Derivatives", academicClass: "CLASS_11", kind: "LIMIT" },
  { chapter: "Statistics", academicClass: "CLASS_11", kind: "STAT" },
  { chapter: "Probability", academicClass: "CLASS_11", kind: "PROB_XI" },
  { chapter: "Relations and Functions", academicClass: "CLASS_12", kind: "REL_XII" },
  { chapter: "Inverse Trigonometric Functions", academicClass: "CLASS_12", kind: "INV_TRIG" },
  { chapter: "Continuity and Differentiability", academicClass: "CLASS_12", kind: "CONT_DIFF" },
  { chapter: "Applications of Derivatives", academicClass: "CLASS_12", kind: "AOD" },
  { chapter: "Integrals", academicClass: "CLASS_12", kind: "INTEGRAL" },
  { chapter: "Applications of Integrals", academicClass: "CLASS_12", kind: "AREA" },
  { chapter: "Differential Equations", academicClass: "CLASS_12", kind: "DIFF_EQ" },
  { chapter: "Vector Algebra", academicClass: "CLASS_12", kind: "VECTOR" },
  { chapter: "Three Dimensional Geometry", academicClass: "CLASS_12", kind: "3D_XII" },
  { chapter: "Probability", academicClass: "CLASS_12", kind: "PROB_XII" },
];

const difficulties: QuestionDifficulty[] = ["BASIC", "MODERATE", "HARD"];
const labels = ["A", "B", "C", "D"] as const;
const clean = (value: number): string => {
  if (Object.is(value, -0)) return "0";
  return Number.isInteger(value) ? String(value) : String(Number(value.toFixed(4)));
};
const choose = (n: number, r: number): number => {
  const k = Math.min(r, n - r);
  let result = 1;
  for (let j = 1; j <= k; j++) result = (result * (n - k + j)) / j;
  return Math.round(result);
};
const permute = (n: number, r: number): number =>
  Array.from({ length: r }, (_, j) => n - j).reduce((product, value) => product * value, 1);

function draft(
  chapter: string,
  text: string,
  correct: string,
  wrong: string[],
  slotSeed: number,
  explanation: string,
): McqDraft {
  const choices = [correct, ...wrong].filter((value, index, all) => all.indexOf(value) === index);
  let offset = 1;
  while (choices.length < 4) {
    const candidate = `${correct} (${offset++})`;
    if (!choices.includes(candidate)) choices.push(candidate);
  }
  const slot = slotSeed % 4;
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

function numeric(
  chapter: string,
  text: string,
  answer: number,
  slotSeed: number,
  explanation: string,
  distractors?: number[],
): McqDraft {
  const correct = clean(answer);
  const wrong = (distractors ?? [answer + 1, answer - 1, answer + 2]).map(clean);
  return draft(chapter, text, correct, wrong, slotSeed, explanation);
}

function textAnswer(
  chapter: string,
  text: string,
  answer: string,
  wrong: string[],
  slotSeed: number,
  explanation: string,
): McqDraft {
  return draft(chapter, text, answer, wrong, slotSeed, explanation);
}

function question(spec: ChapterSpec, i: number, tier: number): McqDraft {
  const baseV = Math.floor(i / 10) + 1;
  const v = baseV + tier * 5;
  const mode = i % 10;
  const n = v + 3 + tier * 5;
  const m = v + 2 + tier * 3;
  const chapter = spec.chapter;

  switch (spec.kind) {
    case "SETS": {
      const a = n + 4;
      const b = n + 3;
      const overlap = v + 5;
      switch (mode) {
        case 0: return numeric(chapter, `How many subsets does an ${n}-element set have?`, 2 ** n, i, `A set of size ${n} has 2^${n} subsets.`);
        case 1: return numeric(chapter, `If |A|=${a}, |B|=${b}, |A∩B|=${overlap}, find |A∪B|.`, a + b - overlap, i, `Use |A∪B|=|A|+|B|−|A∩B|.`);
        case 2: return numeric(chapter, `A universal set has ${a} elements and a subset has ${b}. Find the complement size.`, a - b, i, `The complement has ${a}−${b}=${a - b} elements.`);
        case 3: return numeric(chapter, `If |A|=${n} and |B|=${m}, find |A×B|.`, n * m, i, `|A×B|=|A||B|=${n}×${m}.`);
        case 4: return numeric(chapter, `If |A|=${a}, |B|=${b}, and |A∩B|=${overlap}, find |A△B|.`, a + b - 2 * overlap, i, `|A△B|=|A|+|B|−2|A∩B|.`);
        case 5: return numeric(chapter, `A set has ${n} elements. How many proper subsets does it have?`, 2 ** n - 1, i, `There are 2^${n} subsets; exclude the set itself.`);
        case 6: return numeric(chapter, `A set has ${n} elements. How many subsets contain 2 specified elements?`, 2 ** (n - 2), i, `The other ${n - 2} elements are independently chosen.`);
        case 7: return numeric(chapter, `If |A|=${a}, |B|=${b}, and |A∪B|=${a + b - overlap}, find |A∩B|.`, overlap, i, `Rearrange inclusion-exclusion: |A∩B|=|A|+|B|−|A∪B|.`);
        case 8: return numeric(chapter, `If |A|=${n}, how many nonempty subsets does A have?`, 2 ** n - 1, i, `Subtract the empty subset from the 2^${n} subsets.`);
        default: return numeric(chapter, `For |A|=${a}, |B|=${b}, |A∩B|=${overlap}, find |A\\B|.`, a - overlap, i, `Remove the ${overlap} shared elements from A.`);
      }
    }
    case "REL_XI": {
      const d = v + 15;
      const c = v + 18;
      const fnSlope = v + 9 + tier * 3;
      const fnInput = n + 10;
      switch (mode) {
        case 0: return numeric(chapter, `What is the maximum size of a relation from a ${d}-element set to a ${c}-element set?`, d * c, i, `A relation can contain every one of the ${d * c} ordered pairs.`);
        case 1: return textAnswer(chapter, `How many functions map a ${d}-element set into a ${c}-element set?`, `${c}^${d}`, [`${d}^${c}`, `${d * c}`, `${c + 1}^${d}`], i, `Each input has ${c} choices, giving ${c}^${d}.`);
        case 2: return numeric(chapter, `For f(x)=${fnSlope}x+${v}, find f(${fnInput}).`, fnSlope * fnInput + v, i, `Substitution gives ${fnSlope}(${fnInput})+${v}.`);
        case 3: return textAnswer(chapter, `Find the real domain of f(x)=√(x−${n + 30}).`, `[${n + 30}, ∞)`, [`(${n + 30}, ∞)`, `ℝ`, `(-∞, ${n + 30}]`], i, `The radicand requires x−${n + 30}≥0.`);
        case 4: return numeric(chapter, `If f(x)=x² on {−${n},0,${n}}, find the range size.`, 2, i, `The distinct outputs are 0 and ${n}².`);
        case 5: return numeric(chapter, `The Cartesian product of sets of sizes ${v + 11} and ${v + 13} contains how many ordered pairs?`, (v + 11) * (v + 13), i, `Multiply the two set sizes.`);
        case 6: return textAnswer(chapter, `How many one-to-one functions map a ${v + 1}-element set into an ${n + 5}-element set?`, `${n + 5}P${v + 1}`, [`${v + 1}P${n + 5}`, `${n + 5}^${v + 1}`, `${n + 5}C${v + 1}`], i, `Choose distinct images in order: ${n + 5}P${v + 1}.`);
        case 7: return numeric(chapter, `For f(x)=${fnSlope}x+${v}, find x when f(x)=${fnInput}.`, (fnInput - v) / fnSlope, i, `Solve ${fnSlope}x+${v}=${fnInput}.`);
        case 8: return numeric(chapter, `If f(x)=2x+${v} and g(x)=x+${m}, find (g∘f)(1).`, 2 + v + m, i, `f(1)=${2 + v}; then g(f(1))=${2 + v}+${m}.`);
        default: return textAnswer(chapter, `On integers, aRb iff ${n} divides a−b. Which describes R?`, "equivalence relation", ["reflexive only", "symmetric but not transitive", "neither symmetric nor transitive"], i, `Congruence modulo ${n} is reflexive, symmetric, and transitive.`);
      }
    }
    case "TRIG": {
      const k = n + 200 + mode;
      switch (mode) {
        case 0: return numeric(chapter, `Evaluate sin(${k}π/2).`, Math.round(Math.sin(k * Math.PI / 2)), i, `Reduce ${k} modulo 4 to evaluate the exact sine.`);
        case 1: return numeric(chapter, `Evaluate cos(${k}π/2).`, Math.round(Math.cos(k * Math.PI / 2)), i, `Reduce ${k} modulo 4 to evaluate the exact cosine.`);
        case 2: return numeric(chapter, `If tan θ=${k}, find sec²θ.`, 1 + k * k, i, `sec²θ=1+tan²θ.`);
        case 3: return numeric(chapter, `Find the period in radians of sin(${k}x).`, 2 * Math.PI / k, i, `The period is 2π/|${k}|.`);
        case 4: return numeric(chapter, `How many zeros of sin x lie strictly in (0, ${k}π)?`, k - 1, i, `The interior zeros are π,2π,…,(${k - 1})π.`);
        case 5: return numeric(chapter, `How many solutions of cos x=1 lie in [0, ${k}π]?`, Math.floor(k / 2) + 1, i, `Solutions are x=2rπ, including both interval endpoints.`);
        case 6: return numeric(chapter, `If sin θ=${n}/${n + 1} and θ is acute, find cos θ.`, Math.sqrt(2 * n + 1) / (n + 1), i, `cos θ=√(1−sin²θ)=√(${2 * n + 1})/${n + 1}.`);
        case 7: return numeric(chapter, `Evaluate sin²(${k}π/2)+cos²(${k}π/2).`, 1, i, `Use sin²u+cos²u=1.`);
        case 8: {
          const tangent = baseV + 5 * tier;
          return numeric(chapter, `If tan θ=${tangent}, find (1−tan²θ)/(1+tan²θ).`, (1 - tangent * tangent) / (1 + tangent * tangent), i, `The expression equals cos 2θ by the double-angle identity.`);
        }
        default: return numeric(chapter, `How many solutions of sin x=0 lie in [0, ${k}π]?`, k + 1, i, `The solutions are x=rπ for r=0,1,…,${k}.`);
      }
    }
    case "COMPLEX": {
      const a = n + 100;
      const b = v + tier + 1;
      const power = n + 100;
      switch (mode) {
        case 0: return numeric(chapter, `Find |${a}+${b}i|².`, a * a + b * b, i, `|a+bi|²=a²+b².`);
        case 1: return textAnswer(chapter, `If z=${a}+${b}i, find z̄.`, `${a}−${b}i`, [`${a}+${b}i`, `−${a}+${b}i`, `−${a}−${b}i`], i, `Conjugation changes the sign of the imaginary part.`);
        case 2: return numeric(chapter, `Find the real part of (${a}+${b}i)+(${b}−${a}i).`, a + b, i, `Add real parts: ${a}+${b}=${a + b}.`);
        case 3: return numeric(chapter, `Find the coefficient of i in (${a}+${b}i)².`, 2 * a * b, i, `The imaginary term in the square is 2ab i.`);
        case 4: return numeric(chapter, `Evaluate i^${power}.`, [1, 0, -1, 0][power % 4], i, `Powers of i repeat every four exponents.`);
        case 5: return numeric(chapter, `For z=${a}+${b}i, find z z̄.`, a * a + b * b, i, `z z̄=|z|²=${a}²+${b}².`);
        case 6: return numeric(chapter, `If z+z̄=${2 * a}, find Re(z).`, a, i, `For z=x+iy, z+z̄=2x.`);
        case 7: return numeric(chapter, `If |z−(${a}+${b}i)|=${n + 4}, find the circle's radius.`, n + 4, i, `In |z−z₀|=r, the radius is r.`);
        case 8: return numeric(chapter, `Find the modulus of (${a}+${b}i)(${a}−${b}i).`, a * a + b * b, i, `The product is a²+b², a nonnegative real number.`);
        default: return numeric(chapter, `How many distinct complex roots does z^${n + 30}=1 have?`, n + 30, i, `The equation z^${n + 30}=1 has ${n + 30} distinct roots.`);
      }
    }
    case "PC": {
      const total = n + 1007;
      const r = 2 + (v % 3);
      switch (mode) {
        case 0: return numeric(chapter, `How many ordered arrangements of ${r} objects can be chosen from ${total}?`, permute(total, r), i, `The count is ${total}P${r}.`);
        case 1: return numeric(chapter, `How many groups of ${r} can be chosen from ${total} distinct objects?`, choose(total, r), i, `Order is irrelevant, so use C(${total},${r}).`);
        case 2: return numeric(chapter, `From ${total} people, select and arrange ${r} in a row. How many outcomes are possible?`, permute(total, r), i, `Choose and order ${r} people: ${total}P${r}.`);
        case 3: return numeric(chapter, `How many ${r}-digit numbers use distinct digits from 1 through ${total}?`, permute(total, r), i, `Choose ${r} distinct digits in order.`);
        case 4: return numeric(chapter, `How many ways can ${r} people be selected from ${total} if one specified person must be included?`, choose(total - 1, r - 1), i, `Fix that person, then choose ${r - 1} of the other ${total - 1}.`);
        case 5: return numeric(chapter, `How many ways can ${r} people be selected from ${total} if one specified person is excluded?`, choose(total - 1, r), i, `Choose all ${r} from the remaining ${total - 1}.`);
        case 6: return numeric(chapter, `From ${total} letters, count arrangements of ${r} chosen letters when one specified pair is identical.`, choose(total - 2, r - 2) * permute(r, r) / 2, i, `Choose the other ${r - 2} letters, then arrange with the identical pair.`);
        case 7: return numeric(chapter, `How many diagonals does a convex ${total}-gon have?`, total * (total - 3) / 2, i, `A convex n-gon has n(n−3)/2 diagonals.`);
        case 8: return numeric(chapter, `How many ways can ${r} distinct prizes be awarded to ${total} people, at most one each?`, permute(total, r), i, `Award distinct prizes in order: ${total}P${r}.`);
        default: return numeric(chapter, `How many nonempty subsets of size at most ${r} can be selected from ${total} objects?`, Array.from({ length: r }, (_, j) => choose(total, j + 1)).reduce((a, b) => a + b, 0), i, `Sum C(${total},j) for j=1,…,${r}.`);
      }
    }
    case "BINOMIAL": {
      const power = n + 100;
      const r = 1 + ((mode + v) % Math.min(5, power));
      switch (mode) {
        case 0: return numeric(chapter, `Find the coefficient of x^${r} in (1+x)^${power}.`, choose(power, r), i, `The coefficient is C(${power},${r}).`);
        case 1: return textAnswer(chapter, `Find the sum of all coefficients in (1+x)^${power}.`, `2^${power}`, [`${power}²`, `2${power}`, `${power}!`], i, `Set x=1 to obtain 2^${power}.`);
        case 2: return textAnswer(chapter, `Find the coefficient of x^${r} in (2+x)^${power}.`, `${choose(power, r)}·2^${power - r}`, [`${choose(power, r)}·2^${r}`, `${choose(power, r)}`, `2^${power}`], i, `The coefficient is C(${power},${r})2^(${power}−${r}).`);
        case 3: return numeric(chapter, `Find the coefficient of x^${r} in (1−x)^${power}.`, (r % 2 ? -1 : 1) * choose(power, r), i, `The coefficient is (−1)^${r}C(${power},${r}).`);
        case 4: return numeric(chapter, `How many terms are in the expansion of (a+b)^${power}?`, power + 1, i, `The powers of a run from ${power} down to 0.`);
        case 5: return numeric(chapter, `Find the coefficient of x^${power - 1} in (1+x)^${power}.`, power, i, `The coefficient is C(${power},1)=${power}.`);
        case 6: return numeric(chapter, `Find the middle coefficient of (1+x)^${2 * v + 2}.`, choose(2 * v + 2, v + 1), i, `For an even exponent, the middle coefficient is C(${2 * v + 2},${v + 1}).`);
        case 7: return numeric(chapter, `Find the constant term in (x²+1/x)^${power}.`, (power % 3 === 0 ? choose(power, power / 3) : 0), i, `The x-exponent is ${3}j−${power}; it is zero only when 3 divides ${power}.`);
        case 8: return textAnswer(chapter, `Find the sum of even-indexed coefficients in (1+x)^${power}.`, `2^${power - 1}`, [`2^${power}`, `${power - 1}`, `${power}²`], i, `Even and odd coefficient sums are each half of 2^${power}.`);
        default: return numeric(chapter, `Find the ratio of coefficients of x^${r + 1} and x^${r} in (1+x)^${power}.`, (power - r) / (r + 1), i, `The ratio is C(n,r+1)/C(n,r)=(n−r)/(r+1).`);
      }
    }
    case "SEQUENCE": {
      const first = v + tier + 1;
      const diff = v + 2;
      const ratio = 2;
      const term = n + 4;
      switch (mode) {
        case 0: return numeric(chapter, `An AP has first term ${first} and common difference ${diff}. Find its ${term}th term.`, first + (term - 1) * diff, i, `a_n=a+(n−1)d.`);
        case 1: return numeric(chapter, `Find the sum of the first ${term} terms of the AP ${first}, ${first + diff}, … .`, term * (2 * first + (term - 1) * diff) / 2, i, `S_n=n[2a+(n−1)d]/2.`);
        case 2: return numeric(chapter, `A GP has first term ${first} and ratio 2. Find its ${v + 3}rd term.`, first * 2 ** (v + 2), i, `a_n=ar^(n−1).`);
        case 3: return numeric(chapter, `Find the sum of the first ${v + 3} terms of the GP ${first}, ${2 * first}, … .`, first * (2 ** (v + 3) - 1), i, `S_n=a(r^n−1)/(r−1) for r=2.`);
        case 4: return numeric(chapter, `Find the sum to infinity of a GP with first term ${first} and ratio 1/2.`, 2 * first, i, `S∞=a/(1−r)=${first}/(1−1/2).`);
        case 5: return numeric(chapter, `An AP has ${term}th term ${first + (term - 1) * diff}. Its first term is ${first}. Find d.`, diff, i, `a_n=a+(n−1)d; solve for d.`);
        case 6: return numeric(chapter, `Insert one arithmetic mean between ${first} and ${first + 2 * diff}.`, first + diff, i, `The mean is halfway between the endpoints.`);
        case 7: return numeric(chapter, `Find the sum 1+2+…+${term}.`, term * (term + 1) / 2, i, `The first n positive integers sum to n(n+1)/2.`);
        case 8: return numeric(chapter, `Find the sum of the first ${v + 2} odd positive integers.`, (v + 2) ** 2, i, `The first n odd integers sum to n².`);
        default: return numeric(chapter, `For the AP with first term ${first} and difference ${diff}, find a_${term}−a_${term - 1}.`, diff, i, `Consecutive AP terms differ by the common difference.`);
      }
    }
    case "LINE": {
      const x1 = v + tier;
      const y1 = 2 * v + 1;
      const slope = v + 1;
      switch (mode) {
        case 0: return numeric(chapter, `Find the slope through (${x1},${y1}) and (${x1 + 2},${y1 + 2 * slope}).`, slope, i, `m=(y₂−y₁)/(x₂−x₁).`);
        case 1: return numeric(chapter, `Find the y-intercept of the line y=${slope}x+${y1}.`, y1, i, `At x=0, y=${y1}.`);
        case 2: return numeric(chapter, `Find the x-intercept of ${slope}x+y=${n}.`, n / slope, i, `Set y=0 and solve ${slope}x=${n}.`);
        case 3: return numeric(chapter, `Find the slope of a line perpendicular to y=${slope}x+${y1}.`, -1 / slope, i, `Perpendicular slopes have product −1.`);
        case 4: return numeric(chapter, `Evaluate 2x−3y for the intersection of y=x+${v} and y=−x+${n}.`, 2 * ((n - v) / 2) - 3 * ((n + v) / 2), i, `Equating gives x=(${n}−${v})/2 and y=(${n}+${v})/2.`);
        case 5: return numeric(chapter, `Find the squared distance from (${x1},${y1}) to the line y=${y1}.`, 0, i, `The point lies on the line.`);
        case 6: return numeric(chapter, `Find the distance between (${x1},${y1}) and (${x1 + 3},${y1 + 4}).`, 5, i, `Distance=√(3²+4²)=5.`);
        case 7: return numeric(chapter, `Find the sum of coordinates of the midpoint of (${x1},${y1}) and (${x1 + 2},${y1 + 4}).`, x1 + y1 + 3, i, `The midpoint coordinates are (${x1 + 1},${y1 + 2}).`);
        case 8: return numeric(chapter, `Find the angle-bisector slope for the lines y=${slope}x and y=−${slope}x through the origin.`, 0, i, `The x-axis is an angle bisector.`);
        default: return numeric(chapter, `Find the value of y on y=${slope}x+${y1} when x=${v + 2}.`, slope * (v + 2) + y1, i, `Substitute x=${v + 2} in the line equation.`);
      }
    }
    case "CONIC": {
      const p = n;
      const a = n + 2;
      const b = n;
      switch (mode) {
        case 0: return numeric(chapter, `Find the radius of x²+y²−${2 * v}x+${2 * tier}y=${p * p - v * v - tier * tier}.`, p, i, `Complete squares to get radius²=${p * p}.`);
        case 1: return numeric(chapter, `For y²=${4 * p}x, find the focus distance from the vertex.`, p, i, `For y²=4ax, the focus is ${p} units from the vertex.`);
        case 2: return numeric(chapter, `For x²/${a * a}+y²/${b * b}=1, find e².`, 1 - (b * b) / (a * a), i, `For a>b, e²=1−b²/a².`);
        case 3: return numeric(chapter, `For x²/${b * b}−y²/${a * a}=1, find the positive asymptote slope.`, a / b, i, `The asymptotes are y=±(a/b)x.`);
        case 4: return numeric(chapter, `For y²=${4 * p}x, find the latus rectum length.`, 4 * p, i, `The latus rectum length is 4a.`);
        case 5: return numeric(chapter, `Find the eccentricity of the circle x²+y²=${p * p}.`, 0, i, `A circle has eccentricity zero.`);
        case 6: return numeric(chapter, `For x²/${a * a}+y²/${b * b}=1, find the focal distance c.`, Math.sqrt(a * a - b * b), i, `c²=a²−b².`);
        case 7: return numeric(chapter, `For y²=${4 * p}x, find the slope of the tangent at ( ${p},${2 * p}).`, 1, i, `Differentiate: 2y y′=4a; at (a,2a), y′=1.`);
        case 8: return numeric(chapter, `Find the radius of (x−${v})²+(y+${tier})²=${p * p}.`, p, i, `The right side is the radius squared.`);
        default: return numeric(chapter, `For an ellipse with semiaxes ${a} and ${b}, find its eccentricity.`, Math.sqrt(1 - (b * b) / (a * a)), i, `e=√(1−b²/a²).`);
      }
    }
    case "3D_XI": {
      const x = v + tier;
      const y = v + 2;
      const z = tier + 1;
      switch (mode) {
        case 0: return numeric(chapter, `Find the distance between (0,0,0) and (${x},${y},${z}).`, Math.sqrt(x * x + y * y + z * z), i, `Use √(Δx²+Δy²+Δz²).`);
        case 1: return numeric(chapter, `Find the sum of coordinates of the midpoint of (${x},${y},${z}) and (${x + 2},${y + 4},${z + 6}).`, x + y + z + 6, i, `Average corresponding coordinates.`);
        case 2: return numeric(chapter, `Find the distance between (1,2,3) and (1,2,${3 + n}).`, n, i, `Only the z-coordinate differs, by ${n}.`);
        case 3: return numeric(chapter, `Find the x-coordinate of the point dividing (0,0,0) to (${2 * x},${2 * y},${2 * z}) internally in ratio 1:1.`, x, i, `The midpoint has half each coordinate.`);
        case 4: return numeric(chapter, `Find the sum of coordinates of (${x},${y},${z}).`, x + y + z, i, `Add the three coordinates.`);
        case 5: return numeric(chapter, `Find the squared distance between (0,0,0) and (${x},${y},0).`, x * x + y * y, i, `Square each coordinate difference and add.`);
        case 6: return numeric(chapter, `Find the distance between (0,0,0) and (${x},0,0).`, x, i, `The points differ only along the x-axis.`);
        case 7: return numeric(chapter, `Find the z-coordinate of the midpoint of (1,2,${n}) and (3,4,${n + 2}).`, n + 1, i, `The midpoint z-coordinate is (${n}+${n + 2})/2.`);
        case 8: return numeric(chapter, `Find the centroid's x-coordinate for vertices (0,0,0), (${3 * x},0,0), (0,0,0).`, x, i, `Average the three x-coordinates.`);
        default: return numeric(chapter, `Find the distance between (${x},${y},${z}) and (${x},${y},${z + n}).`, n, i, `Only the z-coordinate changes by ${n}.`);
      }
    }
    case "LIMIT": {
      const a = n;
      switch (mode) {
        case 0: return numeric(chapter, `Evaluate lim(x→${a}) (x²−${a * a})/(x−${a}).`, 2 * a, i, `Factor the numerator as (x−${a})(x+${a}).`);
        case 1: return numeric(chapter, `Evaluate lim(x→0) sin(${a}x)/x.`, a, i, `Use lim(u→0)sin u/u=1.`);
        case 2: return numeric(chapter, `For f(x)=x²+${a}x, find f′(${v}).`, 2 * v + a, i, `Differentiate: f′(x)=2x+${a}.`);
        case 3: return numeric(chapter, `For f(x)=x^${n + 100}, find f′(1).`, n + 100, i, `Power rule gives f′(x)=(${n + 100})x^${n + 99}.`);
        case 4: return numeric(chapter, `Evaluate lim(x→${a}) (x³−${a ** 3})/(x−${a}).`, 3 * a * a, i, `The limit is the derivative of x³ at ${a}.`);
        case 5: return numeric(chapter, `Find the slope of y=x²+${a}x at x=${v}.`, 2 * v + a, i, `Differentiate and substitute x=${v}.`);
        case 6: return numeric(chapter, `For f(x)=3x²−${a}x, find f′(${v}).`, 6 * v - a, i, `f′(x)=6x−${a}.`);
        case 7: return numeric(chapter, `Evaluate lim(x→0) (e^(${a}x)−1)/x.`, a, i, `Use lim(u→0)(e^u−1)/u=1.`);
        case 8: return numeric(chapter, `Find d/dx [x^${v + 3}] at x=2.`, (v + 3) * 2 ** (v + 2), i, `Apply the power rule.`);
        default: return numeric(chapter, `Evaluate lim(x→${a}) (x²−${a * a})/(x²−${a * a}−x+${a}).`, 2 * a / (2 * a - 1), i, `Factor and cancel x−${a}; then substitute.`);
      }
    }
    case "STAT": {
      const values = [v, v + 2, v + 4, v + 6];
      switch (mode) {
        case 0: return numeric(chapter, `Find the mean of ${values.join(", ")}.`, v + 3, i, `The arithmetic mean is the sum divided by 4.`);
        case 1: return numeric(chapter, `Find the median of ${values.join(", ")}.`, v + 3, i, `For four ordered values, average the middle two.`);
        case 2: return numeric(chapter, `Find the range of ${values.join(", ")}.`, 6, i, `Range=max−min=${v + 6}−${v}.`);
        case 3: return numeric(chapter, `Find the population variance of ${v},${v + 2},${v + 4}.`, 8 / 3, i, `The mean is ${v + 2}; squared deviations sum to 8.`);
        case 4: return numeric(chapter, `Find the standard deviation of ${v - 1},${v},${v + 1}.`, Math.sqrt(2 / 3), i, `Variance is 2/3, so SD=√(2/3).`);
        case 5: return numeric(chapter, `Data values ${v},${v + 1} have frequencies 1 and 3. Find the mean.`, (4 * v + 3) / 4, i, `Weighted mean=(${v}+3(${v + 1}))/4.`);
        case 6: return numeric(chapter, `Find the mean deviation about the mean for ${v - 1},${v},${v + 1}.`, 2 / 3, i, `The mean is ${v}; absolute deviations sum to 2.`);
        case 7: return numeric(chapter, `A random variable takes 0 and ${n} with equal probabilities. Find its mean.`, n / 2, i, `E(X)=(0+${n})/2.`);
        case 8: return numeric(chapter, `A random variable takes 0 and ${n} with equal probabilities. Find its variance.`, n * n / 4, i, `For two equally likely endpoints, variance is ${n}²/4.`);
        default: return numeric(chapter, `A distribution has mean ${v + 3}. Add ${n} to every observation. Find the new mean.`, v + 3 + n, i, `Adding a constant increases the mean by that constant.`);
      }
    }
    case "PROB_XI": {
      const total = n + 1;
      const faces = 6 + 6 * tier;
      const threshold = baseV + 1 + 6 * tier;
      switch (mode) {
        case 0: return numeric(chapter, `A fair ${faces}-sided die is rolled. Find P(the result exceeds ${threshold}).`, (faces - threshold) / faces, i, `There are ${faces - threshold} favorable faces out of ${faces}.`);
        case 1: return numeric(chapter, `A fair coin is tossed ${n} times. Find the probability of all heads.`, 1 / 2 ** n, i, `Independent tosses give probability (1/2)^${n}.`);
        case 2: return numeric(chapter, `One integer is chosen from 1 to ${total}. Find P(it is even).`, Math.floor(total / 2) / total, i, `There are ${Math.floor(total / 2)} even integers among ${total}.`);
        case 3: return numeric(chapter, `Two fair ${n}-sided dice are rolled. Find P(the sum is ${n + 1}).`, 1 / n, i, `There are ${n} ordered outcomes summing to ${n + 1} among ${n}².`);
        case 4: return numeric(chapter, `A bag has ${v} red and ${v + 2} blue balls. Find P(red).`, v / (2 * v + 2), i, `P(red)=red/total=${v}/${2 * v + 2}.`);
        case 5: return numeric(chapter, `Two cards are drawn without replacement from ${n} cards, ${v} marked. Find P(both marked).`, (v / n) * ((v - 1) / (n - 1)), i, `Multiply sequential conditional probabilities.`);
        case 6: return numeric(chapter, `Choose one number uniformly from 1 to ${total}. Find P(divisible by ${v + 1}).`, Math.floor(total / (v + 1)) / total, i, `Count multiples of ${v + 1} up to ${total}.`);
        case 7: {
          const pA = (baseV + 1) / 20;
          const pB = (tier + 1) / 5;
          return numeric(chapter, `Disjoint events have probabilities ${clean(pA)} and ${clean(pB)}. Find the probability of their union.`, pA + pB, i, `For disjoint events, add their probabilities.`);
        }
        case 8: return numeric(chapter, `If P(A)=1/${n} and P(B|A)=1/${n + 1}, find P(A∩B).`, 1 / (n * (n + 1)), i, `P(A∩B)=P(A)P(B|A).`);
        default: return numeric(chapter, `A fair ${faces}-sided die is rolled. Find P(the result is at most ${threshold}).`, threshold / faces, i, `There are ${threshold} favorable faces out of ${faces}.`);
      }
    }
    case "REL_XII": {
      const d = v + 5;
      const c = v + 8 + tier;
      const slope = v + 15 + tier;
      const input = n + 20;
      switch (mode) {
        case 0: return numeric(chapter, `How many one-to-one functions map a ${d}-element set into a ${c}-element set?`, permute(c, d), i, `Choose distinct images in order: ${c}P${d}.`);
        case 1: return numeric(chapter, `How many onto functions map a 2-element set to a ${d}-element set?`, d === 2 ? 2 : 0, i, `An onto map requires the domain size to be at least the codomain size.`);
        case 2: return numeric(chapter, `For f(x)=${slope}x+${v}, find f⁻¹(${input}).`, (input - v) / slope, i, `Solve ${slope}x+${v}=${input} for x.`);
        case 3: return numeric(chapter, `If f(x)=x² and g(x)=x+${n}, find (f∘g)(1).`, (n + 1) ** 2, i, `g(1)=${n + 1}; then square it.`);
        case 4: return textAnswer(chapter, `Is f(x)=x³ one-to-one on [−${n},${n}]?`, "yes", ["no", "only on positive x", "only on negative x"], i, `x³ is strictly increasing on every real interval.`);
        case 5: return textAnswer(chapter, `Is f(x)=x² one-to-one on [−${n},${n}]?`, "no", ["yes", "only at zero", "only for positive x"], i, `For n>0, f(n)=f(−n), so it is not one-to-one.`);
        case 6: return numeric(chapter, `How many bijections are there from a ${d}-element set to itself?`, permute(d, d), i, `Every bijection is a permutation; there are ${d}!.`);
        case 7: return numeric(chapter, `For f(x)=${slope}x+${v}, find its zero.`, -v / slope, i, `Set ${slope}x+${v}=0 and solve.`);
        case 8: return textAnswer(chapter, `Is f(x)=|x| even or odd on [−${n},${n}]?`, "even", ["odd", "neither", "both"], i, `f(−x)=|−x|=|x|=f(x).`);
        default: return textAnswer(chapter, `How many functions map a ${n}-element set onto a 2-element set?`, `2^${n}−2`, [`2^${n}`, `${n}²`, `${n}!`], i, `There are 2^${n} functions; subtract the two constant maps.`);
      }
    }
    case "INV_TRIG": {
      const x = n;
      switch (mode) {
        case 0: return numeric(chapter, `Evaluate sin(arcsin(${x}/${x + 1})).`, x / (x + 1), i, `Sine and principal arcsine are inverse on [−1,1].`);
        case 1: return numeric(chapter, `Evaluate tan(arctan(${x})).`, x, i, `Tangent and arctangent are inverse functions.`);
        case 2: return numeric(chapter, `Evaluate arcsin(${x}/${x + 1}).`, Math.asin(x / (x + 1)), i, `The value lies in the principal range [−π/2,π/2].`);
        case 3: return numeric(chapter, `Evaluate arccos(1/${x + 100}).`, Math.acos(1 / (x + 100)), i, `Use the principal range [0,π] for arccos.`);
        case 4: return numeric(chapter, `Evaluate arctan(${x}).`, Math.atan(x), i, `The principal arctangent lies in (−π/2,π/2).`);
        case 5: return numeric(chapter, `Evaluate arcsin(1/${x + 1}).`, Math.asin(1 / (x + 1)), i, `Use the principal range [−π/2,π/2].`);
        case 6: return numeric(chapter, `Evaluate arccos(1/${x + 200}).`, Math.acos(1 / (x + 200)), i, `Use the principal range [0,π].`);
        case 7: return numeric(chapter, `Find sin(arccos(${x}/${x + 1})).`, Math.sqrt(2 * x + 1) / (x + 1), i, `Use sin²θ=1−cos²θ and sin θ≥0.`);
        case 8: return numeric(chapter, `Evaluate arctan(1/${x}).`, Math.atan(1 / x), i, `The value is in the principal range (−π/2,π/2).`);
        default: return numeric(chapter, `Evaluate arccos(−${x}/${x + 1}).`, Math.acos(-x / (x + 1)), i, `Use the principal range [0,π].`);
      }
    }
    case "CONT_DIFF": {
      const a = n + 1;
      switch (mode) {
        case 0: return numeric(chapter, `For f(x)=x²+${a}x, find f′(${v}).`, 2 * v + a, i, `Differentiate to get f′(x)=2x+${a}.`);
        case 1: return numeric(chapter, `If f(x)=x^${n}, find f′(2).`, n * 2 ** (n - 1), i, `f′(x)=${n}x^${n - 1}, hence f′(2)=${n * 2 ** (n - 1)}.`);
        case 2: return numeric(chapter, `For f(x)=sin(${n}x), find f′(0).`, n, i, `f′(x)=${n}cos(${n}x), so f′(0)=${n}.`);
        case 3: return numeric(chapter, `If f(x)=e^(${n}x), find f′(1).`, n * Math.exp(n), i, `The derivative is ${n}e^(${n}x).`);
        case 4: return numeric(chapter, `For f(x)=ln x, find f′(${a}).`, 1 / a, i, `d(ln x)/dx=1/x.`);
        case 5: return numeric(chapter, `Choose k so f(x)={kx+${v} for x<1; ${a + v} for x≥1} is continuous at 1.`, a, i, `Continuity requires k+${v}=${a + v}.`);
        case 6: return numeric(chapter, `For f(x)=x²−${n}x, find f″(x).`, 2, i, `Differentiate twice: f′=2x−${n}, f″=2.`);
        case 7: return numeric(chapter, `Find d/dx [sin(${n}x)cos x] at x=0.`, n, i, `Product rule gives ${n}cos²0−sin0·sin0=${n}.`);
        case 8: return numeric(chapter, `For f(x)=x^${n + 2}, find f′(1).`, n + 2, i, `Apply the power rule at x=1.`);
        default: return numeric(chapter, `If f(x)=x² and g(x)=3x+${n}, find (f∘g)′(0).`, 6 * n, i, `f(g(x))=(3x+${n})²; differentiate and set x=0.`);
      }
    }
    case "AOD": {
      const a = v + 1;
      switch (mode) {
        case 0: return numeric(chapter, `Find the minimum of f(x)=x²−${2 * a}x+${a * a + v}.`, v, i, `The vertex is at x=${a}; the minimum value is ${v}.`);
        case 1: return numeric(chapter, `Find the maximum of f(x)=−x²+${2 * a}x.`, a * a, i, `The vertex occurs at x=${a}, with value ${a * a}.`);
        case 2: return numeric(chapter, `Find the left endpoint where f(x)=x²−${2 * n}x is increasing.`, n, i, `f′(x)=2x−${2 * n}≥0 for x≥${n}.`);
        case 3: return numeric(chapter, `Find the slope of the tangent to y=x² at x=${a}.`, 2 * a, i, `dy/dx=2x.`);
        case 4: return numeric(chapter, `For f(x)=x² on [0,${a + 1}], find the c guaranteed by the mean value theorem.`, (a + 1) / 2, i, `f′(c)=a+1, so 2c=a+1.`);
        case 5: return numeric(chapter, `For f(x)=x² on [−${a},${a}], find the Rolle point c.`, 0, i, `f(−a)=f(a), and f′(c)=2c=0.`);
        case 6: return numeric(chapter, `Find the x-coordinate of the stationary point of f(x)=x³−${3 * a * a}x.`, a, i, `f′=3(x²−a²); the positive stationary point is x=a.`);
        case 7: return numeric(chapter, `Find the inflection point's x-coordinate for f(x)=x³−${a}x.`, 0, i, `f″(x)=6x, which changes sign at 0.`);
        case 8: return numeric(chapter, `Find the normal slope to y=x² at x=${a}.`, -1 / (2 * a), i, `The normal slope is the negative reciprocal of 2a.`);
        default: return numeric(chapter, `A rectangle has perimeter ${4 * a}. Find its maximum possible area.`, a * a, i, `For fixed perimeter, the square maximizes area; side=a.`);
      }
    }
    case "INTEGRAL": {
      switch (mode) {
        case 0: return numeric(chapter, `Evaluate ∫₀^${n} 2x dx.`, n * n, i, `An antiderivative is x².`);
        case 1: return numeric(chapter, `Evaluate ∫₀^1 ${n}x^${n - 1} dx.`, 1, i, `An antiderivative is x^${n}; evaluate at 0 and 1.`);
        case 2: return numeric(chapter, `Evaluate ∫₀^π ${n}sin x dx.`, 2 * n, i, `An antiderivative is −${n}cos x.`);
        case 3: return numeric(chapter, `Evaluate ∫₀^${n} e^x dx.`, Math.exp(n) - 1, i, `An antiderivative is e^x.`);
        case 4: return numeric(chapter, `Evaluate ∫₀^1 (${n}x²+x) dx.`, n / 3 + 0.5, i, `Integrate termwise to obtain ${n}/3+1/2.`);
        case 5: return numeric(chapter, `Evaluate ∫₀^1 ${n}x e^x dx.`, n, i, `By parts, ∫xe^x dx=e^x(x−1); the definite value is 1.`);
        case 6: return numeric(chapter, `Evaluate ∫₀^${n} 1/(1+x) dx.`, Math.log(n + 1), i, `The antiderivative is ln(1+x).`);
        case 7: return numeric(chapter, `Evaluate ∫₀^${n} 2/(1+4x²) dx.`, Math.atan(2 * n), i, `Use the arctangent antiderivative.`);
        case 8: return numeric(chapter, `Evaluate ∫₀^${n} (2x+1) dx.`, n * n + n, i, `An antiderivative is x²+x.`);
        default: return numeric(chapter, `Evaluate ∫₀^1 (x+${n}) dx.`, n + 0.5, i, `Integrate termwise: [x²/2+${n}x]₀¹.`);
      }
    }
    case "AREA": {
      const a = v + 1;
      switch (mode) {
        case 0: return numeric(chapter, `Find the area under y=x from x=0 to x=${a}.`, a * a / 2, i, `Area=∫₀^${a}x dx=${a}²/2.`);
        case 1: return numeric(chapter, `Find the area under y=${a} from x=0 to x=${v + 2}.`, a * (v + 2), i, `Rectangle area=height×width.`);
        case 2: return numeric(chapter, `Find the area between y=x and the x-axis from 0 to ${a}.`, a * a / 2, i, `Integrate x over [0,${a}].`);
        case 3: return numeric(chapter, `Find the area under y=2x between x=0 and x=${v}.`, v * v, i, `∫₀^${v}2x dx=${v}².`);
        case 4: return numeric(chapter, `Find the area enclosed by y=x and y=0 from x=0 to x=${v + 2}.`, (v + 2) ** 2 / 2, i, `Integrate x over the interval.`);
        case 5: return numeric(chapter, `Find the area under y=${v}−x from x=0 to x=${v}.`, v * v / 2, i, `The region is a right triangle of base and height ${v}.`);
        case 6: return numeric(chapter, `Find the area between y=x² and y=0 from x=0 to x=${v}.`, v ** 3 / 3, i, `Integrate x² from 0 to ${v}.`);
        case 7: return numeric(chapter, `Find the area between y=x^${n} and y=x^${n + 1} on [0,1].`, 1 / ((n + 1) * (n + 2)), i, `Integrate x^${n}−x^${n + 1} from 0 to 1.`);
        case 8: return numeric(chapter, `Find the area under y=${n}sin x from 0 to π/2.`, n, i, `Integrate ${n}sin x to obtain ${n}.`);
        default: return numeric(chapter, `Find the area under y=${a}x from 0 to 1.`, a / 2, i, `The area is ∫₀¹${a}x dx=${a}/2.`);
      }
    }
    case "DIFF_EQ": {
      const y0 = v + 1;
      const rate = tier + 1;
      switch (mode) {
        case 0: return numeric(chapter, `If dy/dx=${rate}y and y(0)=${y0}, find y(1).`, y0 * Math.exp(rate), i, `Separate variables to get y=${y0}e^(${rate}x).`);
        case 1: return numeric(chapter, `Solve dy/dx=${n}x with y(0)=0; find y(1).`, n / 2, i, `Integrate: y=(${n}/2)x².`);
        case 2: return numeric(chapter, `For dy/dx=y, y(0)=1, find y(ln ${n}).`, n, i, `The solution is y=e^x.`);
        case 3: return numeric(chapter, `For dy/dx=2x, y(0)=${y0}, find y(1).`, y0 + 1, i, `Integrating gives y=x²+C, with C=${y0}.`);
        case 4: return numeric(chapter, `Solve dy/dx=${rate}x^( ${v}) with y(0)=0; find y(1).`, rate / (v + 1), i, `Integrate x^${v} to obtain ${rate}x^(${v + 1})/(${v + 1}).`);
        case 5: return numeric(chapter, `For dy/dx=−y, y(0)=${y0}, find y(ln 2).`, y0 / 2, i, `The solution is y=${y0}e^(−x).`);
        case 6: return numeric(chapter, `Solve dy/dx=${n}(1+x) with y(0)=0; find y(1).`, 1.5 * n, i, `Integrate ${n}(1+x) to get ${n}(x+x²/2).`);
        case 7: return numeric(chapter, `For dy/dx=y/x and y(1)=${y0}, find y(2).`, 2 * y0, i, `Separate variables: y=Cx; use y(1)=${y0}.`);
        case 8: return numeric(chapter, `For dy/dx=${n}y and y(0)=1, find y(ln 2/${n}).`, 2, i, `The solution is e^(${n}x); at x=ln 2/${n} it equals 2.`);
        default: return numeric(chapter, `For dy/dx=${rate} and y(0)=${y0}, find y(1).`, y0 + rate, i, `Integrate the constant derivative: y=${y0}+${rate}x.`);
      }
    }
    case "VECTOR": {
      const a = [v, 1, 0];
      const b = [1, v + 1, 0];
      switch (mode) {
        case 0: return numeric(chapter, `Find (${a.join(",")})·(${b.join(",")}).`, 2 * v + 1, i, `Dot product=${v}·1+1·${v + 1}.`);
        case 1: return numeric(chapter, `Find the magnitude of (${v},0,0)×(0,${v + 1},0).`, v * (v + 1), i, `The vectors are perpendicular; cross-product magnitude is the product of lengths.`);
        case 2: return numeric(chapter, `Find the scalar triple product of (1,0,0),(0,1,0),(0,0,${n}).`, n, i, `The determinant of the component matrix is ${n}.`);
        case 3: return numeric(chapter, `Find the angle in degrees between (1,0,0) and (0,${n},0).`, 90, i, `Their dot product is zero, so they are perpendicular.`);
        case 4: return numeric(chapter, `Find the magnitude of (${v},${v + 1},0).`, Math.sqrt(v * v + (v + 1) ** 2), i, `Magnitude is √(x²+y²+z²).`);
        case 5: return numeric(chapter, `Find (1,2,3)·(2,${v},1).`, 5 + 2 * v, i, `Compute 1·2+2·${v}+3·1.`);
        case 6: return numeric(chapter, `Find the area of the parallelogram spanned by (1,0,0) and (0,${v + 1},0).`, v + 1, i, `Area equals the magnitude of their cross product.`);
        case 7: return numeric(chapter, `Find the volume of the parallelepiped with edges (1,0,0),(0,1,0),(0,0,${v + 2}).`, v + 2, i, `The absolute scalar triple product is the volume.`);
        case 8: return numeric(chapter, `For nonzero vectors a,b with |a|=${v}, |b|=${v + 1} and a·b=0, find cos of their angle.`, 0, i, `cos θ=(a·b)/(|a||b|)=0.`);
        default: return numeric(chapter, `If a=(1,2,0), b=(0,${v},0), find the z-component of a×b.`, v, i, `The z-component is aₓbᵧ−aᵧbₓ=${v}.`);
      }
    }
    case "3D_XII": {
      const a = v + tier + 1;
      switch (mode) {
        case 0: return numeric(chapter, `Find the distance from (0,0,0) to (${a},0,0).`, a, i, `The distance is the absolute x-coordinate.`);
        case 1: return numeric(chapter, `Find the direction cosine along x for direction ratios (${a},0,0).`, 1, i, `Divide the x-ratio by √(a²)=a.`);
        case 2: return numeric(chapter, `Find the distance of (${a},0,0) from the plane x=0.`, a, i, `Distance to x=0 is |${a}|.`);
        case 3: return numeric(chapter, `Find the angle in degrees between planes x=${v} and y=${v + 1}.`, 90, i, `Their normals are perpendicular.`);
        case 4: return numeric(chapter, `Find the distance from (${a},2,0) to the plane x=0.`, a, i, `Distance=|x| for plane x=0.`);
        case 5: return numeric(chapter, `Find the angle in degrees between line direction (${v},0,0) and plane z=${v}.`, 0, i, `The line is parallel to the plane.`);
        case 6: return numeric(chapter, `Find the shortest distance between parallel lines (x,0,0) and (x,${a},0).`, a, i, `Their constant separation is ${a}.`);
        case 7: return numeric(chapter, `Find the x-coordinate where line (x,y,z)=(0,${a},1)+t(1,0,0) meets plane x=${v}.`, v, i, `The line's x-coordinate is t; set t=${v}.`);
        case 8: return numeric(chapter, `Find the distance between points (1,2,3) and (1,2,${3 + a}).`, a, i, `Only their z-coordinates differ.`);
        default: return numeric(chapter, `Find the direction ratio along y for line r=(0,0,0)+t(1,${a},0).`, a, i, `The direction vector is (1,${a},0).`);
      }
    }
    case "PROB_XII": {
      const p = (v + 1) / 10;
      switch (mode) {
        case 0: return numeric(chapter, `If P(A)=1/${v + 1}, P(B|A)=1/${tier + 2}, find P(A∩B).`, 1 / ((v + 1) * (tier + 2)), i, `P(A∩B)=P(A)P(B|A).`);
        case 1: return numeric(chapter, `Independent events have probabilities 1/${v + 1} and 1/${tier + 3}. Find P(both).`, 1 / ((v + 1) * (tier + 3)), i, `For independent events, multiply probabilities.`);
        case 2: return numeric(chapter, `A fair coin is tossed ${v + 2} times. Find P(exactly one head).`, (v + 2) / 2 ** (v + 2), i, `Choose the head position: C(n,1)/2^n.`);
        case 3: return numeric(chapter, `A Bernoulli variable is 1 with probability ${clean(p)}. Find its mean.`, p, i, `E(X)=p for a Bernoulli variable.`);
        case 4: return numeric(chapter, `A Bernoulli variable has success probability ${clean(p)}. Find its variance.`, p * (1 - p), i, `Var(X)=p(1−p).`);
        case 5: return numeric(chapter, `A disease affects 1/10 of ${v * 100} people. Test sensitivity is 9/10; false-positive rate is 1/10. Find P(positive).`, 9 / 100 + 9 / 100, i, `P(+)=P(+|D)P(D)+P(+|not D)P(not D).`);
        case 6: {
          const q = (tier + 1) / 4;
          return numeric(chapter, `If independent events have P(A)=${clean(p)} and P(B)=${clean(q)}, find P(A∪B).`, p + q - p * q, i, `P(A∪B)=P(A)+P(B)−P(A)P(B).`);
        }
        case 7: return numeric(chapter, `A binomial variable has n=${v + 2}, p=1/2. Find its mean.`, (v + 2) / 2, i, `The binomial mean is np.`);
        case 8: return numeric(chapter, `A binomial variable has n=${v + 2}, p=1/2. Find its variance.`, (v + 2) / 4, i, `The binomial variance is np(1−p).`);
        default: return numeric(chapter, `If P(A)=1/${v + 2}, P(B)=1/2 and P(A∩B)=1/${2 * (v + 2)}, find P(A|B).`, 1 / (v + 2), i, `P(A|B)=P(A∩B)/P(B).`);
      }
    }
    default:
      throw new Error(`Unknown JEE Advanced mathematics chapter kind: ${spec.kind}`);
  }
}

function chapterGroup(spec: ChapterSpec, difficulty: QuestionDifficulty): QuestionBankItem[] {
  const tier = difficulties.indexOf(difficulty);
  const drafts = Array.from({ length: 50 }, (_, i) => question(spec, i, tier));
  const slug = spec.chapter.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const prefix = `jee-advanced-math-${spec.academicClass.toLowerCase()}-${slug}-${difficulty.toLowerCase()}`;
  return buildMcqGroup(prefix, "JEE_ADVANCED", spec.academicClass, "Mathematics", difficulty, drafts);
}

export const jeeAdvancedMathGapsBank: QuestionBankItem[] = chapters.flatMap((spec) =>
  difficulties.flatMap((difficulty) => chapterGroup(spec, difficulty)),
);

const existingMath = [
  ...coreMathBank,
  ...jeeMainMathGaps,
  ...jeeMainMathRemainingGaps,
  ...mhtCetMathBank,
];
const seenIds = new Set(existingMath.map((item) => item.id));
const seenPrompts = new Map(existingMath.map((item) => [item.text.trim().toLowerCase(), item.id]));
const createdIds = new Set<string>();
const createdPrompts = new Map<string, string>();
for (const item of jeeAdvancedMathGapsBank) {
  const prompt = item.text.trim().toLowerCase();
  const optionTexts = item.options.map(({ text }) => text);
  if (seenIds.has(item.id) || createdIds.has(item.id)) {
    throw new Error(`Duplicate JEE Advanced mathematics ID: ${item.id}`);
  }
  const duplicatePromptId = seenPrompts.get(prompt) ?? createdPrompts.get(prompt);
  if (duplicatePromptId) {
    throw new Error(`Duplicate JEE Advanced mathematics prompt: ${item.id} duplicates ${duplicatePromptId}`);
  }
  if (item.text.length > 191 || item.explanation.length > 191 || optionTexts.some((value) => value.length > 191)) {
    throw new Error(`JEE Advanced mathematics text exceeds 191 characters: ${item.id}`);
  }
  if (item.type !== "MCQ" || optionTexts.length !== 4 || new Set(optionTexts).size !== 4) {
    throw new Error(`Invalid four-option MCQ: ${item.id}`);
  }
  if (typeof item.correctAnswer !== "string" || !labels.includes(item.correctAnswer as (typeof labels)[number])) {
    throw new Error(`Invalid correct answer label: ${item.id}`);
  }
  createdIds.add(item.id);
  createdPrompts.set(prompt, item.id);
}

for (const spec of chapters) {
  for (const difficulty of difficulties) {
    const group = jeeAdvancedMathGapsBank.filter((item) =>
      item.academicClass === spec.academicClass && item.chapter === spec.chapter && item.difficulty === difficulty,
    );
    if (group.length !== 50) throw new Error(`Expected 50 items for ${spec.academicClass} ${spec.chapter} ${difficulty}.`);
    const counts = labels.map((label) => group.filter((item) => item.correctAnswer === label).length);
    if (counts.some((count) => count < 8 || count > 17)) {
      throw new Error(`Unbalanced answer positions for ${spec.academicClass} ${spec.chapter} ${difficulty}.`);
    }
  }
}

export default jeeAdvancedMathGapsBank;
