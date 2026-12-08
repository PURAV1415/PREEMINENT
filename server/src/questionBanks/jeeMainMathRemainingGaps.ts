import { buildMcqGroup, type McqDraft } from "./helpers.js";
import { jeeMainMathGaps } from "./jeeMainMathGaps.js";
import { questionBank as existingMathBank } from "./mathematics.js";
import type { QuestionBankItem, QuestionDifficulty } from "./types.js";

type ChapterSpec = {
  chapter: string;
  academicClass: "CLASS_11" | "CLASS_12";
  kind: "TRIG" | "PC" | "BINOMIAL" | "SEQUENCE" | "LINE" | "CONIC" | "3D_XI" |
    "LIMIT" | "STAT_XI" | "PROB_XI" | "CONTINUITY" | "DERIVATIVE" | "INVERSE_TRIG" |
    "INTEGRAL" | "AREA" | "DIFF_EQ" | "VECTOR" | "3D_XII" | "PROB_XII";
};

const chapters: ChapterSpec[] = [
  { chapter: "Trigonometric Functions", academicClass: "CLASS_11", kind: "TRIG" },
  { chapter: "Permutations and Combinations", academicClass: "CLASS_11", kind: "PC" },
  { chapter: "Binomial Theorem", academicClass: "CLASS_11", kind: "BINOMIAL" },
  { chapter: "Sequences and Series", academicClass: "CLASS_11", kind: "SEQUENCE" },
  { chapter: "Straight Lines", academicClass: "CLASS_11", kind: "LINE" },
  { chapter: "Conic Sections", academicClass: "CLASS_11", kind: "CONIC" },
  { chapter: "Introduction to Three Dimensional Geometry", academicClass: "CLASS_11", kind: "3D_XI" },
  { chapter: "Limits and Derivatives", academicClass: "CLASS_11", kind: "LIMIT" },
  { chapter: "Statistics", academicClass: "CLASS_11", kind: "STAT_XI" },
  { chapter: "Probability", academicClass: "CLASS_11", kind: "PROB_XI" },
  { chapter: "Inverse Trigonometric Functions", academicClass: "CLASS_12", kind: "INVERSE_TRIG" },
  { chapter: "Continuity and Differentiability", academicClass: "CLASS_12", kind: "CONTINUITY" },
  { chapter: "Applications of Derivatives", academicClass: "CLASS_12", kind: "DERIVATIVE" },
  { chapter: "Integrals", academicClass: "CLASS_12", kind: "INTEGRAL" },
  { chapter: "Applications of Integrals", academicClass: "CLASS_12", kind: "AREA" },
  { chapter: "Differential Equations", academicClass: "CLASS_12", kind: "DIFF_EQ" },
  { chapter: "Vector Algebra", academicClass: "CLASS_12", kind: "VECTOR" },
  { chapter: "Three Dimensional Geometry", academicClass: "CLASS_12", kind: "3D_XII" },
  { chapter: "Probability", academicClass: "CLASS_12", kind: "PROB_XII" },
];

const difficulties: QuestionDifficulty[] = ["BASIC", "MODERATE", "HARD"];
const labels = ["A", "B", "C", "D"] as const;
const clean = (n: number): string => {
  const rounded = Number(n.toPrecision(7));
  return Object.is(rounded, -0) ? "0" : String(rounded);
};
const permutation = (n: number, r: number): number =>
  Array.from({ length: r }, (_, i) => n - i).reduce((product, value) => product * value, 1);
const choose = (n: number, r: number): number => {
  const terms = Math.min(r, n - r);
  let result = 1;
  for (let i = 1; i <= terms; i++) result = result * (n - terms + i) / i;
  return result;
};

function caseFor(kind: ChapterSpec["kind"], i: number, tier: number): McqDraft {
  const band = Math.floor(i / 10) + 1;
  const mode = i % 10;
  const k = 2 + i + tier * 60;
  let prompt: string;
  let answer: number;
  let explanation: string;

  switch (kind) {
    case "TRIG":
      if (mode === 0 || mode === 1) {
        const angle = k + mode * 3;
        const value = mode === 0 ? Math.sin(angle * Math.PI / 2) : Math.cos(angle * Math.PI / 2);
        answer = Math.round(value);
        prompt = `Evaluate ${mode === 0 ? "sin" : "cos"}(${angle}π/2).`;
        explanation = `Reduce the angle modulo 2π; the exact value is ${answer}.`;
      } else if (mode === 2) {
        answer = k * k + 1;
        prompt = `If tan θ=${k}, find sec²θ.`;
        explanation = `Using 1+tan²θ=sec²θ gives 1+${k}²=${answer}.`;
      } else if (mode === 3) {
        answer = 360 / k;
        prompt = `Find the period in degrees of y=sin(${k}x).`;
        explanation = `The period of sin(ax) in degrees is 360°/|a|=${clean(answer)}°.`;
      } else if (mode === 4) {
        answer = k - 1;
        prompt = `How many zeros of sin x lie strictly inside (0, ${k}π)?`;
        explanation = `The interior zeros are π, 2π, …, (${k - 1})π: ${answer} values.`;
      } else if (mode === 5) {
        answer = Math.floor(k / 2) + 1;
        prompt = `How many solutions of cos x=1 lie in [0, ${k}π]?`;
        explanation = `Solutions are x=2mπ; counting both included endpoints gives ${answer}.`;
      } else if (mode === 6) {
        answer = k;
        prompt = `If θ=arctan(${k}), find tan θ.`;
        explanation = `By the definition of the principal inverse tangent, tan(arctan ${k})=${k}.`;
      } else if (mode === 7) {
        answer = 1;
        prompt = `For θ=arctan(${k}), evaluate sec²θ−tan²θ.`;
        explanation = `The identity sec²θ=1+tan²θ makes the difference 1.`;
      } else if (mode === 8) {
        answer = Math.round(Math.sin((k % 4) * Math.PI / 2) ** 2 + Math.cos((k % 4) * Math.PI / 2) ** 2);
        prompt = `Evaluate sin²(${k}π/2)+cos²(${k}π/2).`;
        explanation = `Apply sin²u+cos²u=1 at u=${k}π/2.`;
      } else {
        answer = (k % 2 === 0) ? 1 : -1;
        prompt = `Evaluate cos(${k}π).`;
        explanation = `cos(nπ)=(-1)^n; since ${k} is ${k % 2 ? "odd" : "even"}, the value is ${answer}.`;
      }
      break;
    case "PC": {
      const n = k + 4 + Math.floor(mode / 2);
      const r = 2 + (band % 3);
      if (mode % 2 === 0) {
        answer = permutation(n, r);
        prompt = `How many ordered selections of ${r} objects can be made from ${n} distinct objects?`;
        explanation = `Use ${n}P${r}=${n}×${n - 1}×…×${n - r + 1}=${answer}.`;
      } else {
        answer = choose(n, r);
        prompt = `How many groups of ${r} can be chosen from ${n} distinct objects?`;
        explanation = `Order is irrelevant, so the count is C(${n},${r})=${answer}.`;
      }
      break;
    }
    case "BINOMIAL": {
      const n = k + 5;
      const r = 1 + ((mode + band) % 4);
      answer = choose(n, r);
      prompt = `Find the coefficient of x^${r} in (1+x)^${n}.`;
      explanation = `The coefficient is C(${n},${r})=${answer}.`;
      break;
    }
    case "SEQUENCE":
      if (mode < 5) {
        const a = k + mode;
        const d = 2 + band + tier;
        const term = mode + 4;
        answer = a + (term - 1) * d;
        prompt = `An AP has first term ${a} and common difference ${d}. Find its ${term}th term.`;
        explanation = `aₙ=a+(n−1)d=${a}+(${term}−1)(${d})=${answer}.`;
      } else {
        const a = 1 + band + tier;
        const d = 2 + (mode - 5);
        const count = 4 + band;
        answer = count * (2 * a + (count - 1) * d) / 2;
        prompt = `Find the sum of the first ${count} terms of the AP with first term ${a} and difference ${d}.`;
        explanation = `Sₙ=n[2a+(n−1)d]/2=${count}[2(${a})+(${count}−1)${d}]/2=${answer}.`;
      }
      break;
    case "LINE":
      if (mode === 0) {
        const x1 = k, y1 = band + 1, x2 = x1 + 2, y2 = y1 + 2 * (tier + 1);
        answer = (y2 - y1) / (x2 - x1);
        prompt = `Find the slope of the line through (${x1},${y1}) and (${x2},${y2}).`;
        explanation = `m=(y₂−y₁)/(x₂−x₁)=(${y2}−${y1})/(${x2}−${x1})=${clean(answer)}.`;
      } else if (mode === 1) {
        const m = tier + 2, x = k, y = 2 * k + band;
        answer = y - m * x;
        prompt = `A line of slope ${m} passes through (${x},${y}). Find its y-intercept.`;
        explanation = `Using y=mx+c, c=${y}−${m}(${x})=${answer}.`;
      } else if (mode === 2) {
        const a = k, b = band + 2;
        answer = a + b;
        prompt = `Find the x-intercept of the line ${a}x+${b}y=${a * (a + b)} when y=0.`;
        explanation = `Set y=0: ${a}x=${a * (a + b)}, hence x=${answer}.`;
      } else if (mode === 3) {
        const a = tier + 2, b = band + 2;
        answer = -(a * 2 + b * 3);
        prompt = `Find the value of c for the line ${a}x+${b}y+c=0 through (2,3).`;
        explanation = `Substitution gives 2(${a})+3(${b})+c=0, so c=${answer}.`;
      } else if (mode === 4) {
        const m = k, x1 = band, y1 = tier + 2;
        answer = y1 + m * (k - x1);
        prompt = `A line of slope ${m} passes through (${x1},${y1}). Find y when x=${k}.`;
        explanation = `Point-slope form gives y−${y1}=${m}(${k}−${x1}), so y=${answer}.`;
      } else if (mode === 5) {
        const a = k, b = band + 1;
        answer = Math.abs(a * 2 + b * 1) / Math.sqrt(a * a + b * b);
        prompt = `Find the distance from (2,1) to the line ${a}x+${b}y=0.`;
        explanation = `Distance=|ax₀+by₀|/√(a²+b²)=|${a}(2)+${b}|/√(${a}²+${b}²)=${clean(answer)}.`;
      } else if (mode === 6) {
        const m = k;
        answer = -1 / m;
        prompt = `Find the slope of a line perpendicular to a line of slope ${m}.`;
        explanation = `Perpendicular finite slopes satisfy m₁m₂=−1, so m₂=−1/${m}=${clean(answer)}.`;
      } else if (mode === 7) {
        const p = k, q = band + tier + 2;
        answer = (p + q) / 2;
        prompt = `Find the x-coordinate of the midpoint of the segment joining (${p},${q}) and (${q},${p}).`;
        explanation = `The midpoint x-coordinate is (${p}+${q})/2=${clean(answer)}.`;
      } else if (mode === 8) {
        const a = k, b = band + 2;
        answer = -b / a;
        prompt = `Find the slope of the line ${a}x+${b}y=7.`;
        explanation = `Writing y=−(a/b)x+7/b gives slope −${a}/${b}=${clean(answer)}.`;
      } else {
        const m = band + tier + 2;
        answer = m;
        prompt = `What is the slope of the line y=${m}x−${k}?`;
        explanation = `In slope-intercept form y=mx+c, the coefficient of x is ${m}.`;
      }
      break;
    case "CONIC":
      if (mode === 0 || mode === 1) {
        const a = k;
        answer = mode === 0 ? a : 4 * a;
        prompt = mode === 0
          ? `For the parabola y²=${4 * a}x, find its focal parameter a.`
          : `For the parabola y²=${4 * a}x, find the length of its latus rectum.`;
        explanation = mode === 0
          ? `Compare with y²=4ax; the focal parameter is a=${a}.`
          : `For y²=4ax, the latus rectum length is 4a=4(${a})=${answer}.`;
      } else if (mode === 2) {
        const a = k + 2, b = k;
        answer = Math.sqrt(a * a - b * b);
        prompt = `An ellipse has semi-major axis ${a} and semi-minor axis ${b}. Find its focal distance c.`;
        explanation = `For an ellipse c²=a²−b²=${a}²−${b}²=${clean(answer * answer)}, so c=${clean(answer)}.`;
      } else if (mode === 3) {
        const a = k + 2, b = k;
        answer = Math.sqrt(a * a + b * b);
        prompt = `A hyperbola has semi-axes a=${a}, b=${b}. Find its focal distance c.`;
        explanation = `For a hyperbola c²=a²+b²=${a * a + b * b}; hence c=${clean(answer)}.`;
      } else if (mode === 4) {
        const r = k;
        answer = r;
        prompt = `Find the radius of the circle x²+y²=${r * r}.`;
        explanation = `Compare with x²+y²=r²; r=√${r * r}=${r}.`;
      } else if (mode === 5) {
        const h = k, v = band + 1, r = tier + 2;
        answer = r;
        prompt = `Find the radius of (x−${h})²+(y+${v})²=${r * r}.`;
        explanation = `The standard circle form has right side r²=${r * r}; therefore r=${r}.`;
      } else if (mode === 6) {
        answer = k;
        prompt = `For y²=${4 * k}x, find the magnitude of the directrix's x-coordinate.`;
        explanation = `The directrix is x=−a, so its distance from the origin is a=${k}.`;
      } else if (mode === 7) {
        const a = k + 2, b = k;
        answer = Math.sqrt(a * a - b * b) / a;
        prompt = `Find the eccentricity of an ellipse with semi-axes ${a} and ${b}.`;
        explanation = `e=√(a²−b²)/a=√(${a * a}−${b * b})/${a}=${clean(answer)}.`;
      } else if (mode === 8) {
        const a = k + 2, b = k;
        answer = Math.sqrt(a * a + b * b) / a;
        prompt = `Find the eccentricity of a hyperbola with semi-axes ${a} and ${b}.`;
        explanation = `e=√(a²+b²)/a=√(${a * a + b * b})/${a}=${clean(answer)}.`;
      } else {
        const r = k;
        answer = 2 * r;
        prompt = `A circle has radius ${r}. Find its diameter.`;
        explanation = `The diameter is twice the radius: 2(${r})=${answer}.`;
      }
      break;
    case "3D_XI":
      if (mode < 4) {
        const x1 = k, y1 = band, z1 = tier + 1, x2 = x1 + 2, y2 = y1 + mode + 1, z2 = z1 + 6;
        answer = (x2 - x1) ** 2 + (y2 - y1) ** 2 + (z2 - z1) ** 2;
        prompt = `Find the square of the distance between (${x1},${y1},${z1}) and (${x2},${y2},${z2}).`;
        explanation = `d²=(Δx)²+(Δy)²+(Δz)²=2²+${mode + 1}²+6²=${answer}.`;
      } else if (mode < 7) {
        const x1 = k, x2 = k + mode - 3, y1 = band + 1, y2 = band + 3, z1 = tier, z2 = tier + 6;
        answer = (x1 + x2) / 2;
        prompt = `Find the x-coordinate of the midpoint of (${x1},${y1},${z1}) and (${x2},${y2},${z2}).`;
        explanation = `The midpoint x-coordinate is (${x1}+${x2})/2=${answer}.`;
      } else {
        const x = k, y = band + tier, z = 2 * band;
        answer = x * x + y * y + z * z;
        prompt = `Find the square of the distance from (${x},${y},${z}) to the origin.`;
        explanation = `The squared distance is x²+y²+z²=${x}²+${y}²+${z}²=${answer}.`;
      }
      break;
    case "LIMIT":
      if (mode < 5) {
        const a = k, power = mode + 2;
        answer = power * a ** (power - 1);
        prompt = `Evaluate lim(x→${a}) (x^${power}−${a ** power})/(x−${a}).`;
        explanation = `Use (xⁿ−aⁿ)/(x−a)→naⁿ⁻¹: ${power}(${a})^${power - 1}=${answer}.`;
      } else {
        const a = k, coefficient = band + tier + 1, degree = mode - 3;
        answer = coefficient * degree * a ** (degree - 1);
        prompt = `For f(x)=${coefficient}x^${degree}, find f′(${a}).`;
        explanation = `Power rule gives f′(x)=${coefficient * degree}x^${degree - 1}; at ${a}, the value is ${answer}.`;
      }
      break;
    case "STAT_XI": {
      const first = k + mode, count = 3 + band, step = 2 + tier;
      if (mode < 4) {
        answer = first + (count - 1) * step / 2;
        prompt = `Find the mean of the ${count} values ${Array.from({ length: count }, (_, j) => first + j * step).join(", ")}.`;
        explanation = `An equally spaced list has mean (first+last)/2=(${first}+${first + (count - 1) * step})/2=${clean(answer)}.`;
      } else {
        const values = Array.from({ length: count }, (_, j) => first + j * step);
        const mean = values.reduce((sum, value) => sum + value, 0) / count;
        answer = values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / count;
        prompt = `Find the population variance of ${values.join(", ")}.`;
        explanation = `Variance is the mean squared deviation from the mean ${clean(mean)}; the result is ${clean(answer)}.`;
      }
      break;
    }
    case "PROB_XI":
      if (mode < 5) {
        const total = k + 8, favorable = band + mode + 1;
        answer = favorable / total;
        prompt = `One ticket is chosen uniformly from ${total} tickets; ${favorable} are marked. Find the probability of a marked ticket.`;
        explanation = `P=number of marked tickets/total=${favorable}/${total}=${clean(answer)}.`;
      } else {
        const red = k + mode - 5, blue = band + 2, total = red + blue;
        answer = red / total * (red - 1) / (total - 1);
        prompt = `A bag has ${red} red and ${blue} blue balls. Two are drawn without replacement; find P(both red).`;
        explanation = `P=(${red}/${total})×((${red}−1)/(${total}−1))=${clean(answer)}.`;
      }
      break;
    case "INVERSE_TRIG":
      if (mode < 4) {
        const coefficient = k + mode;
        answer = coefficient;
        prompt = `Find d/dx[sin⁻¹(${coefficient}x)] at x=0.`;
        explanation = `d[sin⁻¹(u)]/dx=u′/√(1−u²); at x=0 this equals ${coefficient}.`;
      } else if (mode < 8) {
        const coefficient = k + mode;
        answer = coefficient;
        prompt = `Find d/dx[tan⁻¹(${coefficient}x)] at x=0.`;
        explanation = `d[tan⁻¹(u)]/dx=u′/(1+u²); at x=0 the value is ${coefficient}.`;
      } else {
        const coefficient = mode === 8 ? k : 2 * k + 1;
        answer = mode === 8 ? -coefficient : coefficient;
        prompt = `Find d/dx[${mode === 8 ? "cos⁻¹" : "sin⁻¹"}(${coefficient}x)] at x=0.`;
        explanation = `At x=0, the derivative is ${mode === 8 ? "−" : ""}${coefficient}.`;
      }
      break;
    case "CONTINUITY":
      if (mode < 5) {
        const a = k, slope = band + tier + mode + 1;
        answer = slope;
        prompt = `For f(x)=${slope}x+2, find f′(${a}).`;
        explanation = `The derivative of the linear function is its slope, ${slope}.`;
      } else {
        const a = k, coefficient = band + tier + mode + 1;
        answer = 2 * coefficient * a;
        prompt = `For f(x)=${coefficient}x², find f′(${a}).`;
        explanation = `f′(x)=2(${coefficient})x; at x=${a}, f′=${2 * coefficient * a}.`;
      }
      break;
    case "DERIVATIVE":
      if (mode < 5) {
        const a = k + mode;
        answer = a;
        prompt = `For f(x)=(x−${a})², find the x-coordinate of its stationary point.`;
        explanation = `f′(x)=2(x−${a})=0 gives x=${a}.`;
      } else {
        const a = band + tier + 1, x = k + mode - 5;
        answer = 2 * a * x;
        prompt = `For f(x)=${a}x², find the slope of the tangent at x=${x}.`;
        explanation = `f′(x)=2(${a})x; at x=${x}, the tangent slope is ${answer}.`;
      }
      break;
    case "INTEGRAL":
      if (mode < 5) {
        const coefficient = k + mode, power = mode + 1;
        answer = coefficient / (power + 1);
        prompt = `Evaluate ∫₀¹ ${coefficient}x^${power} dx.`;
        explanation = `The antiderivative is ${coefficient}x^${power + 1}/${power + 1}; evaluation from 0 to 1 gives ${clean(answer)}.`;
      } else {
        const a = band + 1, b = k;
        answer = a * b;
        prompt = `Evaluate ∫₀^${b} ${a} dx.`;
        explanation = `The integral of a constant over [0,${b}] is ${a}×${b}=${answer}.`;
      }
      break;
    case "AREA":
      if (mode < 5) {
        const base = k + mode, height = band + tier + 2;
        answer = base * height / 2;
        prompt = `Find the area under a straight line above the x-axis over an interval of width ${base}, if its endpoint heights are 0 and ${height}.`;
        explanation = `The region is a triangle: area=½×base×height=½(${base})(${height})=${clean(answer)}.`;
      } else {
        const width = band + 2, height = k + mode - 5;
        answer = width * height;
        prompt = `Find the area of the rectangle bounded by y=0, y=${height}, x=0 and x=${width}.`;
        explanation = `Area=width×height=${width}×${height}=${answer}.`;
      }
      break;
    case "DIFF_EQ":
      if (mode < 4) {
        const slope = k + mode;
        answer = slope * (band + 1);
        prompt = `A solution satisfies dy/dx=${slope} and y(0)=0. Find y(${band + 1}).`;
        explanation = `Integrating gives y=${slope}x+C; y(0)=0 gives C=0, so y(${band + 1})=${answer}.`;
      } else if (mode < 7) {
        const power = i + 1 + tier * 50, coefficient = tier + 2;
        answer = coefficient;
        prompt = `Solve dy/dx=${coefficient}(${power})x^${power - 1}, y(0)=0. Find y(1).`;
        explanation = `Integrating gives y=${coefficient}x^${power}; y(0)=0 fixes the constant, so y(1)=${answer}.`;
      } else {
        const coefficient = band + (mode - 6) * 5 + tier * 15;
        answer = Math.exp(coefficient);
        prompt = `Solve dy/dx=${coefficient}y, y(0)=1. Find y(1).`;
        explanation = `Separation gives y=e^(${coefficient}x); hence y(1)=e^${coefficient}=${clean(answer)}.`;
      }
      break;
    case "VECTOR": {
      const a = [k + mode, band + 1, tier + 2];
      const b = [2, band + 2, 1];
      if (mode < 5) {
        answer = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
        prompt = `Find the dot product of (${a.join(",")}) and (${b.join(",")}).`;
        explanation = `a·b=${a[0]}(${b[0]})+${a[1]}(${b[1]})+${a[2]}(${b[2]})=${answer}.`;
      } else if (mode < 8) {
        answer = a[0] * b[1] - a[1] * b[0];
        prompt = `Find the z-component of (${a.join(",")})×(${b.join(",")}).`;
        explanation = `(a×b)z=a₁b₂−a₂b₁=${a[0]}(${b[1]})−${a[1]}(${b[0]})=${answer}.`;
      } else {
        answer = a[0] * b[1];
        prompt = `Find the magnitude of (${a[0]},0,0)×(0,${b[1]},0).`;
        explanation = `The vectors are perpendicular, so |a×b|=|a||b|=${a[0]}(${b[1]})=${answer}.`;
      }
      break;
    }
    case "3D_XII":
      if (mode < 5) {
        const x1 = k, y1 = band, z1 = tier + 1;
        const x2 = x1 + mode + 1, y2 = y1 + 2, z2 = z1 + 2;
        answer = Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2 + (z2 - z1) ** 2);
        prompt = `Find the distance between (${x1},${y1},${z1}) and (${x2},${y2},${z2}).`;
        explanation = `Distance=√[(Δx)²+(Δy)²+(Δz)²]=√(${(mode + 1) ** 2}+4+4)=${clean(answer)}.`;
      } else if (mode === 5) {
        const a = k + mode, b = band + 1, c = tier + 2;
        answer = a / Math.sqrt(a * a + b * b + c * c);
        prompt = `Find the x-direction cosine of the direction vector (${a},${b},${c}).`;
        explanation = `The x-direction cosine is a/√(a²+b²+c²)=${a}/√(${a * a + b * b + c * c})=${clean(answer)}.`;
      } else if (mode === 6) {
        const a = k, b = band + 1;
        answer = 90;
        prompt = `Find the angle in degrees between the direction vectors (${a},0,0) and (0,${b},0).`;
        explanation = `Their dot product is 0, so they are perpendicular and the angle is 90°.`;
      } else if (mode === 7) {
        const x0 = k, dx = band + 1, t = tier + 2;
        answer = x0 + dx * t;
        prompt = `On the line through (${x0},1,2) with direction ratios (${dx},1,1), find x at parameter t=${t}.`;
        explanation = `The line's x-coordinate is x₀+tdx=${x0}+${t}(${dx})=${answer}.`;
      } else {
        const y = k + mode, z = band + tier + 2;
        answer = Math.sqrt(y * y + z * z);
        prompt = `Find the shortest distance from (${k},${y},${z}) to the x-axis.`;
        explanation = `The nearest point has the same x-coordinate; distance=√(${y}²+${z}²)=${clean(answer)}.`;
      }
      break;
    case "PROB_XII":
      if (mode < 4) {
        const a = k + mode, b = band + 3, common = tier + 1, total = a + b - common;
        answer = common / total;
        prompt = `Among ${total} outcomes, event A has ${a} outcomes and event B has ${b}; ${common} are common. Find P(A∩B) if outcomes are equally likely.`;
        explanation = `The intersection has ${common} of ${total} outcomes, so P(A∩B)=${clean(answer)}.`;
      } else if (mode < 7) {
        const success = band + mode - 3, total = k + 5;
        answer = success / total;
        prompt = `A box has ${success} defective items among ${total}. Find the probability that one random item is defective.`;
        explanation = `Probability=defective items/total items=${success}/${total}=${clean(answer)}.`;
      } else {
        const n = band + 2 + tier * 5, p = 1 / 2;
        answer = choose(n, mode - 6) * p ** n;
        prompt = `For ${n} independent fair coin tosses, find the probability of exactly ${mode - 6} heads.`;
        explanation = `Use C(n,r)(1/2)^n=C(${n},${mode - 6})/2^${n}=${clean(answer)}.`;
      }
      break;
  }

  const offset = Math.max(1, Math.abs(answer) * 0.17);
  const wrongValues = [answer + offset, answer - offset, answer + 2 * offset];
  const options = [clean(answer), ...wrongValues.map(clean)];
  let increment = 1;
  while (new Set(options).size < 4) {
    options[options.length - 1] = clean(answer + increment++);
  }
  const slot = i % 4;
  const wrong = options.slice(1);
  wrong.splice(slot, 0, options[0]);
  return {
    chapter: "",
    text: prompt,
    options: wrong as [string, string, string, string],
    answer: labels[slot],
    explanation,
  };
}

function buildChapter(spec: ChapterSpec, difficulty: QuestionDifficulty): QuestionBankItem[] {
  const tier = difficulties.indexOf(difficulty);
  const drafts = Array.from({ length: 50 }, (_, i) => {
    const draft = caseFor(spec.kind, i, tier);
    return { ...draft, chapter: spec.chapter };
  });
  const slug = spec.chapter.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return buildMcqGroup(
    `jee-main-math-${spec.academicClass.toLowerCase()}-${slug}-${difficulty.toLowerCase()}`,
    "JEE_MAIN",
    spec.academicClass,
    "Mathematics",
    difficulty,
    drafts,
  );
}

export const jeeMainMathRemainingGaps: QuestionBankItem[] = chapters.flatMap((spec) =>
  difficulties.flatMap((difficulty) => buildChapter(spec, difficulty)),
);

const existingPrompts = new Set(
  [...existingMathBank, ...jeeMainMathGaps].map((item) => item.text.trim().toLowerCase()),
);
const newPrompts = new Set<string>();
for (const item of jeeMainMathRemainingGaps) {
  const prompt = item.text.trim().toLowerCase();
  if (existingPrompts.has(prompt) || newPrompts.has(prompt)) {
    throw new Error(`Duplicate JEE Main Mathematics prompt: ${item.id}`);
  }
  newPrompts.add(prompt);
  if (item.text.length > 191 || item.explanation.length > 191) {
    throw new Error(`JEE Main Mathematics source text exceeds 191 characters: ${item.id}`);
  }
  if (item.options.length !== 4 || new Set(item.options.map((option) => option.text)).size !== 4) {
    throw new Error(`Invalid four-option set: ${item.id}`);
  }
}

export default jeeMainMathRemainingGaps;
