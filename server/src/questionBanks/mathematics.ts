import type { QuestionBankItem } from "./types.js";

type Group = Pick<QuestionBankItem, "exam" | "academicClass" | "chapter">;

const numericItem = (
  group: Group,
  difficulty: QuestionBankItem["difficulty"],
  id: string,
  text: string,
  answer: number,
  explanation: string,
): QuestionBankItem => {
  const rounded = !Number.isInteger(answer);
  const correctAnswer = rounded ? answer.toFixed(3) : String(answer);
  const roundingNote = rounded ? " Round to three decimal places." : "";
  const roundingExplanation = rounded ? ` Rounded to three decimal places, the accepted value is ${correctAnswer}.` : "";
  const fullExplanation = `${explanation}${roundingExplanation}`;
  const conciseExplanation =
    fullExplanation.length <= 191
      ? fullExplanation
      : `${explanation.replace(/-?\d+\.\d{6,}/g, (value) => Number(value).toFixed(3))}${roundingExplanation}`;

  return {
    ...group,
    id,
    difficulty,
    subject: "Mathematics",
    type: "NUMERIC",
    text: `${text}${roundingNote}`,
    options: [],
    correctAnswer,
    explanation: conciseExplanation,
    marks: 4,
    negativeMarks: 0,
  };
};

const makeQuadraticQuestions = (
  group: Group,
  variant: number,
): QuestionBankItem[] =>
  Array.from({ length: 50 }, (_, index) => {
    const number = index + 1;
    const a = ((number * 3 + variant * 2) % 7) + 1;
    const b = ((number * 7 + variant * 11) % 23) - 11;
    const c = ((number * 5 + variant * 13) % 31) - 15;
    const x = ((number * 2 + variant) % 9) - 4;
    const constant = c === 0 ? variant + number : c;
    const kind = index % 10;
    const equation = `${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x ${constant < 0 ? "−" : "+"} ${Math.abs(constant)} = 0`;

    let text: string;
    let answer: number;
    let explanation: string;

    if (kind === 0) {
      answer = b * b - 4 * a * constant;
      text = `For the quadratic equation ${equation}, find its discriminant.`;
      explanation = `For ax² + bx + c = 0, Δ = b² − 4ac. Here Δ = (${b})² − 4(${a})(${constant}) = ${answer}.`;
    } else if (kind === 1) {
      answer = -b / a;
      text = `If α and β are the roots of ${equation}, find α + β.`;
      explanation = `By Vieta's formula, α + β = −b/a = −(${b})/${a} = ${answer}.`;
    } else if (kind === 2) {
      answer = constant / a;
      text = `If α and β are the roots of ${equation}, find αβ.`;
      explanation = `By Vieta's formula, αβ = c/a = ${constant}/${a} = ${answer}.`;
    } else if (kind === 3) {
      answer = a * x * x + b * x + constant;
      text = `Let f(x) = ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x ${constant < 0 ? "−" : "+"} ${Math.abs(constant)}. Evaluate f(${x}).`;
      explanation = `Substitute x = ${x}: f(${x}) = ${a}(${x})² + (${b})(${x}) + (${constant}) = ${answer}.`;
    } else if (kind === 4) {
      answer = (b * b) / (a * a) - (2 * constant) / a;
      text = `If α and β are the roots of ${equation}, find α² + β².`;
      explanation = `α² + β² = (α + β)² − 2αβ = (−b/a)² − 2(c/a) = ${answer}.`;
    } else if (kind === 5) {
      answer = (b * b) / (a * a) - (4 * constant) / a;
      text = `If α and β are the roots of ${equation}, find (α − β)².`;
      explanation = `(α − β)² = (α + β)² − 4αβ = (−b/a)² − 4(c/a) = ${answer}.`;
    } else if (kind === 6) {
      answer = -b / constant;
      text = `If α and β are the roots of ${equation}, find 1/α + 1/β.`;
      explanation = `Since αβ = c/a ≠ 0, 1/α + 1/β = (α + β)/(αβ) = (−b/a)/(c/a) = ${answer}.`;
    } else if (kind === 7) {
      const discriminant = b * b - 4 * a * constant;
      answer = discriminant < 0 ? 0 : discriminant === 0 ? 1 : 2;
      text = `How many distinct real roots does ${equation} have?`;
      explanation = `Its discriminant is Δ = (${b})² − 4(${a})(${constant}) = ${discriminant}. A negative, zero, or positive discriminant gives ${answer} distinct real root${answer === 1 ? "" : "s"}.`;
    } else if (kind === 8) {
      const sum = -b / a;
      const product = constant / a;
      answer = sum ** 3 - 3 * product * sum;
      text = `If α and β are the roots of ${equation}, find α³ + β³.`;
      explanation = `α³ + β³ = (α + β)³ − 3αβ(α + β). Using α + β = ${sum} and αβ = ${product} gives ${answer}.`;
    } else {
      answer = constant / a + b / a + 1;
      text = `If α and β are the roots of ${equation}, find (α − 1)(β − 1).`;
      explanation = `(α − 1)(β − 1) = αβ − (α + β) + 1 = c/a − (−b/a) + 1 = ${answer}.`;
    }

    return numericItem(
      group,
      "BASIC",
      `math-${group.exam.toLowerCase()}-class11-quadratic-basic-${String(number).padStart(3, "0")}`,
      text,
      answer,
      explanation,
    );
  });

const makeMatrixQuestions = (
  group: Group,
  variant: number,
): QuestionBankItem[] =>
  Array.from({ length: 50 }, (_, index) => {
    const number = index + 1;
    const a = ((number * 3 + variant) % 11) - 5;
    const b = ((number * 5 + variant * 2) % 13) - 6;
    const c = ((number * 7 + variant * 3) % 17) - 8;
    const d = ((number * 9 + variant * 4) % 19) - 9;
    const kind = index % 10;
    let text: string;
    let answer: number;
    let explanation: string;

    if (kind === 0) {
      answer = a * d - b * c;
      text = `For A = [[${a}, ${b}], [${c}, ${d}]], find det(A).`;
      explanation = `For a 2 × 2 matrix, det(A) = ad − bc = (${a})(${d}) − (${b})(${c}) = ${answer}.`;
    } else if (kind === 1) {
      answer = a + d;
      text = `For A = [[${a}, ${b}], [${c}, ${d}]], find tr(A).`;
      explanation = `The trace is the sum of the diagonal entries: tr(A) = ${a} + ${d} = ${answer}.`;
    } else if (kind === 2) {
      answer = c;
      text = `For A = [[${a}, ${b}], [${c}, ${d}]], find the entry in row 1, column 2 of Aᵀ.`;
      explanation = `Transposition interchanges rows and columns, so (Aᵀ)₁₂ = A₂₁ = ${c}.`;
    } else if (kind === 3) {
      answer = (a + 1) * (d + 1) - b * c;
      text = `For A = [[${a}, ${b}], [${c}, ${d}]], find det(A + I₂).`;
      explanation = `A + I₂ = [[${a + 1}, ${b}], [${c}, ${d + 1}]]. Its determinant is (${a + 1})(${d + 1}) − (${b})(${c}) = ${answer}.`;
    } else if (kind === 4) {
      answer = a * a + b * c;
      text = `For A = [[${a}, ${b}], [${c}, ${d}]], find the entry in row 1, column 1 of A².`;
      explanation = `(A²)₁₁ is the dot product of row 1 and column 1: a² + bc = (${a})² + (${b})(${c}) = ${answer}.`;
    } else if (kind === 5) {
      answer = 4 * (a * d - b * c);
      text = `For A = [[${a}, ${b}], [${c}, ${d}]], find det(2A).`;
      explanation = `For a 2 × 2 matrix, det(kA) = k² det(A). Thus det(2A) = 4(ad − bc) = ${answer}.`;
    } else if (kind === 6) {
      answer = a;
      text = `For A = [[${a}, ${b}], [${c}, ${d}]], find the entry in row 2, column 2 of adj(A).`;
      explanation = `For a 2 × 2 matrix, adj(A) = [[d, −b], [−c, a]], so the requested entry is a = ${answer}.`;
    } else if (kind === 7) {
      answer = a * a + b * b;
      text = `For A = [[${a}, ${b}], [${c}, ${d}]], find the entry in row 1, column 1 of AAᵀ.`;
      explanation = `(AAᵀ)₁₁ is row 1 of A dotted with itself: a² + b² = (${a})² + (${b})² = ${answer}.`;
    } else if (kind === 8) {
      answer = (a - 1) * (d - 1) - b * c;
      text = `For A = [[${a}, ${b}], [${c}, ${d}]], find det(A − I₂).`;
      explanation = `A − I₂ = [[${a - 1}, ${b}], [${c}, ${d - 1}]], so det(A − I₂) = (${a - 1})(${d - 1}) − (${b})(${c}) = ${answer}.`;
    } else {
      answer = d * d + b * c;
      text = `For A = [[${a}, ${b}], [${c}, ${d}]], find the entry in row 2, column 2 of A².`;
      explanation = `(A²)₂₂ is row 2 dotted with column 2: cb + d² = (${c})(${b}) + (${d})² = ${answer}.`;
    }

    return numericItem(
      group,
      "BASIC",
      `math-${group.exam.toLowerCase()}-class12-matrices-basic-${String(number).padStart(3, "0")}`,
      text,
      answer,
      explanation,
    );
  });

const makeQuadraticDifficultyQuestions = (
  group: Group,
  variant: number,
  difficulty: "MODERATE" | "HARD",
): QuestionBankItem[] =>
  Array.from({ length: 50 }, (_, index) => {
    const number = index + 1;
    const a = ((number * 3 + variant * 2) % 7) + 1;
    const b = ((number * 7 + variant * 11) % 23) - 11;
    const rawC = ((number * 5 + variant * 13) % 31) - 15;
    const c = rawC === 0 ? variant + number : rawC;
    const x = ((number * 2 + variant) % 9) - 4;
    const h = ((number + variant) % 5) + 1;
    const mode = index % 10;
    const sum = -b / a;
    const product = c / a;
    const discriminant = b * b - 4 * a * c;
    const equation = `${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)} = 0`;
    let text: string;
    let answer: number;
    let explanation: string;

    if (difficulty === "MODERATE") {
      if (mode === 0) {
        answer = c - (b * b) / (4 * a);
        text = `Find the minimum value of f(x) = ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)}.`;
        explanation = `Since a > 0, the minimum is f(−b/(2a)) = c − b²/(4a) = ${answer}.`;
      } else if (mode === 1) {
        answer = product + 2 * sum + 4;
        text = `If α and β are the roots of ${equation}, find (α + 2)(β + 2).`;
        explanation = `(α + 2)(β + 2) = αβ + 2(α + β) + 4 = ${product} + 2(${sum}) + 4 = ${answer}.`;
      } else if (mode === 2) {
        answer = sum / product;
        text = `If α and β are the roots of ${equation}, find 1/α + 1/β.`;
        explanation = `Vieta gives α + β = ${sum} and αβ = ${product} ≠ 0, so 1/α + 1/β = (α + β)/(αβ) = ${answer}.`;
      } else if (mode === 3) {
        answer = a * x * x + b * x + c;
        text = `For f(x) = ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x ${c < 0 ? "−" : "+"} ${Math.abs(c)}, calculate f(${x}).`;
        explanation = `Substitution gives f(${x}) = ${a}(${x})² + (${b})(${x}) + (${c}) = ${answer}.`;
      } else if (mode === 4) {
        answer = sum * sum - 2 * product;
        text = `For the roots α, β of ${equation}, calculate α² + β².`;
        explanation = `α² + β² = (α + β)² − 2αβ = (${sum})² − 2(${product}) = ${answer}.`;
      } else if (mode === 5) {
        answer =
          discriminant < 0
            ? 0
            : discriminant === 0
              ? (sum > 0 ? 1 : 0)
              : product < 0
                ? 1
                : sum > 0
                  ? 2
                  : 0;
        text = `How many positive real roots does ${equation} have?`;
        explanation = `Its root sum is ${sum}, product is ${product}, and discriminant is ${discriminant}. These signs give ${answer} positive real root${answer === 1 ? "" : "s"}.`;
      } else if (mode === 6) {
        answer = (b * b) / (4 * a);
        text = `Find k such that ${a}x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x + k = 0 has equal roots.`;
        explanation = `Equal roots require Δ = b² − 4ak = 0, hence k = b²/(4a) = ${answer}.`;
      } else if (mode === 7) {
        let root = ((number + variant) % 7) - 3;
        if (root === 0) root = 2;
        answer = (-a * root * root - c) / root - b;
        text = `Find k if ${a}x² + (${b} + k)x + ${c} = 0 has x = ${root} as a root.`;
        explanation = `Substitute x = ${root}: a(${root})² + (b + k)${root} + c = 0. Solving gives k = ${answer}.`;
      } else if (mode === 8) {
        answer = sum ** 3 - 3 * product * sum;
        text = `For roots α, β of ${equation}, calculate α³ + β³.`;
        explanation = `α³ + β³ = (α + β)³ − 3αβ(α + β) = (${sum})³ − 3(${product})(${sum}) = ${answer}.`;
      } else {
        answer = product - 3 * sum + 9;
        text = `If α and β are the roots of ${equation}, find (α − 3)(β − 3).`;
        explanation = `(α − 3)(β − 3) = αβ − 3(α + β) + 9 = ${product} − 3(${sum}) + 9 = ${answer}.`;
      }
    } else if (mode === 0) {
      answer = (sum * sum - 2 * product) ** 2 - 2 * product * product;
      text = `If α and β are the roots of ${equation}, evaluate α⁴ + β⁴.`;
      explanation = `First α² + β² = s² − 2p = ${sum * sum - 2 * product}. Then α⁴ + β⁴ = (α² + β²)² − 2p² = ${answer}.`;
    } else if (mode === 1) {
      answer = product * (sum * sum - 2 * product);
      text = `For the roots α, β of ${equation}, evaluate α³β + αβ³.`;
      explanation = `α³β + αβ³ = αβ(α² + β²) = p(s² − 2p) = ${product}(${sum * sum - 2 * product}) = ${answer}.`;
    } else if (mode === 2) {
      answer = (sum * sum - 2 * product) / product;
      text = `If α and β are the roots of ${equation}, evaluate α/β + β/α.`;
      explanation = `α/β + β/α = (α² + β²)/(αβ) = (s² − 2p)/p = ${answer}.`;
    } else if (mode === 3) {
      answer = (sum / product) ** 2 - 2 / product;
      text = `For the roots α, β of ${equation}, evaluate 1/α² + 1/β².`;
      explanation = `1/α² + 1/β² = (1/α + 1/β)² − 2/(αβ) = (s/p)² − 2/p = ${answer}.`;
    } else if (mode === 4) {
      answer = product * product + sum * sum - 2 * product + 1;
      text = `If α and β are the roots of ${equation}, find (α² + 1)(β² + 1).`;
      explanation = `(α² + 1)(β² + 1) = p² + (α² + β²) + 1 = p² + s² − 2p + 1 = ${answer}.`;
    } else if (mode === 5) {
      answer = sum + sum / product;
      text = `For roots α, β of ${equation}, find α + 1/α + β + 1/β.`;
      explanation = `Group the terms: (α + β) + (α + β)/(αβ) = s + s/p = ${sum} + ${sum}/${product} = ${answer}.`;
    } else if (mode === 6) {
      answer = discriminant / (a * a) * sum * sum;
      text = `If α and β are the roots of ${equation}, find (α² − β²)².`;
      explanation = `(α² − β²)² = (α − β)²(α + β)² = (Δ/a²)s² = ${answer}.`;
    } else if (mode === 7) {
      answer = product + h * sum + h * h;
      text = `For roots α, β of ${equation}, evaluate (α + ${h})(β + ${h}).`;
      explanation = `(α + h)(β + h) = p + hs + h² = ${product} + ${h}(${sum}) + ${h}² = ${answer}.`;
    } else if (mode === 8) {
      answer = sum * sum + product;
      text = `If α and β are the roots of ${equation}, calculate (α + β)² + αβ.`;
      explanation = `Using s = ${sum} and p = ${product}, s² + p = (${sum})² + (${product}) = ${answer}.`;
    } else {
      answer = (sum ** 3 - 3 * product * sum) / product;
      text = `For roots α, β of ${equation}, find α²/β + β²/α.`;
      explanation = `α²/β + β²/α = (α³ + β³)/(αβ) = (s³ − 3ps)/p = ${answer}.`;
    }

    return numericItem(
      group,
      difficulty,
      `math-${group.exam.toLowerCase()}-class11-quadratic-${difficulty.toLowerCase()}-${String(number).padStart(3, "0")}`,
      text,
      answer,
      explanation,
    );
  });

const makeMatrixDifficultyQuestions = (
  group: Group,
  variant: number,
  difficulty: "MODERATE" | "HARD",
): QuestionBankItem[] =>
  Array.from({ length: 50 }, (_, index) => {
    const number = index + 1;
    let a = ((number * 3 + variant) % 11) - 5;
    const b = ((number * 5 + variant * 2) % 13) - 6;
    const c = ((number * 7 + variant * 3) % 17) - 8;
    let d = ((number * 9 + variant * 4) % 19) - 9;
    if (a === 0) a = 1;
    if (a * d - b * c === 0) d += 1;
    const e = ((number * 2 + variant * 3) % 11) - 5;
    const f = ((number * 4 + variant * 5) % 13) - 6;
    const g = ((number * 6 + variant * 7) % 17) - 8;
    const h = ((number * 8 + variant * 9) % 19) - 9;
    const u = (number % 9) - 4;
    const v = ((number * 2) % 11) - 5;
    const det = a * d - b * c;
    const trace = a + d;
    const a2 = a * a + b * c;
    const b2 = b * (a + d);
    const c2 = c * (a + d);
    const d2 = b * c + d * d;
    const mode = index % 10;
    const matrixText = `A = [[${a}, ${b}], [${c}, ${d}]]`;
    const otherText = `B = [[${e}, ${f}], [${g}, ${h}]]`;
    let text: string;
    let answer: number;
    let explanation: string;

    if (difficulty === "MODERATE") {
      if (mode === 0) {
        answer = a * e + b * g;
        text = `For ${matrixText} and ${otherText}, find the (1,1) entry of AB.`;
        explanation = `(AB)₁₁ is row 1 of A dotted with column 1 of B: ${a}(${e}) + ${b}(${g}) = ${answer}.`;
      } else if (mode === 1) {
        answer = a * e + b * g + c * f + d * h;
        text = `For ${matrixText} and ${otherText}, find tr(AB).`;
        explanation = `The diagonal entries of AB are ae + bg and cf + dh, so tr(AB) = ${answer}.`;
      } else if (mode === 2) {
        answer = (a + e) * (d + h) - (b + f) * (c + g);
        text = `For ${matrixText} and ${otherText}, find det(A + B).`;
        explanation = `A + B = [[${a + e}, ${b + f}], [${c + g}, ${d + h}]], hence its determinant is ${answer}.`;
      } else if (mode === 3) {
        answer = a * f + b * h - e * b - f * d;
        text = `For ${matrixText} and ${otherText}, find the (1,2) entry of AB − BA.`;
        explanation = `(AB)₁₂ = af + bh and (BA)₁₂ = eb + fd. Their difference is ${answer}.`;
      } else if (mode === 4) {
        answer = det * det;
        text = `For ${matrixText}, find det(A²).`;
        explanation = `det(A²) = (det A)². Since det A = ${det}, det(A²) = ${det}² = ${answer}.`;
      } else if (mode === 5) {
        answer = d / det;
        text = `For ${matrixText}, find the (1,1) entry of A⁻¹.`;
        explanation = `A⁻¹ = (1/det A)[[d, −b], [−c, a]], so (A⁻¹)₁₁ = ${d}/${det} = ${answer}.`;
      } else if (mode === 6) {
        answer = (u * d - b * v) / det;
        text = `For ${matrixText}, solve A[x,y]ᵀ = [${u}, ${v}]ᵀ and find x.`;
        explanation = `Cramer's rule gives x = (ud − bv)/det(A) = (${u}(${d}) − ${b}(${v}))/${det} = ${answer}.`;
      } else if (mode === 7) {
        answer = (a + 2) * (d + 2) - b * c;
        text = `For ${matrixText}, calculate det(A + 2I₂).`;
        explanation = `A + 2I₂ = [[${a + 2}, ${b}], [${c}, ${d + 2}]], so its determinant is ${answer}.`;
      } else if (mode === 8) {
        answer = b * (a + d);
        text = `For ${matrixText}, find the (1,2) entry of A².`;
        explanation = `(A²)₁₂ = ab + bd = b(a + d) = ${b}(${a + d}) = ${answer}.`;
      } else {
        answer = g * a + h * c;
        text = `For ${matrixText} and ${otherText}, find the (2,1) entry of BA.`;
        explanation = `(BA)₂₁ is row 2 of B dotted with column 1 of A: ${g}(${a}) + ${h}(${c}) = ${answer}.`;
      }
    } else if (mode === 0) {
      const detB = e * h - f * g;
      answer = det * detB;
      text = `For ${matrixText} and ${otherText}, calculate det(AB).`;
      explanation = `det(AB) = det(A)det(B) = (${det})(${detB}) = ${answer}.`;
    } else if (mode === 1) {
      answer = a * a + 2 * b * c + d * d;
      text = `For ${matrixText}, find tr(A²).`;
      explanation = `The diagonal entries of A² are a² + bc and bc + d², giving tr(A²) = a² + 2bc + d² = ${answer}.`;
    } else if (mode === 2) {
      answer = (a2 + 1) * (d2 + 1) - b2 * c2;
      text = `For ${matrixText}, find det(A² + I₂).`;
      explanation = `A² = [[${a2}, ${b2}], [${c2}, ${d2}]], so det(A² + I₂) = (${a2 + 1})(${d2 + 1}) − (${b2})(${c2}) = ${answer}.`;
    } else if (mode === 3) {
      answer = (d * f - b * h) / det;
      text = `For ${matrixText} and ${otherText}, find the (1,2) entry of A⁻¹B.`;
      explanation = `(A⁻¹B)₁₂ = (df − bh)/det(A) = (${d}(${f}) − ${b}(${h}))/${det} = ${answer}.`;
    } else if (mode === 4) {
      const detA2 = det * det;
      answer = (u * d2 - b2 * v) / detA2;
      text = `For ${matrixText}, solve A²[x,y]ᵀ = [${u}, ${v}]ᵀ and find x.`;
      explanation = `A² has entries a₂₂ = ${d2}, a₁₂ = ${b2}, and determinant (det A)² = ${detA2}. Cramer's rule gives x = (${u}(${d2}) − ${b2}(${v}))/${detA2} = ${answer}.`;
    } else if (mode === 5) {
      answer = trace * trace - 4 * det;
      text = `For ${matrixText}, find the discriminant of its characteristic polynomial.`;
      explanation = `The characteristic polynomial is λ² − (tr A)λ + det A. Its discriminant is (${trace})² − 4(${det}) = ${answer}.`;
    } else if (mode === 6) {
      answer = a ** 3 + 2 * a * b * c + b * c * d;
      text = `For ${matrixText}, find the (1,1) entry of A³.`;
      explanation = `(A³)₁₁ = a³ + 2abc + bcd = (${a})³ + 2(${a})(${b})(${c}) + (${b})(${c})(${d}) = ${answer}.`;
    } else if (mode === 7) {
      answer = (a - e) * (d - h) - (b - f) * (c - g);
      text = `For ${matrixText} and ${otherText}, find det(A − B).`;
      explanation = `A − B = [[${a - e}, ${b - f}], [${c - g}, ${d - h}]], so det(A − B) = ${answer}.`;
    } else if (mode === 8) {
      answer = a / det;
      text = `For ${matrixText}, find the (2,2) entry of A⁻¹.`;
      explanation = `A⁻¹ = (1/det A)[[d, −b], [−c, a]], so (A⁻¹)₂₂ = ${a}/${det} = ${answer}.`;
    } else {
      answer = e + h;
      text = `For ${matrixText} and ${otherText}, find tr(ABA⁻¹).`;
      explanation = `By cyclic invariance of trace, tr(ABA⁻¹) = tr(BAA⁻¹) = tr(B) = ${e} + ${h} = ${answer}.`;
    }

    return numericItem(
      group,
      difficulty,
      `math-${group.exam.toLowerCase()}-class12-matrices-${difficulty.toLowerCase()}-${String(number).padStart(3, "0")}`,
      text,
      answer,
      explanation,
    );
  });

const quadraticMain: Group = {
  exam: "JEE_MAIN",
  academicClass: "CLASS_11",
  chapter: "Quadratic Equations",
};
const quadraticAdvanced: Group = {
  exam: "JEE_ADVANCED",
  academicClass: "CLASS_11",
  chapter: "Quadratic Equations",
};
const matricesMain: Group = {
  exam: "JEE_MAIN",
  academicClass: "CLASS_12",
  chapter: "Matrices and Determinants",
};
const matricesAdvanced: Group = {
  exam: "JEE_ADVANCED",
  academicClass: "CLASS_12",
  chapter: "Matrices and Determinants",
};

// JEE Advanced has no official class-wise syllabus division; these labels use
// the conventional school-level mapping solely to organize chapter practice.
export const questionBank: QuestionBankItem[] = [
  ...makeQuadraticQuestions(quadraticMain, 1),
  ...makeQuadraticDifficultyQuestions(quadraticMain, 12, "MODERATE"),
  ...makeQuadraticDifficultyQuestions(quadraticMain, 24, "HARD"),
  ...makeQuadraticQuestions(quadraticAdvanced, 4),
  ...makeQuadraticDifficultyQuestions(quadraticAdvanced, 15, "MODERATE"),
  ...makeQuadraticDifficultyQuestions(quadraticAdvanced, 27, "HARD"),
  ...makeMatrixQuestions(matricesMain, 2),
  ...makeMatrixDifficultyQuestions(matricesMain, 13, "MODERATE"),
  ...makeMatrixDifficultyQuestions(matricesMain, 25, "HARD"),
  ...makeMatrixQuestions(matricesAdvanced, 7),
  ...makeMatrixDifficultyQuestions(matricesAdvanced, 18, "MODERATE"),
  ...makeMatrixDifficultyQuestions(matricesAdvanced, 30, "HARD"),
];
