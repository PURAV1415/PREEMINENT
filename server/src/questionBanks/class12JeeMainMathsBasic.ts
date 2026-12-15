import type { OptionLabel, QuestionBankItem, QuestionType } from "./types.js";

// Class 12 JEE Main Mathematics (Basic) question bank.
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
    title: "Relations and Functions",
    slug: "relations-and-functions",
    questions: [
      m("If f(x) = 2x + 3, then f(2) equals:", ["5", "7", "8", "9"], "B", "f(2) = 2(2) + 3 = 4 + 3 = 7."),
      m("The domain of f(x) = 1/(x − 5) excludes:", ["−5", "0", "5", "1"], "C", "The denominator becomes zero at x = 5, so x = 5 is excluded."),
      m("The range of f(x) = x² for x ∈ R is:", ["R", "[0, ∞)", "(−∞, 0]", "(0, 1)"], "B", "A real square is never negative and can take every value from 0 upward."),
      m("If f(x) = x + 1, then f(f(1)) equals:", ["1", "2", "3", "4"], "C", "f(1) = 2, so f(f(1)) = f(2) = 3."),
      m("Which relation is a function?", ["{(1, 2), (1, 3)}", "{(1, 2), (2, 3), (3, 4)}", "{(0, 1), (0, 2)}", "{(2, 1), (2, 3)}"], "B", "Each first element appears exactly once in {(1, 2), (2, 3), (3, 4)}, so it is a function."),
      m("A set has 3 elements. The number of its subsets is:", ["3", "6", "8", "9"], "C", "A set with n elements has 2ⁿ subsets; 2³ = 8."),
      m("A set A has m elements. The number of relations on A is:", ["2^m", "m²", "2^(m²)", "m^m"], "C", "A relation is a subset of A × A, which has m² elements, so there are 2^(m²) relations."),
      m("The number of functions from a 2-element set to a 3-element set is:", ["6", "8", "9", "12"], "C", "Each of the 2 inputs has 3 choices, so there are 3² = 9 functions."),
      m("The domain of f(x) = √(x − 2) is:", ["x > 2", "x ≥ 2", "x ≤ 2", "all real x"], "B", "The expression under the square root must be non-negative: x − 2 ≥ 0, so x ≥ 2."),
      m("The domain of f(x) = 1/√(4 − x²) is:", ["(−2, 2)", "[−2, 2]", "(−∞, 2)", "(2, ∞)"], "A", "We need 4 − x² > 0, so −2 < x < 2."),
      m("If f(x) = x² + 1, then f(−2) equals:", ["3", "4", "5", "−3"], "C", "f(−2) = (−2)² + 1 = 4 + 1 = 5."),
      m("If f(x) = |x|, then f(−3) equals:", ["−3", "0", "3", "9"], "C", "The absolute value of −3 is 3."),
      m("The function f(x) = x³ on R is:", ["one-one and onto", "one-one but not onto", "onto but not one-one", "neither one-one nor onto"], "A", "x³ is strictly increasing, so it is one-one, and every real number has a real cube root, so it is onto."),
      m("The function f(x) = x² on R is:", ["one-one and onto", "one-one only", "onto only", "neither one-one nor onto"], "D", "f(−1) = f(1) shows it is not one-one, and negative numbers are not in its range, so it is not onto R."),
      m("If f(x) = x + 2 and g(x) = 3x, then (f∘g)(1) equals:", ["3", "5", "6", "9"], "B", "(f∘g)(1) = f(g(1)) = f(3) = 3 + 2 = 5."),
      m("If f(x) = x + 2 and g(x) = 3x, then (g∘f)(1) equals:", ["3", "5", "9", "12"], "C", "(g∘f)(1) = g(f(1)) = g(3) = 9."),
      m("If f(x) = x + 4, then f⁻¹(x) equals:", ["x − 4", "x + 4", "4x", "1/(x + 4)"], "A", "Let y = x + 4; then x = y − 4, so f⁻¹(x) = x − 4."),
      m("A bijective function always has:", ["no inverse", "an inverse function", "a zero value", "a constant value"], "B", "A function is invertible exactly when it is both one-one and onto."),
      m("The number of one-one functions from a 2-element set to a 3-element set is:", ["3", "6", "8", "9"], "B", "Choose an ordered pair of distinct images: 3 × 2 = 6."),
      m("If f(x) = 1/x, then f(f(x)) equals:", ["x", "1/x", "x²", "1/x²"], "A", "f(f(x)) = f(1/x) = 1/(1/x) = x, for x ≠ 0."),
      n("If f(x) = 2x − 1, find f(3).", "5", "f(3) = 2(3) − 1 = 6 − 1 = 5."),
      n("A set has 4 elements. Find the number of its subsets.", "16", "Number of subsets = 2⁴ = 16."),
      n("Find the value excluded from the domain of f(x) = 1/(x + 7).", "-7", "The denominator is zero when x + 7 = 0, so x = −7."),
      n("If f(x) = x + 1 and g(x) = x², find (f∘g)(2).", "5", "g(2) = 4, then f(4) = 4 + 1 = 5."),
      n("If f(x) = 3x + 2, find the value of x for which f(x) = 8.", "2", "3x + 2 = 8 gives 3x = 6, so x = 2."),
    ],
  },
  {
    title: "Inverse Trigonometric Functions",
    slug: "inverse-trigonometric-functions",
    questions: [
      m("The principal value of sin⁻¹(0) is:", ["0", "π/2", "π", "−π/2"], "A", "sin 0 = 0, and 0 lies in the principal range [−π/2, π/2]."),
      m("The principal value of cos⁻¹(1) is:", ["0", "π/2", "π", "−π"], "A", "cos 0 = 1, and 0 lies in the principal range [0, π]."),
      m("The principal value of tan⁻¹(1) is:", ["π/6", "π/4", "π/3", "π/2"], "B", "tan(π/4) = 1, and π/4 lies in the principal range (−π/2, π/2)."),
      m("The principal value of sin⁻¹(1) is:", ["0", "π/4", "π/2", "π"], "C", "sin(π/2) = 1."),
      m("The principal value of cos⁻¹(0) is:", ["0", "π/4", "π/2", "π"], "C", "cos(π/2) = 0."),
      m("The principal value of tan⁻¹(0) is:", ["−π/2", "0", "π/4", "π/2"], "B", "tan 0 = 0."),
      m("The principal value of sin⁻¹(−1) is:", ["−π/2", "0", "π/2", "π"], "A", "sin(−π/2) = −1."),
      m("The principal value of cos⁻¹(−1) is:", ["−π/2", "0", "π/2", "π"], "D", "cos π = −1."),
      m("The principal value of tan⁻¹(√3) is:", ["π/6", "π/4", "π/3", "π/2"], "C", "tan(π/3) = √3."),
      m("The principal value of sin⁻¹(1/2) is:", ["π/6", "π/4", "π/3", "π/2"], "A", "sin(π/6) = 1/2."),
      m("The principal value of cos⁻¹(1/2) is:", ["π/6", "π/4", "π/3", "π/2"], "C", "cos(π/3) = 1/2."),
      m("The principal value of tan⁻¹(1/√3) is:", ["π/6", "π/4", "π/3", "π/2"], "A", "tan(π/6) = 1/√3."),
      m("The principal value of sin⁻¹(−1/2) is:", ["−π/6", "π/6", "−π/3", "π/3"], "A", "sin(−π/6) = −1/2."),
      m("The principal value of cos⁻¹(−1/2) is:", ["π/3", "π/2", "2π/3", "π"], "C", "cos(2π/3) = −1/2."),
      m("The principal value of tan⁻¹(−1) is:", ["−π/4", "π/4", "−π/2", "0"], "A", "tan(−π/4) = −1."),
      m("The principal value of sin⁻¹(√2/2) is:", ["π/6", "π/4", "π/3", "π/2"], "B", "sin(π/4) = √2/2."),
      m("The principal value of cos⁻¹(√2/2) is:", ["π/6", "π/4", "π/3", "π/2"], "B", "cos(π/4) = √2/2."),
      m("The principal range of sin⁻¹ x is:", ["[0, π]", "[−π/2, π/2]", "(−π/2, π/2)", "[−π, π]"], "B", "The inverse sine is defined with range [−π/2, π/2]."),
      m("The principal range of cos⁻¹ x is:", ["[0, π]", "[−π/2, π/2]", "(−π/2, π/2)", "[−π, π]"], "A", "The inverse cosine is defined with range [0, π]."),
      m("The value of sin(sin⁻¹(1/2)) is:", ["0", "1/2", "1", "√3/2"], "B", "For x in the principal range, sin(sin⁻¹ x) = x."),
      n("Evaluate sin⁻¹(0) in radians.", "0", "sin 0 = 0, and 0 is in the principal range."),
      n("Evaluate cos⁻¹(1) in radians.", "0", "cos 0 = 1, and 0 is in [0, π]."),
      n("Evaluate sin⁻¹(1/2) in degrees.", "30", "sin 30° = 1/2."),
      n("Evaluate cos⁻¹(0) in degrees.", "90", "cos 90° = 0."),
      n("Evaluate tan⁻¹(√3) in degrees.", "60", "tan 60° = √3."),
    ],
  },
  {
    title: "Matrices",
    slug: "matrices",
    questions: [
      m("A matrix with 2 rows and 3 columns has order:", ["3 × 2", "2 × 3", "2 × 2", "3 × 3"], "B", "Order is written as rows × columns, so the order is 2 × 3."),
      m("A square matrix has:", ["more rows than columns", "more columns than rows", "equal numbers of rows and columns", "only one row"], "C", "A square matrix has the same number of rows and columns."),
      m("In a diagonal matrix, all non-diagonal elements are:", ["1", "0", "equal", "negative"], "B", "A diagonal matrix has zero everywhere except possibly on the main diagonal."),
      m("The 2 × 2 identity matrix is:", ["[[1, 1], [1, 1]]", "[[0, 0], [0, 0]]", "[[1, 0], [0, 1]]", "[[0, 1], [1, 0]]"], "C", "The identity matrix has 1s on the main diagonal and 0s elsewhere."),
      m("The trace of [[1, 2], [3, 4]] is:", ["3", "5", "7", "10"], "B", "Trace is the sum of the main-diagonal entries: 1 + 4 = 5."),
      m("The transpose of [[1, 2], [3, 4]] is:", ["[[1, 2], [3, 4]]", "[[1, 3], [2, 4]]", "[[4, 3], [2, 1]]", "[[2, 1], [4, 3]]"], "B", "Transpose interchanges rows and columns."),
      m("For matrices A and B of the same order, (A + B)ᵀ equals:", ["Aᵀ + Bᵀ", "Aᵀ − Bᵀ", "ABᵀ", "A − B"], "A", "Transpose distributes over addition: (A + B)ᵀ = Aᵀ + Bᵀ."),
      m("A matrix A is symmetric if:", ["Aᵀ = A", "Aᵀ = −A", "A² = A", "A = 0"], "A", "Symmetry means the matrix equals its transpose."),
      m("A matrix A is skew-symmetric if:", ["Aᵀ = A", "Aᵀ = −A", "A² = I", "A = I"], "B", "Skew-symmetry means the transpose is the negative of the matrix."),
      m("For any square matrix A, the matrix A + Aᵀ is always:", ["skew-symmetric", "symmetric", "diagonal", "zero"], "B", "(A + Aᵀ)ᵀ = Aᵀ + A = A + Aᵀ, so it is symmetric."),
      m("The number of elements in a 3 × 4 matrix is:", ["7", "12", "16", "34"], "B", "Number of elements = rows × columns = 3 × 4 = 12."),
      m("If A is 2 × 3 and B is 3 × 2, then AB is:", ["2 × 3", "3 × 2", "2 × 2", "3 × 3"], "C", "The inner dimensions match, and the product has order 2 × 2."),
      m("Matrix multiplication is generally:", ["commutative", "not commutative", "always associative", "always scalar"], "B", "In general AB ≠ BA, although multiplication is associative."),
      m("The determinant of [[2, 0], [0, 3]] is:", ["2", "3", "5", "6"], "D", "For a diagonal matrix, determinant = product of diagonal entries = 2 × 3 = 6."),
      m("If I is the 2 × 2 identity matrix, then I² equals:", ["0", "I", "2I", "−I"], "B", "Multiplying the identity matrix by itself gives the identity matrix."),
      m("Multiplying a matrix by the scalar 2:", ["doubles only the first row", "doubles only the diagonal", "doubles every element", "leaves it unchanged"], "C", "Scalar multiplication multiplies each entry of the matrix by the scalar."),
      m("A row matrix has:", ["one row", "one column", "two rows", "equal rows and columns"], "A", "A row matrix contains only one row."),
      m("A column matrix has:", ["one row", "one column", "two columns", "no columns"], "B", "A column matrix contains only one column."),
      m("If A = [[0, 1], [−1, 0]], then A² equals:", ["I", "−I", "0", "A"], "B", "A² = [[−1, 0], [0, −1]] = −I."),
      m("The inverse of the identity matrix is:", ["zero matrix", "the identity matrix", "twice the identity", "undefined"], "B", "I × I = I, so the identity is its own inverse."),
      n("Find the sum of all elements of [[1, 2], [3, 4]].", "10", "1 + 2 + 3 + 4 = 10."),
      n("Find the trace of [[2, 4], [1, 5]].", "7", "Trace = 2 + 5 = 7."),
      n("If A is 2 × 3 and B is 3 × 4, find the number of elements in AB.", "8", "AB has order 2 × 4, so it has 2 × 4 = 8 elements."),
      n("Find x if [x, 2] = [3, 2].", "3", "Equating corresponding entries gives x = 3."),
      n("Find the determinant of [[3, 0], [0, 5]].", "15", "For a diagonal matrix, determinant = 3 × 5 = 15."),
    ],
  },
  {
    title: "Determinants",
    slug: "determinants",
    questions: [
      m("For A = [[a, b], [c, d]], det(A) equals:", ["ad + bc", "ad − bc", "ab − cd", "ac − bd"], "B", "The determinant of a 2 × 2 matrix is ad − bc."),
      m("The determinant of [[1, 2], [3, 4]] is:", ["−2", "2", "10", "−10"], "A", "det = (1)(4) − (2)(3) = 4 − 6 = −2."),
      m("The determinant of the 2 × 2 identity matrix is:", ["0", "1", "2", "−1"], "B", "det(I₂) = (1)(1) − (0)(0) = 1."),
      m("If a determinant has a row of all zeros, its value is:", ["1", "0", "undefined", "infinite"], "B", "Expanding along a zero row gives zero."),
      m("If two rows of a determinant are identical, its value is:", ["1", "0", "doubled", "unchanged"], "B", "Interchanging identical rows would change the sign but leave the determinant unchanged, forcing it to be zero."),
      m("Interchanging two rows of a determinant:", ["does not change it", "changes its sign", "doubles it", "makes it zero always"], "B", "A row interchange multiplies the determinant by −1."),
      m("Multiplying one row of a determinant by k:", ["leaves it unchanged", "multiplies the determinant by k", "divides it by k", "makes it zero"], "B", "The determinant is linear in each row."),
      m("For a square matrix A, det(Aᵀ) equals:", ["det(A)", "−det(A)", "0", "det(A)²"], "A", "Transpose does not change the determinant."),
      m("For square matrices A and B of the same order, det(AB) equals:", ["det(A) + det(B)", "det(A) − det(B)", "det(A) det(B)", "det(A)/det(B)"], "C", "The determinant is multiplicative: det(AB) = det(A) det(B)."),
      m("A square matrix A is singular when:", ["det(A) = 1", "det(A) = 0", "det(A) ≠ 0", "A = I"], "B", "A zero determinant means the matrix has no inverse."),
      m("A square matrix A is invertible when:", ["det(A) = 0", "det(A) ≠ 0", "trace(A) = 0", "A is diagonal"], "B", "A non-zero determinant is necessary and sufficient for invertibility."),
      m("The determinant of [[3, 0], [0, 2]] is:", ["5", "6", "1", "0"], "B", "For a diagonal matrix, det = 3 × 2 = 6."),
      m("The determinant of [[2, 4], [1, 2]] is:", ["0", "4", "8", "2"], "A", "det = (2)(2) − (4)(1) = 4 − 4 = 0."),
      m("The minor Mij of a determinant is obtained by:", ["deleting row i and column j", "adding row i and column j", "multiplying row i by column j", "interchanging rows i and j"], "A", "A minor is the determinant left after deleting the row and column of that entry."),
      m("A cofactor Cij is related to the minor Mij by:", ["Cij = Mij", "Cij = (−1)^(i+j) Mij", "Cij = Mij²", "Cij = i + j"], "B", "The cofactor includes the sign factor (−1)^(i+j)."),
      m("If A is 3 × 3 and det(A) = 5, then det(2A) equals:", ["10", "20", "40", "80"], "C", "For an n × n matrix, det(kA) = kⁿ det(A) = 2³ × 5 = 40."),
      m("The determinant of a diagonal matrix is:", ["1", "0", "the product of its diagonal entries", "the sum of its diagonal entries"], "C", "Expansion gives the product of the diagonal entries."),
      m("The determinant of the 3 × 3 identity matrix is:", ["0", "1", "3", "−1"], "B", "The determinant of any identity matrix is 1."),
      m("If det(A) = 2 and det(B) = 3, then det(AB) equals:", ["5", "6", "1", "8"], "B", "det(AB) = det(A) det(B) = 2 × 3 = 6."),
      m("The area of a triangle with vertices (0, 0), (2, 0), and (0, 3) is:", ["2", "3", "6", "12"], "B", "Area = ½ × base × height = ½ × 2 × 3 = 3."),
      n("Find the determinant of [[5, 0], [0, 4]].", "20", "det = 5 × 4 = 20."),
      n("Find the determinant of [[1, 2], [3, 4]].", "-2", "det = 1 × 4 − 2 × 3 = 4 − 6 = −2."),
      n("If det(A) = 4, find det(Aᵀ).", "4", "Transpose does not change the determinant."),
      n("If A is 2 × 2 and det(A) = 3, find det(2A).", "12", "For a 2 × 2 matrix, det(2A) = 2² det(A) = 4 × 3 = 12."),
      n("Find the area of the triangle with vertices (0, 0), (2, 0), and (0, 3).", "3", "Area = ½ × 2 × 3 = 3 square units."),
    ],
  },
  {
    title: "Continuity and Differentiability",
    slug: "continuity-and-differentiability",
    questions: [
      m("The function f(x) = x² is continuous:", ["only at x = 0", "for all real x", "only for x > 0", "nowhere"], "B", "Polynomials are continuous on the whole real line."),
      m("The function f(x) = |x| is continuous at x = 0 because:", ["its left and right limits equal f(0)", "it is differentiable at 0", "it has no limit", "it is constant"], "A", "Both one-sided limits equal 0 = f(0), so the function is continuous at 0."),
      m("The function f(x) = |x| at x = 0 is:", ["differentiable", "continuous but not differentiable", "discontinuous", "constant"], "B", "The left derivative is −1 and the right derivative is +1, so the derivative does not exist."),
      m("The derivative of xⁿ with respect to x is:", ["nxⁿ", "xⁿ⁻¹", "nxⁿ⁻¹", "n/x"], "C", "The power rule gives d(xⁿ)/dx = nxⁿ⁻¹."),
      m("The derivative of sin x is:", ["−sin x", "cos x", "−cos x", "tan x"], "B", "d(sin x)/dx = cos x."),
      m("The derivative of cos x is:", ["cos x", "sin x", "−sin x", "−cos x"], "C", "d(cos x)/dx = −sin x."),
      m("The derivative of eˣ is:", ["eˣ", "xeˣ", "1/x", "eˣ/x"], "A", "The exponential function eˣ is its own derivative."),
      m("The derivative of ln x is:", ["ln x", "x", "1/x²", "1/x"], "D", "For x > 0, d(ln x)/dx = 1/x."),
      m("The derivative of x² + 3x is:", ["2x", "2x + 3", "x + 3", "2x − 3"], "B", "Differentiate term by term: 2x + 3."),
      m("The derivative of tan x is:", ["sec x", "sec²x", "tan²x", "−sec²x"], "B", "d(tan x)/dx = sec²x."),
      m("The derivative of √x is:", ["√x", "1/√x", "2√x", "1/(2√x)"], "D", "Write √x = x^(1/2); the derivative is (1/2)x^(−1/2) = 1/(2√x)."),
      m("The derivative of 1/x is:", ["−1/x²", "1/x²", "−1/x", "ln x"], "A", "d(x⁻¹)/dx = −x⁻² = −1/x²."),
      m("The derivative of sin(x²) is:", ["cos(x²)", "2x cos(x²)", "2x sin(x²)", "−2x cos(x²)"], "B", "Using the chain rule: cos(x²) × 2x = 2x cos(x²)."),
      m("The derivative of x sin x is:", ["sin x", "cos x", "sin x + x cos x", "x sin x + cos x"], "C", "Product rule: (x)′ sin x + x (sin x)′ = sin x + x cos x."),
      m("The derivative of x/(x + 1) is:", ["1/(x + 1)²", "−1/(x + 1)²", "x/(x + 1)²", "1/(x + 1)"], "A", "Quotient rule gives [(x + 1) − x]/(x + 1)² = 1/(x + 1)²."),
      m("If a function is differentiable at a point, then it is:", ["continuous there", "discontinuous there", "constant there", "zero there"], "A", "Differentiability implies continuity, but the converse is not always true."),
      m("Continuity at a point implies differentiability:", ["always", "not always", "only for polynomials", "only at x = 0"], "B", "For example, |x| is continuous at 0 but not differentiable there."),
      m("If f(x) = c, where c is constant, then f′(x) equals:", ["c", "1", "0", "undefined"], "C", "A constant function has zero rate of change."),
      m("The derivative of ln(sin x) is:", ["tan x", "cos x", "sec x", "cot x"], "D", "Chain rule: (1/sin x) × cos x = cot x."),
      m("The derivative of e^(2x) is:", ["e^(2x)", "2e^(2x)", "e^(2x)/2", "2xe^(2x)"], "B", "Chain rule: e^(2x) × 2 = 2e^(2x)."),
      n("Find the derivative of x³ at x = 2.", "12", "d(x³)/dx = 3x²; at x = 2, this is 3(4) = 12."),
      n("Find the derivative of sin x at x = 0.", "1", "d(sin x)/dx = cos x, and cos 0 = 1."),
      n("Find the derivative of eˣ at x = 0.", "1", "d(eˣ)/dx = eˣ, and e⁰ = 1."),
      n("Find the derivative of x² + 1 at x = 3.", "6", "d(x² + 1)/dx = 2x; at x = 3, this is 6."),
      n("Find the derivative of ln x at x = 1.", "1", "d(ln x)/dx = 1/x; at x = 1, this is 1."),
    ],
  },
  {
    title: "Applications of Derivatives",
    slug: "applications-of-derivatives",
    questions: [
      m("If f′(x) > 0 on an interval, then f is:", ["increasing", "decreasing", "constant", "undefined"], "A", "A positive derivative means the function rises as x increases."),
      m("If f′(x) < 0 on an interval, then f is:", ["increasing", "decreasing", "constant", "discontinuous"], "B", "A negative derivative means the function falls as x increases."),
      m("A critical point of f occurs where:", ["f′(x) = 0 or f′(x) is undefined", "f(x) = 0", "f″(x) = 0 only", "x = 0 always"], "C", "Critical points are where the derivative is zero or does not exist."),
      m("The function f(x) = x² has a local minimum at:", ["x = 1", "x = −1", "x = 2", "x = 0"], "D", "f′(x) = 2x = 0 at x = 0, and f″(0) = 2 > 0, so it is a minimum."),
      m("The function f(x) = −x² has a local maximum at:", ["x = 0", "x = 1", "x = −1", "x = 2"], "A", "f′(x) = −2x = 0 at x = 0, and f″(0) = −2 < 0, so it is a maximum."),
      m("At a critical point, if f″(x) > 0, the point is a:", ["local maximum", "local minimum", "point of inflection", "discontinuity"], "B", "Positive second derivative means the curve is concave up, giving a minimum."),
      m("At a critical point, if f″(x) < 0, the point is a:", ["local maximum", "local minimum", "point of inflection", "vertical asymptote"], "A", "Negative second derivative means the curve is concave down, giving a maximum."),
      m("The function f(x) = x³ has at x = 0:", ["a local maximum", "a local minimum", "a point of inflection", "a discontinuity"], "C", "f′(0) = 0 but f″(0) = 0; the sign of the derivative does not change, so it is an inflection point."),
      m("The slope of the tangent to y = x² at x = 1 is:", ["1", "2", "3", "4"], "B", "dy/dx = 2x; at x = 1, the slope is 2."),
      m("The equation of the tangent to y = x² at (1, 1) is:", ["y = x", "y = 2x − 1", "y = 2x + 1", "y = x² + 1"], "B", "Slope = 2 and point = (1, 1), so y − 1 = 2(x − 1), giving y = 2x − 1."),
      m("The normal to a curve at a point is:", ["parallel to the tangent", "perpendicular to the tangent", "always horizontal", "always vertical"], "B", "The normal is perpendicular to the tangent at the point of contact."),
      m("The rate of change of the area A = πr² of a circle with respect to r is:", ["πr", "2πr", "πr²", "2r"], "B", "dA/dr = 2πr."),
      m("The rate of change of the volume V = s³ of a cube with respect to side s is:", ["3s²", "s²", "3s", "s³"], "A", "dV/ds = 3s²."),
      m("The maximum value of sin x is:", ["−1", "0", "1", "2"], "C", "The sine function oscillates between −1 and 1, so its maximum is 1."),
      m("The minimum value of cos x is:", ["−1", "0", "1", "2"], "A", "The cosine function has minimum value −1."),
      m("The function f(x) = x² is increasing on:", ["x < 0", "x > 0", "all real x", "no interval"], "B", "f′(x) = 2x > 0 when x > 0, so it is increasing for x > 0."),
      m("The function f(x) = x² is decreasing on:", ["x < 0", "x > 0", "all real x", "no interval"], "A", "f′(x) = 2x < 0 when x < 0."),
      m("The absolute maximum of a continuous function on [a, b] occurs at:", ["a critical point or an endpoint", "only the midpoint", "only x = 0", "only an endpoint"], "A", "The extreme value theorem guarantees a maximum at a critical point or endpoint."),
      m("The function f(x) = 2x + 3 is:", ["always decreasing", "always increasing", "constant", "undefined"], "B", "f′(x) = 2 > 0 for all x, so the function is always increasing."),
      m("The function f(x) = eˣ is:", ["always increasing", "always decreasing", "constant", "not differentiable"], "A", "f′(x) = eˣ > 0 for all real x, so it is always increasing."),
      n("Find the x-coordinate of the minimum of f(x) = x² − 4x.", "2", "f′(x) = 2x − 4 = 0 gives x = 2; f″(2) = 2 > 0, so it is a minimum."),
      n("Find the slope of y = x² at x = 3.", "6", "dy/dx = 2x; at x = 3, the slope is 6."),
      n("Find the maximum value of f(x) = −(x − 1)² + 4.", "4", "The squared term is at most 0, so the maximum value is 4 at x = 1."),
      n("If A = πr², find the coefficient of π in dA/dr at r = 4.", "8", "dA/dr = 2πr; at r = 4, this is 8π, so the coefficient is 8."),
      n("Find the positive critical point of f(x) = x³ − 3x.", "1", "f′(x) = 3x² − 3 = 0 gives x² = 1, so the positive critical point is x = 1."),
    ],
  },
  {
    title: "Integral Calculus",
    slug: "integral-calculus",
    questions: [
      m("For n ≠ −1, ∫xⁿ dx equals:", ["xⁿ⁺¹ + C", "xⁿ⁺¹/(n + 1) + C", "nxⁿ⁻¹ + C", "xⁿ/n + C"], "B", "The power rule for integration gives xⁿ⁺¹/(n + 1) + C."),
      m("∫(1/x) dx equals:", ["ln|x| + C", "1/x² + C", "x + C", "−1/x + C"], "A", "The integral of 1/x is ln|x| plus a constant."),
      m("∫eˣ dx equals:", ["xeˣ + C", "eˣ/x + C", "eˣ + C", "ln x + C"], "C", "eˣ is its own antiderivative."),
      m("∫sin x dx equals:", ["sin x + C", "−cos x + C", "cos x + C", "tan x + C"], "B", "The derivative of −cos x is sin x."),
      m("∫cos x dx equals:", ["−sin x + C", "cos x + C", "sin x + C", "−cos x + C"], "C", "The derivative of sin x is cos x."),
      m("∫sec²x dx equals:", ["tan x + C", "sec x + C", "cot x + C", "−tan x + C"], "A", "The derivative of tan x is sec²x."),
      m("∫0 dx equals:", ["x + C", "1 + C", "0", "C"], "D", "The antiderivative of zero is a constant."),
      m("∫1 dx equals:", ["C", "x + C", "x² + C", "1/x + C"], "B", "The integral of 1 with respect to x is x + C."),
      m("∫x dx equals:", ["x + C", "x² + C", "x²/2 + C", "2x + C"], "C", "Using the power rule: x²/2 + C."),
      m("∫x² dx equals:", ["x³/3 + C", "x³ + C", "2x + C", "x²/2 + C"], "A", "The power rule gives x³/3 + C."),
      m("∫₀¹ x dx equals:", ["0", "1/2", "1", "2"], "B", "∫₀¹ x dx = [x²/2]₀¹ = 1/2."),
      m("∫₀^π sin x dx equals:", ["0", "1", "2", "π"], "C", "∫sin x dx = −cos x; evaluating from 0 to π gives 1 − (−1) = 2."),
      m("For an odd function f, ∫₋ₐᵃ f(x) dx equals:", ["2∫₀ᵃ f(x) dx", "0", "f(a)", "a"], "B", "The positive and negative parts cancel for an odd function."),
      m("For an even function f, ∫₋ₐᵃ f(x) dx equals:", ["2∫₀ᵃ f(x) dx", "0", "f(a) − f(0)", "a²"], "A", "An even function is symmetric about the y-axis, so the integral doubles."),
      m("∫1/(1 + x²) dx equals:", ["sin⁻¹x + C", "cos⁻¹x + C", "ln(1 + x²) + C", "tan⁻¹x + C"], "D", "The derivative of tan⁻¹x is 1/(1 + x²)."),
      m("∫1/√(1 − x²) dx equals:", ["sin⁻¹x + C", "tan⁻¹x + C", "cos x + C", "ln|x| + C"], "A", "The derivative of sin⁻¹x is 1/√(1 − x²)."),
      m("The area under y = x² from x = 0 to x = 1 is:", ["1/2", "1/3", "1/4", "1"], "B", "Area = ∫₀¹ x² dx = 1/3."),
      m("∫₀¹ eˣ dx equals:", ["e − 1", "e", "1", "e + 1"], "A", "∫₀¹ eˣ dx = e¹ − e⁰ = e − 1."),
      m("Integration is the reverse process of:", ["multiplication", "addition", "differentiation", "factorisation"], "C", "Integration and differentiation are inverse operations in calculus."),
      m("∫(2x + 1) dx equals:", ["x² + x + C", "2x² + x + C", "x² + C", "2x + C"], "A", "Integrate term by term: x² + x + C."),
      n("Evaluate ∫₀² x dx.", "2", "∫₀² x dx = [x²/2]₀² = 2."),
      n("Evaluate ∫₀¹ 3x² dx.", "1", "∫₀¹ 3x² dx = [x³]₀¹ = 1."),
      n("Evaluate ∫₀^π cos x dx.", "0", "∫cos x dx = sin x; sin π − sin 0 = 0."),
      n("Evaluate ∫₀¹ 2x dx.", "1", "∫₀¹ 2x dx = [x²]₀¹ = 1."),
      n("Evaluate ∫₁^e (1/x) dx.", "1", "∫₁^e (1/x) dx = [ln x]₁^e = 1 − 0 = 1."),
    ],
  },
  {
    title: "Differential Equations",
    slug: "differential-equations",
    questions: [
      m("The order of a differential equation is the:", ["highest power of the derivative", "order of the highest derivative present", "degree of the equation", "number of terms"], "B", "Order is the order of the highest derivative appearing in the equation."),
      m("The degree of a differential equation is the:", ["power of the highest-order derivative after clearing radicals and fractions", "sum of the orders", "number of variables", "order of the lowest derivative"], "A", "Degree is the exponent of the highest-order derivative when the equation is polynomial in derivatives."),
      m("For dy/dx = 2x, the order and degree are:", ["1 and 1", "2 and 1", "1 and 2", "2 and 2"], "A", "The highest derivative is dy/dx, which has order 1 and power 1."),
      m("The general solution of dy/dx = 0 is:", ["y = x + C", "y = C", "y = x² + C", "y = eˣ + C"], "B", "A zero derivative means y does not change, so y is constant."),
      m("The solution of dy/dx = 2x is:", ["y = x² + C", "y = 2x + C", "y = x + C", "y = 2x² + C"], "A", "Integrating 2x gives x² + C."),
      m("The solution of dy/dx = y is:", ["y = Cx", "y = Ceˣ", "y = C + x", "y = x² + C"], "B", "Separating variables gives ln|y| = x + C, so y = Ceˣ."),
      m("The solution of dy/dx = ky is:", ["y = C + kx", "y = Cx^k", "y = Ce^(kx)", "y = kx + C"], "C", "The exponential growth/decay solution is y = Ce^(kx)."),
      m("A separable differential equation can be written as:", ["f(y) dy = g(x) dx", "dy/dx + Py = Q", "y″ + y = 0", "x + y = 0"], "A", "Separation puts all y terms with dy and all x terms with dx."),
      m("The integrating factor for dy/dx + Py = Q is:", ["e^∫P dx", "e^∫Q dx", "∫P dx", "P + Q"], "A", "The standard integrating factor is e raised to the integral of P."),
      m("A first-order linear differential equation has the form:", ["dy/dx + Py = Q", "y″ + Py = Q", "y² + Py = Q", "dy/dx = y²"], "A", "Linear means the unknown y and its derivative appear only to the first power."),
      m("A homogeneous differential equation has degree:", ["1", "2", "0", "any degree"], "C", "In dy/dx = f(x, y), homogeneity means f(tx, ty) = f(x, y)."),
      m("The equation dy/dx = x/y is:", ["linear only", "separable", "second order", "not a differential equation"], "B", "It can be written as y dy = x dx, so it is separable."),
      m("The order of d²y/dx² + y = 0 is:", ["1", "2", "3", "0"], "B", "The highest derivative is the second derivative, so the order is 2."),
      m("The degree of (dy/dx)³ + y = 0 is:", ["1", "2", "3", "0"], "C", "The highest derivative has exponent 3, so the degree is 3."),
      m("The solution y = C of dy/dx = 0 represents:", ["a horizontal line", "a vertical line", "a parabola", "a circle"], "A", "y = C is a horizontal line with zero slope."),
      m("The differential equation y″ + y = 0 has solutions involving:", ["exponential functions only", "sine and cosine functions", "logarithms only", "polynomials only"], "B", "sin x and cos x satisfy y″ + y = 0."),
      m("An initial condition is used to find:", ["the order", "the degree", "a particular solution", "the independent variable"], "C", "The initial condition determines the constant in the general solution."),
      m("The general solution of dy/dx = 1 is:", ["y = C", "y = x + C", "y = x² + C", "y = eˣ + C"], "B", "Integrating 1 gives y = x + C."),
      m("The solution of dy/dx = eˣ is:", ["y = eˣ + C", "y = xeˣ + C", "y = ln x + C", "y = e⁻ˣ + C"], "A", "The integral of eˣ is eˣ + C."),
      m("The solution curves of dy/dx = 0 are:", ["horizontal lines", "vertical lines", "parabolas", "circles"], "A", "A zero derivative gives constant y, whose graph is a horizontal line."),
      n("Find the order of d³y/dx³ + dy/dx = 0.", "3", "The highest derivative is the third derivative, so the order is 3."),
      n("Find the degree of (dy/dx)² + y = 0.", "2", "The highest-order derivative is squared, so the degree is 2."),
      n("If dy/dx = 3 and y(0) = 1, find y(2).", "7", "y = 3x + C; y(0) = 1 gives C = 1, so y(2) = 6 + 1 = 7."),
      n("If dy/dx = 2x and y(0) = 0, find y(1).", "1", "y = x² + C; y(0) = 0 gives C = 0, so y(1) = 1."),
      n("If dy/dx = y and y(0) = 1, find y when x = ln 2.", "2", "The solution is y = eˣ; at x = ln 2, y = e^(ln 2) = 2."),
    ],
  },
  {
    title: "Vector Algebra",
    slug: "vector-algebra",
    questions: [
      m("A vector is a quantity that has:", ["only magnitude", "only direction", "magnitude and direction", "neither magnitude nor direction"], "C", "Vectors are described by both magnitude and direction."),
      m("A unit vector has magnitude:", ["0", "1", "2", "equal to its direction"], "B", "A unit vector is defined to have length one."),
      m("The magnitude of 3i + 4j is:", ["3", "4", "5", "7"], "C", "|3i + 4j| = √(3² + 4²) = √25 = 5."),
      m("For vectors a and b, a·b equals:", ["|a||b|sin θ", "|a| + |b|", "|a||b|cos θ", "|a| − |b|"], "C", "The dot product is |a||b| cos θ, where θ is the angle between the vectors."),
      m("For vectors a and b, |a × b| equals:", ["|a||b|sin θ", "|a||b|cos θ", "|a| + |b|", "a·b"], "A", "The magnitude of the cross product is |a||b| sin θ."),
      m("The value of i·j is:", ["1", "0", "−1", "k"], "B", "The coordinate unit vectors are mutually perpendicular, so their dot product is zero."),
      m("The value of i × j is:", ["i", "j", "k", "0"], "C", "Using the right-hand rule, i × j = k."),
      m("The value of j × k is:", ["j", "k", "0", "i"], "D", "Cyclically, j × k = i."),
      m("The value of k × i is:", ["j", "k", "i", "0"], "A", "Cyclically, k × i = j."),
      m("For a vector a, a·a equals:", ["|a|", "|a|²", "0", "2|a|"], "B", "The dot product of a vector with itself is the square of its magnitude."),
      m("Two non-zero vectors are perpendicular if their dot product is:", ["1", "−1", "0", "infinite"], "C", "a·b = |a||b| cos 90° = 0."),
      m("Two non-zero vectors are parallel if their cross product is:", ["i", "j", "one", "zero"], "D", "The sine of the angle between parallel vectors is zero, so the cross product is zero."),
      m("A unit vector in the direction of i + j is:", ["(i + j)/√2", "i + j", "(i − j)/√2", "2(i + j)"], "A", "Divide i + j by its magnitude √2 to obtain a unit vector."),
      m("The position vector of the point (1, 2, 3) is:", ["i + j + k", "i + 2j + 3k", "3i + 2j + k", "2i + 3j + k"], "B", "The coordinates directly give the components of the position vector."),
      m("If l, m, n are direction cosines of a line, then:", ["l + m + n = 1", "l² + m² + n² = 0", "l² + m² + n² = 1", "lm + mn + nl = 1"], "C", "Direction cosines satisfy the identity l² + m² + n² = 1."),
      m("The scalar triple product [a b c] equals:", ["a·(b × c)", "a × (b · c)", "a + b + c", "a·b·c"], "A", "The scalar triple product is defined as a·(b × c)."),
      m("If a·b = 0 for non-zero vectors, the angle between them is:", ["0°", "45°", "90°", "180°"], "C", "A zero dot product means cos θ = 0, so θ = 90°."),
      m("The projection of a on b is:", ["|a||b|", "(a·b)/|b|", "(a×b)/|b|", "|a| + |b|"], "B", "The scalar projection of a along b is (a·b)/|b|."),
      m("The vector i + i equals:", ["i", "0", "2i", "i²"], "C", "Adding equal vectors adds their components: i + i = 2i."),
      m("The magnitude of 6i + 8j is:", ["6", "8", "10", "14"], "C", "|6i + 8j| = √(6² + 8²) = √100 = 10."),
      n("Find the magnitude of 3i + 4j.", "5", "Magnitude = √(3² + 4²) = √25 = 5."),
      n("If a = i + j and b = i − j, find a·b.", "0", "a·b = (1)(1) + (1)(−1) = 0."),
      n("Find the magnitude of i × j.", "1", "i × j = k, whose magnitude is 1."),
      n("If a = (2, 3) and b = (1, 4), find a·b.", "14", "a·b = 2(1) + 3(4) = 2 + 12 = 14."),
      n("Find the magnitude of 5i + 12j.", "13", "Magnitude = √(5² + 12²) = √169 = 13."),
    ],
  },
  {
    title: "Three Dimensional Geometry",
    slug: "three-dimensional-geometry",
    questions: [
      m("The distance between (0, 0, 0) and (1, 2, 2) is:", ["3", "4", "5", "√5"], "A", "Distance = √(1² + 2² + 2²) = √9 = 3."),
      m("The direction ratios of the line joining (1, 2, 3) and (4, 6, 3) are:", ["(3, 4, 3)", "(3, 4, 0)", "(4, 6, 3)", "(1, 2, 0)"], "B", "Subtract coordinates: (4 − 1, 6 − 2, 3 − 3) = (3, 4, 0)."),
      m("The plane z = 0 is the:", ["yz-plane", "xz-plane", "xy-plane", "x-axis"], "C", "Points with z = 0 lie in the xy-plane."),
      m("The equations of the x-axis are:", ["x = 0, y = 0", "x = 0, z = 0", "y = 0, z = 0", "x = y = z"], "C", "On the x-axis, both y and z are zero."),
      m("The distance of (1, 2, 3) from the xy-plane is:", ["1", "2", "3", "√14"], "C", "The distance from the xy-plane is the absolute z-coordinate, which is 3."),
      m("The distance of (2, 3, 6) from the origin is:", ["5", "6", "7", "11"], "C", "Distance = √(2² + 3² + 6²) = √49 = 7."),
      m("The direction cosines of the x-axis are:", ["(0, 1, 0)", "(0, 0, 1)", "(1, 0, 0)", "(1, 1, 1)"], "C", "The x-axis makes angles 0°, 90°, 90° with the axes, giving (1, 0, 0)."),
      m("A line parallel to the z-axis has direction ratios:", ["(1, 0, 0)", "(0, 1, 0)", "(1, 1, 1)", "(0, 0, 1)"], "D", "Movement along the z-axis changes only z, so the ratios are (0, 0, 1)."),
      m("The plane x = constant is parallel to the:", ["yz-plane", "xy-plane", "xz-plane", "x-axis"], "A", "A constant x forms a plane parallel to the yz-plane."),
      m("The angle between the x-axis and the y-axis is:", ["0°", "45°", "90°", "180°"], "C", "The coordinate axes are mutually perpendicular."),
      m("The midpoint of (1, 2, 3) and (3, 4, 5) is:", ["(1, 2, 3)", "(4, 6, 8)", "(2, 3, 4)", "(3, 4, 5)"], "C", "Midpoint = ((1+3)/2, (2+4)/2, (3+5)/2) = (2, 3, 4)."),
      m("The point dividing the join of (x₁, y₁, z₁) and (x₂, y₂, z₂) internally in ratio m:n is:", ["((mx₂ + nx₁)/(m+n), (my₂ + ny₁)/(m+n), (mz₂ + nz₁)/(m+n))", "((x₁+x₂)/2, (y₁+y₂)/2, (z₁+z₂)/2)", "(x₁−x₂, y₁−y₂, z₁−z₂)", "(mx₁ + nx₂, my₁ + ny₂, mz₁ + nz₂)"], "A", "The internal section formula weights the endpoints in the given ratio."),
      m("The equation of a sphere with centre at the origin and radius r is:", ["x² + y² + z² = r", "x² + y² + z² = r²", "x + y + z = r²", "x² + y² = r²"], "B", "Every point on the sphere is at distance r from the origin, giving x² + y² + z² = r²."),
      m("The plane ax + by + cz = d has normal vector:", ["(x, y, z)", "(a, b, c)", "(d, d, d)", "(1, 1, 1)"], "B", "The coefficients of x, y, z give the normal vector to the plane."),
      m("The distance from the origin to the plane x = 3 is:", ["0", "1", "2", "3"], "D", "The plane x = 3 is 3 units from the yz-plane, so its distance from the origin is 3."),
      m("Direction ratios of a line are proportional to its:", ["length", "direction cosines", "area", "volume"], "B", "Direction ratios are proportional to the direction cosines."),
      m("The point (0, 0, 5) lies on the:", ["x-axis", "y-axis", "z-axis", "xy-plane"], "C", "Only the z-coordinate is non-zero, so the point lies on the z-axis."),
      m("The plane y = 0 is the:", ["xy-plane", "yz-plane", "xz-plane", "z-axis"], "C", "Points with y = 0 lie in the xz-plane."),
      m("Two planes are perpendicular if the dot product of their normals is:", ["1", "−1", "infinite", "0"], "D", "Perpendicular normals have a dot product of zero."),
      m("The distance between (1, 1, 1) and (4, 5, 1) is:", ["5", "4", "3", "√41"], "A", "Distance = √(3² + 4² + 0²) = √25 = 5."),
      n("Find the distance between (0, 0, 0) and (3, 4, 0).", "5", "Distance = √(3² + 4²) = 5."),
      n("Find the distance of (2, 3, 6) from the origin.", "7", "Distance = √(4 + 9 + 36) = √49 = 7."),
      n("Find the distance of (1, 2, 3) from the xy-plane.", "3", "The distance from the xy-plane is the absolute z-coordinate, 3."),
      n("Find the x-coordinate of the midpoint of (2, 4, 6) and (6, 8, 10).", "4", "Midpoint x-coordinate = (2 + 6)/2 = 4."),
      n("Find the magnitude of the direction vector with ratios (1, 2, 2).", "3", "Magnitude = √(1² + 2² + 2²) = √9 = 3."),
    ],
  },
  {
    title: "Probability",
    slug: "probability",
    questions: [
      m("The probability of a sure event is:", ["0", "1/2", "1", "2"], "C", "A sure event always occurs, so its probability is 1."),
      m("The probability of an impossible event is:", ["1", "0", "1/2", "−1"], "B", "An impossible event can never occur, so its probability is 0."),
      m("For any event E, the probability P(E) satisfies:", ["P(E) > 1", "P(E) < 0", "0 ≤ P(E) ≤ 1", "P(E) = 2"], "C", "Probability is always between 0 and 1 inclusive."),
      m("If P(E) is the probability of E, then P(E′) equals:", ["P(E)", "1 + P(E)", "1 − P(E)", "−P(E)"], "C", "The probabilities of an event and its complement add to 1."),
      m("For any two events A and B, P(A ∪ B) equals:", ["P(A) + P(B) − P(A ∩ B)", "P(A) + P(B)", "P(A)P(B)", "P(A) − P(B)"], "A", "The union rule subtracts the intersection counted twice."),
      m("If A and B are mutually exclusive, then P(A ∩ B) equals:", ["1", "0", "P(A)P(B)", "P(A) + P(B)"], "B", "Mutually exclusive events cannot occur together, so their intersection is empty."),
      m("If A and B are independent, then P(A ∩ B) equals:", ["P(A) + P(B)", "P(A) − P(B)", "P(A)P(B)", "P(A)/P(B)"], "C", "Independence means the joint probability is the product of the individual probabilities."),
      m("The conditional probability P(A|B) is given by:", ["P(A)P(B)", "P(A) + P(B)", "P(B)/P(A)", "P(A ∩ B)/P(B)"], "D", "Conditional probability divides the joint probability by the probability of the given event."),
      m("The probability of getting a head when a fair coin is tossed once is:", ["1/4", "1/2", "1", "0"], "B", "There are two equally likely outcomes, one of which is a head."),
      m("The probability of getting an even number when a fair die is rolled is:", ["1/6", "1/3", "1/2", "2/3"], "C", "The even outcomes are 2, 4, 6: three out of six, so 1/2."),
      m("The probability of getting 6 when a fair die is rolled is:", ["1/6", "1/3", "1/2", "1"], "A", "Only one of the six equally likely outcomes is 6."),
      m("The total number of outcomes when two fair coins are tossed is:", ["2", "3", "4", "8"], "C", "Each coin has 2 outcomes, so the total is 2 × 2 = 4."),
      m("The probability of getting two heads when two fair coins are tossed is:", ["1/4", "1/2", "3/4", "1"], "A", "Only HH is favourable out of HH, HT, TH, TT, so the probability is 1/4."),
      m("The probability of getting at least one head when two fair coins are tossed is:", ["1/4", "1/2", "3/4", "1"], "C", "Three of the four outcomes (HH, HT, TH) contain at least one head."),
      m("Bayes' theorem is used to find:", ["the sum of probabilities", "the probability of an impossible event", "a reverse conditional probability", "the mean of a distribution"], "C", "Bayes' theorem updates P(A|B) using P(B|A) and prior probabilities."),
      m("A random variable is a function that assigns to each outcome:", ["a colour", "a real number", "a set", "a vector only"], "B", "A random variable maps outcomes of a random experiment to real numbers."),
      m("The sum of all probabilities in a probability distribution is:", ["0", "1", "2", "equal to the mean"], "B", "A probability distribution must sum to 1."),
      m("The mean of a discrete random variable is:", ["ΣxP(x)", "ΣP(x)", "Σx²P(x)", "1/ΣP(x)"], "A", "Expected value (mean) is the sum of each value multiplied by its probability."),
      m("The variance of a random variable is:", ["E(X)²", "E(X²) + [E(X)]²", "E(X²) − [E(X)]²", "E(X) − E(X²)"], "C", "Variance = E(X²) − [E(X)]²."),
      m("Which formula is correct for any two events A and B?", ["P(A ∩ B) = P(A)P(B|A)", "P(A ∩ B) = P(A) + P(B)", "P(A ∪ B) = P(A)P(B)", "P(A|B) = P(A)P(B)"], "A", "The multiplication rule gives P(A ∩ B) = P(A)P(B|A)."),
      n("Find the probability of getting a head when a fair coin is tossed once.", "0.5", "One favourable outcome out of two equally likely outcomes gives 1/2 = 0.5."),
      n("Find the total number of outcomes when two fair coins are tossed.", "4", "Each coin has two outcomes, so 2 × 2 = 4."),
      n("A fair die is rolled. Find the number of favourable outcomes for an even number.", "3", "The even numbers on a die are 2, 4, and 6."),
      n("If P(A) = 0.4, find P(A′).", "0.6", "P(A′) = 1 − P(A) = 1 − 0.4 = 0.6."),
      n("If P(A) = 0.5 and P(B) = 0.4, and A and B are independent, find P(A ∩ B).", "0.2", "For independent events, P(A ∩ B) = P(A)P(B) = 0.5 × 0.4 = 0.2."),
    ],
  },
];

export const class12JeeMainMathsBasicChapters: AuthoredChapter[] = rawChapters.map(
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
    id: `jee-main-c12-maths-basic-${chapter.slug}-${String(question.number).padStart(3, "0")}`,
    exam: "JEE_MAIN",
    academicClass: "CLASS_12",
    subject: "Mathematics",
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

export const class12JeeMainMathsBasicBank: QuestionBankItem[] =
  class12JeeMainMathsBasicChapters.flatMap((chapter) =>
    chapter.questions.map((question) => toBankItem(chapter, question)),
  );



