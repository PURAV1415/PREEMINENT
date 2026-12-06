import { buildMcqGroup, computedMcq, type McqDraft } from "./helpers.js";
import type { QuestionBankItem } from "./types.js";

const fmt = (unit = "", dp = 2) => (v: number) => {
  const num = Number.isInteger(v) ? String(v) : Number(v.toFixed(dp)).toString();
  return unit ? `${num} ${unit}` : num;
};

// ============================================================================
// MHT-CET CLASS 11 MATHEMATICS — BASIC (50 Qs)
// Official Class 11 chapters: Trigonometry II, Straight Line, Circle,
// Measures of Dispersion, Probability, Complex Numbers,
// Permutations and Combinations, Functions, Limits, Continuity, Conic Sections
// ============================================================================
const c11BasicConceptual: McqDraft[] = [
  {
    chapter: "Trigonometry II",
    text: "Which identity gives cos(2θ) in terms of sin θ?",
    options: ["1 + 2sin²θ", "1 − 2sin²θ", "2sin²θ − 1", "1 − sin²θ"],
    answer: "B",
    explanation: "From cos(2θ) = cos²θ − sin²θ and cos²θ = 1 − sin²θ, cos(2θ) = 1 − 2sin²θ.",
  },
  {
    chapter: "Trigonometry II",
    text: "What is the value of sin(A + B) + sin(A − B)?",
    options: ["2 sin A cos B", "2 cos A sin B", "2 cos A cos B", "2 sin A sin B"],
    answer: "A",
    explanation: "Expanding sin(A±B) = sinA cosB ± cosA sinB and adding cancels cosA sinB.",
  },
  {
    chapter: "Straight Line",
    text: "Two non-vertical lines with slopes m₁ and m₂ are perpendicular if and only if:",
    options: ["m₁ = m₂", "m₁ m₂ = 1", "m₁ m₂ = −1", "m₁ + m₂ = 0"],
    answer: "C",
    explanation: "Perpendicular lines have slopes whose product is −1.",
  },
  {
    chapter: "Circle",
    text: "What are the centre and radius of the circle x² + y² = 36?",
    options: ["(0, 0), radius 36", "(0, 0), radius 6", "(6, 6), radius 6", "(0, 6), radius 6"],
    answer: "B",
    explanation: "Standard equation (x−h)² + (y−k)² = r² gives centre (0, 0) and r = √36 = 6.",
  },
  {
    chapter: "Conic Sections",
    text: "What is the eccentricity e of a parabola?",
    options: ["e = 0", "0 < e < 1", "e = 1", "e > 1"],
    answer: "C",
    explanation: "By definition, a parabola has eccentricity e = 1 (ellipse 0<e<1, hyperbola e>1).",
  },
  {
    chapter: "Conic Sections",
    text: "For the standard ellipse x²/a² + y²/b² = 1 (a > b), the length of the major axis is:",
    options: ["a", "2a", "2b", "a + b"],
    answer: "B",
    explanation: "Vertices on the major axis are (±a, 0), so major axis length is 2a.",
  },
  {
    chapter: "Complex Numbers",
    text: "What is the value of i⁴, where i = √(−1)?",
    options: ["1", "-1", "i", "-i"],
    answer: "A",
    explanation: "i² = −1, therefore i⁴ = (i²)² = (−1)² = 1.",
  },
  {
    chapter: "Complex Numbers",
    text: "The complex conjugate of z = 3 − 4i is:",
    options: ["-3 − 4i", "3 + 4i", "-3 + 4i", "4 − 3i"],
    answer: "B",
    explanation: "Conjugate replaces i with −i, keeping the real part unchanged: 3 + 4i.",
  },
  {
    chapter: "Permutations and Combinations",
    text: "The value of 0! (zero factorial) is defined as:",
    options: ["0", "1", "Undefined", "Infinity"],
    answer: "B",
    explanation: "By convention and nCr = n!/(r!(n−r)!), 0! = 1.",
  },
  {
    chapter: "Probability",
    text: "If P(A) is the probability of event A, then P(A) + P(A') equals:",
    options: ["0", "0.5", "1", "2"],
    answer: "C",
    explanation: "An event and its complement are mutually exclusive and exhaustive, so their sum is 1.",
  },
  {
    chapter: "Probability",
    text: "For two mutually exclusive events A and B, P(A ∩ B) is:",
    options: ["P(A)·P(B)", "P(A) + P(B)", "0", "1"],
    answer: "C",
    explanation: "Mutually exclusive events cannot occur simultaneously, so A ∩ B = ∅.",
  },
  {
    chapter: "Functions",
    text: "A function f : A → B is said to be onto (surjective) if:",
    options: ["Every element of A has a unique image", "Range of f equals codomain B", "f(x₁) = f(x₂) ⇒ x₁ = x₂", "A and B are infinite"],
    answer: "B",
    explanation: "Surjectivity means every element in codomain B is mapped from at least one element of A.",
  },
  {
    chapter: "Limits",
    text: "What is the standard limit lim_{x → 0} (sin x)/x (with x in radians)?",
    options: ["0", "1", "∞", "−1"],
    answer: "B",
    explanation: "The fundamental trigonometric limit lim_{x→0} (sin x)/x = 1.",
  },
  {
    chapter: "Limits",
    text: "Evaluate lim_{x → 0} (e^x − 1)/x:",
    options: ["0", "1", "e", "1/e"],
    answer: "B",
    explanation: "Using exponential expansion e^x = 1 + x + x²/2! + ..., the limit as x → 0 is 1.",
  },
  {
    chapter: "Continuity",
    text: "A function f(x) is continuous at x = a if and only if:",
    options: ["f(a) exists only", "lim_{x→a} f(x) exists only", "lim_{x→a} f(x) = f(a)", "f'(a) = 0"],
    answer: "C",
    explanation: "Continuity requires f(a) defined, limit existing, and limit equal to f(a).",
  },
  {
    chapter: "Measures of Dispersion",
    text: "Which measure of dispersion is the positive square root of variance?",
    options: ["Range", "Mean deviation", "Standard deviation", "Quartile deviation"],
    answer: "C",
    explanation: "Standard deviation σ = √(Variance).",
  },
  {
    chapter: "Measures of Dispersion",
    text: "If every observation in a data set is increased by a constant k, its standard deviation:",
    options: ["Increases by k", "Decreases by k", "Remains unchanged", "Becomes k times"],
    answer: "C",
    explanation: "Standard deviation is independent of change of origin (adding a constant).",
  },
  {
    chapter: "Straight Line",
    text: "What is the slope of any line parallel to the y-axis?",
    options: ["0", "1", "−1", "Not defined"],
    answer: "D",
    explanation: "A vertical line makes 90° with the x-axis, and tan 90° is undefined.",
  },
  {
    chapter: "Functions",
    text: "The domain of the real-valued function f(x) = √(x − 3) is:",
    options: ["[0, ∞)", "[3, ∞)", "(−∞, 3]", "(3, ∞)"],
    answer: "B",
    explanation: "Real square root requires x − 3 ≥ 0, i.e., x ≥ 3.",
  },
  {
    chapter: "Conic Sections",
    text: "For the hyperbola x²/a² − y²/b² = 1, the relation among a, b, and eccentricity e is:",
    options: ["b² = a²(1 − e²)", "b² = a²(e² − 1)", "a² = b²(e² − 1)", "e² = 1 − b²/a²"],
    answer: "B",
    explanation: "For a hyperbola with e > 1, b² = a²(e² − 1).",
  },
];

const c11BasicComputed: McqDraft[] = Array.from({ length: 30 }, (_, i) => {
  const kind = i % 6;
  const k = Math.floor(i / 6); // 0..4
  if (kind === 0) {
    // Slope through (1, 2) and (4, 2 + 3*m) -> slope = m
    const m = 2 + k;
    const y2 = 2 + 3 * m;
    return computedMcq(
      "Straight Line",
      `Find the slope of the line passing through (1, 2) and (4, ${y2}).`,
      m,
      [-m, 1 / m, m + 3],
      fmt("", 1),
      i,
      `Slope m = (${y2} − 2)/(4 − 1) = ${3 * m}/3 = ${m}.`,
    );
  }
  if (kind === 1) {
    // Modulus |a + bi| for Pythagorean triples scaled
    const triples = [
      [3, 4, 5],
      [6, 8, 10],
      [5, 12, 13],
      [8, 15, 17],
      [9, 12, 15],
    ];
    const [a, b, mod] = triples[k];
    return computedMcq(
      "Complex Numbers",
      `Find the modulus |z| of the complex number z = ${a} + ${b}i.`,
      mod,
      [a + b, Math.abs(b - a), mod * mod],
      fmt("", 0),
      i,
      `|z| = √(${a}² + ${b}²) = √(${a * a + b * b}) = ${mod}.`,
    );
  }
  if (kind === 2) {
    // nC2
    const n = 5 + k;
    const ans = (n * (n - 1)) / 2;
    return computedMcq(
      "Permutations and Combinations",
      `In how many ways can a committee of 2 be chosen from ${n} students?`,
      ans,
      [n * (n - 1), n * 2, ans + n],
      fmt("", 0),
      i,
      `${n}C₂ = ${n}×${n - 1}/2 = ${ans}.`,
    );
  }
  if (kind === 3) {
    // Limit as x -> a of (x^2 - a^2)/(x - a) = 2a
    const a = 2 + k;
    const lim = 2 * a;
    return computedMcq(
      "Limits",
      `Evaluate lim_{x → ${a}} (x² − ${a * a}) / (x − ${a}).`,
      lim,
      [a, a * a, 0],
      fmt("", 0),
      i,
      `Factoring (x−${a})(x+${a})/(x−${a}) gives lim (x+${a}) = ${lim}.`,
    );
  }
  if (kind === 4) {
    // Circle radius from x^2 + y^2 - 2gx - 2fy + c = 0; choose g=3+k, f=4, c=0 => r = sqrt(g^2+16) -> use g=3, f=4 -> r=5, or vary c!
    const r = 3 + k; // 3..7
    const c = 25 - r * r; // since g=3, f=4 => g^2+f^2 = 25
    return computedMcq(
      "Circle",
      `Find the radius of the circle x² + y² − 6x − 8y ${c >= 0 ? "+" : "−"} ${Math.abs(c)} = 0.`,
      r,
      [r * r, r + 2, 5],
      fmt("", 0),
      i,
      `g = −3, f = −4, c = ${c} ⇒ r = √(9 + 16 − (${c})) = √${r * r} = ${r}.`,
    );
  }
  // Range of data set: max - min
  const minV = 10 + 2 * k;
  const maxV = 45 + 5 * k;
  const range = maxV - minV;
  return computedMcq(
    "Measures of Dispersion",
    `Find the range of the observations: ${minV}, ${minV + 6}, ${minV + 14}, ${maxV - 5}, ${maxV}.`,
    range,
    [maxV + minV, (maxV + minV) / 2, range - 5],
    fmt("", 0),
    i,
    `Range = Max − Min = ${maxV} − ${minV} = ${range}.`,
  );
});

// ============================================================================
// MHT-CET CLASS 11 MATHEMATICS — MODERATE (50 Qs)
// ============================================================================
const c11ModerateConceptual: McqDraft[] = [
  {
    chapter: "Trigonometry II",
    text: "If tan θ = 1/2 and tan φ = 1/3 (both acute), then θ + φ equals:",
    options: ["π/6", "π/4", "π/3", "π/2"],
    answer: "B",
    explanation: "tan(θ+φ) = (1/2 + 1/3)/(1 − 1/6) = (5/6)/(5/6) = 1 ⇒ θ + φ = π/4.",
  },
  {
    chapter: "Straight Line",
    text: "Distance between parallel lines 3x + 4y + 5 = 0 and 3x + 4y − 15 = 0 is:",
    options: ["2", "4", "10", "20"],
    answer: "B",
    explanation: "d = |5 − (−15)| / √(3² + 4²) = 20/5 = 4.",
  },
  {
    chapter: "Circle",
    text: "Equation of tangent to circle x² + y² = r² at point (x₁, y₁) on it is:",
    options: ["xx₁ − yy₁ = r²", "xx₁ + yy₁ = r²", "x + x₁ = r", "x₁y + xy₁ = r²"],
    answer: "B",
    explanation: "Replacing x²→xx₁ and y²→yy₁ gives tangent equation xx₁ + yy₁ = r².",
  },
  {
    chapter: "Conic Sections",
    text: "Length of the latus rectum of the parabola y² = 4ax is:",
    options: ["a", "2a", "4a", "8a"],
    answer: "C",
    explanation: "Substituting x = a into y² = 4ax gives y = ±2a, so chord length is 4a.",
  },
  {
    chapter: "Complex Numbers",
    text: "If ω is a non-real cube root of unity, then 1 + ω + ω² equals:",
    options: ["1", "-1", "0", "3"],
    answer: "C",
    explanation: "Since ω³ − 1 = (ω − 1)(1 + ω + ω²) = 0 and ω ≠ 1, 1 + ω + ω² = 0.",
  },
  {
    chapter: "Permutations and Combinations",
    text: "Number of diagonals in a convex polygon of n sides is:",
    options: ["n(n − 1)/2", "n(n − 3)/2", "n(n + 1)/2", "n² − n"],
    answer: "B",
    explanation: "Total chords nC₂ minus n sides = n(n−1)/2 − n = n(n−3)/2.",
  },
  {
    chapter: "Probability",
    text: "If A and B are independent events, then P(A ∩ B) is equal to:",
    options: ["P(A) + P(B)", "P(A) · P(B)", "P(A) / P(B)", "1 − P(A)"],
    answer: "B",
    explanation: "Independence is defined by P(A ∩ B) = P(A)P(B).",
  },
  {
    chapter: "Functions",
    text: "If f(x) = x² and g(x) = 2x + 1, then the composite function (f ∘ g)(x) is:",
    options: ["2x² + 1", "(2x + 1)²", "2x² + 2", "x² + 2x + 1"],
    answer: "B",
    explanation: "(f ∘ g)(x) = f(g(x)) = f(2x + 1) = (2x + 1)².",
  },
  {
    chapter: "Limits",
    text: "What is lim_{x → 0} (1 − cos x) / x²?",
    options: ["0", "1/2", "1", "2"],
    answer: "B",
    explanation: "1 − cos x = 2 sin²(x/2), so limit is 2 × (1/2)² = 1/2.",
  },
  {
    chapter: "Continuity",
    text: "Which function is continuous everywhere on ℝ?",
    options: ["tan x", "1/x", "|x|", "[x] (greatest integer)"],
    answer: "C",
    explanation: "|x| is continuous at all real numbers (including x = 0, though not differentiable there).",
  },
  {
    chapter: "Measures of Dispersion",
    text: "If every observation is multiplied by a non-zero constant k, the variance becomes:",
    options: ["k times", "k² times", "Unchanged", "1/k times"],
    answer: "B",
    explanation: "Standard deviation scales by |k|, so variance σ² scales by k².",
  },
  {
    chapter: "Trigonometry II",
    text: "The maximum value of 3 sin x + 4 cos x for real x is:",
    options: ["3", "4", "5", "7"],
    answer: "C",
    explanation: "Maximum of a sin x + b cos x is √(a² + b²) = √(9 + 16) = 5.",
  },
  {
    chapter: "Complex Numbers",
    text: "What is the argument (principal) of the purely imaginary number z = −5i?",
    options: ["0", "π/2", "−π/2", "π"],
    answer: "C",
    explanation: "−5i lies on the negative imaginary axis, so its principal argument is −π/2.",
  },
  {
    chapter: "Conic Sections",
    text: "Eccentricity of a rectangular hyperbola x² − y² = a² is:",
    options: ["1", "√2", "2", "√3"],
    answer: "B",
    explanation: "Here a = b, so e = √(1 + b²/a²) = √2.",
  },
  {
    chapter: "Permutations and Combinations",
    text: "How many distinct permutations can be formed from all letters of the word 'APPLE'?",
    options: ["120", "60", "30", "24"],
    answer: "B",
    explanation: "5 letters with P repeated twice: 5!/2! = 120/2 = 60.",
  },
];

const c11ModerateComputed: McqDraft[] = Array.from({ length: 35 }, (_, i) => {
  const kind = i % 7;
  const k = Math.floor(i / 7); // 0..4
  if (kind === 0) {
    // Distance from point (x0, y0) to 3x + 4y + c = 0 -> choose 3*x0 + 4*y0 + c = 5 * d
    const d = 2 + k;
    const c = 5 * d - 7; // at (1, 1): 3+4+c = 5d
    return computedMcq(
      "Straight Line",
      `Find perpendicular distance from (1, 1) to the line 3x + 4y + ${c} = 0.`,
      d,
      [5 * d, d / 5, d + 3],
      fmt("units", 1),
      i,
      `d = |3(1)+4(1)+${c}| / √(3²+4²) = ${5 * d}/5 = ${d} units.`,
    );
  }
  if (kind === 1) {
    // Sum of first k terms / powers of i: i^n
    const exp = 20 + k; // 20, 21, 22, 23, 24 -> i^20=1, i^21=i... use real value for i^(4k+2) or evaluate |1 + ki|^2 = 1 + k^2
    const val = 1 + (k + 1) * (k + 1);
    return computedMcq(
      "Complex Numbers",
      `If z = 1 + ${k + 1}i, calculate z · z̄ (product with its conjugate).`,
      val,
      [1 - (k + 1) * (k + 1), Math.sqrt(val), 2 * (k + 1)],
      fmt("", 0),
      i,
      `z·z̄ = |z|² = 1² + (${k + 1})² = ${val}.`,
    );
  }
  if (kind === 2) {
    // Diagonals in polygon of n = 6..10 sides: n(n-3)/2
    const n = 6 + k;
    const diag = (n * (n - 3)) / 2;
    return computedMcq(
      "Permutations and Combinations",
      `How many diagonals does a convex ${n}-sided polygon have?`,
      diag,
      [(n * (n - 1)) / 2, n * (n - 3), diag + n],
      fmt("", 0),
      i,
      `Diagonals = ${n}C₂ − ${n} = ${n}(${n}−3)/2 = ${diag}.`,
    );
  }
  if (kind === 3) {
    // Latus rectum of parabola y^2 = 4ax -> 4a
    const coeff = 8 + 4 * k; // 8, 12, 16, 20, 24
    return computedMcq(
      "Conic Sections",
      `Find the length of the latus rectum of the parabola y² = ${coeff}x.`,
      coeff,
      [coeff / 4, coeff / 2, 2 * coeff],
      fmt("", 0),
      i,
      `Comparing with y² = 4ax gives 4a = ${coeff}, which is the latus rectum length.`,
    );
  }
  if (kind === 4) {
    // Limit lim_{x->0} sin(ax)/x = a
    const a = 3 + k;
    return computedMcq(
      "Limits",
      `Evaluate lim_{x → 0} sin(${a}x) / x.`,
      a,
      [1 / a, 0, a * a],
      fmt("", 0),
      i,
      `lim_{x→0} [sin(${a}x)/(${a}x)] × ${a} = 1 × ${a} = ${a}.`,
    );
  }
  if (kind === 5) {
    // Variance of 1, 2, ..., or symmetric data {-d, 0, d}: var = 2d^2 / 3 -> or {-3, -1, 1, 3} etc.
    // Even simpler: data {-a, -a, a, a} has mean 0 and variance a^2! Or {10-a, 10, 10+a} -> mean 10, var = 2a^2/3 -> pick a = 3*(k+1) => var = 6*(k+1)^2!
    const a = 3 * (k + 1);
    const variance = (2 * a * a) / 3;
    return computedMcq(
      "Measures of Dispersion",
      `Find the population variance of the three numbers ${10 - a}, 10, ${10 + a}.`,
      variance,
      [a * a, (2 * a) / 3, Math.sqrt(variance)],
      fmt("", 1),
      i,
      `Mean = 10; deviations are −${a}, 0, +${a}, so σ² = (${a}² + 0 + ${a}²)/3 = ${variance}.`,
    );
  }
  // Probability: P(A)=0.4+0.05k, P(B)=0.3, P(A∩B)=0.1 => P(A∪B) = P(A)+P(B)-P(A∩B)
  const pA = 0.4 + 0.05 * k;
  const pB = 0.3;
  const pInt = 0.1;
  const pUnion = pA + pB - pInt;
  return computedMcq(
    "Probability",
    `Given P(A) = ${pA.toFixed(2)}, P(B) = 0.30, and P(A ∩ B) = 0.10, find P(A ∪ B).`,
    pUnion,
    [pA + pB, pA + pB + pInt, 1 - pUnion],
    fmt("", 2),
    i,
    `P(A ∪ B) = ${pA.toFixed(2)} + 0.30 − 0.10 = ${pUnion.toFixed(2)}.`,
  );
});

// ============================================================================
// MHT-CET CLASS 11 MATHEMATICS — HARD (50 Qs)
// ============================================================================
const c11HardConceptual: McqDraft[] = [
  {
    chapter: "Continuity",
    text: "If f(x) = (x² − 9)/(x − 3) for x ≠ 3 is continuous at x = 3, then f(3) must be:",
    options: ["0", "3", "6", "9"],
    answer: "C",
    explanation: "lim_{x→3} (x+3) = 6, so continuity requires f(3) = 6.",
  },
  {
    chapter: "Limits",
    text: "What is lim_{x → 0} (1 + 3x)^{1/x}?",
    options: ["e", "e³", "3e", "1"],
    answer: "B",
    explanation: "Using lim_{x→0}(1 + ax)^{1/x} = e^a, here a = 3 gives e³.",
  },
  {
    chapter: "Complex Numbers",
    text: "What is the value of (1 + ω − ω²)³ where ω is a complex cube root of unity?",
    options: ["8", "-8", "4", "-4"],
    answer: "B",
    explanation: "Since 1 + ω = −ω², (1 + ω − ω²)³ = (−2ω²)³ = −8ω⁶ = −8.",
  },
  {
    chapter: "Conic Sections",
    text: "Condition for the line y = mx + c to be tangent to the parabola y² = 4ax is:",
    options: ["c = am", "c = a/m", "c = −am²", "c = a²/m"],
    answer: "B",
    explanation: "Substituting y = mx + c into y² = 4ax and setting discriminant zero yields c = a/m.",
  },
  {
    chapter: "Circle",
    text: "Two circles with radii r₁, r₂ and centre distance d touch externally when:",
    options: ["d = |r₁ − r₂|", "d = r₁ + r₂", "d < |r₁ − r₂|", "d > r₁ + r₂"],
    answer: "B",
    explanation: "External tangency occurs when the distance between centres equals the sum of radii.",
  },
  {
    chapter: "Trigonometry II",
    text: "In any triangle ABC, by the sine rule a/sin A = b/sin B = c/sin C equals:",
    options: ["R (circumradius)", "2R (circumdiameter)", "r (inradius)", "4R"],
    answer: "B",
    explanation: "Each ratio in the law of sines equals twice the circumradius, 2R.",
  },
  {
    chapter: "Permutations and Combinations",
    text: "In how many ways can 5 distinct keys be arranged on a circular key ring?",
    options: ["120", "24", "12", "60"],
    answer: "C",
    explanation: "A key ring can be flipped over, so circular arrangements = (5−1)!/2 = 24/2 = 12.",
  },
  {
    chapter: "Probability",
    text: "What is the probability of getting a sum of 9 on a single throw of two fair dice?",
    options: ["1/12", "1/9", "1/6", "5/36"],
    answer: "B",
    explanation: "Favourable outcomes: (3,6), (4,5), (5,4), (6,3) → 4/36 = 1/9.",
  },
  {
    chapter: "Functions",
    text: "The inverse of the bijective function f(x) = (2x − 3)/5 is:",
    options: ["(5x + 3)/2", "(5x − 3)/2", "(2x + 3)/5", "5/(2x − 3)"],
    answer: "A",
    explanation: "Solving y = (2x−3)/5 for x gives x = (5y+3)/2.",
  },
  {
    chapter: "Measures of Dispersion",
    text: "Coefficient of variation (CV) of a distribution with mean x̄ and standard deviation σ is:",
    options: ["(x̄/σ) × 100", "(σ/x̄) × 100", "(σ²/x̄) × 100", "σ · x̄"],
    answer: "B",
    explanation: "CV = (σ / x̄) × 100% measures relative dispersion.",
  },
  {
    chapter: "Straight Line",
    text: "Angle θ between two lines with slopes m₁ and m₂ (m₁m₂ ≠ −1) satisfies tan θ =",
    options: ["|(m₁ + m₂)/(1 − m₁m₂)|", "|(m₁ − m₂)/(1 + m₁m₂)|", "|m₁ − m₂|", "|(1 + m₁m₂)/(m₁ − m₂)|"],
    answer: "B",
    explanation: "Acute angle between lines is given by tan θ = |(m₁ − m₂)/(1 + m₁m₂)|.",
  },
  {
    chapter: "Continuity",
    text: "If f(x) = { kx + 1 if x ≤ 5; 3x − 5 if x > 5 } is continuous at x = 5, find k:",
    options: ["9/5", "2", "1", "3"],
    answer: "A",
    explanation: "5k + 1 = 3(5) − 5 = 10 ⇒ 5k = 9 ⇒ k = 9/5.",
  },
  {
    chapter: "Complex Numbers",
    text: "If |z − 2| = |z + 2| in the Argand plane, the locus of z is:",
    options: ["A circle", "The real axis", "The imaginary axis", "A parabola"],
    answer: "C",
    explanation: "Points equidistant from (2, 0) and (−2, 0) form the perpendicular bisector: the y-axis.",
  },
  {
    chapter: "Conic Sections",
    text: "Sum of focal distances of any point on the ellipse x²/25 + y²/16 = 1 is:",
    options: ["8", "10", "5", "16"],
    answer: "B",
    explanation: "Here a = 5; sum of focal distances equals major axis length 2a = 10.",
  },
  {
    chapter: "Limits",
    text: "Evaluate lim_{x → ∞} (3x² + 5x − 1) / (6x² − x + 4):",
    options: ["0", "1/2", "3", "∞"],
    answer: "B",
    explanation: "Dividing numerator and denominator by x² gives 3/6 = 1/2.",
  },
];

const c11HardComputed: McqDraft[] = Array.from({ length: 35 }, (_, i) => {
  const kind = i % 7;
  const k = Math.floor(i / 7); // 0..4
  if (kind === 0) {
    // Limit lim_{x->0} (sin(ax)/sin(bx)) = a/b
    const a = 3 + k;
    const b = 2;
    const ans = a / b;
    return computedMcq(
      "Limits",
      `Evaluate lim_{x → 0} sin(${a}x) / sin(2x).`,
      ans,
      [b / a, a * b, a - b],
      fmt("", 2),
      i,
      `Divide top and bottom by x: (${a}·1)/(2·1) = ${ans.toFixed(2)}.`,
    );
  }
  if (kind === 1) {
    // Continuity k at x = 2 for piecewise { k*x^2 if x<=2; 4*(m) if x>2 } -> 4k = val => k = val/4
    const m = 2 + k; // rhs = 4*m
    const rhs = 4 * m;
    return computedMcq(
      "Continuity",
      `If f(x) = kx² (x ≤ 2) and f(x) = ${rhs} (x > 2) is continuous at x = 2, find k.`,
      m,
      [rhs, m * 2, m / 2],
      fmt("", 1),
      i,
      `Continuity at x = 2 requires 4k = ${rhs} ⇒ k = ${m}.`,
    );
  }
  if (kind === 2) {
    // Tangent condition y = mx + c to circle x^2 + y^2 = r^2 -> c = r sqrt(1 + m^2) -> choose m=3/4 or 4/3 so sqrt(1+m^2) rational? Better: x^2 + y^2 = r^2 with 3x + 4y = c -> d = r => |c|/5 = r => c = 5r!
    const r = 2 + k;
    const c = 5 * r;
    return computedMcq(
      "Circle",
      `If the line 3x + 4y = c (c > 0) is tangent to x² + y² = ${r * r}, find c.`,
      c,
      [r, 3 * r, 4 * r],
      fmt("", 0),
      i,
      `Centre-to-line distance equals radius: |c|/√(3²+4²) = ${r} ⇒ c = 5×${r} = ${c}.`,
    );
  }
  if (kind === 3) {
    // Ellipse eccentricity e = sqrt(1 - b^2/a^2); pick 3-4-5, 5-12-13, 8-15-17, 7-24-25, 6-8-10!
    const triples = [
      [5, 4, 0.6],    // c=3, a=5 -> e = 3/5 = 0.60
      [13, 12, 0.38], // c=5, a=13 -> 5/13 = 0.3846 -> 0.38
      [17, 15, 0.47], // c=8, a=17 -> 0.47
      [25, 24, 0.28], // c=7, a=25 -> 0.28
      [10, 6, 0.8],   // c=8, a=10 -> 0.80
    ];
    const [a, b, e] = triples[k];
    const exactE = Math.sqrt(a * a - b * b) / a;
    return computedMcq(
      "Conic Sections",
      `Find the eccentricity of the ellipse x²/${a * a} + y²/${b * b} = 1.`,
      exactE,
      [b / a, (a - b) / a, 1 / exactE],
      fmt("", 2),
      i,
      `e = √(1 − ${b * b}/${a * a}) = ${Math.sqrt(a * a - b * b)}/${a} ≈ ${exactE.toFixed(2)}.`,
    );
  }
  if (kind === 4) {
    // Coefficient of variation CV = (sigma / mean) * 100
    const mean = 40 + 10 * k;
    const sigma = 4 + 2 * k;
    const cv = (sigma / mean) * 100;
    return computedMcq(
      "Measures of Dispersion",
      `A sample has mean ${mean} and standard deviation ${sigma}. Find its coefficient of variation.`,
      cv,
      [(mean / sigma) * 10, cv * 2, sigma],
      fmt("%", 1),
      i,
      `CV = (σ/x̄)×100 = (${sigma}/${mean})×100 = ${cv.toFixed(1)}%.`,
    );
  }
  if (kind === 5) {
    // Conditional probability P(A|B) = P(A ∩ B) / P(B)
    const pB = 0.4 + 0.1 * k;
    const pInt = 0.1 + 0.05 * k;
    const cond = pInt / pB;
    return computedMcq(
      "Probability",
      `If P(B) = ${pB.toFixed(2)} and P(A ∩ B) = ${pInt.toFixed(2)}, find conditional probability P(A | B).`,
      cond,
      [pInt * pB, pB - pInt, pInt / (1 - pB)],
      fmt("", 2),
      i,
      `P(A|B) = P(A ∩ B)/P(B) = ${pInt.toFixed(2)}/${pB.toFixed(2)} = ${cond.toFixed(2)}.`,
    );
  }
  // nPr = n! / (n - r)! for r = 3, n = 5..9
  const n = 5 + k;
  const ans = n * (n - 1) * (n - 2);
  return computedMcq(
    "Permutations and Combinations",
    `How many 3-letter words (without repetition) can be formed from ${n} distinct letters?`,
    ans,
    [(ans) / 6, n * n * n, n * (n - 1)],
    fmt("", 0),
    i,
    `${n}P₃ = ${n}×${n - 1}×${n - 2} = ${ans}.`,
  );
});

// ============================================================================
// MHT-CET CLASS 12 MATHEMATICS — BASIC (50 Qs)
// Official Class 12 chapters: Mathematical Logic, Matrices,
// Trigonometric Functions, Pair of Straight Lines, Vectors, Line and Plane,
// Linear Programming, Differentiation, Applications of Derivatives,
// Indefinite Integration, Definite Integration,
// Application of Definite Integration, Differential Equations,
// Probability Distributions, Binomial Distribution
// ============================================================================
const c12BasicConceptual: McqDraft[] = [
  {
    chapter: "Mathematical Logic",
    text: "Which truth value does the implication p → q take when p is True and q is False?",
    options: ["True", "False", "Undetermined", "Both True and False"],
    answer: "B",
    explanation: "A conditional statement p → q is false only when hypothesis p is T and conclusion q is F.",
  },
  {
    chapter: "Mathematical Logic",
    text: "The negation of the statement 'p ∧ q' (De Morgan's law) is logically equivalent to:",
    options: ["~p ∧ ~q", "~p ∨ ~q", "p ∨ ~q", "~p → q"],
    answer: "B",
    explanation: "By De Morgan's law, ~(p ∧ q) ≡ ~p ∨ ~q.",
  },
  {
    chapter: "Matrices",
    text: "A square matrix A is invertible (non-singular) if and only if:",
    options: ["det(A) = 0", "det(A) ≠ 0", "A is symmetric", "Trace(A) = 0"],
    answer: "B",
    explanation: "A⁻¹ = adj(A)/|A| exists solely when |A| ≠ 0.",
  },
  {
    chapter: "Matrices",
    text: "If A is a 3×3 matrix with |A| = 5, what is |Aᵀ| (determinant of transpose)?",
    options: ["1/5", "-5", "5", "25"],
    answer: "C",
    explanation: "Transposing a square matrix leaves its determinant unchanged: |Aᵀ| = |A|.",
  },
  {
    chapter: "Trigonometric Functions",
    text: "What is the principal value of sin⁻¹(1/2)?",
    options: ["π/6", "π/4", "π/3", "5π/6"],
    answer: "A",
    explanation: "sin(π/6) = 1/2 and π/6 lies in the principal branch [−π/2, π/2].",
  },
  {
    chapter: "Pair of Straight Lines",
    text: "The homogeneous equation ax² + 2hxy + by² = 0 represents two real and distinct lines if:",
    options: ["h² − ab < 0", "h² − ab = 0", "h² − ab > 0", "a + b = 0"],
    answer: "C",
    explanation: "Quadratic in y/x has two distinct real roots (slopes) iff discriminant h² − ab > 0.",
  },
  {
    chapter: "Vectors",
    text: "Two non-zero vectors a and b are collinear (parallel) if and only if:",
    options: ["a · b = 0", "a × b = 0", "|a| = |b|", "a + b = 0"],
    answer: "B",
    explanation: "|a × b| = |a||b| sin θ = 0 when θ = 0° or 180°.",
  },
  {
    chapter: "Line and Plane",
    text: "If a line makes angles α, β, γ with the coordinate axes, its direction cosines satisfy:",
    options: ["cos α + cos β + cos γ = 1", "cos²α + cos²β + cos²γ = 1", "sin²α + sin²β + sin²γ = 1", "cos α cos β cos γ = 1"],
    answer: "B",
    explanation: "Direction cosines l, m, n satisfy l² + m² + n² = 1.",
  },
  {
    chapter: "Linear Programming",
    text: "In a linear programming problem, the optimal value of the objective function always occurs at:",
    options: ["Origin only", "Interior of feasible region", "A corner point (vertex) of the feasible region", "Midpoint of constraint lines"],
    answer: "C",
    explanation: "By the fundamental theorem of LPP, if an optimum exists on a bounded feasible region, it lies at a vertex.",
  },
  {
    chapter: "Differentiation",
    text: "What is the derivative of e^{3x} with respect to x?",
    options: ["e^{3x}", "3e^{3x}", "e^{3x}/3", "3xe^{3x-1}"],
    answer: "B",
    explanation: "By the chain rule, d/dx(e^{3x}) = 3e^{3x}.",
  },
  {
    chapter: "Differentiation",
    text: "What is d/dx (ln x) for x > 0?",
    options: ["x", "1/x", "ln x", "e^x"],
    answer: "B",
    explanation: "The derivative of the natural logarithm ln x is 1/x.",
  },
  {
    chapter: "Applications of Derivatives",
    text: "A function f(x) is strictly increasing on an interval if on that interval:",
    options: ["f'(x) < 0", "f'(x) > 0", "f''(x) = 0", "f(x) = 0"],
    answer: "B",
    explanation: "Positive first derivative indicates positive slope, so f increases with x.",
  },
  {
    chapter: "Indefinite Integration",
    text: "What is ∫ (1/x) dx for x > 0?",
    options: ["−1/x² + C", "ln x + C", "x²/2 + C", "e^x + C"],
    answer: "B",
    explanation: "Since d/dx(ln x) = 1/x, the antiderivative is ln|x| + C.",
  },
  {
    chapter: "Indefinite Integration",
    text: "What is ∫ sec²x dx?",
    options: ["sec x + C", "tan x + C", "cot x + C", "2 sec x tan x + C"],
    answer: "B",
    explanation: "The derivative of tan x is sec²x, so ∫ sec²x dx = tan x + C.",
  },
  {
    chapter: "Definite Integration",
    text: "If f(x) is an odd function on [−a, a], then ∫_{-a}^{a} f(x) dx equals:",
    options: ["2 ∫_0^a f(x) dx", "0", "a·f(a)", "f(0)"],
    answer: "B",
    explanation: "An odd function satisfies f(−x) = −f(x), so integrals over [−a, 0] and [0, a] cancel.",
  },
  {
    chapter: "Application of Definite Integration",
    text: "Area bounded by curve y = f(x) ≥ 0, the x-axis, and lines x = a, x = b (b > a) is:",
    options: ["∫_a^b y² dx", "∫_a^b y dx", "d/dx f(x)", "π ∫_a^b y² dx"],
    answer: "B",
    explanation: "Signed area under a non-negative curve y = f(x) from a to b is ∫_a^b f(x) dx.",
  },
  {
    chapter: "Differential Equations",
    text: "What are the order and degree of (d²y/dx²) + 3(dy/dx)³ + y = 0?",
    options: ["Order 2, Degree 3", "Order 2, Degree 1", "Order 3, Degree 2", "Order 1, Degree 3"],
    answer: "B",
    explanation: "Highest derivative is second order (d²y/dx²), and its exponent is 1.",
  },
  {
    chapter: "Probability Distributions",
    text: "For a discrete probability distribution with probabilities p_i, the sum Σ p_i must equal:",
    options: ["0", "0.5", "1", "n"],
    answer: "C",
    explanation: "Total probability across all possible outcomes of a random variable is 1.",
  },
  {
    chapter: "Binomial Distribution",
    text: "For a binomial distribution B(n, p), what is the mean (expected value)?",
    options: ["np", "np(1 − p)", "p/n", "n/p"],
    answer: "A",
    explanation: "Mean of B(n, p) is np, and variance is npq = np(1 − p).",
  },
  {
    chapter: "Trigonometric Functions",
    text: "The principal value of tan⁻¹(1) is:",
    options: ["0", "π/6", "π/4", "π/2"],
    answer: "C",
    explanation: "tan(π/4) = 1 and π/4 ∈ (−π/2, π/2).",
  },
];

const c12BasicComputed: McqDraft[] = Array.from({ length: 30 }, (_, i) => {
  const kind = i % 6;
  const k = Math.floor(i / 6); // 0..4
  if (kind === 0) {
    // 2x2 determinant |a b; c d|
    const a = 3 + k, b = 2, c = 1, d = 4 + k;
    const det = a * d - b * c;
    return computedMcq(
      "Matrices",
      `Evaluate the determinant of the 2×2 matrix [[${a}, 2], [1, ${d}]].`,
      det,
      [a * d + b * c, a * b - c * d, det + 4],
      fmt("", 0),
      i,
      `det = (${a})(${d}) − (2)(1) = ${a * d} − 2 = ${det}.`,
    );
  }
  if (kind === 1) {
    // Derivative of a*x^3 + b*x at x = 1 -> 3a + b
    const a = 2 + k, b = 5 + k;
    const val = 3 * a + b;
    return computedMcq(
      "Differentiation",
      `If f(x) = ${a}x³ + ${b}x, calculate f'(1).`,
      val,
      [a + b, 3 * a, 6 * a],
      fmt("", 0),
      i,
      `f'(x) = ${3 * a}x² + ${b} ⇒ f'(1) = ${3 * a} + ${b} = ${val}.`,
    );
  }
  if (kind === 2) {
    // Definite integral of x^2 from 0 to a -> a^3 / 3 -> choose a = 3*(k+1)? Or integral of (2k+2)x from 0 to 2 = 4(k+1)
    const coeff = 2 * (k + 1);
    const ans = coeff * 2; // ∫_0^2 coeff*x dx = coeff * [x^2/2]_0^2 = 2*coeff
    return computedMcq(
      "Definite Integration",
      `Evaluate the definite integral ∫₀² ${coeff}x dx.`,
      ans,
      [coeff, coeff * 4, ans + 3],
      fmt("", 0),
      i,
      `∫₀² ${coeff}x dx = ${coeff}·[x²/2]₀² = ${coeff} × 2 = ${ans}.`,
    );
  }
  if (kind === 3) {
    // Dot product of 3D vectors (2, 1, k) · (3, -2, 4)
    const z = 1 + k;
    const dot = 2 * 3 + 1 * -2 + z * 4;
    return computedMcq(
      "Vectors",
      `Find the scalar product (2i + j + ${z}k) · (3i − 2j + 4k).`,
      dot,
      [dot + 4, 6 + 2 + 4 * z, dot - 2],
      fmt("", 0),
      i,
      `a·b = 2(3) + 1(−2) + ${z}(4) = 6 − 2 + ${4 * z} = ${dot}.`,
    );
  }
  if (kind === 4) {
    // Binomial mean n*p: n = 20 + 10*k, p = 0.2 => mean = 4, 6, 8, 10, 12
    const n = 20 + 10 * k;
    const p = 0.2;
    const mean = n * p;
    return computedMcq(
      "Binomial Distribution",
      `A random variable follows X ~ B(n = ${n}, p = 0.2). Find its mean E(X).`,
      mean,
      [mean * 0.8, n, n / p],
      fmt("", 1),
      i,
      `Mean of Binomial(n, p) = np = ${n} × 0.2 = ${mean}.`,
    );
  }
  // LPP objective Z = 3x + 4y at corner (x0, y0)
  const x0 = 2 + k, y0 = 3 + k;
  const z = 3 * x0 + 4 * y0;
  return computedMcq(
    "Linear Programming",
    `Evaluate the objective function Z = 3x + 4y at the feasible corner point (${x0}, ${y0}).`,
    z,
    [4 * x0 + 3 * y0, x0 + y0, z + 5],
    fmt("", 0),
    i,
    `Z(${x0}, ${y0}) = 3(${x0}) + 4(${y0}) = ${3 * x0} + ${4 * y0} = ${z}.`,
  );
});

// ============================================================================
// MHT-CET CLASS 12 MATHEMATICS — MODERATE (50 Qs)
// ============================================================================
const c12ModerateConceptual: McqDraft[] = [
  {
    chapter: "Mathematical Logic",
    text: "The contrapositive of the conditional statement 'p → q' is:",
    options: ["q → p", "~p → ~q", "~q → ~p", "p ∧ ~q"],
    answer: "C",
    explanation: "Contrapositive of p → q is ~q → ~p (which is logically equivalent to p → q).",
  },
  {
    chapter: "Matrices",
    text: "If A is an invertible 3×3 matrix with |A| = 4, then |adj(A)| equals:",
    options: ["4", "16", "64", "1/4"],
    answer: "B",
    explanation: "For an n×n matrix, |adj(A)| = |A|^{n−1} = 4² = 16.",
  },
  {
    chapter: "Trigonometric Functions",
    text: "For x ∈ [−1, 1], what does sin⁻¹(x) + cos⁻¹(x) equal?",
    options: ["0", "π/4", "π/2", "π"],
    answer: "C",
    explanation: "Standard inverse trigonometric identity: sin⁻¹x + cos⁻¹x = π/2.",
  },
  {
    chapter: "Pair of Straight Lines",
    text: "The two lines represented by ax² + 2hxy + by² = 0 are perpendicular if:",
    options: ["a − b = 0", "a + b = 0", "h² = ab", "h = 0"],
    answer: "B",
    explanation: "Product of slopes m₁m₂ = a/b = −1 ⇒ a + b = 0.",
  },
  {
    chapter: "Vectors",
    text: "Scalar triple product [a b c] = a · (b × c) equals zero if and only if vectors a, b, c are:",
    options: ["Mutually perpendicular", "Unit vectors", "Coplanar", "Equal in magnitude"],
    answer: "C",
    explanation: "|[a b c]| is the parallelepiped volume, which vanishes iff the three vectors are coplanar.",
  },
  {
    chapter: "Line and Plane",
    text: "Angle θ between two planes with normal vectors n₁ and n₂ satisfies cos θ =",
    options: ["|n₁ × n₂| / (|n₁||n₂|)", "|n₁ · n₂| / (|n₁||n₂|)", "|n₁ · n₂|", "|n₁| / |n₂|"],
    answer: "B",
    explanation: "Angle between two planes equals the acute angle between their normal vectors.",
  },
  {
    chapter: "Differentiation",
    text: "If x = a cos θ and y = a sin θ, then dy/dx equals:",
    options: ["tan θ", "−cot θ", "cot θ", "−tan θ"],
    answer: "B",
    explanation: "dy/dθ = a cos θ, dx/dθ = −a sin θ ⇒ dy/dx = −cot θ.",
  },
  {
    chapter: "Applications of Derivatives",
    text: "By Rolle's theorem on [a, b] with f(a) = f(b), there exists c ∈ (a, b) such that:",
    options: ["f(c) = 0", "f'(c) = 0", "f''(c) = 0", "f'(c) = 1"],
    answer: "B",
    explanation: "Rolle's theorem guarantees at least one stationary point c with horizontal tangent f'(c) = 0.",
  },
  {
    chapter: "Indefinite Integration",
    text: "What is ∫ e^x [f(x) + f'(x)] dx?",
    options: ["e^x f'(x) + C", "e^x f(x) + C", "e^x [f(x)]² + C", "f(x)/e^x + C"],
    answer: "B",
    explanation: "Since d/dx[e^x f(x)] = e^x f(x) + e^x f'(x), the integral is e^x f(x) + C.",
  },
  {
    chapter: "Definite Integration",
    text: "The value of ∫_0^{π/2} sin x / (sin x + cos x) dx is:",
    options: ["0", "π/4", "π/2", "1"],
    answer: "B",
    explanation: "Using King's property ∫_0^a f(x)dx = ∫_0^a f(a−x)dx gives 2I = π/2 ⇒ I = π/4.",
  },
  {
    chapter: "Application of Definite Integration",
    text: "What is the area enclosed by the circle x² + y² = a² using integration?",
    options: ["πa", "πa²", "2πa", "4πa²"],
    answer: "B",
    explanation: "4 ∫_0^a √(a² − x²) dx = 4 × (πa²/4) = πa².",
  },
  {
    chapter: "Differential Equations",
    text: "The integrating factor (IF) of the linear differential equation dy/dx + P(x)y = Q(x) is:",
    options: ["∫ P dx", "e^{∫ P dx}", "e^{−∫ P dx}", "ln(∫ P dx)"],
    answer: "B",
    explanation: "Multiplying by e^{∫ P dx} turns the LHS into d/dx(y·e^{∫ P dx}).",
  },
  {
    chapter: "Probability Distributions",
    text: "For a discrete random variable X, variance Var(X) equals:",
    options: ["E(X²) − [E(X)]²", "[E(X)]² − E(X²)", "E(X²) + [E(X)]²", "E(X) − E(X²)"],
    answer: "A",
    explanation: "Var(X) = E[(X − μ)²] = E(X²) − (E(X))².",
  },
  {
    chapter: "Binomial Distribution",
    text: "In a binomial distribution X ~ B(n, p) with q = 1 − p, the variance is:",
    options: ["np", "npq", "√(npq)", "n²pq"],
    answer: "B",
    explanation: "For n independent Bernoulli trials, Var(X) = np(1 − p) = npq.",
  },
  {
    chapter: "Linear Programming",
    text: "The region x ≥ 0, y ≥ 0 in the xy-plane represents:",
    options: ["First quadrant (including axes)", "Second quadrant", "Third quadrant", "Fourth quadrant"],
    answer: "A",
    explanation: "Non-negativity constraints x ≥ 0, y ≥ 0 restrict solutions to the first quadrant.",
  },
];

const c12ModerateComputed: McqDraft[] = Array.from({ length: 35 }, (_, i) => {
  const kind = i % 7;
  const k = Math.floor(i / 7); // 0..4
  if (kind === 0) {
    // Sum of slopes of ax^2 + 2hxy + by^2 = 0: m1 + m2 = -2h/b
    const h = 3 + k; // 2h = 6..14
    const b = 2;
    const sum = -(2 * h) / b;
    return computedMcq(
      "Pair of Straight Lines",
      `Find the sum of slopes of the lines represented by x² + ${2 * h}xy + 2y² = 0.`,
      sum,
      [-sum, 1 / 2, -h * 2],
      fmt("", 1),
      i,
      `For ax² + 2hxy + by² = 0, m₁ + m₂ = −2h/b = −${2 * h}/2 = ${sum}.`,
    );
  }
  if (kind === 1) {
    // Tangent slope to y = x^2 + ax at x = 2 -> 4 + a
    const a = 1 + 2 * k;
    const slope = 4 + a;
    return computedMcq(
      "Applications of Derivatives",
      `Find the slope of the tangent to the curve y = x² + ${a}x at x = 2.`,
      slope,
      [2 + a, 4 - a, slope * 2],
      fmt("", 0),
      i,
      `dy/dx = 2x + ${a}; at x = 2, slope = 4 + ${a} = ${slope}.`,
    );
  }
  if (kind === 2) {
    // Definite integral ∫_1^e (c/x) dx = c
    const c = 3 + 2 * k;
    return computedMcq(
      "Definite Integration",
      `Evaluate the definite integral ∫₁ᵉ (${c}/x) dx.`,
      c,
      [c * Math.E, 0, c / 2],
      fmt("", 0),
      i,
      `${c}[ln x]₁ᵉ = ${c}(1 − 0) = ${c}.`,
    );
  }
  if (kind === 3) {
    // Area under y = m*x from x = 0 to x = 4 -> 8*m
    const m = 1 + k;
    const area = 8 * m;
    return computedMcq(
      "Application of Definite Integration",
      `Find the area bounded by the line y = ${m}x, the x-axis, and x = 4.`,
      area,
      [4 * m, 16 * m, 2 * m],
      fmt("sq.u", 0),
      i,
      `Area = ∫₀⁴ ${m}x dx = ${m}[x²/2]₀⁴ = 8 × ${m} = ${area} sq. units.`,
    );
  }
  if (kind === 4) {
    // Determinant |kA| = k^n |A| for 3x3 matrix
    const detA = 2 + k;
    const scale = 2;
    const ans = 8 * detA; // 2^3 * detA
    return computedMcq(
      "Matrices",
      `If A is a 3×3 matrix with |A| = ${detA}, what is |2A|?`,
      ans,
      [2 * detA, 4 * detA, detA],
      fmt("", 0),
      i,
      `For an n×n matrix, |kA| = kⁿ|A| = 2³ × ${detA} = ${ans}.`,
    );
  }
  if (kind === 5) {
    // Distance from origin to plane 2x + 3y + 6z = d -> |d| / 7
    const mult = 2 + k;
    const d = 7 * mult;
    return computedMcq(
      "Line and Plane",
      `Find the perpendicular distance from the origin to the plane 2x + 3y + 6z = ${d}.`,
      mult,
      [d, d / 11, mult * 2],
      fmt("", 0),
      i,
      `Distance = |${d}| / √(2² + 3² + 6²) = ${d}/7 = ${mult}.`,
    );
  }
  // Binomial variance npq with n = 25*(k+1), p = 0.2, q = 0.8 -> var = 4*(k+1)
  const n = 25 * (k + 1);
  const variance = n * 0.2 * 0.8;
  return computedMcq(
    "Binomial Distribution",
    `For a binomial distribution with n = ${n} and p = 0.2, calculate the variance.`,
    variance,
    [n * 0.2, variance * 2, variance / 2],
    fmt("", 1),
    i,
    `Var(X) = np(1 − p) = ${n} × 0.2 × 0.8 = ${variance}.`,
  );
});

// ============================================================================
// MHT-CET CLASS 12 MATHEMATICS — HARD (50 Qs)
// ============================================================================
const c12HardConceptual: McqDraft[] = [
  {
    chapter: "Mathematical Logic",
    text: "Which compound statement is a tautology for any propositions p and q?",
    options: ["p ∧ ~p", "(p ∧ q) → p", "p → (p ∧ q)", "(p ∨ q) → p"],
    answer: "B",
    explanation: "Whenever p ∧ q is true, p is necessarily true, so (p ∧ q) → p is always True.",
  },
  {
    chapter: "Trigonometric Functions",
    text: "General solution of sin θ = 0 is:",
    options: ["θ = 2nπ, n ∈ ℤ", "θ = nπ, n ∈ ℤ", "θ = (2n + 1)π/2, n ∈ ℤ", "θ = nπ/2, n ∈ ℤ"],
    answer: "B",
    explanation: "sin θ vanishes at all integer multiples of π.",
  },
  {
    chapter: "Pair of Straight Lines",
    text: "Angle θ between lines ax² + 2hxy + by² = 0 satisfies tan θ =",
    options: ["2√(h² − ab) / |a + b|", "√(h² − ab) / (a + b)", "2h / (a + b)", "(a − b) / h"],
    answer: "A",
    explanation: "Standard formula for angle between pair of lines through origin is tan θ = 2√(h²−ab)/|a+b|.",
  },
  {
    chapter: "Vectors",
    text: "If |a| = 3, |b| = 4, and |a × b| = 6, then the acute angle between a and b is:",
    options: ["π/6", "π/4", "π/3", "π/2"],
    answer: "A",
    explanation: "sin θ = |a×b|/(|a||b|) = 6/(3×4) = 1/2 ⇒ θ = π/6.",
  },
  {
    chapter: "Line and Plane",
    text: "Two lines (x−x₁)/a₁ = (y−y₁)/b₁ = (z−z₁)/c₁ and (x−x₂)/a₂ = (y−y₂)/b₂ = (z−z₂)/c₂ are perpendicular iff:",
    options: ["a₁/a₂ = b₁/b₂ = c₁/c₂", "a₁a₂ + b₁b₂ + c₁c₂ = 0", "a₁ + a₂ = 0", "a₁b₂ − a₂b₁ = 0"],
    answer: "B",
    explanation: "Perpendicular direction vectors have zero dot product: a₁a₂ + b₁b₂ + c₁c₂ = 0.",
  },
  {
    chapter: "Differentiation",
    text: "What is the derivative of sin⁻¹(x) with respect to x for |x| < 1?",
    options: ["1/√(1 + x²)", "1/√(1 − x²)", "−1/√(1 − x²)", "1/(1 + x²)"],
    answer: "B",
    explanation: "Standard inverse derivative: d/dx(sin⁻¹x) = 1/√(1 − x²).",
  },
  {
    chapter: "Applications of Derivatives",
    text: "At a point of local minimum x = c of a twice-differentiable function f, we have:",
    options: ["f'(c) = 0 and f''(c) < 0", "f'(c) = 0 and f''(c) > 0", "f'(c) > 0 and f''(c) = 0", "f'(c) < 0 and f''(c) < 0"],
    answer: "B",
    explanation: "By the second-derivative test, f'(c) = 0 and concave-up f''(c) > 0 gives a local minimum.",
  },
  {
    chapter: "Indefinite Integration",
    text: "What is ∫ 1 / (x² + a²) dx (a > 0)?",
    options: ["(1/a) tan⁻¹(x/a) + C", "tan⁻¹(x/a) + C", "(1/(2a)) ln|(x−a)/(x+a)| + C", "sin⁻¹(x/a) + C"],
    answer: "A",
    explanation: "Substituting x = a tan θ gives ∫ 1/(x² + a²) dx = (1/a)tan⁻¹(x/a) + C.",
  },
  {
    chapter: "Definite Integration",
    text: "Evaluate ∫_0^{π} cos³x dx:",
    options: ["2/3", "4/3", "0", "π/2"],
    answer: "C",
    explanation: "Since cos³(π − x) = −cos³x, ∫_0^π f(x)dx = −∫_0^π f(x)dx ⇒ 0.",
  },
  {
    chapter: "Differential Equations",
    text: "The general solution of dy/dx = y/x (x > 0) represents a family of:",
    options: ["Circles", "Parabolas", "Straight lines passing through origin", "Rectangular hyperbolas"],
    answer: "C",
    explanation: "dy/y = dx/x integrates to ln y = ln x + ln C ⇒ y = Cx (lines through origin).",
  },
  {
    chapter: "Application of Definite Integration",
    text: "Area enclosed between the parabola y = x² and the line y = x is:",
    options: ["1/2", "1/3", "1/6", "1/12"],
    answer: "C",
    explanation: "Intersection at x = 0, 1: ∫_0^1 (x − x²) dx = 1/2 − 1/3 = 1/6.",
  },
  {
    chapter: "Probability Distributions",
    text: "For a continuous random variable X with PDF f(x), P(X = c) at any single point c is:",
    options: ["f(c)", "1", "0", "0.5"],
    answer: "C",
    explanation: "Probability at a single point equals ∫_c^c f(x) dx = 0 for a continuous PDF.",
  },
  {
    chapter: "Matrices",
    text: "If A is a skew-symmetric matrix of odd order (e.g. 3×3), then det(A) is always:",
    options: ["1", "-1", "0", "Undefined"],
    answer: "C",
    explanation: "det(A) = det(Aᵀ) = det(−A) = (−1)³ det(A) = −det(A) ⇒ det(A) = 0.",
  },
  {
    chapter: "Binomial Distribution",
    text: "For a binomial distribution B(n, p), the relationship between mean μ and variance σ² is always:",
    options: ["μ < σ²", "μ > σ² (for 0 < p < 1)", "μ = σ²", "μ = 2σ²"],
    answer: "B",
    explanation: "Mean np > variance npq because 0 < q < 1.",
  },
  {
    chapter: "Differentiation",
    text: "What is the derivative of x^x (for x > 0) with respect to x?",
    options: ["x · x^{x−1}", "x^x (1 + ln x)", "x^x ln x", "x^x / x"],
    answer: "B",
    explanation: "Taking ln y = x ln x and differentiating: y'/y = 1 + ln x ⇒ y' = x^x(1 + ln x).",
  },
];

const c12HardComputed: McqDraft[] = Array.from({ length: 35 }, (_, i) => {
  const kind = i % 7;
  const k = Math.floor(i / 7); // 0..4
  if (kind === 0) {
    // Inverse matrix trace / det: |A^-1| = 1 / |A| -> give |A| = 2, 4, 5, 8, 10
    const det = [2, 4, 5, 8, 10][k];
    const ans = 1 / det;
    return computedMcq(
      "Matrices",
      `If A is an invertible 3×3 matrix with |A| = ${det}, find the value of |A⁻¹|.`,
      ans,
      [det, 1 / (det * det), -ans],
      fmt("", 3),
      i,
      `|A⁻¹| = 1/|A| = 1/${det} = ${ans.toFixed(3)}.`,
    );
  }
  if (kind === 1) {
    // Tangent to y = x^3 - 3x + c is horizontal at x > 0 -> 3x^2 - 3 = 0 -> x = 1; generalize: y = x^3 - 3a^2 x at x > 0 -> min at x = a!
    const a = 2 + k;
    return computedMcq(
      "Applications of Derivatives",
      `Find the positive value of x where f(x) = x³ − ${3 * a * a}x attains a local minimum.`,
      a,
      [a * a, 3 * a, 2 * a],
      fmt("", 0),
      i,
      `f'(x) = 3(x² − ${a * a}) = 0 ⇒ x = ±${a}; f''(${a}) = ${6 * a} > 0 gives local minimum at x = ${a}.`,
    );
  }
  if (kind === 2) {
    // Definite integral ∫_0^a x^2 dx = a^3 / 3 -> a = 3*(k+1) or a = 3, 6? Better: ∫_0^2 (3x^2 + b) dx = 8 + 2b
    const b = 1 + 2 * k;
    const ans = 8 + 2 * b;
    return computedMcq(
      "Definite Integration",
      `Evaluate the definite integral ∫₀² (3x² + ${b}) dx.`,
      ans,
      [8 + b, 12 + 2 * b, 6 + b],
      fmt("", 0),
      i,
      `[x³ + ${b}x]₀² = 8 + ${2 * b} = ${ans}.`,
    );
  }
  if (kind === 3) {
    // Area between parabola y = x^2 and line y = mx -> x=0 to x=m -> ∫_0^m (mx - x^2)dx = m^3/6; choose m = 6? No, 3, 6, 9, 12, 15 or use y = c*x^2 and y = c*x -> c/6! Let m = 6*(k+1)? No, m = 3 -> 27/6=4.5, m=6 -> 36, or choose y = (k+1)*6*(x - x^2) from 0 to 1 -> k+1!
    // Even better: area between y = ax and y = ax^2 from x=0 to x=1 is a/6; pick a = 6*(k+1) => area = k+1!
    const a = 6 * (k + 1);
    const area = k + 1;
    return computedMcq(
      "Application of Definite Integration",
      `Find the area enclosed between y = ${a}x and y = ${a}x² on [0, 1].`,
      area,
      [area * 2, area * 3, a / 2],
      fmt("sq.u", 1),
      i,
      `Area = ∫₀¹ ${a}(x − x²) dx = ${a}(1/2 − 1/3) = ${a}/6 = ${area} sq. units.`,
    );
  }
  if (kind === 4) {
    // Shortest / projection of a onto b: (a · b) / |b|
    // b = (2, 1, 2) => |b| = 3! a = (3k+3, 0, 0) => a·b = 6(k+1) => proj = 2(k+1)
    const x = 3 * (k + 1);
    const proj = 2 * (k + 1);
    return computedMcq(
      "Vectors",
      `Find the scalar projection of vector a = ${x}i onto b = 2i + j + 2k.`,
      proj,
      [x, proj * 3, proj / 2],
      fmt("", 1),
      i,
      `Scalar projection = (a·b)/|b| = (${2 * x})/√(4+1+4) = ${2 * x}/3 = ${proj}.`,
    );
  }
  if (kind === 5) {
    // Linear DE: dy/dx + (c/x)y = 0 -> IF = x^c, or y(x) value! Simple: if dy/dx = 2*a*x and y(0)=1, find y(2) = 4a + 1
    const a = 1 + k;
    const y2 = 4 * a + 1;
    return computedMcq(
      "Differential Equations",
      `Solve dy/dx = ${2 * a}x with initial condition y(0) = 1. Find y(2).`,
      y2,
      [4 * a, 2 * a + 1, 8 * a + 1],
      fmt("", 0),
      i,
      `Integrating gives y = ${a}x² + C; y(0) = 1 ⇒ C = 1, so y(2) = ${a}(4) + 1 = ${y2}.`,
    );
  }
  // Probability distribution expected value E(X) = sum x_i p_i
  // X takes values 1, 2, 3 with probabilities 0.2, 0.5, 0.3 -> E(X) = 2.1; vary values by +k: (1+k), (2+k), (3+k) => E(X) = 2.1 + k!
  const ex = 2.1 + k;
  return computedMcq(
    "Probability Distributions",
    `X takes values ${1 + k}, ${2 + k}, ${3 + k} with probabilities 0.2, 0.5, 0.3. Find E(X).`,
    ex,
    [2 + k, ex + 0.5, ex - 0.5],
    fmt("", 1),
    i,
    `E(X) = ${1 + k}(0.2) + ${2 + k}(0.5) + ${3 + k}(0.3) = ${ex.toFixed(1)}.`,
  );
});

export const mhtCetMathBank: QuestionBankItem[] = [
  ...buildMcqGroup("mht-math-11-basic", "MHT_CET", "CLASS_11", "Mathematics", "BASIC", [
    ...c11BasicConceptual,
    ...c11BasicComputed,
  ]),
  ...buildMcqGroup("mht-math-11-mod", "MHT_CET", "CLASS_11", "Mathematics", "MODERATE", [
    ...c11ModerateConceptual,
    ...c11ModerateComputed,
  ]),
  ...buildMcqGroup("mht-math-11-hard", "MHT_CET", "CLASS_11", "Mathematics", "HARD", [
    ...c11HardConceptual,
    ...c11HardComputed,
  ]),
  ...buildMcqGroup("mht-math-12-basic", "MHT_CET", "CLASS_12", "Mathematics", "BASIC", [
    ...c12BasicConceptual,
    ...c12BasicComputed,
  ]),
  ...buildMcqGroup("mht-math-12-mod", "MHT_CET", "CLASS_12", "Mathematics", "MODERATE", [
    ...c12ModerateConceptual,
    ...c12ModerateComputed,
  ]),
  ...buildMcqGroup("mht-math-12-hard", "MHT_CET", "CLASS_12", "Mathematics", "HARD", [
    ...c12HardConceptual,
    ...c12HardComputed,
  ]),
];
