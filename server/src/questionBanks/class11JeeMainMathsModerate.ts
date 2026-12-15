import type { OptionLabel, QuestionBankItem, QuestionType } from "./types.js";

// Source: PREEMINENT_Class_11_JEE_Main_Mathematics_Moderate_Question_Bank.pdf
// 9 chapter sections, 25 questions each: 20 MCQs followed by 5 numerical/integer questions.
// Difficulty: MODERATE. Marking: +4 correct; -1 incorrect MCQ; 0 for incorrect/unattempted numerical.
// Question text, options, and answer keys are reproduced from the supplied PDF.
// The PDF's subscript/superscript/operator glyphs were rendered as placeholder boxes; those were restored
// from the surrounding mathematics context (for example f∘g, f⁻¹, sin⁻¹, cos⁻¹, ⁵C₂, a(rⁿ−1)/(r−1)).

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
    title: "Sets",
    slug: "sets",
    questions: [
      m("If A={1,2,3,4} and B={3,4,5,6}, then n(A∪B) is", ["4", "5", "6", "8"], "C"),
      m("If n(A)=18, n(B)=15 and n(A∩B)=7, then n(A∪B) is", ["26", "33", "40", "22"], "A"),
      m("The number of proper subsets of a set having 5 elements is", ["16", "31", "32", "25"], "B"),
      m("If A⊆B and n(A)=4, n(B)=4, then", ["A∩B=∅", "A=B", "A∪B=∅", "A is a proper subset of B"], "B"),
      m("The interval representing {x∈R: −2≤x<3} is", ["(−2,3)", "[−2,3)", "(−2,3]", "[−2,3]"], "B"),
      m("If A has 3 elements and B has 4 elements, n(A×B) is", ["7", "12", "16", "64"], "B"),
      m("For any sets A and B, A−(A∩B) equals", ["A∪B", "B−A", "A−B", "A∩B"], "C"),
      m("If U has 20 elements and n(A)=13, then n(A′) is", ["7", "13", "20", "33"], "A"),
      m("The number of elements in the power set of a 6-element set is", ["12", "36", "32", "64"], "D"),
      m("If A∩B=A, then", ["A⊆B", "B⊆A", "A=B′", "A∩B=∅"], "A"),
      m("The set of integers between −3 and 3, inclusive, has", ["5", "6", "7", "8"], "C"),
      m("If n(A∪B)=25, n(A)=16 and n(B)=14, then n(A∩B) is", ["5", "9", "11", "15"], "B"),
      m("Which is an empty set?", ["{x∈R:x²+1=0}", "{0}", "{x∈N:x<2}", "{x∈Z:x²=1}"], "A"),
      m("If A={a,b}, then the number of relations from A to A is", ["4", "8", "16", "256"], "D"),
      m("The set {x∈R: x²−5x+6=0} is", ["{1,6}", "{2,3}", "{−2,−3}", "{0,6}"], "B"),
      m("If A and B are disjoint, then n(A∪B) equals", ["n(A)+n(B)", "n(A)n(B)", "n(A)−n(B)", "0"], "A"),
      m("The complement of A∪B is", ["A′∪B′", "A′∩B′", "A∩B", "A−B"], "B"),
      m("If n(P(A))=128, then n(A) is", ["6", "7", "8", "9"], "B"),
      m("The set of real x satisfying |x|<4 is", ["[−4,4]", "(−4,4)", "(−∞,4)", "(4,∞)"], "B"),
      m("If A={1,2} and B={x,y,z}, then A×B has", ["5", "6", "8", "9"], "B"),
      n("If a set has 7 elements, find the number of its subsets.", "128"),
      n("If n(A)=12, n(B)=9 and n(A∩B)=4, find n(A∪B).", "17"),
      n("How many elements are there in A×B if n(A)=5 and n(B)=6?", "30"),
      n("If a set has 4 elements, find the number of non-empty proper subsets.", "14"),
      n("If n(U)=50 and n(A)=32, find n(A′).", "18"),
    ],
  },
  {
    title: "Relations and Functions",
    slug: "relations-and-functions",
    questions: [
      m("The domain of f(x)=√(9−x²) is", ["[−3,3]", "(−3,3)", "(−∞,3]", "[3,∞)"], "A"),
      m("The range of f(x)=x², x∈R, is", ["R", "(0,∞)", "[0,∞)", "(−∞,0]"], "C"),
      m("If f(x)=2x+3, then f(4) is", ["8", "10", "11", "14"], "C"),
      m("The function f:R→R, f(x)=x³ is", ["one-one only", "onto only", "bijective", "neither"], "C"),
      m("The domain of f(x)=1/(x−5) is", ["R", "R−{0}", "R−{5}", "(5,∞)"], "C"),
      m("If f(x)=x² and g(x)=x+1, then (f∘g)(2) is", ["5", "8", "9", "10"], "C"),
      m("If f(x)=3x−2, then f⁻¹(x) is", ["(x−2)/3", "(x+2)/3", "3x+2", "3x−2"], "B"),
      m("The number of relations from a 2-element set A to a 3-element set B is", ["6", "32", "64", "729"], "C"),
      m("The number of functions from a 2-element set to a 3-element set is", ["6", "8", "9", "12"], "B"),
      m("If f(x)=|x|, then f(−7) is", ["−7", "0", "7", "49"], "C"),
      m("The range of f(x)=5−x² is", ["[5,∞)", "(−∞,5]", "R", "(−∞,−5]"], "B"),
      m("If f(x)=x+2 and g(x)=2x, then (g∘f)(1) is", ["4", "5", "6", "8"], "C"),
      m("Which function is even?", ["x³", "x²+1", "x+1", "sin x"], "B"),
      m("Which function is odd?", ["x²", "cos x", "x³", "|x|"], "C"),
      m("The domain of f(x)=√(x−2) is", ["(−∞,2]", "[2,∞)", "R", "(2,∞)"], "B"),
      m("If f(x)=x²−1, then f(3) is", ["6", "8", "9", "10"], "B"),
      m("A function has an inverse function on its full domain if it is", ["constant", "one-one", "periodic", "even"], "B"),
      m("If f(x)=2x+1, then f(f(0)) is", ["1", "2", "3", "4"], "C"),
      m("The range of f(x)=1/(x²+1) is", ["[0,1]", "(0,1]", "[1,∞)", "R"], "B"),
      m("If f(x)=x−4, then f⁻¹(3) is", ["−1", "1", "7", "12"], "C"),
      n("If f(x)=4x−7, find f(3).", "5"),
      n("If f(x)=x²+2x, find f(2).", "8"),
      n("How many functions are possible from a 3-element set to a 2-element set?", "8"),
      n("If f(x)=5x+4, find x when f(x)=29.", "5"),
      n("If f(x)=x+3 and g(x)=2x, find (g∘f)(2).", "10"),
    ],
  },
  {
    title: "Trigonometric Functions",
    slug: "trigonometric-functions",
    questions: [
      m("sin²θ+cos²θ equals", ["0", "1", "2", "tan²θ"], "B"),
      m("The value of sin 30° is", ["1/2", "√3/2", "1/√2", "1"], "A"),
      m("The value of cos 60° is", ["0", "1/2", "√3/2", "1"], "B"),
      m("The period of sin 2x is", ["2π", "π", "π/2", "4π"], "B"),
      m("The general solution of sin x=0 is", ["nπ", "2nπ+π/2", "nπ+π/2", "2nπ"], "A"),
      m("tan 45° equals", ["0", "1", "√3", "undefined"], "B"),
      m("The value of cos 0° is", ["0", "1/2", "1", "−1"], "C"),
      m("The range of sin x is", ["R", "[−1,1]", "[0,1]", "(−1,1)"], "B"),
      m("The period of tan x is", ["π/2", "π", "2π", "4π"], "B"),
      m("sin(π−x) equals", ["−sin x", "sin x", "cos x", "−cos x"], "B"),
      m("cos(π+x) equals", ["cos x", "−cos x", "sin x", "−sin x"], "B"),
      m("If tan θ=1 and θ is acute, θ is", ["30°", "45°", "60°", "90°"], "B"),
      m("The value of sin 90° is", ["0", "1/2", "1", "−1"], "C"),
      m("1+tan²x equals", ["sec²x", "cosec²x", "cot²x", "sin²x"], "A"),
      m("The value of cos 180° is", ["1", "0", "−1", "1/2"], "C"),
      m("The principal value of sin⁻¹(1/2) is", ["π/6", "π/3", "π/2", "−π/6"], "A"),
      m("The principal value of cos⁻¹(0) is", ["0", "π/4", "π/2", "π"], "C"),
      m("sin 2x equals", ["2sin x cos x", "sin²x−cos²x", "2tan x", "cos 2x"], "A"),
      m("cos 2x can be written as", ["2sin x cos x", "1−2sin²x", "2tan x", "sin²x+cos²x"], "B"),
      m("If sin x=3/5 and x is acute, cos x is", ["2/5", "3/4", "4/5", "5/4"], "C"),
      n("In degrees, find the least positive solution of sin x=1/2.", "30"),
      n("Find the value of 2sin30°+cos60°.", "1.5"),
      n("If tan θ=√3 and θ is acute, find θ in degrees.", "60"),
      n("Find the period of sin(5x) in terms of π; enter the coefficient of π.", "0.4"),
      n("Find the principal value of cos⁻¹(−1).", "180"),
    ],
  },
  {
    title: "Complex Numbers",
    slug: "complex-numbers",
    questions: [
      m("i² equals", ["1", "−1", "i", "−i"], "B"),
      m("The conjugate of 3−4i is", ["−3+4i", "3+4i", "−3−4i", "4+3i"], "B"),
      m("The modulus of 3+4i is", ["3", "4", "5", "7"], "C"),
      m("The real part of (2−5i) is", ["−5", "2", "5", "−2"], "B"),
      m("The value of (1+i)² is", ["2", "2i", "1+2i", "−2i"], "B"),
      m("The reciprocal of i is", ["i", "−i", "1", "−1"], "B"),
      m("If z=−2+3i, then Im(z) is", ["−2", "2", "3", "−3"], "C"),
      m("The modulus of −5i is", ["−5", "5", "i", "25"], "B"),
      m("The conjugate of 7 is", ["−7", "7i", "7", "−7i"], "C"),
      m("The product (2+i)(2−i) is", ["3", "4", "5", "4i"], "C"),
      m("The value of i³ is", ["1", "−1", "i", "−i"], "D"),
      m("The value of i⁴ is", ["1", "−1", "i", "−i"], "A"),
      m("If z+z̄=8, then Re(z) is", ["2", "4", "8", "16"], "B"),
      m("The point representing 2−3i on Argand plane is", ["(−3,2)", "(2,−3)", "(2,3)", "(−2,3)"], "B"),
      m("The modulus of 1−i is", ["1", "√2", "2", "0"], "B"),
      m("The real part of (4i+6) is", ["4", "6", "10", "−6"], "B"),
      m("If z=1+i, then z z̄ is", ["1", "2", "i", "2i"], "B"),
      m("The value of (−i)² is", ["1", "−1", "i", "−i"], "B"),
      m("The argument of positive real number 5 is", ["0", "π/2", "π", "−π/2"], "A"),
      m("If z=−3−4i, then |z| is", ["1", "5", "7", "25"], "B"),
      n("Find |6+8i|.", "10"),
      n("Find the real part of (5−2i)+(3+7i).", "8"),
      n("Find the value of i⁸.", "1"),
      n("If z=4−3i, find z z̄.", "25"),
      n("Find |1+√3 i|².", "4"),
    ],
  },
  {
    title: "Quadratic Equations",
    slug: "quadratic-equations",
    questions: [
      m("The sum of roots of x²−7x+10=0 is", ["5", "7", "10", "−7"], "B"),
      m("The product of roots of x²−7x+10=0 is", ["−10", "7", "10", "−7"], "C"),
      m("The discriminant of x²−4x+4=0 is", ["0", "4", "8", "16"], "A"),
      m("The roots of x²−5x+6=0 are", ["1,6", "2,3", "−2,−3", "−1,−6"], "B"),
      m("If the discriminant is negative, the roots are", ["real and equal", "real and distinct", "non-real conjugates", "both zero"], "C"),
      m("For ax²+bx+c=0, the sum of roots is", ["c/a", "−b/a", "b/a", "−c/a"], "B"),
      m("For ax²+bx+c=0, the product of roots is", ["−b/a", "b/a", "c/a", "−c/a"], "C"),
      m("The equation x²+1=0 has roots", ["±1", "±i", "0,1", "1,i"], "B"),
      m("If one root of x²−6x+k=0 is 2, k is", ["4", "6", "8", "12"], "C"),
      m("The equation x²−9=0 has roots", ["0,9", "3,−3", "9,−9", "3,3"], "B"),
      m("The discriminant of 2x²+3x+1=0 is", ["1", "5", "9", "17"], "A"),
      m("If roots are equal, then discriminant is", ["positive", "negative", "zero", "one"], "C"),
      m("The roots of x²+2x+1=0 are", ["1,1", "−1,−1", "1,−1", "0,−2"], "B"),
      m("If α,β are roots of x²−3x+2=0, α²+β² is", ["3", "5", "7", "9"], "B"),
      m("The equation with roots 2 and 5 is", ["x²+7x+10=0", "x²−7x+10=0", "x²−3x+10=0", "x²+3x−10=0"], "B"),
      m("If α+β=4 and αβ=3, the quadratic equation is", ["x²+4x+3=0", "x²−4x+3=0", "x²−3x+4=0", "x²+3x−4=0"], "B"),
      m("The nature of roots of x²+2x+5=0 is", ["real distinct", "real equal", "non-real", "rational"], "C"),
      m("If roots of x²−px+q=0 are reciprocals, then", ["p=1", "q=1", "p=q", "p+q=1"], "B"),
      m("The roots of 3x²−12=0 are", ["±2", "±3", "±4", "±6"], "A"),
      m("If x=1 is a root of x²+kx−2=0, k is", ["−1", "0", "1", "2"], "A"),
      n("Find the sum of roots of 2x²−8x+3=0.", "4"),
      n("Find the product of roots of 3x²+5x−2=0.", "-0.6666666666666666"),
      n("Find the discriminant of x²−6x+9=0.", "0"),
      n("If roots are 3 and 4, find their product.", "12"),
      n("Find k if x=2 is a root of x²−5x+k=0.", "6"),
    ],
  },
  {
    title: "Permutations and Combinations",
    slug: "permutations-and-combinations",
    questions: [
      m("5! equals", ["20", "60", "100", "120"], "D"),
      m("The value of ⁵C₂ is", ["5", "10", "15", "20"], "B"),
      m("The value of ⁶P₂ is", ["12", "15", "30", "36"], "C"),
      m("The number of ways to arrange 4 distinct books is", ["12", "16", "24", "32"], "C"),
      m("ⁿC₀ equals", ["0", "1", "n", "n!"], "B"),
      m("ⁿC₁ equals", ["1", "n", "n−1", "n!"], "B"),
      m("⁷C₇ equals", ["0", "1", "7", "7!"], "B"),
      m("The number of 2-digit numbers formed from 1,2,3 without repetition is", ["3", "6", "9", "12"], "B"),
      m("The number of diagonals in a hexagon is", ["6", "9", "12", "15"], "B"),
      m("The value of ⁶C₃ is", ["10", "15", "20", "30"], "B"),
      m("The number of arrangements of the letters of CAT is", ["3", "6", "9", "12"], "B"),
      m("The number of ways to choose 3 students from 8 is", ["24", "48", "56", "64"], "C"),
      m("The value of ⁵P₃ is", ["15", "30", "60", "125"], "C"),
      m("The number of ways to arrange 5 people in a row is", ["25", "60", "100", "120"], "D"),
      m("If ⁿC₂=10 and n>1, then n is", ["4", "5", "6", "10"], "B"),
      m("The number of subsets of a 4-element set containing exactly 2 elements is", ["4", "6", "8", "16"], "B"),
      m("The number of ways to select a captain and vice-captain from 6 students is", ["15", "30", "36", "60"], "B"),
      m("The number of 3-letter arrangements from 4 distinct letters without repetition is", ["12", "24", "36", "64"], "B"),
      m("⁸C₂ equals", ["8", "16", "28", "56"], "C"),
      m("The number of ways to choose at least one item from 3 distinct items is", ["3", "6", "7", "8"], "C"),
      n("Evaluate 6! / 5!.", "6"),
      n("Find ⁷C₂.", "21"),
      n("Find the number of arrangements of 4 distinct objects taken all at a time.", "24"),
      n("How many diagonals does an octagon have?", "20"),
      n("Find ⁵P₅.", "120"),
    ],
  },
  {
    title: "Binomial Theorem",
    slug: "binomial-theorem",
    questions: [
      m("The number of terms in (x+y)⁵ is", ["5", "6", "10", "32"], "B"),
      m("The coefficient of x² in (x+2)³ is", ["3", "6", "12", "24"], "C"),
      m("The general term in (a+b)ⁿ is", ["ⁿCᵣ aⁿ⁻ʳbʳ", "ⁿPᵣ aʳbⁿ", "aⁿ+bⁿ", "ⁿCᵣ aⁿbʳ"], "A"),
      m("The coefficient of x³ in (1+x)⁵ is", ["5", "10", "15", "20"], "B"),
      m("The middle term in (x+y)⁶ is the", ["3rd", "4th", "5th", "6th"], "B"),
      m("The sum of coefficients in (1+x)⁴ is", ["4", "8", "16", "32"], "C"),
      m("The constant term in (x+1/x)² is", ["0", "1", "2", "4"], "C"),
      m("The coefficient of x in (1+x)⁷ is", ["1", "7", "21", "35"], "B"),
      m("The coefficient of x² in (1+2x)³ is", ["6", "8", "12", "24"], "C"),
      m("The expansion of (a+b)² is", ["a²+b²", "a²+2ab+b²", "a²−2ab+b²", "a²+ab+b²"], "B"),
      m("The number of terms in (2x−3)⁸ is", ["8", "9", "16", "256"], "B"),
      m("The sum of coefficients in (2x+1)³ is", ["8", "9", "18", "27"], "D"),
      m("The coefficient of x³ in (1+x)⁶ is", ["6", "10", "15", "20"], "C"),
      m("The coefficient of x⁵ in (1+x)⁵ is", ["0", "1", "5", "10"], "B"),
      m("The coefficient of x² in (x+1)⁴ is", ["4", "6", "8", "12"], "B"),
      m("The term independent of x in (x²+1/x)³ is", ["1", "3", "6", "10"], "C"),
      m("The binomial coefficient ⁶C₂ is", ["1", "5", "6", "15"], "C"),
      m("The coefficient of x⁵ in (1−x)⁵ is", ["−1", "1", "5", "−5"], "A"),
      m("The 2nd term of (x+2)⁴ in descending powers of x is", ["8x³", "4x³", "2x³", "16x³"], "A"),
      m("The coefficient of x³ in (2+x)⁴ is", ["4", "8", "16", "32"], "C"),
      n("Find the sum of coefficients of (1+x)⁶.", "64"),
      n("Find the coefficient of x² in (1+x)⁵.", "10"),
      n("How many terms are in the expansion of (a+b)¹⁰?", "11"),
      n("Find the coefficient of x³ in (1+2x)⁴.", "32"),
      n("Find the middle term number in the expansion of (x+y)⁸.", "5"),
    ],
  },
  {
    title: "Sequences and Series",
    slug: "sequences-and-series",
    questions: [
      m("The 10th term of AP 2,5,8,... is", ["26", "27", "29", "30"], "C"),
      m("The common difference of 7,3,−1,... is", ["−2", "−3", "−4", "4"], "C"),
      m("The sum of first n natural numbers is", ["n²", "n(n+1)/2", "n(n−1)/2", "2n"], "B"),
      m("The 5th term of GP 2,4,8,... is", ["16", "24", "32", "64"], "C"),
      m("The common ratio of 3,6,12,... is", ["2", "3", "4", "6"], "A"),
      m("The sum of first 4 terms of AP 1,3,5,... is", ["12", "14", "16", "18"], "B"),
      m("If an AP has a=4 and d=3, its 6th term is", ["16", "19", "21", "22"], "B"),
      m("The nth term of an AP is", ["a+(n−1)d", "a+nd", "arⁿ", "a+(n+1)d"], "A"),
      m("The sum of first n terms of a GP (r≠1) is", ["a(rⁿ−1)/(r−1)", "an", "n(a+l)/2", "arⁿ"], "A"),
      m("The arithmetic mean of 4 and 10 is", ["6", "7", "8", "14"], "B"),
      m("The geometric mean of 4 and 16 is", ["6", "8", "10", "12"], "B"),
      m("If 2,x,18 are in GP and x is positive, x is", ["4", "6", "8", "9"], "B"),
      m("The 7th term of AP 5,9,13,... is", ["25", "27", "29", "31"], "C"),
      m("The sum of first 5 odd natural numbers is", ["15", "20", "25", "30"], "C"),
      m("If a=3 and r=2, the 4th term of GP is", ["12", "18", "24", "48"], "C"),
      m("The sum of first 3 terms of GP 1,2,4 is", ["6", "7", "8", "9"], "B"),
      m("If 5th term of an AP is 18 and d=3, the first term is", ["3", "6", "9", "12"], "B"),
      m("The 8th term of AP 10,8,6,... is", ["−2", "−4", "−6", "−8"], "A"),
      m("The sum of first n terms of an AP is", ["n/2[2a+(n−1)d]", "a+(n−1)d", "arⁿ", "n(a−d)"], "A"),
      m("If three numbers are in AP, the middle number is the", ["product of extremes", "arithmetic mean of extremes", "geometric mean", "sum of extremes"], "B"),
      n("Find the 12th term of AP 3,7,11,...", "47"),
      n("Find the sum of first 10 natural numbers.", "55"),
      n("Find the 6th term of GP 1,3,9,...", "243"),
      n("Find the common difference of an AP whose 3rd term is 8 and 7th term is 20.", "3"),
      n("Find the sum of first 5 terms of GP 2,4,8,...", "62"),
    ],
  },
  {
    title: "Coordinate Geometry",
    slug: "coordinate-geometry",
    questions: [
      m("The distance between (0,0) and (3,4) is", ["3", "4", "5", "7"], "C"),
      m("The midpoint of (2,4) and (6,8) is", ["(4,6)", "(8,12)", "(2,2)", "(3,4)"], "A"),
      m("The slope of the line through (1,2) and (3,6) is", ["1", "2", "3", "4"], "B"),
      m("The slope of a line parallel to x-axis is", ["0", "1", "undefined", "−1"], "A"),
      m("The slope of a line parallel to y-axis is", ["0", "1", "undefined", "−1"], "C"),
      m("The equation of x-axis is", ["x=0", "y=0", "x=y", "x+y=0"], "B"),
      m("The equation of y-axis is", ["x=0", "y=0", "x+y=0", "x−y=0"], "A"),
      m("The centre of circle x²+y²−4x−6y+9=0 is", ["(2,3)", "(−2,−3)", "(4,6)", "(−4,−6)"], "A"),
      m("The radius of x²+y²=25 is", ["5", "10", "25", "√5"], "A"),
      m("The slope-intercept form of a line is", ["y=mx+c", "ax²+by²=1", "x²+y²=r²", "y²=4ax"], "A"),
      m("The distance of (3,4) from x-axis is", ["3", "4", "5", "7"], "B"),
      m("The distance of (−5,2) from y-axis is", ["−5", "2", "5", "7"], "C"),
      m("The slope of y=−3x+7 is", ["7", "3", "−3", "−7"], "C"),
      m("The line with x-intercept 4 and y-intercept 2 has equation", ["x/4+y/2=1", "4x+2y=1", "x+y=6", "2x+4y=1"], "A"),
      m("The eccentricity of a parabola is", ["0", "1", "less than 1", "greater than 1"], "B"),
      m("The eccentricity of an ellipse is", ["0 < e < 1", "e = 1", "e > 1", "e = 0 only"], "A"),
      m("The eccentricity of a hyperbola is", ["0 < e < 1", "e = 1", "e > 1", "e = 0"], "C"),
      m("The focus of parabola y²=4ax is", ["(a,0)", "(0,a)", "(−a,0)", "(0,−a)"], "A"),
      m("The length of latus rectum of y²=4ax is", ["a", "2a", "4a", "8a"], "C"),
      m("The equation of a circle with centre origin and radius 3 is", ["x²+y²=3", "x²+y²=6", "x²+y²=9", "x+y=3"], "C"),
      n("Find the distance between (1,2) and (4,6).", "5"),
      n("Find the slope of the line joining (2,3) and (4,7).", "2"),
      n("Find the radius of the circle x²+y²=49.", "7"),
      n("Find the x-coordinate of the midpoint of (2,5) and (8,9).", "5"),
      n("For y²=20x, find the length of its latus rectum.", "20"),
    ],
  },
];

export const class11JeeMainMathsModerateChapters: AuthoredChapter[] = rawChapters.map(
  (chapter, chapterIndex) => ({
    number: chapterIndex + 1,
    title: chapter.title,
    slug: chapter.slug,
    questions: chapter.questions.map((seed, index) => {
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
    id: `jee-main-c11-maths-moderate-${chapter.slug}-${String(question.number).padStart(3, "0")}`,
    exam: "JEE_MAIN",
    academicClass: "CLASS_11",
    subject: "Mathematics",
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

export const class11JeeMainMathsModerateBank: QuestionBankItem[] =
  class11JeeMainMathsModerateChapters.flatMap((chapter) =>
    chapter.questions.map((question) => toBankItem(chapter, question)),
  );
