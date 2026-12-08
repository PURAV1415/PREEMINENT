import type { QuestionBankItem } from "./types.js";

type Group = {
  exam: QuestionBankItem["exam"];
  academicClass: QuestionBankItem["academicClass"];
  chapter: string;
  difficulty: QuestionBankItem["difficulty"];
  slug: string;
  numericPrecision?: number;
};

type Draft = {
  prompt: string;
  answer: number;
  unit?: string;
  explanation: string;
};

const format = (value: number): string => {
  if (Number.isInteger(value)) return String(value);
  return Number(value.toPrecision(4)).toString();
};

function createGroup(group: Group, drafts: Draft[]): QuestionBankItem[] {
  return drafts.map((draft, index) => {
    const id = `physics-${group.exam.toLowerCase()}-${group.academicClass.toLowerCase()}-${group.slug}-${group.difficulty.toLowerCase()}-${String(index + 1).padStart(3, "0")}`;
    const unit = draft.unit ? ` ${draft.unit}` : "";
    const correct = format(draft.answer);

    if ((index + 1) % 5 === 0) {
      const numericAnswer = group.numericPrecision === undefined
        ? correct
        : draft.answer.toFixed(group.numericPrecision);
      const answerFormat = group.numericPrecision === undefined
        ? "4 s.f."
        : `${group.numericPrecision} d.p.`;
      const answerSpec = draft.unit ? `${draft.unit}; ${answerFormat}` : answerFormat;
      return {
        id,
        exam: group.exam,
        academicClass: group.academicClass,
        subject: "Physics",
        chapter: group.chapter,
        difficulty: group.difficulty,
        type: "NUMERIC",
        text: `${draft.prompt} [${answerSpec}]`,
        options: [],
        correctAnswer: numericAnswer,
        explanation: draft.explanation,
        marks: 4,
        negativeMarks: 0,
      };
    }

    const candidates = [
      draft.answer * 2,
      draft.answer / 2,
      draft.answer + Math.abs(draft.answer || 1),
      draft.answer - Math.abs(draft.answer || 1),
      0,
      draft.answer * 3,
      draft.answer + 1,
      draft.answer - 1,
    ];
    const answers = [correct];
    for (const candidate of candidates) {
      const option = format(candidate);
      if (!answers.includes(option)) answers.push(option);
      if (answers.length === 4) break;
    }
    let adjustment = 2;
    while (answers.length < 4) {
      const option = format(draft.answer + adjustment++);
      if (!answers.includes(option)) answers.push(option);
    }

    const correctIndex = (index * 3 + 1) % 4;
    const ordered = answers.filter((_, optionIndex) => optionIndex !== 0);
    ordered.splice(correctIndex, 0, answers[0]);
    const labels = ["A", "B", "C", "D"] as const;
    const options = ordered.map((value, optionIndex) => ({
      label: labels[optionIndex],
      text: `${value}${unit}`,
    }));

    return {
      id,
      exam: group.exam,
      academicClass: group.academicClass,
      subject: "Physics",
      chapter: group.chapter,
      difficulty: group.difficulty,
      type: "MCQ",
      text: draft.prompt,
      options,
      correctAnswer: labels[correctIndex],
      explanation: draft.explanation,
      marks: 4,
      negativeMarks: 1,
    };
  });
}

const mainClass11Units: Draft[] = [];
for (const [mass, volume] of [[2, 4], [3, 6], [5, 2], [7, 14], [9, 3]] as const) {
  const density = mass / volume;
  mainClass11Units.push({
    prompt: `A uniform sample has mass ${mass} kg and volume ${volume} m³. What is its density?`,
    answer: density,
    unit: "kg m⁻³",
    explanation: `Density is mass divided by volume: ρ = ${mass}/${volume} = ${format(density)} kg m⁻³.`,
  });
}
for (const [distance, time] of [[120, 10], [450, 15], [240, 8], [900, 30], [72, 6]] as const) {
  const speed = distance / time;
  mainClass11Units.push({
    prompt: `A particle travels ${distance} m in ${time} s. What is its average speed?`,
    answer: speed,
    unit: "m s⁻¹",
    explanation: `Average speed = total distance/time = ${distance}/${time} = ${format(speed)} m s⁻¹.`,
  });
}
for (const [value, factor, from, to] of [
  [36, 5 / 18, "km h⁻¹", "m s⁻¹"],
  [54, 5 / 18, "km h⁻¹", "m s⁻¹"],
  [20, 18 / 5, "m s⁻¹", "km h⁻¹"],
  [25, 18 / 5, "m s⁻¹", "km h⁻¹"],
  [90, 5 / 18, "km h⁻¹", "m s⁻¹"],
] as const) {
  const answer = value * factor;
  mainClass11Units.push({
    prompt: `Convert ${value} ${from} to ${to}.`,
    answer,
    unit: to,
    explanation: `Using 1 km h⁻¹ = 5/18 m s⁻¹, the converted value is ${value} × ${factor} = ${format(answer)} ${to}.`,
  });
}
for (const [length, breadth, height] of [[2, 3, 4], [5, 2, 3], [4, 4, 2], [6, 3, 2], [3, 5, 4]] as const) {
  const volume = length * breadth * height;
  mainClass11Units.push({
    prompt: `A rectangular block measures ${length} cm × ${breadth} cm × ${height} cm. What is its volume?`,
    answer: volume,
    unit: "cm³",
    explanation: `The volume is the product of the three dimensions: ${length} × ${breadth} × ${height} = ${volume} cm³.`,
  });
}
for (const [initial, final] of [[12, 12.6], [25, 24.5], [40, 41.2], [80, 78.4], [15, 15.3]] as const) {
  const percent = (Math.abs(final - initial) / initial) * 100;
  mainClass11Units.push({
    prompt: `A measured length changes from ${initial} cm to ${final} cm after calibration. What is the magnitude of the percentage correction relative to the original reading?`,
    answer: percent,
    unit: "%",
    explanation: `Percentage correction = |ΔL|/L × 100 = |${final} − ${initial}|/${initial} × 100 = ${format(percent)}%.`,
  });
}
for (const [reading, leastCount] of [[2.34, 0.01], [5.6, 0.1], [1.275, 0.005], [8.42, 0.02], [3.18, 0.01]] as const) {
  const divisions = reading / leastCount;
  mainClass11Units.push({
    prompt: `An instrument has least count ${leastCount} cm and registers a length of ${reading} cm. How many least-count intervals correspond to the reading?`,
    answer: divisions,
    unit: "intervals",
    explanation: `Number of least-count intervals = reading/least count = ${reading}/${leastCount} = ${format(divisions)}.`,
  });
}
for (const [a, b, power] of [[2, 3, 2], [4, 3, 2], [5, 2, 3], [3, 4, 2], [6, 2, 2]] as const) {
  const result = Math.pow(a, power) * b;
  mainClass11Units.push({
    prompt: `A derived quantity is calculated as Q = x${power === 2 ? "²" : "³"}y. If x = ${a} and y = ${b}, what is Q?`,
    answer: result,
    unit: "SI units",
    explanation: `Substitution gives Q = ${a}${power === 2 ? "²" : "³"} × ${b} = ${result}.`,
  });
}
for (const [xComponent, yComponent] of [[3, 4], [5, 12], [8, 15], [7, 24], [9, 12]] as const) {
  const magnitude = Math.sqrt(xComponent ** 2 + yComponent ** 2);
  mainClass11Units.push({
    prompt: `Two perpendicular measured components are ${xComponent} units and ${yComponent} units. What is the magnitude of the resultant?`,
    answer: magnitude,
    unit: "units",
    explanation: `For perpendicular components, R = √(x² + y²) = √(${xComponent}² + ${yComponent}²) = ${format(magnitude)} units.`,
  });
}
for (const [mass, acceleration] of [[2, 3], [4, 5], [6, 2], [7, 4], [9, 3]] as const) {
  const force = mass * acceleration;
  mainClass11Units.push({
    prompt: `A body of mass ${mass} kg has acceleration ${acceleration} m s⁻². What is the magnitude of the net force?`,
    answer: force,
    unit: "N",
    explanation: `Newton's second law gives F = ma = ${mass} × ${acceleration} = ${force} N.`,
  });
}
for (const [length, lengthError, width, widthError] of [
  [20, 0.1, 10, 0.2],
  [25, 0.5, 8, 0.08],
  [40, 0.4, 15, 0.3],
  [50, 1, 20, 0.2],
  [12, 0.12, 5, 0.05],
] as const) {
  const percentError = ((lengthError / length) + (widthError / width)) * 100;
  mainClass11Units.push({
    prompt: `The sides of a rectangle are measured as (${length} ± ${lengthError}) cm and (${width} ± ${widthError}) cm. What is the maximum percentage error in its area?`,
    answer: percentError,
    unit: "%",
    explanation: `For A = LW, the maximum fractional error is ΔA/A = ΔL/L + ΔW/W. Thus the percentage error is (${lengthError}/${length} + ${widthError}/${width}) × 100 = ${format(percentError)}%.`,
  });
}

const mainClass11UnitsModerate: Draft[] = [];
for (const [density, factor] of [[1.2, 1000], [2.7, 1000], [0.8, 1000], [7.8, 1000], [13.6, 1000]] as const) {
  mainClass11UnitsModerate.push({
    prompt: `A material's density is ${density} g cm⁻³. Express it in kg m⁻³.`,
    answer: density * factor,
    unit: "kg m⁻³",
    explanation: `Since 1 g cm⁻³ = 10³ kg m⁻³, multiply by 1000: ${density} × 1000 = ${format(density * factor)} kg m⁻³.`,
  });
}
for (const [diameter, error] of [[10, 0.1], [20, 0.2], [15, 0.15], [25, 0.1], [8, 0.08]] as const) {
  const percent = (3 * error * 100) / diameter;
  mainClass11UnitsModerate.push({
    prompt: `The diameter of a sphere is measured as (${diameter} ± ${error}) cm. What is the maximum percentage error in the calculated volume?`,
    answer: percent,
    unit: "%",
    explanation: `V ∝ d³, so ΔV/V = 3Δd/d. Therefore the percentage error is 3(${error}/${diameter})×100 = ${format(percent)}%.`,
  });
}
for (const [length, dl, width, dw] of [[12, 0.1, 8, 0.2], [20, 0.2, 5, 0.1], [16, 0.08, 10, 0.2], [25, 0.25, 12, 0.12], [30, 0.3, 6, 0.06]] as const) {
  const percent = (dl / length + dw / width) * 100;
  mainClass11UnitsModerate.push({
    prompt: `A rectangular plate has measured dimensions (${length} ± ${dl}) cm and (${width} ± ${dw}) cm. What is the maximum percentage uncertainty in its area?`,
    answer: percent,
    unit: "%",
    explanation: `For A = LW, the maximum relative uncertainty is ΔA/A = ΔL/L + ΔW/W. Substitution gives (${dl}/${length}+${dw}/${width})×100 = ${format(percent)}%.`,
  });
}
for (const [distance, time] of [[96, 4], [150, 5], [216, 6], [392, 7], [500, 10]] as const) {
  const speed = distance / time;
  mainClass11UnitsModerate.push({
    prompt: `Distance ${distance} m has error 1 m; time ${time} s has error 0.1 s. Find the maximum percentage error in average speed.`,
    answer: (1 / distance + 0.1 / time) * 100,
    unit: "%",
    explanation: `For v = s/t, maximum relative error is Δv/v = Δs/s + Δt/t = 1/${distance}+0.1/${time}; as a percentage this is ${format((1 / distance + 0.1 / time) * 100)}%. The speed ${speed} m s⁻¹ cancels from the fractional-error calculation.`,
  });
}
for (const [x, y, exponent] of [[2, 3, 2], [4, 2, 3], [5, 2, 2], [3, 4, 3], [6, 3, 2]] as const) {
  const result = Math.pow(x, exponent) * y;
  mainClass11UnitsModerate.push({
    prompt: `For Q = x${exponent === 2 ? "²" : "³"}y, x = ${x} ± 0.1 and y = ${y} ± 0.2. Using maximum-error propagation, find the maximum absolute error in Q.`,
    answer: result * (exponent * (0.1 / x) + 0.2 / y),
    unit: "Q-units",
    explanation: `Q = ${result}. Its maximum fractional error is ${exponent}Δx/x + Δy/y = ${exponent}(0.1/${x}) + 0.2/${y}; hence ΔQ = ${result} × that fraction = ${format(result * (exponent * (0.1 / x) + 0.2 / y))} Q-units.`,
  });
}
for (const [readings, total] of [[4, 10.02], [5, 25.05], [4, 8.04], [5, 50.1], [4, 12.08]] as const) {
  const meanError = total / readings;
  mainClass11UnitsModerate.push({
    prompt: `For ${readings} repeated measurements, the sum of absolute deviations from the mean is ${total} cm. What is the mean absolute error?`,
    answer: meanError,
    unit: "cm",
    explanation: `Mean absolute error = sum of absolute deviations / number of observations = ${total}/${readings} = ${format(meanError)} cm.`,
  });
}
for (const [value, significantFigures] of [[0.004568, 3], [12.786, 4], [985.49, 3], [0.09996, 2], [45670, 3]] as const) {
  const answer = Number(value.toPrecision(significantFigures));
  mainClass11UnitsModerate.push({
    prompt: `Round ${value} to ${significantFigures} significant figures and report the resulting numerical value.`,
    answer,
    unit: "",
    explanation: `Retain ${significantFigures} significant digits and round using the next digit. This gives ${format(answer)}.`,
  });
}
for (const [power, time] of [[100, 2], [240, 3], [480, 4], [750, 5], [1200, 6]] as const) {
  mainClass11UnitsModerate.push({
    prompt: `A device transfers ${power} J of energy uniformly in ${time} s. Express its power in kilowatts.`,
    answer: power / time / 1000,
    unit: "kW",
    explanation: `P = E/t = ${power}/${time} W = ${format(power / time)} W = ${format(power / time / 1000)} kW.`,
  });
}
for (const [value, exponent] of [[3.2, 6], [7.5, -4], [4.08, 8], [9.1, -7], [6.25, 5]] as const) {
  mainClass11UnitsModerate.push({
    prompt: `Write ${value} × 10${exponent < 0 ? `⁻${Math.abs(exponent)}` : `⁺${exponent}`} in ordinary decimal notation.`,
    answer: value * Math.pow(10, exponent),
    unit: "",
    explanation: `Moving the decimal point ${Math.abs(exponent)} places ${exponent < 0 ? "left" : "right"} gives ${format(value * Math.pow(10, exponent))}.`,
  });
}
for (const [readings, mean] of [
  [[8.12, 8.16, 8.14, 8.18], 8.15],
  [[12.4, 12.6, 12.5, 12.7], 12.55],
  [[5.21, 5.19, 5.23, 5.17], 5.2],
  [[16.1, 16.3, 16.2, 16.4], 16.25],
  [[9.02, 9.06, 9.04, 9.08], 9.05],
] as const) {
  mainClass11UnitsModerate.push({
    prompt: `Four repeated length measurements are ${readings.join(", ")} cm. What is their arithmetic mean?`,
    answer: mean,
    unit: "cm",
    explanation: `The arithmetic mean is the sum divided by four: (${readings.join("+")})/4 = ${format(mean)} cm.`,
  });
}

const mainClass11UnitsHard: Draft[] = [];
for (const [x, dx, y, dy, a, b] of [[12, 0.12, 5, 0.1, 2, 3], [20, 0.2, 8, 0.08, 3, 2], [16, 0.08, 4, 0.04, 2, 2], [25, 0.25, 10, 0.1, 3, 1], [30, 0.3, 6, 0.06, 2, 3]] as const) {
  const value = Math.pow(x, a) / Math.pow(y, b);
  const percentage = (a * dx / x + b * dy / y) * 100;
  mainClass11UnitsHard.push({
    prompt: `For Q = xᵃ/yᵇ, x = ${x} ± ${dx}, y = ${y} ± ${dy}, a = ${a}, and b = ${b}. Find the maximum percentage error in Q.`,
    answer: percentage,
    unit: "%",
    explanation: `For powers and quotients, ΔQ/Q = aΔx/x + bΔy/y. Thus the maximum percentage error is (${a}×${dx}/${x} + ${b}×${dy}/${y})×100 = ${format(percentage)}%. The nominal Q = ${format(value)} is not needed for its percentage error.`,
  });
}
for (const [diameter, error] of [[40, 0.2], [50, 0.5], [25, 0.1], [80, 0.4], [32, 0.16]] as const) {
  const percentage = 2 * error * 100 / diameter;
  mainClass11UnitsHard.push({
    prompt: `A wire has diameter ${diameter} ± ${error} mm. If R ∝ 1/d², find the maximum percentage uncertainty in R.`,
    answer: percentage,
    unit: "%",
    explanation: `Since R ∝ d⁻², the magnitude of the fractional uncertainty is 2Δd/d. Therefore it is 2(${error}/${diameter})×100 = ${format(percentage)}%.`,
  });
}
for (const [x, y, dx, dy] of [[8.24, 8.21, 0.01, 0.01], [15.62, 15.58, 0.02, 0.02], [4.86, 4.82, 0.01, 0.01], [21.35, 21.29, 0.02, 0.02], [9.73, 9.68, 0.01, 0.01]] as const) {
  const difference = x - y;
  const error = dx + dy;
  mainClass11UnitsHard.push({
    prompt: `Two independent readings are x = ${x} ± ${dx} cm and y = ${y} ± ${dy} cm. For z = x − y, find the maximum percentage error in z.`,
    answer: error * 100 / Math.abs(difference),
    unit: "%",
    explanation: `For subtraction, absolute errors add: Δz = Δx + Δy = ${error} cm. The measured difference is ${difference} cm, so percentage error = ${error}/${Math.abs(difference)}×100 = ${format(error * 100 / Math.abs(difference))}%.`,
  });
}
for (const [observed, zeroCorrection, leastCount] of [[5.46, -0.02, 0.01], [2.38, 0.03, 0.01], [7.25, -0.05, 0.05], [1.84, 0.04, 0.02], [9.36, -0.06, 0.02]] as const) {
  const corrected = observed + zeroCorrection;
  mainClass11UnitsHard.push({
    prompt: `A vernier instrument reads ${observed} cm. Its signed zero correction is ${zeroCorrection} cm and its least count is ${leastCount} cm. What is the corrected reading?`,
    answer: corrected,
    unit: "cm",
    explanation: `Corrected reading = observed reading + signed zero correction = ${observed} + (${zeroCorrection}) = ${format(corrected)} cm. The least count sets resolution but is not an extra correction.`,
  });
}
for (const [a, b, power, da, db] of [[4, 9, 2, 0.1, 0.3], [6, 8, 3, 0.2, 0.2], [5, 12, 2, 0.1, 0.4], [7, 10, 2, 0.14, 0.2], [3, 16, 4, 0.06, 0.4]] as const) {
  const value = Math.pow(a, power) * b;
  const fractional = power * da / a + db / b;
  mainClass11UnitsHard.push({
    prompt: `A quantity is Q = a${power === 2 ? "²" : power === 3 ? "³" : "⁴"}b, where a = ${a} ± ${da} and b = ${b} ± ${db}. Find the maximum absolute uncertainty ΔQ.`,
    answer: value * fractional,
    unit: "Q-units",
    explanation: `The nominal Q = ${value}. Its maximum fractional uncertainty is ${power}(${da}/${a}) + ${db}/${b} = ${format(fractional)}. Thus ΔQ = ${value}×${format(fractional)} = ${format(value * fractional)}.`,
  });
}
for (const [mass, dm, volume, dv] of [[10, 0.1, 5, 0.1], [18, 0.18, 6, 0.12], [24, 0.24, 8, 0.08], [15, 0.15, 3, 0.06], [32, 0.32, 4, 0.08]] as const) {
  const density = mass / volume;
  const relative = dm / mass + dv / volume;
  mainClass11UnitsHard.push({
    prompt: `A sample's mass and volume are m = ${mass} ± ${dm} g and V = ${volume} ± ${dv} cm³. Find the maximum absolute uncertainty in its density.`,
    answer: density * relative,
    unit: "g cm⁻³",
    explanation: `ρ = m/V = ${format(density)} g cm⁻³ and Δρ/ρ = Δm/m + ΔV/V = ${format(relative)}. Therefore Δρ = ${format(density)}×${format(relative)} = ${format(density * relative)} g cm⁻³.`,
  });
}
for (const [readings, mean] of [[5, 12.4], [4, 8.6], [5, 20.2], [4, 6.8], [5, 15.6]] as const) {
  const sum = readings * mean;
  mainClass11UnitsHard.push({
    prompt: `${readings} repeated measurements have arithmetic mean ${mean} mm. What is the sum of all measured values?`,
    answer: sum,
    unit: "mm",
    explanation: `Arithmetic mean = sum/number, so the sum is ${readings}×${mean} = ${format(sum)} mm.`,
  });
}
for (const [measured, uncertainty, denominator] of [[2.468, 0.012, 2], [5.384, 0.026, 2], [7.216, 0.018, 2], [9.642, 0.042, 2], [1.856, 0.014, 2]] as const) {
  const result = measured / denominator;
  const absolute = uncertainty / denominator;
  mainClass11UnitsHard.push({
    prompt: `Divide ${measured} ± ${uncertainty} cm by the exact factor ${denominator}. Find the nominal result.`,
    answer: result,
    unit: "cm",
    explanation: `Division by an exact constant scales the value and absolute uncertainty equally: ${measured}/${denominator} = ${format(result)} cm and ${uncertainty}/${denominator} = ${format(absolute)} cm.`,
  });
}
for (const [value, uncertainty, power] of [[2.50, 0.02, 3], [4.00, 0.04, 2], [1.20, 0.01, 4], [3.50, 0.07, 2], [5.00, 0.05, 3]] as const) {
  const percentage = power * uncertainty * 100 / value;
  mainClass11UnitsHard.push({
    prompt: `A measured quantity is x = ${value} ± ${uncertainty}. A derived quantity is Q = x${power === 2 ? "²" : power === 3 ? "³" : "⁴"}. What is the maximum percentage uncertainty in Q?`,
    answer: percentage,
    unit: "%",
    explanation: `For Q = xⁿ, ΔQ/Q = nΔx/x. Thus the percentage uncertainty is ${power}×${uncertainty}/${value}×100 = ${format(percentage)}%.`,
  });
}
for (const [lengthError, periodError] of [[0.5, 0.1], [1, 0.2], [0.2, 0.05], [0.8, 0.15], [1.5, 0.25]] as const) {
  const percentage = lengthError + 2 * periodError;
  mainClass11UnitsHard.push({
    prompt: `For g = 4π²L/T², length and period errors are ${lengthError}% and ${periodError}%. Find the maximum percentage error in g.`,
    answer: percentage,
    unit: "%",
    explanation: `For g ∝ L T⁻², maximum percentage errors add with the magnitude of the exponent: Δg/g = ΔL/L + 2ΔT/T = ${lengthError}+2×${periodError} = ${format(percentage)}%.`,
  });
}

const advancedClass11Kinematics: Draft[] = [];
for (const [u, a, t] of [[2, 3, 4], [5, 2, 6], [4, 4, 3], [7, 1, 5], [3, 5, 2]] as const) {
  const v = u + a * t;
  advancedClass11Kinematics.push({
    prompt: `A particle starts with velocity ${u} m s⁻¹ and has constant acceleration ${a} m s⁻² for ${t} s. Find its velocity at the end.`,
    answer: v,
    unit: "m s⁻¹",
    explanation: `Using v = u + at, v = ${u} + ${a}(${t}) = ${v} m s⁻¹.`,
  });
}
for (const [u, a, t] of [[0, 2, 5], [3, 2, 4], [4, 3, 2], [6, 1, 6], [2, 4, 3]] as const) {
  const displacement = u * t + 0.5 * a * t * t;
  advancedClass11Kinematics.push({
    prompt: `A body moves in a straight line with initial velocity ${u} m s⁻¹ and constant acceleration ${a} m s⁻². How far does it travel in the first ${t} s?`,
    answer: displacement,
    unit: "m",
    explanation: `s = ut + ½at² = ${u}(${t}) + ½(${a})(${t})² = ${format(displacement)} m.`,
  });
}
for (const [u, v, distance] of [[2, 10, 24], [4, 16, 40], [3, 15, 36], [5, 13, 36], [6, 18, 48]] as const) {
  const acceleration = (v * v - u * u) / (2 * distance);
  advancedClass11Kinematics.push({
    prompt: `A particle's speed increases from ${u} m s⁻¹ to ${v} m s⁻¹ over ${distance} m under constant acceleration. Find the acceleration.`,
    answer: acceleration,
    unit: "m s⁻²",
    explanation: `From v² − u² = 2as, a = (${v}² − ${u}²)/(2 × ${distance}) = ${format(acceleration)} m s⁻².`,
  });
}
for (const [speed, time] of [[12, 3], [20, 4], [18, 6], [15, 5], [24, 8]] as const) {
  const distance = speed * time;
  advancedClass11Kinematics.push({
    prompt: `A car moving at ${speed} m s⁻¹ brakes uniformly to rest in ${time} s. What braking distance does it cover?`,
    answer: distance / 2,
    unit: "m",
    explanation: `With uniform deceleration, average speed = (u + v)/2 = ${speed}/2. Distance = average speed × time = ${format(distance / 2)} m.`,
  });
}
for (const [speed, angleDegrees] of [[20, 30], [20, 60], [28, 45], [40, 30], [40, 60]] as const) {
  const time = (2 * speed * Math.sin((angleDegrees * Math.PI) / 180)) / 10;
  advancedClass11Kinematics.push({
    prompt: `A projectile is launched at ${speed} m s⁻¹ at ${angleDegrees}° to the horizontal and lands at launch height. Take g = 10 m s⁻². What is its time of flight?`,
    answer: time,
    unit: "s",
    explanation: `T = 2u sinθ/g = 2(${speed})sin(${angleDegrees}°)/10 = ${format(time)} s.`,
  });
}
for (const [speed, angleDegrees] of [[20, 30], [20, 60], [30, 45], [40, 30], [40, 60]] as const) {
  const range = (speed * speed * Math.sin((2 * angleDegrees * Math.PI) / 180)) / 10;
  advancedClass11Kinematics.push({
    prompt: `A projectile is fired at ${speed} m s⁻¹ at ${angleDegrees}° above level ground. With g = 10 m s⁻², find its horizontal range.`,
    answer: range,
    unit: "m",
    explanation: `R = u²sin(2θ)/g = ${speed}²sin(${2 * angleDegrees}°)/10 = ${format(range)} m.`,
  });
}
for (const [v0, a, t] of [[4, 3, 5], [6, 2, 4], [5, 4, 3], [8, 1, 6], [3, 3, 4]] as const) {
  const displacement = v0 * t + 0.5 * a * t * t;
  advancedClass11Kinematics.push({
    prompt: `The velocity of a particle is v(t) = ${v0} + ${a}t (SI units). What displacement occurs from t = 0 to t = ${t} s?`,
    answer: displacement,
    unit: "m",
    explanation: `Displacement is ∫₀ᵗv dt = ${v0}t + ½(${a})t². At t = ${t} s this is ${format(displacement)} m.`,
  });
}
for (const [relativeSpeed, separation] of [[3, 30], [5, 45], [4, 36], [6, 54], [8, 40]] as const) {
  advancedClass11Kinematics.push({
    prompt: `Two cyclists move directly toward one another with relative speed ${relativeSpeed} m s⁻¹ and are initially ${separation} m apart. How long until they meet?`,
    answer: separation / relativeSpeed,
    unit: "s",
    explanation: `Closing time = separation/relative speed = ${separation}/${relativeSpeed} = ${format(separation / relativeSpeed)} s.`,
  });
}
for (const [height, g] of [[45, 10], [80, 10], [125, 10], [180, 10], [320, 10]] as const) {
  const time = Math.sqrt((2 * height) / g);
  advancedClass11Kinematics.push({
    prompt: `A stone is released from rest from a height of ${height} m. Neglect air resistance and use g = ${g} m s⁻². How long does it take to reach the ground?`,
    answer: time,
    unit: "s",
    explanation: `For free fall, h = ½gt², so t = √(2h/g) = √(2 × ${height}/${g}) = ${format(time)} s.`,
  });
}
for (const [vx, vy] of [[6, 8], [5, 12], [8, 15], [7, 24], [9, 40]] as const) {
  const speed = Math.sqrt(vx * vx + vy * vy);
  advancedClass11Kinematics.push({
    prompt: `At an instant a particle's perpendicular velocity components are ${vx} m s⁻¹ east and ${vy} m s⁻¹ north. Find its speed.`,
    answer: speed,
    unit: "m s⁻¹",
    explanation: `The components are perpendicular, so speed = √(${vx}² + ${vy}²) = ${format(speed)} m s⁻¹.`,
  });
}

const advancedClass11KinematicsBasic: Draft[] = [];
for (const [distance, time] of [[180, 30], [240, 40], [300, 50], [420, 60], [360, 60]] as const) {
  advancedClass11KinematicsBasic.push({
    prompt: `A delivery van covers ${distance} m in ${time} s at constant speed. Find the speed.`,
    answer: distance / time,
    unit: "m s⁻¹",
    explanation: `At constant speed, v = s/t = ${distance}/${time} = ${format(distance / time)} m s⁻¹.`,
  });
}
for (const [speed, time] of [[3, 8], [4, 9], [5, 7], [6, 8], [7, 10]] as const) {
  advancedClass11KinematicsBasic.push({
    prompt: `A runner maintains a constant velocity of ${speed} m s⁻¹ for ${time} s. What is the displacement?`,
    answer: speed * time,
    unit: "m",
    explanation: `For constant velocity, displacement = vt = ${speed}×${time} = ${speed * time} m.`,
  });
}
for (const [initial, acceleration, time] of [[1, 2, 4], [2, 3, 5], [4, 2, 6], [3, 4, 3], [5, 1, 8]] as const) {
  advancedClass11KinematicsBasic.push({
    prompt: `A cart moving at ${initial} m s⁻¹ accelerates uniformly at ${acceleration} m s⁻² for ${time} s. Find its final velocity.`,
    answer: initial + acceleration * time,
    unit: "m s⁻¹",
    explanation: `v = u + at = ${initial} + ${acceleration}×${time} = ${initial + acceleration * time} m s⁻¹.`,
  });
}
for (const [initial, acceleration, time] of [[0, 2, 4], [1, 2, 5], [2, 3, 4], [3, 2, 6], [4, 1, 8]] as const) {
  const displacement = initial * time + acceleration * time * time / 2;
  advancedClass11KinematicsBasic.push({
    prompt: `A train starts a ${time} s interval with velocity ${initial} m s⁻¹ and constant acceleration ${acceleration} m s⁻². Find its displacement during the interval.`,
    answer: displacement,
    unit: "m",
    explanation: `s = ut + ½at² = ${initial}×${time} + ½×${acceleration}×${time}² = ${format(displacement)} m.`,
  });
}
for (const [initial, final, time] of [[20, 0, 4], [25, 5, 5], [18, 6, 3], [30, 10, 4], [16, 4, 2]] as const) {
  advancedClass11KinematicsBasic.push({
    prompt: `A scooter's velocity changes uniformly from ${initial} m s⁻¹ to ${final} m s⁻¹ in ${time} s. What is its acceleration?`,
    answer: (final - initial) / time,
    unit: "m s⁻²",
    explanation: `a = (v−u)/t = (${final}−${initial})/${time} = ${format((final - initial) / time)} m s⁻².`,
  });
}
for (const [height, gravity] of [[20, 10], [45, 10], [80, 10], [125, 10], [180, 10]] as const) {
  advancedClass11KinematicsBasic.push({
    prompt: `A pebble is released from rest ${height} m above the ground. Neglect air resistance and take g = ${gravity} m s⁻². How long is it in free fall?`,
    answer: Math.sqrt(2 * height / gravity),
    unit: "s",
    explanation: `From h = ½gt², t = √(2h/g) = √(2×${height}/${gravity}) = ${format(Math.sqrt(2 * height / gravity))} s.`,
  });
}
for (const [speed, angle] of [[10, 30], [20, 30], [20, 60], [30, 30], [40, 60]] as const) {
  advancedClass11KinematicsBasic.push({
    prompt: `A ball is projected at ${speed} m s⁻¹ at ${angle}° above the horizontal. Take g = 10 m s⁻². Find the initial vertical component of velocity.`,
    answer: speed * Math.sin(angle * Math.PI / 180),
    unit: "m s⁻¹",
    explanation: `The vertical component is uᵧ = u sinθ = ${speed} sin(${angle}°) = ${format(speed * Math.sin(angle * Math.PI / 180))} m s⁻¹.`,
  });
}
for (const [speed, angle] of [[10, 30], [20, 45], [20, 60], [30, 45], [40, 30]] as const) {
  advancedClass11KinematicsBasic.push({
    prompt: `A projectile is launched from level ground at ${speed} m s⁻¹ and ${angle}° to the horizontal. With g = 10 m s⁻², determine its horizontal range.`,
    answer: speed ** 2 * Math.sin(2 * angle * Math.PI / 180) / 10,
    unit: "m",
    explanation: `For equal launch and landing heights, R = u²sin(2θ)/g = ${speed}²sin(${2 * angle}°)/10 = ${format(speed ** 2 * Math.sin(2 * angle * Math.PI / 180) / 10)} m.`,
  });
}
for (const [v1, v2, gap] of [[12, 8, 80], [15, 9, 90], [18, 10, 120], [20, 14, 72], [25, 17, 96]] as const) {
  advancedClass11KinematicsBasic.push({
    prompt: `Two cyclists travel in the same direction at ${v1} m s⁻¹ and ${v2} m s⁻¹. If the faster cyclist is ${gap} m behind the slower one, how long until it catches up?`,
    answer: gap / (v1 - v2),
    unit: "s",
    explanation: `Relative speed is ${v1}−${v2} = ${v1 - v2} m s⁻¹. Catch-up time = gap/relative speed = ${gap}/${v1 - v2} = ${format(gap / (v1 - v2))} s.`,
  });
}
for (const [vx, vy] of [[3, 4], [5, 12], [8, 15], [7, 24], [9, 12]] as const) {
  advancedClass11KinematicsBasic.push({
    prompt: `A swimmer's velocity components relative to the bank are ${vx} m s⁻¹ east and ${vy} m s⁻¹ north. Find the speed.`,
    answer: Math.sqrt(vx ** 2 + vy ** 2),
    unit: "m s⁻¹",
    explanation: `The components are perpendicular, so speed = √(${vx}²+${vy}²) = ${format(Math.sqrt(vx ** 2 + vy ** 2))} m s⁻¹.`,
  });
}

const advancedClass11KinematicsHard: Draft[] = [];
for (const [a, b, time] of [[2, 2, 4], [3, 1, 5], [4, 2, 3], [1, 3, 4], [2, 4, 2]] as const) {
  const velocity = a * time + 0.5 * b * time ** 2;
  advancedClass11KinematicsHard.push({
    prompt: `A particle starts from rest with acceleration a(t) = ${a} + ${b}t in SI units. Find its velocity at t = ${time} s.`,
    answer: velocity,
    unit: "m s⁻¹",
    explanation: `v = ∫₀ᵗa(t)dt = at + ½bt². At t=${time} s, v = ${a}×${time} + ½×${b}×${time}² = ${format(velocity)} m s⁻¹.`,
  });
}
for (const [gap, acceleration] of [[36, 2], [64, 2], [100, 2], [144, 2], [196, 2]] as const) {
  const time = (4 + Math.sqrt(16 + 2 * acceleration * gap)) / acceleration;
  advancedClass11KinematicsHard.push({
    prompt: `Car A starts from rest at x=0 with acceleration ${acceleration} m s⁻². Car B is ${gap} m ahead and moves in the same direction at constant 4 m s⁻¹. At what positive time does A first catch B?`,
    answer: time,
    unit: "s",
    explanation: `Set x_A = ½at² and x_B = ${gap}+4t. Solving ½(${acceleration})t²−4t−${gap}=0 gives the positive root t = (4+√(16+2×${acceleration}×${gap}))/${acceleration} = ${format(time)} s.`,
  });
}
for (const [height, verticalSpeed] of [[45, 0], [80, 0], [125, 0], [180, 0], [320, 0]] as const) {
  const time = Math.sqrt(2 * height / 10);
  advancedClass11KinematicsHard.push({
    prompt: `A ball is thrown horizontally from a ${height} m high cliff with horizontal speed ${20 + height / 10} m s⁻¹. Take g=10 m s⁻². How long until it hits the ground?`,
    answer: time,
    unit: "s",
    explanation: `Horizontal velocity does not affect fall time. Vertical motion has initial vertical speed ${verticalSpeed} and height ${height}, so t=√(2h/g)=√(2×${height}/10)=${format(time)} s.`,
  });
}
for (const [speed, time, drift] of [[6, 4, 8], [5, 6, 12], [8, 3, 6], [10, 5, 10], [4, 8, 16]] as const) {
  advancedClass11KinematicsHard.push({
    prompt: `A boat is aimed perpendicular to a river bank. It crosses in ${time} s and lands ${drift} m downstream. What is the river's speed?`,
    answer: drift / time,
    unit: "m s⁻¹",
    explanation: `The downstream drift is caused by the river flow: v_river = drift/time = ${drift}/${time} = ${format(drift / time)} m s⁻¹.`,
  });
}
for (const [groundSpeed, rainSpeed] of [[10, 5], [12, 5], [15, 9], [20, 12], [25, 15]] as const) {
  advancedClass11KinematicsHard.push({
    prompt: `Rain falls vertically at ${rainSpeed} m s⁻¹ relative to the ground. A cyclist moves horizontally at ${groundSpeed} m s⁻¹. What is the magnitude of rain velocity relative to the cyclist?`,
    answer: Math.sqrt(groundSpeed ** 2 + rainSpeed ** 2),
    unit: "m s⁻¹",
    explanation: `Relative velocity has perpendicular components ${groundSpeed} m s⁻¹ horizontally and ${rainSpeed} m s⁻¹ vertically. Its magnitude is √(${groundSpeed}²+${rainSpeed}²) = ${format(Math.sqrt(groundSpeed ** 2 + rainSpeed ** 2))} m s⁻¹.`,
  });
}
for (const [u, a, distance] of [[30, 2, 100], [40, 2, 180], [50, 2, 300], [60, 2, 400], [70, 2, 600]] as const) {
  const finalSpeed = Math.sqrt(u ** 2 + 2 * a * distance);
  advancedClass11KinematicsHard.push({
    prompt: `A vehicle moving at ${u} m s⁻¹ accelerates at ${a} m s⁻² over ${distance} m. Find its final speed without first finding the travel time.`,
    answer: finalSpeed,
    unit: "m s⁻¹",
    explanation: `Eliminate time using v²−u²=2as: v=√(${u}²+2×${a}×${distance}) = ${format(finalSpeed)} m s⁻¹.`,
  });
}
for (const [initial, final, duration] of [[4, 10, 6], [6, 18, 4], [8, 20, 3], [3, 15, 6], [5, 17, 4]] as const) {
  const displacement = (initial + final) * duration / 2;
  advancedClass11KinematicsHard.push({
    prompt: `A particle's velocity increases uniformly from ${initial} m s⁻¹ to ${final} m s⁻¹ during a ${duration} s interval. Find the area under its velocity-time graph over this interval.`,
    answer: displacement,
    unit: "m",
    explanation: `The v–t graph is a trapezoid, so displacement = ((u+v)/2)t = ((${initial}+${final})/2)×${duration} = ${format(displacement)} m.`,
  });
}
for (const [slow, fast, totalTime] of [[4, 8, 6], [5, 10, 6], [6, 12, 9], [8, 16, 6], [10, 20, 9]] as const) {
  const distancePerTimePair = (slow + fast) / 2;
  advancedClass11KinematicsHard.push({
    prompt: `A vehicle travels for equal time intervals at speeds ${slow} m s⁻¹ and ${fast} m s⁻¹. What is its average speed over the combined ${totalTime} s journey?`,
    answer: distancePerTimePair,
    unit: "m s⁻¹",
    explanation: `Equal time intervals make the average speed the arithmetic mean: (v₁+v₂)/2 = (${slow}+${fast})/2 = ${format(distancePerTimePair)} m s⁻¹.`,
  });
}
for (const [initial, acceleration, time] of [[20, -2, 5], [30, -3, 6], [24, -2, 8], [18, -3, 4], [40, -4, 7]] as const) {
  const displacement = initial * time + acceleration * time ** 2 / 2;
  advancedClass11KinematicsHard.push({
    prompt: `A particle has initial velocity ${initial} m s⁻¹ and constant acceleration ${acceleration} m s⁻². Find its signed displacement during the next ${time} s.`,
    answer: displacement,
    unit: "m",
    explanation: `Signed displacement s=ut+½at² = ${initial}×${time}+½×(${acceleration})×${time}² = ${format(displacement)} m. The sign reflects the chosen positive direction.`,
  });
}
for (const [speed, angle] of [[20, 30], [20, 60], [30, 30], [40, 45], [50, 30]] as const) {
  const flight = (2 * speed * Math.sin(angle * Math.PI / 180)) / 10;
  advancedClass11KinematicsHard.push({
    prompt: `A projectile is launched at ${speed} m s⁻¹, ${angle}° to horizontal, returning to launch level. With g=10 m s⁻², find when vertical velocity first reaches zero.`,
    answer: flight / 2,
    unit: "s",
    explanation: `At the highest point vertical velocity is zero after t = u sinθ/g = ${speed}sin(${angle}°)/10 = ${format(flight / 2)} s.`,
  });
}

const mainClass12Current: Draft[] = [];
for (const [r1, r2, voltage] of [[2, 4, 12], [3, 6, 18], [4, 8, 24], [5, 10, 30], [6, 12, 36]] as const) {
  const current = voltage / (r1 + r2);
  mainClass12Current.push({
    prompt: `Resistors ${r1} Ω and ${r2} Ω are connected in series across an ideal ${voltage} V source. Find the circuit current.`,
    answer: current,
    unit: "A",
    explanation: `Series resistance R = ${r1} + ${r2} = ${r1 + r2} Ω. Thus I = V/R = ${voltage}/${r1 + r2} = ${format(current)} A.`,
  });
}
for (const [r1, r2, voltage] of [[6, 3, 12], [8, 4, 16], [10, 5, 20], [12, 6, 24], [15, 5, 20]] as const) {
  const resistance = (r1 * r2) / (r1 + r2);
  const current = voltage / resistance;
  mainClass12Current.push({
    prompt: `Resistors ${r1} Ω and ${r2} Ω are in parallel across an ideal ${voltage} V source. What is the total current supplied?`,
    answer: current,
    unit: "A",
    explanation: `Rₚ = ${r1}×${r2}/(${r1}+${r2}) = ${format(resistance)} Ω. Total current = V/Rₚ = ${format(current)} A.`,
  });
}
for (const [resistivity, length, area] of [[2, 4, 2], [3, 6, 3], [5, 8, 4], [4, 9, 3], [6, 10, 5]] as const) {
  const resistance = (resistivity * length) / area;
  mainClass12Current.push({
    prompt: `A uniform wire has resistivity ${resistivity} Ω m, length ${length} m, and cross-sectional area ${area} m². Find its resistance.`,
    answer: resistance,
    unit: "Ω",
    explanation: `R = ρL/A = ${resistivity}×${length}/${area} = ${format(resistance)} Ω.`,
  });
}
for (const [current, resistance] of [[2, 3], [3, 4], [4, 5], [5, 2], [6, 3]] as const) {
  const power = current * current * resistance;
  mainClass12Current.push({
    prompt: `A resistor of ${resistance} Ω carries a steady current of ${current} A. How much power is dissipated?`,
    answer: power,
    unit: "W",
    explanation: `Joule heating power P = I²R = ${current}² × ${resistance} = ${power} W.`,
  });
}
for (const [emf, internal, load] of [[12, 1, 5], [18, 2, 7], [10, 1, 4], [24, 2, 10], [15, 3, 7]] as const) {
  const current = emf / (internal + load);
  const terminal = current * load;
  mainClass12Current.push({
    prompt: `A cell of emf ${emf} V and internal resistance ${internal} Ω is connected to a ${load} Ω load. Find its terminal voltage.`,
    answer: terminal,
    unit: "V",
    explanation: `I = ε/(R+r) = ${emf}/(${load}+${internal}) = ${format(current)} A. Terminal voltage V = IR = ${format(current)}×${load} = ${format(terminal)} V.`,
  });
}
for (const [current, time] of [[2, 5], [4, 6], [2, 10], [6, 5], [3, 4]] as const) {
  const charge = current * time;
  mainClass12Current.push({
    prompt: `A steady current of ${current} A flows through a conductor for ${time} s. How much charge passes a cross-section?`,
    answer: charge,
    unit: "C",
    explanation: `Charge Q = It = ${current}×${time} = ${charge} C.`,
  });
}
for (const [voltage, resistance] of [[12, 6], [15, 5], [24, 8], [18, 9], [20, 4]] as const) {
  const current = voltage / resistance;
  mainClass12Current.push({
    prompt: `An ohmic element has resistance ${resistance} Ω at its operating temperature. What current flows when ${voltage} V is applied?`,
    answer: current,
    unit: "A",
    explanation: `Ohm's law gives I = V/R = ${voltage}/${resistance} = ${format(current)} A.`,
  });
}
for (const [series1, series2, parallel, voltage] of [
  [2, 4, 3, 12],
  [3, 5, 4, 20],
  [4, 8, 6, 18],
  [5, 7, 6, 24],
  [6, 9, 10, 30],
] as const) {
  const equivalent = ((series1 + series2) * parallel) / (series1 + series2 + parallel);
  const current = voltage / equivalent;
  mainClass12Current.push({
    prompt: `A ${series1} Ω and ${series2} Ω resistor are in series; that branch is in parallel with a ${parallel} Ω resistor across ${voltage} V. Find the source current.`,
    answer: current,
    unit: "A",
    explanation: `The series branch is ${series1 + series2} Ω, so R_eq = (${series1 + series2}×${parallel})/(${series1 + series2}+${parallel}) = ${format(equivalent)} Ω. Thus I = V/R_eq = ${format(current)} A.`,
  });
}
for (const [e1, r1, e2, r2, load] of [
  [12, 2, 6, 3, 6],
  [18, 3, 9, 2, 9],
  [10, 2, 4, 2, 4],
  [24, 4, 12, 3, 12],
  [15, 3, 9, 2, 6],
] as const) {
  const terminal = (e1 / r1 + e2 / r2) / (1 / r1 + 1 / r2 + 1 / load);
  const current = terminal / load;
  mainClass12Current.push({
    prompt: `Two cells with emfs ${e1} V and ${e2} V and internal resistances ${r1} Ω and ${r2} Ω are connected in parallel with the same polarity across a ${load} Ω load. Find the load current.`,
    answer: current,
    unit: "A",
    explanation: `Kirchhoff's current law at the common terminal gives V = (ε₁/r₁ + ε₂/r₂)/(1/r₁ + 1/r₂ + 1/R) = ${format(terminal)} V. The load current is V/R = ${format(current)} A.`,
  });
}
for (const [p1, q1, p2] of [
  [2, 4, 3],
  [3, 6, 5],
  [4, 8, 2],
  [5, 10, 3],
  [6, 9, 4],
] as const) {
  const x = (q1 * p2) / p1;
  mainClass12Current.push({
    prompt: `In a balanced Wheatstone bridge, the arm ratios satisfy P/Q = R/S. If P = ${p1} Ω, Q = ${q1} Ω, R = ${p2} Ω, and S = x Ω, find x.`,
    answer: x,
    unit: "Ω",
    explanation: `Balance requires P/Q = R/S, so S = QR/P = ${q1}×${p2}/${p1} = ${format(x)} Ω.`,
  });
}

const mainClass12CurrentBasic: Draft[] = [];
for (const [voltage, resistance] of [[6, 2], [12, 3], [15, 5], [18, 6], [24, 8]] as const) {
  mainClass12CurrentBasic.push({
    prompt: `A resistor of ${resistance} Ω is connected directly across an ideal ${voltage} V source. Find the current.`,
    answer: voltage / resistance,
    unit: "A",
    explanation: `Ohm's law gives I = V/R = ${voltage}/${resistance} = ${format(voltage / resistance)} A.`,
  });
}
for (const [r1, r2, voltage] of [[2, 5, 14], [3, 7, 20], [4, 8, 24], [5, 9, 28], [6, 10, 32]] as const) {
  const current = voltage / (r1 + r2);
  mainClass12CurrentBasic.push({
    prompt: `${r1} Ω and ${r2} Ω resistors are in series across ${voltage} V. What current passes through each resistor?`,
    answer: current,
    unit: "A",
    explanation: `The series resistance is ${r1}+${r2} = ${r1 + r2} Ω, so the common current is ${voltage}/${r1 + r2} = ${format(current)} A.`,
  });
}
for (const [r1, r2, voltage] of [[4, 12, 12], [6, 3, 18], [8, 4, 16], [10, 5, 20], [12, 6, 24]] as const) {
  const equivalent = r1 * r2 / (r1 + r2);
  mainClass12CurrentBasic.push({
    prompt: `Two resistors, ${r1} Ω and ${r2} Ω, are connected in parallel to a ${voltage} V ideal source. Find their equivalent resistance.`,
    answer: equivalent,
    unit: "Ω",
    explanation: `For two parallel resistors, R_eq = R₁R₂/(R₁+R₂) = ${r1}×${r2}/(${r1}+${r2}) = ${format(equivalent)} Ω.`,
  });
}
for (const [voltage, current] of [[6, 2], [9, 3], [12, 4], [15, 2], [20, 3]] as const) {
  mainClass12CurrentBasic.push({
    prompt: `An appliance operates at ${voltage} V and draws ${current} A. Find its electrical power.`,
    answer: voltage * current,
    unit: "W",
    explanation: `P = VI = ${voltage}×${current} = ${voltage * current} W.`,
  });
}
for (const [power, time] of [[60, 10], [100, 30], [40, 15], [75, 20], [120, 25]] as const) {
  mainClass12CurrentBasic.push({
    prompt: `A ${power} W lamp operates for ${time} s. How much electrical energy does it use?`,
    answer: power * time,
    unit: "J",
    explanation: `Electrical energy E = Pt = ${power}×${time} = ${power * time} J.`,
  });
}
for (const [current, time] of [[1, 15], [2, 20], [3, 12], [4, 10], [5, 8]] as const) {
  mainClass12CurrentBasic.push({
    prompt: `A steady current of ${current} A flows for ${time} s. Find the charge transported.`,
    answer: current * time,
    unit: "C",
    explanation: `Q = It = ${current}×${time} = ${current * time} C.`,
  });
}
for (const [rho, length, area] of [[2, 3, 2], [4, 5, 2], [3, 8, 4], [5, 6, 3], [6, 10, 5]] as const) {
  mainClass12CurrentBasic.push({
    prompt: `A wire has resistivity ${rho} Ω m, length ${length} m, and cross-sectional area ${area} m². What is its resistance?`,
    answer: rho * length / area,
    unit: "Ω",
    explanation: `R = ρL/A = ${rho}×${length}/${area} = ${format(rho * length / area)} Ω.`,
  });
}
for (const [current, r1, r2] of [[2, 3, 5], [3, 4, 6], [4, 2, 7], [5, 3, 9], [6, 5, 7]] as const) {
  mainClass12CurrentBasic.push({
    prompt: `A series pair of ${r1} Ω and ${r2} Ω resistors carries ${current} A. Find the potential difference across the ${r2} Ω resistor.`,
    answer: current * r2,
    unit: "V",
    explanation: `The same series current passes through each resistor. By V = IR, the requested drop is ${current}×${r2} = ${current * r2} V.`,
  });
}
for (const [initial, factor] of [[2, 2], [3, 3], [4, 4], [5, 5], [6, 6]] as const) {
  mainClass12CurrentBasic.push({
    prompt: `A uniform wire has resistance ${initial} Ω. It is cut into ${factor} equal pieces and the pieces are connected in parallel. Find the new equivalent resistance.`,
    answer: initial / (factor * factor),
    unit: "Ω",
    explanation: `Each piece has resistance R/${factor}; ${factor} equal pieces in parallel have equivalent (R/${factor})/${factor} = R/${factor}² = ${initial}/${factor ** 2} = ${format(initial / factor ** 2)} Ω.`,
  });
}
for (const [emf, internal, external] of [[9, 1, 8], [12, 2, 10], [15, 3, 12], [18, 2, 16], [20, 4, 16]] as const) {
  const terminal = emf * external / (external + internal);
  mainClass12CurrentBasic.push({
    prompt: `A cell of emf ${emf} V and internal resistance ${internal} Ω supplies a ${external} Ω resistor. Find the terminal voltage.`,
    answer: terminal,
    unit: "V",
    explanation: `I = ε/(R+r) = ${emf}/(${external}+${internal}) A. Thus terminal voltage V = IR = εR/(R+r) = ${format(terminal)} V.`,
  });
}

const mainClass12CurrentHard: Draft[] = [];
for (const [initialResistance, stretchFactor] of [[2, 2], [3, 3], [4, 4], [5, 5], [6, 2]] as const) {
  const finalResistance = initialResistance * stretchFactor ** 2;
  mainClass12CurrentHard.push({
    prompt: `A uniform wire has resistance ${initialResistance} Ω. It is stretched uniformly until its length is ${stretchFactor} times the original, with volume and resistivity unchanged. Find its new resistance.`,
    answer: finalResistance,
    unit: "Ω",
    explanation: `Constant volume gives A' = A/${stretchFactor}. Therefore R' = ρ(${stretchFactor}L)/(A/${stretchFactor}) = ${stretchFactor}²R = ${stretchFactor}²×${initialResistance} = ${finalResistance} Ω.`,
  });
}
for (const [emf, internal, load] of [[12, 2, 4], [15, 3, 6], [18, 2, 7], [20, 4, 8], [24, 3, 9]] as const) {
  const current = emf / (internal + load);
  const loadPower = current ** 2 * load;
  mainClass12CurrentHard.push({
    prompt: `A source of emf ${emf} V and internal resistance ${internal} Ω drives a load ${load} Ω. Find the power dissipated in the load.`,
    answer: loadPower,
    unit: "W",
    explanation: `I = ε/(R+r) = ${emf}/(${load}+${internal}) = ${format(current)} A. Load power P = I²R = (${format(current)})²×${load} = ${format(loadPower)} W.`,
  });
}
for (const [emf, current1, load1, current2, load2] of [[12, 2, 4, 1.5, 6], [18, 3, 4, 2.25, 6], [20, 4, 3, 2, 8], [24, 3, 6, 2, 10], [15, 2.5, 4, 1.875, 6]] as const) {
  const internal = (emf / current1 - load1 + emf / current2 - load2) / 2;
  mainClass12CurrentHard.push({
    prompt: `The same cell gives currents ${current1} A and ${current2} A when connected separately to loads ${load1} Ω and ${load2} Ω. If its emf is ${emf} V, find its internal resistance.`,
    answer: internal,
    unit: "Ω",
    explanation: `For each load, ε/I = R+r. Hence r = [(${emf}/${current1}−${load1})+(${emf}/${current2}−${load2})]/2 = ${format(internal)} Ω; averaging the two consistent estimates reduces arithmetic noise.`,
  });
}
for (const [knownResistance, length] of [[2, 60], [3, 75], [4, 80], [5, 90], [6, 84]] as const) {
  mainClass12CurrentHard.push({
    prompt: `A meter bridge balances ${length} cm from the left end. A ${knownResistance} Ω resistor is in the left gap; find the resistance in the right gap.`,
    answer: knownResistance * (100 - length) / length,
    unit: "Ω",
    explanation: `At balance, R/X = l/(100−l), so X = R(100−l)/l = ${knownResistance}×(100−${length})/${length} = ${format(knownResistance * (100 - length) / length)} Ω.`,
  });
}
for (const [length1, length2, emf2] of [[40, 60, 3], [50, 75, 6], [30, 90, 4], [45, 60, 5], [60, 80, 9]] as const) {
  mainClass12CurrentHard.push({
    prompt: `In a potentiometer, cells with emfs E₁ and ${emf2} V balance at wire lengths ${length1} cm and ${length2} cm respectively. Find E₁.`,
    answer: emf2 * length1 / length2,
    unit: "V",
    explanation: `For the same potential gradient, E₁/E₂ = l₁/l₂. Therefore E₁ = ${emf2}×${length1}/${length2} = ${format(emf2 * length1 / length2)} V.`,
  });
}
for (const [current, resistance, time] of [[2, 5, 30], [3, 4, 20], [4, 6, 15], [5, 2, 24], [6, 3, 10]] as const) {
  mainClass12CurrentHard.push({
    prompt: `A resistor of ${resistance} Ω carries ${current} A for ${time} s. How much heat is produced?`,
    answer: current ** 2 * resistance * time,
    unit: "J",
    explanation: `Joule's law gives H = I²Rt = ${current}²×${resistance}×${time} = ${current ** 2 * resistance * time} J.`,
  });
}
for (const [voltage, series, parallel] of [[24, 4, 12], [30, 5, 10], [36, 6, 18], [20, 3, 6], [48, 8, 16]] as const) {
  const equivalent = series + (parallel * parallel) / (parallel + parallel);
  mainClass12CurrentHard.push({
    prompt: `A ${series} Ω resistor is in series with two ${parallel} Ω resistors in parallel across a ${voltage} V source. Find the source current.`,
    answer: voltage / equivalent,
    unit: "A",
    explanation: `The parallel pair has resistance ${parallel}/2 = ${parallel / 2} Ω, so R_eq = ${series}+${parallel / 2} = ${equivalent} Ω. Thus I = ${voltage}/${equivalent} = ${format(voltage / equivalent)} A.`,
  });
}
for (const [emf, internal] of [[10, 2], [12, 3], [15, 5], [18, 6], [20, 4]] as const) {
  const maxPower = emf ** 2 / (4 * internal);
  mainClass12CurrentHard.push({
    prompt: `A source with emf ${emf} V and internal resistance ${internal} Ω supplies a variable resistive load. Find the maximum power transferable to the load.`,
    answer: maxPower,
    unit: "W",
    explanation: `Maximum power transfer occurs for R_load = r. Then P_max = ε²/(4r) = ${emf}²/(4×${internal}) = ${format(maxPower)} W.`,
  });
}
for (const [r1, r2, r3, voltage] of [[2, 3, 6, 12], [4, 6, 12, 24], [3, 5, 10, 20], [5, 7, 14, 28], [6, 9, 18, 36]] as const) {
  const equivalent = 1 / (1 / r1 + 1 / r2) + r3;
  mainClass12CurrentHard.push({
    prompt: `Resistors ${r1} Ω and ${r2} Ω are parallel; that combination is in series with ${r3} Ω across ${voltage} V. Find the total current.`,
    answer: voltage / equivalent,
    unit: "A",
    explanation: `R_eq = (R₁R₂)/(R₁+R₂)+R₃ = ${format(r1 * r2 / (r1 + r2))}+${r3} = ${format(equivalent)} Ω. The source current is ${voltage}/${format(equivalent)} = ${format(voltage / equivalent)} A.`,
  });
}
for (const [voltage, r1, r2] of [[18, 3, 6], [24, 4, 8], [30, 5, 10], [36, 6, 12], [42, 7, 14]] as const) {
  const total = voltage / r1 + voltage / r2;
  mainClass12CurrentHard.push({
    prompt: `Resistors ${r1} Ω and ${r2} Ω are in parallel across an ideal ${voltage} V source. Find the total current.`,
    answer: total,
    unit: "A",
    explanation: `Branch currents are ${voltage}/${r1} A and ${voltage}/${r2} A. By Kirchhoff's current law the source current is their sum, ${format(total)} A.`,
  });
}

const advancedClass12RayOptics: Draft[] = [];
for (const [focal, objectDistance] of [[10, 30], [12, 36], [15, 45], [20, 60], [8, 24]] as const) {
  const image = (focal * objectDistance) / (objectDistance - focal);
  advancedClass12RayOptics.push({
    prompt: `An object is ${objectDistance} cm in front of a thin converging lens of focal length ${focal} cm. Using real distances, how far from the lens is the real image?`,
    answer: image,
    unit: "cm",
    explanation: `For a real object and converging lens, 1/f = 1/u + 1/v, giving v = fu/(u−f) = ${focal}×${objectDistance}/(${objectDistance}−${focal}) = ${format(image)} cm.`,
  });
}
for (const [focal, objectDistance] of [[10, 30], [12, 36], [15, 45], [20, 60], [8, 24]] as const) {
  const magnification = focal / (objectDistance - focal);
  advancedClass12RayOptics.push({
    prompt: `A converging lens of focal length ${focal} cm forms an image of an object ${objectDistance} cm away. What is the magnitude of the linear magnification?`,
    answer: magnification,
    unit: "",
    explanation: `The image distance is v = fu/(u−f). Therefore |m| = v/u = f/(u−f) = ${focal}/(${objectDistance}−${focal}) = ${format(magnification)}.`,
  });
}
for (const [r1, r2] of [[10, 15], [12, 20], [8, 20], [6, 18], [16, 24]] as const) {
  advancedClass12RayOptics.push({
    prompt: `A spherical mirror has radius of curvature ${r1 + r2} cm. What is the magnitude of its focal length?`,
    answer: (r1 + r2) / 2,
    unit: "cm",
    explanation: `For a spherical mirror, |f| = R/2 = (${r1}+${r2})/2 = ${format((r1 + r2) / 2)} cm.`,
  });
}
for (const [n, angle] of [[1.5, 30], [2, 30], [1.5, 45], [2, 45], [1.25, 30]] as const) {
  const sinR = Math.sin((angle * Math.PI) / 180) / n;
  const refraction = (Math.asin(sinR) * 180) / Math.PI;
  advancedClass12RayOptics.push({
    prompt: `Light enters a medium of refractive index ${n} from air at an incidence angle of ${angle}°. Find the refraction angle (approximately).`,
    answer: refraction,
    unit: "°",
    explanation: `Snell's law gives sin r = sin i/n = sin(${angle}°)/${n}. Thus r = sin⁻¹(${format(sinR)}) = ${format(refraction)}° (approximately).`,
  });
}
for (const [n] of [[1.5], [2], [1.25], [1.6], [1.33]] as const) {
  const critical = (Math.asin(1 / n) * 180) / Math.PI;
  advancedClass12RayOptics.push({
    prompt: `A transparent medium of refractive index ${n} is surrounded by air. What is its critical angle for total internal reflection?`,
    answer: critical,
    unit: "°",
    explanation: `At the critical angle c, sin c = 1/n. Therefore c = sin⁻¹(1/${n}) = ${format(critical)}°.`,
  });
}
for (const [realDepth, refractiveIndex] of [[12, 1.5], [20, 1.25], [18, 1.5], [24, 1.2], [30, 1.5]] as const) {
  const apparentDepth = realDepth / refractiveIndex;
  advancedClass12RayOptics.push({
    prompt: `A point under a plane surface is at real depth ${realDepth} cm in a medium of refractive index ${refractiveIndex}. Viewed nearly normally from air, what is its apparent depth?`,
    answer: apparentDepth,
    unit: "cm",
    explanation: `For near-normal viewing, apparent depth = real depth/refractive index = ${realDepth}/${refractiveIndex} = ${format(apparentDepth)} cm.`,
  });
}
for (const [radius1, radius2, index] of [
  [20, 30, 1.5],
  [15, 30, 1.6],
  [24, 24, 1.5],
  [20, 40, 1.75],
  [30, 60, 1.5],
] as const) {
  const image = (radius1 * radius2) / ((index - 1) * (radius1 + radius2));
  advancedClass12RayOptics.push({
    prompt: `A thin biconvex glass lens in air has radii of curvature ${radius1} cm and ${radius2} cm and refractive index ${index}. Find its focal length magnitude.`,
    answer: image,
    unit: "cm",
    explanation: `Lensmaker's formula gives 1/f = (n−1)(1/R₁ + 1/R₂) for a biconvex lens. Hence f = R₁R₂/[(n−1)(R₁+R₂)] = ${radius1}×${radius2}/[(${index}−1)(${radius1}+${radius2})] = ${format(image)} cm.`,
  });
}
for (const [power1, power2] of [[2, 3], [4, -1], [1.5, 2.5], [5, 2], [-2, 6]] as const) {
  const power = power1 + power2;
  advancedClass12RayOptics.push({
    prompt: `Two thin lenses in contact have powers ${power1} D and ${power2} D. What is the equivalent power?`,
    answer: power,
    unit: "D",
    explanation: `For thin lenses in contact, equivalent power is the sum: P = ${power1} + (${power2}) = ${format(power)} D.`,
  });
}
for (const [refractiveIndex, prismAngle] of [[1.5, 4], [1.6, 5], [1.4, 6], [1.5, 8], [1.8, 3]] as const) {
  const deviation = (refractiveIndex - 1) * prismAngle;
  advancedClass12RayOptics.push({
    prompt: `A thin prism of angle ${prismAngle}° has refractive index ${refractiveIndex}. Using the small-angle approximation, find the deviation.`,
    answer: deviation,
    unit: "°",
    explanation: `For a thin prism, δ ≈ (n−1)A = (${refractiveIndex}−1)×${prismAngle}° = ${format(deviation)}°.`,
  });
}
for (const [height, objectDistance] of [[2, 30], [3, 24], [4, 40], [5, 50], [1.5, 15]] as const) {
  const imageHeight = (height * objectDistance) / (objectDistance - 10);
  advancedClass12RayOptics.push({
    prompt: `A ${height} cm tall object is ${objectDistance} cm from a converging lens of focal length 10 cm. What is the magnitude of the image height?`,
    answer: imageHeight,
    unit: "cm",
    explanation: `The image distance is v = fu/(u−f); |m| = v/u = f/(u−f). Thus image height = ${height}×10/(${objectDistance}−10) = ${format(imageHeight)} cm.`,
  });
}

const advancedClass12RayOpticsBasic: Draft[] = [];
for (const [radius, focal] of [[24, 12], [30, 15], [40, 20], [50, 25], [60, 30]] as const) {
  advancedClass12RayOpticsBasic.push({
    prompt: `For a concave spherical mirror with radius of curvature ${radius} cm, determine the focal length magnitude.`,
    answer: radius / 2,
    unit: "cm",
    explanation: `For a spherical mirror, |f| = R/2 = ${radius}/2 = ${focal} cm.`,
  });
}
for (const [focal, objectDistance] of [[6, 18], [8, 24], [10, 30], [12, 36], [15, 45]] as const) {
  const image = focal * objectDistance / (objectDistance - focal);
  advancedClass12RayOpticsBasic.push({
    prompt: `A real object is ${objectDistance} cm from a converging lens with focal length ${focal} cm. How far from the lens is the real image?`,
    answer: image,
    unit: "cm",
    explanation: `Using 1/f = 1/u + 1/v, v = fu/(u−f) = ${focal}×${objectDistance}/(${objectDistance}−${focal}) = ${format(image)} cm.`,
  });
}
for (const [objectHeight, imageHeight] of [[2, 6], [3, 9], [4, 8], [5, 15], [6, 12]] as const) {
  advancedClass12RayOpticsBasic.push({
    prompt: `An upright object of height ${objectHeight} cm forms an inverted image of height ${imageHeight} cm. Find the magnitude of the linear magnification.`,
    answer: imageHeight / objectHeight,
    unit: "",
    explanation: `The magnitude of linear magnification is |hᵢ/hₒ| = ${imageHeight}/${objectHeight} = ${format(imageHeight / objectHeight)}.`,
  });
}
for (const [focalLength, power] of [[20, 5], [25, 4], [40, 2.5], [50, 2], [100, 1]] as const) {
  advancedClass12RayOpticsBasic.push({
    prompt: `A thin lens has focal length +${focalLength} cm in air. Find its power.`,
    answer: power,
    unit: "D",
    explanation: `In metres f = ${focalLength / 100} m. Lens power P = 1/f = ${format(power)} D.`,
  });
}
for (const [incidence, refraction] of [[30, 20], [60, 35], [45, 30], [60, 45], [30, 15]] as const) {
  const index = Math.sin(incidence * Math.PI / 180) / Math.sin(refraction * Math.PI / 180);
  advancedClass12RayOpticsBasic.push({
    prompt: `A ray enters a transparent material from air at ${incidence}°. The refracted angle is ${refraction}°. Find the material's refractive index.`,
    answer: index,
    unit: "",
    explanation: `Snell's law gives n = sin i/sin r = sin(${incidence}°)/sin(${refraction}°) = ${format(index)}.`,
  });
}
for (const [criticalAngle, index] of [[30, 2], [45, Math.SQRT2], [60, 2 / Math.sqrt(3)], [37, 1 / Math.sin(37 * Math.PI / 180)], [53, 1 / Math.sin(53 * Math.PI / 180)]] as const) {
  advancedClass12RayOpticsBasic.push({
    prompt: `A material has critical angle ${criticalAngle}° at its boundary with air. Find its refractive index.`,
    answer: index,
    unit: "",
    explanation: `For a material-air boundary, sin C = 1/n. Thus n = 1/sin(${criticalAngle}°) = ${format(index)}.`,
  });
}
for (const [realDepth, index] of [[10, 1.25], [12, 1.5], [15, 1.5], [18, 1.2], [24, 1.5]] as const) {
  advancedClass12RayOpticsBasic.push({
    prompt: `A coin lies ${realDepth} cm below the surface of a transparent liquid with refractive index ${index}. What is its apparent depth when viewed normally from air?`,
    answer: realDepth / index,
    unit: "cm",
    explanation: `Apparent depth = real depth/n = ${realDepth}/${index} = ${format(realDepth / index)} cm.`,
  });
}
for (const [incidence] of [[20], [35], [48], [60], [72]] as const) {
  advancedClass12RayOpticsBasic.push({
    prompt: `A light ray strikes a plane mirror at ${incidence}° to the normal. What is its angle of reflection?`,
    answer: incidence,
    unit: "°",
    explanation: `The law of reflection states that the angle of reflection equals the angle of incidence, so it is ${incidence}°.`,
  });
}
for (const [index, prismAngle] of [[1.5, 4], [1.6, 5], [1.4, 10], [1.8, 5], [1.25, 8]] as const) {
  advancedClass12RayOpticsBasic.push({
    prompt: `A thin prism of angle ${prismAngle}° has refractive index ${index}. Using the small-angle approximation, find its deviation.`,
    answer: (index - 1) * prismAngle,
    unit: "°",
    explanation: `For a thin prism, δ ≈ (n−1)A = (${index}−1)×${prismAngle}° = ${format((index - 1) * prismAngle)}°.`,
  });
}
for (const [mirrorDisplacement, objectDisplacement] of [[3, 6], [4, 8], [5, 10], [6, 12], [7, 14]] as const) {
  advancedClass12RayOpticsBasic.push({
    prompt: `A plane mirror moves ${mirrorDisplacement} cm away from a stationary object along the normal. By how far does the image move relative to the object?`,
    answer: objectDisplacement,
    unit: "cm",
    explanation: `For a stationary object, moving a plane mirror by d shifts its image by 2d. The image displacement is 2×${mirrorDisplacement} = ${objectDisplacement} cm.`,
  });
}

const advancedClass12RayOpticsHard: Draft[] = [];
for (const [f1, f2] of [[20, 30], [15, 30], [24, 40], [18, 36], [25, 50]] as const) {
  const focal = f1 * f2 / (f1 + f2);
  advancedClass12RayOpticsHard.push({
    prompt: `Two thin converging lenses of focal lengths ${f1} cm and ${f2} cm are in contact. Find their equivalent focal length.`,
    answer: focal,
    unit: "cm",
    explanation: `Powers add for lenses in contact, so 1/F = 1/f₁+1/f₂ and F=f₁f₂/(f₁+f₂) = ${f1}×${f2}/(${f1}+${f2}) = ${format(focal)} cm.`,
  });
}
for (const [f1, f2, separation] of [[20, 30, 10], [15, 25, 5], [24, 40, 12], [18, 36, 9], [25, 50, 20]] as const) {
  const p1 = 100 / f1;
  const p2 = 100 / f2;
  const equivalentPower = p1 + p2 - (separation / 100) * p1 * p2;
  advancedClass12RayOpticsHard.push({
    prompt: `Two thin converging lenses with focal lengths ${f1} cm and ${f2} cm are separated by ${separation} cm in air. Find the equivalent power of the pair.`,
    answer: equivalentPower,
    unit: "D",
    explanation: `For separation d, P_eq = P₁+P₂−dP₁P₂, with d in metres. Here P₁=${format(p1)} D, P₂=${format(p2)} D, d=${separation / 100} m, giving ${format(equivalentPower)} D.`,
  });
}
for (const [thickness1, n1, thickness2, n2] of [[6, 1.5, 8, 2], [10, 2, 12, 1.5], [15, 1.5, 6, 2], [12, 1.2, 20, 2], [18, 1.5, 8, 2]] as const) {
  const apparent = thickness1 / n1 + thickness2 / n2;
  advancedClass12RayOpticsHard.push({
    prompt: `Two layers have (thickness, index) pairs (${thickness1} cm, ${n1}) and (${thickness2} cm, ${n2}). Find the apparent depth of their bottom surface from air.`,
    answer: apparent,
    unit: "cm",
    explanation: `For normal viewing through parallel layers, apparent depth is Σ(tᵢ/nᵢ) = ${thickness1}/${n1}+${thickness2}/${n2} = ${format(apparent)} cm.`,
  });
}
for (const [index, angle] of [[1.5, 60], [1.6, 50], [1.4, 45], [1.8, 40], [1.5, 45]] as const) {
  advancedClass12RayOpticsHard.push({
    prompt: `A ray inside glass of refractive index ${index} meets a glass-air boundary at ${angle / 2}° to the normal. Find the critical angle for this glass.`,
    answer: Math.asin(1 / index) * 180 / Math.PI,
    unit: "°",
    explanation: `Critical angle c = sin⁻¹(1/${index}) = ${format(Math.asin(1 / index) * 180 / Math.PI)}°. The ${angle / 2}° incidence is below c, so the ray refracts.`,
  });
}
for (const [distance, separation] of [[100, 60], [120, 80], [150, 90], [200, 120], [250, 150]] as const) {
  const focal = (distance ** 2 - separation ** 2) / (4 * distance);
  advancedClass12RayOpticsHard.push({
    prompt: `In the lens-displacement method, an object and screen are ${distance} cm apart. The two sharp-image positions are ${separation} cm apart. Find the lens focal length.`,
    answer: focal,
    unit: "cm",
    explanation: `Bessel's method gives f=(D²−d²)/(4D)=(${distance}²−${separation}²)/(4×${distance})=${format(focal)} cm.`,
  });
}
for (const [diameter, focal] of [[4, 20], [5, 25], [6, 30], [8, 40], [10, 50]] as const) {
  advancedClass12RayOpticsHard.push({
    prompt: `A telescope objective has focal length ${focal} cm and diameter ${diameter} cm. Find the paraxial angular radius (radians) for a distant on-axis point.`,
    answer: diameter / (2 * focal),
    unit: "rad",
    explanation: `The marginal ray angle is approximately the objective radius divided by focal length: θ ≈ (D/2)/f = ${diameter}/(2×${focal}) = ${format(diameter / (2 * focal))} rad.`,
  });
}
for (const [objective, eyepiece] of [[100, 5], [120, 6], [150, 5], [80, 4], [200, 10]] as const) {
  advancedClass12RayOpticsHard.push({
    prompt: `A telescope in normal adjustment has objective and eyepiece focal lengths ${objective} cm and ${eyepiece} cm. Find |angular magnification|.`,
    answer: objective / eyepiece,
    unit: "",
    explanation: `For normal adjustment, |M|=f_o/f_e = ${objective}/${eyepiece} = ${format(objective / eyepiece)}.`,
  });
}
for (const [objectDistance, radius] of [[30, 20], [40, 30], [50, 40], [60, 30], [80, 40]] as const) {
  const imageDistance = objectDistance * radius / (2 * objectDistance - radius);
  advancedClass12RayOpticsHard.push({
    prompt: `An object is ${objectDistance} cm in front of a concave spherical mirror of radius ${radius} cm. Find the real image distance from the mirror.`,
    answer: imageDistance,
    unit: "cm",
    explanation: `The focal length magnitude is R/2=${radius / 2} cm. With real-object distances, 1/f=1/u+1/v, so v=uf/(u−f)=${objectDistance}×${radius / 2}/(${objectDistance}−${radius / 2})=${format(imageDistance)} cm.`,
  });
}
for (const [airFocal, nLens, nLiquid] of [[30, 1.5, 1.25], [24, 1.6, 1.2], [40, 1.5, 1.3], [50, 1.8, 1.4], [20, 1.6, 1.3]] as const) {
  const relativeFactor = (nLens / nLiquid - 1) / (nLens - 1);
  const liquidFocal = airFocal / relativeFactor;
  advancedClass12RayOpticsHard.push({
    prompt: `A lens has air focal length ${airFocal} cm and index ${nLens}. It is immersed in liquid of index ${nLiquid}; find its focal length magnitude.`,
    answer: liquidFocal,
    unit: "cm",
    explanation: `Lens power scales by [(n_lens/n_liquid)−1]/(n_lens−1) = ${format(relativeFactor)}. The focal length therefore becomes f_liquid=f_air/${format(relativeFactor)}=${format(liquidFocal)} cm.`,
  });
}
for (const [tubeLength, objectiveFocal, eyepieceFocal] of [[100, 2, 5], [120, 2, 6], [150, 3, 5], [80, 2, 4], [120, 2, 5]] as const) {
  const magnification = (tubeLength / objectiveFocal) * (25 / eyepieceFocal);
  advancedClass12RayOpticsHard.push({
    prompt: `For relaxed viewing, a microscope has tube length ${tubeLength} cm, objective focal length ${objectiveFocal} cm, and eyepiece focal length ${eyepieceFocal} cm. With D = 25 cm, find |angular magnification|.`,
    answer: magnification,
    unit: "",
    explanation: `For normal adjustment, M ≈ (L/f_o)(D/f_e) = (${tubeLength}/${objectiveFocal})(25/${eyepieceFocal}) = ${format(magnification)}.`,
  });
}

type JEEPhysicsDifficulty = "BASIC" | "MODERATE" | "HARD";

const JEE_MAIN_CLASS11_CHAPTERS = [
  { chapter: "Kinematics", slug: "kinematics" },
  { chapter: "Laws of Motion", slug: "laws-of-motion" },
  { chapter: "Work, Energy and Power", slug: "work-energy-power" },
  { chapter: "Rotational Motion", slug: "rotational-motion" },
  { chapter: "Gravitation", slug: "gravitation" },
  { chapter: "Properties of Solids and Liquids", slug: "properties-of-solids-liquids" },
  { chapter: "Thermodynamics", slug: "thermodynamics" },
  { chapter: "Kinetic Theory of Gases", slug: "kinetic-theory-gases" },
  { chapter: "Oscillations and Waves", slug: "oscillations-waves" },
] as const;

function class11PhysicsDraft(
  chapter: (typeof JEE_MAIN_CLASS11_CHAPTERS)[number]["chapter"],
  difficulty: JEEPhysicsDifficulty,
  index: number,
): Draft {
  const variant = Math.floor(index / 10) + 1;
  const level = difficulty === "BASIC" ? 0 : difficulty === "MODERATE" ? 5 : 10;
  const n = variant + level;
  const mode = index % 10;
  const g = 10;

  const draft = (prompt: string, answer: number, unit: string, working: string): Draft => ({
    prompt,
    answer,
    unit,
    explanation: `${working} = ${format(answer)} ${unit}.`,
  });

  switch (chapter) {
    case "Kinematics": {
      const speed = 4 + n;
      const time = 3 + n;
      const acceleration = 1 + (n % 5);
      const initial = 2 + n;
      const angle = 30;
      if (mode === 0) {
        const distance = speed * time;
        return draft(`A vehicle travels ${distance} m in ${time} s at constant speed. Find its speed.`, distance / time, "m s⁻¹", `v = s/t = ${distance}/${time}`);
      }
      if (mode === 1) {
        const final = initial + acceleration * time;
        return draft(`A particle changes speed from ${initial} to ${final} m s⁻¹ in ${time} s. Find its acceleration.`, (final - initial) / time, "m s⁻²", `a = (v − u)/t = (${final} − ${initial})/${time}`);
      }
      if (mode === 2) {
        const final = initial + acceleration * time;
        return draft(`A body starts at ${initial} m s⁻¹ and accelerates at ${acceleration} m s⁻² for ${time} s. Find its final speed.`, final, "m s⁻¹", `v = u + at = ${initial} + ${acceleration}(${time})`);
      }
      if (mode === 3) {
        const displacement = initial * time + 0.5 * acceleration * time ** 2;
        return draft(`A body starts at ${initial} m s⁻¹ and accelerates at ${acceleration} m s⁻² for ${time} s. Find its displacement.`, displacement, "m", `s = ut + ½at² = ${initial}(${time}) + ½(${acceleration})(${time})²`);
      }
      if (mode === 4) {
        const relative = speed + 3 + n;
        const gap = relative * time;
        return draft(`Two cars move in opposite directions at ${speed} and ${3 + n} m s⁻¹. How far apart do they move in ${time} s?`, gap, "m", `s = (v₁ + v₂)t = (${speed} + ${3 + n})(${time})`);
      }
      if (mode === 5) {
        const launch = 10 + 2 * n;
        const height = launch ** 2 / (8 * g);
        return draft(`A projectile is launched at ${launch} m s⁻¹ at ${angle}° above horizontal. Take g = 10 m s⁻². Find its maximum height.`, height, "m", `H = u²sin²θ/(2g) = ${launch}²(1/2)²/(2×10)`);
      }
      if (mode === 6) {
        const launch = 10 + 2 * n;
        const flight = launch / g;
        return draft(`A projectile is launched at ${launch} m s⁻¹ at 30° and lands at launch height. Take g = 10 m s⁻². Find its time of flight.`, flight, "s", `T = 2u sinθ/g = 2(${launch})(1/2)/10`);
      }
      if (mode === 7) {
        const launch = 10 + 2 * n;
        const range = (launch ** 2 * Math.sin(2 * angle * Math.PI / 180)) / g;
        return draft(`A projectile is launched at ${launch} m s⁻¹ at 30° and lands at launch height. Take g = 10 m s⁻². Find its range.`, range, "m", `R = u²sin(2θ)/g = ${launch}²sin(60°)/10`);
      }
      if (mode === 8) {
        const final = initial + acceleration * time;
        const displacement = (initial + final) * time / 2;
        return draft(`A body speeds up uniformly from ${initial} to ${final} m s⁻¹ in ${time} s. Find its displacement.`, displacement, "m", `s = (u + v)t/2 = (${initial} + ${final})(${time})/2`);
      }
      const componentSpeed = 8 + n;
      return draft(`A velocity vector has magnitude ${componentSpeed} m s⁻¹ at 30° above horizontal. Find its vertical component.`, componentSpeed / 2, "m s⁻¹", `vᵧ = v sin30° = ${componentSpeed}(1/2)`);
    }
    case "Laws of Motion": {
      const mass = 2 + n;
      const acceleration = 1 + (n % 6);
      const velocity = 3 + n;
      const time = 1 + n;
      if (mode === 0) return draft(`A ${mass} kg body accelerates at ${acceleration} m s⁻². Find the net force.`, mass * acceleration, "N", `F = ma = ${mass}(${acceleration})`);
      if (mode === 1) return draft(`A constant force of ${mass * acceleration} N acts for ${time} s. Find the impulse.`, mass * acceleration * time, "N s", `J = FΔt = ${mass * acceleration}(${time})`);
      if (mode === 2) return draft(`A ${mass} kg body speeds up from rest to ${velocity} m s⁻¹. Find its change in momentum.`, mass * velocity, "kg m s⁻¹", `Δp = m(v − u) = ${mass}(${velocity} − 0)`);
      if (mode === 3) {
        const coefficient = 0.2 + 0.1 * (n % 4);
        return draft(`A ${mass} kg block rests on a horizontal surface with μ = ${coefficient}. Take g = 10 m s⁻². Find the limiting friction.`, coefficient * mass * g, "N", `fₘₐₓ = μmg = ${coefficient}(${mass})(10)`);
      }
      if (mode === 4) return draft(`A ${mass} kg passenger is in a lift accelerating upward at ${acceleration} m s⁻². Take g = 10 m s⁻². Find the normal force.`, mass * (g + acceleration), "N", `N = m(g + a) = ${mass}(10 + ${acceleration})`);
      if (mode === 5) {
        const m1 = 2 + n;
        const m2 = 3 + n;
        const tension = (2 * m1 * m2 * g) / (m1 + m2);
        return draft(`Two masses ${m1} kg and ${m2} kg hang over an ideal pulley. Take g = 10 m s⁻². Find the string tension.`, tension, "N", `T = 2m₁m₂g/(m₁ + m₂) = 2(${m1})(${m2})(10)/(${m1} + ${m2})`);
      }
      if (mode === 6) {
        const radius = 2 + n;
        return draft(`A ${mass} kg object moves at ${velocity} m s⁻¹ in a circle of radius ${radius} m. Find the centripetal force.`, mass * velocity ** 2 / radius, "N", `Fₙ = mv²/r = ${mass}(${velocity})²/${radius}`);
      }
      if (mode === 7) {
        const m1 = 2 + n;
        const m2 = 4 + n;
        const u1 = 3 + n;
        const u2 = 0;
        return draft(`A ${m1} kg cart moving at ${u1} m s⁻¹ sticks to a stationary ${m2} kg cart. Find their common speed.`, (m1 * u1 + m2 * u2) / (m1 + m2), "m s⁻¹", `v = (m₁u₁ + m₂u₂)/(m₁ + m₂) = (${m1}×${u1})/(${m1} + ${m2})`);
      }
      if (mode === 8) {
        const applied = mass * acceleration + 10;
        const friction = 10;
        return draft(`A ${mass} kg block is pulled with ${applied} N on a rough floor; friction is 10 N. Find its acceleration.`, (applied - friction) / mass, "m s⁻²", `a = (F − f)/m = (${applied} − ${friction})/${mass}`);
      }
      return draft(`A ${mass} kg body changes velocity from ${velocity} to ${velocity + acceleration} m s⁻¹ in ${time} s. Find the average net force.`, mass * acceleration / time, "N", `F = Δp/Δt = ${mass}(${acceleration})/${time}`);
    }
    case "Work, Energy and Power": {
      const mass = 2 + n;
      const speed = 3 + n;
      const distance = 2 + n;
      const force = 10 + 2 * n;
      if (mode === 0) return draft(`A ${force} N force moves a body ${distance} m in its direction. Find the work done.`, force * distance, "J", `W = Fs = ${force}(${distance})`);
      if (mode === 1) return draft(`Find the kinetic energy of a ${mass} kg body moving at ${speed} m s⁻¹.`, 0.5 * mass * speed ** 2, "J", `K = ½mv² = ½(${mass})(${speed})²`);
      if (mode === 2) return draft(`A machine does ${force * distance} J of work in ${distance} s. Find its power.`, force, "W", `P = W/t = ${force * distance}/${distance}`);
      if (mode === 3) {
        const spring = 100 + 20 * n;
        const extension = n / 100;
        return draft(`A spring of constant ${spring} N m⁻¹ is extended by ${extension} m. Find its elastic potential energy.`, 0.5 * spring * extension ** 2, "J", `U = ½kx² = ½(${spring})(${extension})²`);
      }
      if (mode === 4) {
        const height = n + 2;
        return draft(`A body falls from rest through ${height} m. Take g = 10 m s⁻². Find its speed just before impact.`, Math.sqrt(2 * g * height), "m s⁻¹", `v = √(2gh) = √(2×10×${height})`);
      }
      if (mode === 5) {
        const input = 100 * n;
        const useful = 60 * n;
        return draft(`A device receives ${input} J and delivers ${useful} J of useful work. Find its efficiency as a percentage.`, useful * 100 / input, "%", `η = (useful output/input)×100 = (${useful}/${input})×100`);
      }
      if (mode === 6) {
        const coefficient = 0.1 * (1 + (n % 5));
        return draft(`A ${mass} kg block slides ${distance} m on a horizontal surface with μ = ${coefficient}. Take g = 10 m s⁻². Find the work done by friction.`, -coefficient * mass * g * distance, "J", `Wf = −μmgs = −(${coefficient})(${mass})(10)(${distance})`);
      }
      if (mode === 7) {
        const initial = 2 + n;
        const final = initial + 3;
        return draft(`A ${mass} kg body speeds up from ${initial} to ${final} m s⁻¹. Find the net work done.`, 0.5 * mass * (final ** 2 - initial ** 2), "J", `Wnet = ΔK = ½m(v² − u²) = ½(${mass})(${final}² − ${initial}²)`);
      }
      if (mode === 8) {
        const height = 2 + n;
        return draft(`Find the gravitational potential energy gained by a ${mass} kg body raised ${height} m. Take g = 10 m s⁻².`, mass * g * height, "J", `ΔU = mgh = ${mass}(10)(${height})`);
      }
      const spring = 100 + 20 * n;
      const extension = n / 100;
      return draft(`A force increases linearly from zero as F = kx, with k = ${spring} N m⁻¹. Find the work to extend the spring ${extension} m.`, 0.5 * spring * extension ** 2, "J", `W = area under F-x graph = ½kx² = ½(${spring})(${extension})²`);
    }
    case "Rotational Motion": {
      const mass = 2 + n;
      const radius = 0.2 + n / 10;
      const omega = 2 + n;
      const inertia = 1 + n;
      if (mode === 0) return draft(`A ${10 + n} N force acts perpendicular to a lever arm of ${radius} m. Find the torque.`, (10 + n) * radius, "N m", `τ = rF = ${radius}(${10 + n})`);
      if (mode === 1) return draft(`A net torque of ${inertia * (1 + n)} N m acts on a body with moment of inertia ${inertia} kg m². Find its angular acceleration.`, 1 + n, "rad s⁻²", `α = τ/I = ${inertia * (1 + n)}/${inertia}`);
      if (mode === 2) return draft(`A rotor has moment of inertia ${inertia} kg m² and angular speed ${omega} rad s⁻¹. Find its angular momentum.`, inertia * omega, "kg m² s⁻¹", `L = Iω = ${inertia}(${omega})`);
      if (mode === 3) return draft(`Find the rotational kinetic energy of a body with I = ${inertia} kg m² rotating at ${omega} rad s⁻¹.`, 0.5 * inertia * omega ** 2, "J", `Krot = ½Iω² = ½(${inertia})(${omega})²`);
      if (mode === 4) return draft(`A solid disk has mass ${mass} kg and radius ${radius} m. Find its moment of inertia about its central axis.`, 0.5 * mass * radius ** 2, "kg m²", `I = ½MR² = ½(${mass})(${radius})²`);
      if (mode === 5) {
        const length = 1 + n / 2;
        return draft(`A thin rod has mass ${mass} kg and length ${length} m. Find its moment of inertia about its centre, perpendicular to the rod.`, mass * length ** 2 / 12, "kg m²", `I = ML²/12 = ${mass}(${length})²/12`);
      }
      if (mode === 6) return draft(`A wheel of radius ${radius} m rolls without slipping at ${omega} rad s⁻¹. Find its centre-of-mass speed.`, radius * omega, "m s⁻¹", `v = ωR = ${omega}(${radius})`);
      if (mode === 7) {
        const alpha = 1 + n;
        const time = 2 + (n % 4);
        return draft(`A rotor starts at ${omega} rad s⁻¹ and accelerates at ${alpha} rad s⁻² for ${time} s. Find its angular displacement.`, omega * time + 0.5 * alpha * time ** 2, "rad", `θ = ω₀t + ½αt² = ${omega}(${time}) + ½(${alpha})(${time})²`);
      }
      if (mode === 8) {
        const offset = radius;
        return draft(`A body has central moment of inertia ${inertia} kg m², mass ${mass} kg, and its axis is shifted ${offset} m. Find the new moment of inertia.`, inertia + mass * offset ** 2, "kg m²", `I = Icm + Md² = ${inertia} + ${mass}(${offset})²`);
      }
      return draft(`A torque of ${inertia} N m turns a wheel at ${omega} rad s⁻¹. Find the rotational power.`, inertia * omega, "W", `P = τω = ${inertia}(${omega})`);
    }
    case "Gravitation": {
      const earthMu = 3.986e14;
      const earthRadius = 6.4e6;
      const mass = 1 + (n % 5);
      if (mode === 0) {
        const m1 = 1000 * (2 + n);
        const m2 = 1000 * (3 + n);
        const radius = 2 + n;
        return draft(`Two masses ${m1} kg and ${m2} kg are ${radius} m apart. Find their gravitational force (G = 6.67×10⁻¹¹ N m² kg⁻²).`, 6.67e-11 * m1 * m2 / radius ** 2, "N", `F = Gm₁m₂/r² = (6.67×10⁻¹¹)(${m1})(${m2})/${radius}²`);
      }
      if (mode === 1) {
        const radius = earthRadius + n * 1e6;
        return draft(`At distance ${radius} m from Earth's centre, find g using GM = 3.986×10¹⁴ m³ s⁻².`, earthMu / radius ** 2, "m s⁻²", `g = GM/r² = (3.986×10¹⁴)/(${radius})²`);
      }
      if (mode === 2) {
        const radius = 5e6 + n * 1e5;
        return draft(`Find escape speed from a planet with GM = 3.986×10¹⁴ m³ s⁻² and radius ${radius} m.`, Math.sqrt(2 * earthMu / radius), "m s⁻¹", `ve = √(2GM/R) = √(2×3.986×10¹⁴/${radius})`);
      }
      if (mode === 3) {
        const radius = earthRadius * (1 + n / 10);
        return draft(`A satellite orbits at radius ${radius} m from Earth's centre. Find its orbital speed (GM = 3.986×10¹⁴ m³ s⁻²).`, Math.sqrt(earthMu / radius), "m s⁻¹", `v = √(GM/r) = √(3.986×10¹⁴/${radius})`);
      }
      if (mode === 4) {
        const radius = earthRadius * (1 + n / 10);
        return draft(`Find the gravitational potential energy of a ${mass} kg satellite at radius ${radius} m. Use GM = 3.986×10¹⁴ m³ s⁻².`, -earthMu * mass / radius, "J", `U = −GMm/r = −(3.986×10¹⁴)(${mass})/${radius}`);
      }
      if (mode === 5) {
        const depth = earthRadius * n / 20;
        return draft(`At depth ${depth} m below Earth's surface, find g assuming uniform density and surface g = 10 m s⁻².`, g * (1 - depth / earthRadius), "m s⁻²", `gᵈ = g(1 − d/R) = 10(1 − ${depth}/${earthRadius})`);
      }
      if (mode === 6) {
        const r1 = 2 + n;
        const r2 = r1 * 2;
        return draft(`Two masses are first separated by ${r1} m and then by ${r2} m. Find F₂/F₁ for their gravitational force.`, (r1 / r2) ** 2, "", `F₂/F₁ = (r₁/r₂)² = (${r1}/${r2})²`);
      }
      if (mode === 7) {
        const r1 = earthRadius;
        const r2 = earthRadius * (1 + n / 10);
        return draft(`A satellite's orbital radius changes from ${r1} m to ${r2} m. Find the ratio T₂/T₁.`, (r2 / r1) ** 1.5, "", `T₂/T₁ = (r₂/r₁)^(3/2) = (${r2}/${r1})^(3/2)`);
      }
      if (mode === 8) {
        const height = n * 1e6;
        const radius = earthRadius + height;
        return draft(`Find g at height ${height} m above Earth, taking R = ${earthRadius} m and surface g = 10 m s⁻².`, g * (earthRadius / radius) ** 2, "m s⁻²", `gʰ = g[R/(R+h)]² = 10[${earthRadius}/${radius}]²`);
      }
      const radius = earthRadius * 2;
      const satelliteMass = 1 + n;
      return draft(`Find the work needed to move a ${satelliteMass} kg satellite from Earth's surface to radius ${radius} m. Use GM = 3.986×10¹⁴ m³ s⁻² and R = ${earthRadius} m.`, earthMu * satelliteMass * (1 / earthRadius - 1 / radius), "J", `W = GMm(1/R − 1/r) = (3.986×10¹⁴)(${satelliteMass})(1/${earthRadius} − 1/${radius})`);
    }
    case "Properties of Solids and Liquids": {
      const force = 100 + 20 * n;
      const area = 2 + n;
      const length = 1 + n / 10;
      const density = 800 + 100 * n;
      if (mode === 0) return draft(`A force of ${force} N acts on an area of ${area} mm². Find the stress in MPa.`, force / area, "MPa", `stress = F/A = ${force}/${area}`);
      if (mode === 1) {
        const extension = 0.1 * n;
        return draft(`A ${length} m wire extends by ${extension} mm. Find its strain.`, (extension / 1000) / length, "", `strain = ΔL/L = (${extension}×10⁻³)/${length}`);
      }
      if (mode === 2) {
        const stress = 20 + 5 * n;
        const strain = 0.001 * n;
        return draft(`A material has stress ${stress} MPa and strain ${strain}. Find Young's modulus in GPa.`, stress * 1e6 / strain / 1e9, "GPa", `Y = stress/strain = (${stress}×10⁶)/(${strain})`);
      }
      if (mode === 3) {
        const depth = 1 + n;
        return draft(`Find the gauge pressure at depth ${depth} m in a liquid of density ${density} kg m⁻³. Take g = 10 m s⁻².`, density * g * depth / 1000, "kPa", `P = ρgh = ${density}(10)(${depth})/1000`);
      }
      if (mode === 4) {
        const volume = (1 + n) / 1000;
        return draft(`A body displaces ${volume} m³ of liquid with density 1000 kg m⁻³. Find the buoyant force. Take g = 10 m s⁻².`, 1000 * g * volume, "N", `FB = ρgV = 1000(10)(${volume})`);
      }
      if (mode === 5) {
        const filmLength = 0.05 * n;
        const pull = 0.01 * n;
        return draft(`A soap film pulls a movable wire of length ${filmLength} m with force ${pull} N. Find its surface tension.`, pull / (2 * filmLength), "N m⁻¹", `S = F/(2l) = ${pull}/(2×${filmLength})`);
      }
      if (mode === 6) {
        const spring = 100 + 20 * n;
        const extension = 0.01 * n;
        return draft(`A spring of constant ${spring} N m⁻¹ is stretched by ${extension} m. Find the restoring-force magnitude.`, spring * extension, "N", `F = kx = ${spring}(${extension})`);
      }
      if (mode === 7) {
        const modulus = 2e11;
        const wireArea = (1 + n) * 1e-6;
        const wireForce = 50 * n;
        return draft(`A wire has length ${length} m, area ${wireArea} m², and Young's modulus 2×10¹¹ Pa. Find its extension under ${wireForce} N.`, wireForce * length / (wireArea * modulus), "m", `ΔL = FL/(AY) = ${wireForce}(${length})/[${wireArea}(2×10¹¹)]`);
      }
      if (mode === 8) {
        const viscosity = 0.01 * n;
        const velocityGradient = 2 + n;
        return draft(`A liquid has viscosity ${viscosity} Pa s and velocity gradient ${velocityGradient} s⁻¹. Find the shear stress.`, viscosity * velocityGradient, "Pa", `τ = η(dv/dy) = ${viscosity}(${velocityGradient})`);
      }
      const coefficient = Number((1e-3 * n).toFixed(3));
      const radius = Number((1e-3 * (1 + n)).toFixed(3));
      const densityDifference = 4000;
      return draft(`A sphere (r=${radius} m, Δρ=4000 kg m⁻³) moves in liquid (η=${coefficient} Pa s). Find Stokes speed; take g=10 m s⁻².`, 2 * radius ** 2 * densityDifference * g / (9 * coefficient), "m s⁻¹", `v = 2r²Δρg/(9η) = 2(${radius})²(4000)(10)/(9×${coefficient})`);
    }
    case "Thermodynamics": {
      const amount = 2 + n;
      const temperature = 200 + 20 * n;
      if (mode === 0) {
        const work = 100 * n;
        const internal = 200 * n;
        return draft(`A gas absorbs ${internal + work} J of heat and does ${work} J of work. Find its change in internal energy.`, internal, "J", `ΔU = Q − W = ${internal + work} − ${work}`);
      }
      if (mode === 1) {
        const pressure = 100 + 20 * n;
        const deltaVolume = 2 + n;
        return draft(`A gas expands at constant pressure ${pressure} kPa by ${deltaVolume} L. Find the work done.`, pressure * deltaVolume, "J", `W = PΔV = ${pressure}(${deltaVolume})`);
      }
      if (mode === 2) {
        const specificHeat = 400 + 100 * n;
        const deltaT = 5 + n;
        return draft(`${amount} kg of a substance with specific heat ${specificHeat} J kg⁻¹ K⁻¹ warms by ${deltaT} K. Find the heat absorbed.`, amount * specificHeat * deltaT, "J", `Q = mcΔT = ${amount}(${specificHeat})(${deltaT})`);
      }
      if (mode === 3) {
        const p1 = 100 + 10 * n;
        const t1 = 200 + 10 * n;
        const t2 = t1 + 100;
        return draft(`A fixed-volume gas has pressure ${p1} kPa at ${t1} K. Find its pressure at ${t2} K.`, p1 * t2 / t1, "kPa", `P₂ = P₁T₂/T₁ = ${p1}(${t2})/${t1}`);
      }
      if (mode === 4) {
        const hot = 300 + 20 * n;
        const cold = 200 + 10 * n;
        return draft(`A Carnot engine operates between ${hot} K and ${cold} K. Find its maximum efficiency as a percentage.`, (1 - cold / hot) * 100, "%", `η = (1 − Tc/Th)×100 = (1 − ${cold}/${hot})×100`);
      }
      if (mode === 5) {
        const moles = 1 + n / 10;
        const ratio = 2;
        return draft(`${moles} mol of an ideal gas expands reversibly and isothermally to twice its initial volume at ${temperature} K. Find the work in joules. Use R = 8.31 J mol⁻¹ K⁻¹.`, moles * 8.31 * temperature * Math.log(ratio), "J", `W = nRT ln(V₂/V₁) = ${moles}(8.31)(${temperature})ln2`);
      }
      if (mode === 6) {
        const heat = 500 * n;
        const internal = 200 * n;
        return draft(`A gas receives ${heat} J of heat while its internal energy increases by ${internal} J. Find the work done by the gas.`, heat - internal, "J", `W = Q − ΔU = ${heat} − ${internal}`);
      }
      if (mode === 7) {
        const mass = 0.5 * n;
        const latentHeat = 200000;
        return draft(`How much heat is needed to vaporize ${mass} kg of a liquid with latent heat ${latentHeat} J kg⁻¹?`, mass * latentHeat, "J", `Q = mL = ${mass}(${latentHeat})`);
      }
      if (mode === 8) {
        const efficiency = 0.2 + 0.05 * (n % 5);
        const inputHeat = 1000 * n;
        return draft(`A heat engine absorbs ${inputHeat} J and has efficiency ${efficiency * 100}%. Find the work output.`, efficiency * inputHeat, "J", `W = ηQh = ${efficiency}(${inputHeat})`);
      }
      const gasConstant = 8.31;
      return draft(`A ${n} mol ideal-gas sample has heat-capacity difference Cp − Cv = nR. Find the difference. Use R = ${gasConstant} J mol⁻¹ K⁻¹.`, n * gasConstant, "J K⁻¹", `Cp − Cv = nR = ${n}(${gasConstant})`);
    }
    case "Kinetic Theory of Gases": {
      const temperature = 200 + 20 * n;
      const molarMass = 0.004 * (1 + n / 10);
      if (mode === 0) return draft(`Find the rms speed of a gas at ${temperature} K with molar mass ${molarMass} kg mol⁻¹. Use R = 8.31 J mol⁻¹ K⁻¹.`, Math.sqrt(3 * 8.31 * temperature / molarMass), "m s⁻¹", `crms = √(3RT/M) = √[3(8.31)(${temperature})/${molarMass}]`);
      if (mode === 1) {
        const rho = 1 + n / 10;
        const rms = 300 + 20 * n;
        return draft(`A gas has density ${rho} kg m⁻³ and rms speed ${rms} m s⁻¹. Find its pressure.`, rho * rms ** 2 / 3, "Pa", `P = ⅓ρcrms² = ⅓(${rho})(${rms})²`);
      }
      if (mode === 2) {
        const moles = 1 + n / 5;
        const degrees = 3 + (n % 4);
        return draft(`${moles} mol of an ideal gas has ${degrees} active degrees of freedom at ${temperature} K. Use R = 8.31 J mol⁻¹ K⁻¹. Find its internal energy.`, degrees * moles * 8.31 * temperature / 2, "J", `U = f nRT/2 = ${degrees}(${moles})(8.31)(${temperature})/2`);
      }
      if (mode === 3) {
        const degrees = 3 + n;
        return draft(`An ideal gas has ${degrees} active degrees of freedom. Find γ = Cp/Cv.`, (degrees + 2) / degrees, "", `γ = (f + 2)/f = (${degrees} + 2)/${degrees}`);
      }
      if (mode === 4) return draft(`Find the mean translational kinetic energy per molecule at ${temperature} K. Use kB = 1.38×10⁻²³ J K⁻¹.`, 1.5 * 1.38e-23 * temperature, "J", `Kmean = 3kBT/2 = 1.5(1.38×10⁻²³)(${temperature})`);
      if (mode === 5) {
        const firstT = 200 + 20 * n;
        const secondT = firstT * 2;
        return draft(`An ideal gas warms from ${firstT} K to ${secondT} K. Find the ratio of its final to initial rms speed.`, Math.sqrt(secondT / firstT), "", `c₂/c₁ = √(T₂/T₁) = √(${secondT}/${firstT})`);
      }
      if (mode === 6) return draft(`Find the mean translational kinetic energy per mole at ${temperature} K. Use R = 8.31 J mol⁻¹ K⁻¹.`, 1.5 * 8.31 * temperature, "J mol⁻¹", `Kmean,mol = 3RT/2 = 1.5(8.31)(${temperature})`);
      if (mode === 7) return draft(`Find the most probable speed of a gas at ${temperature} K with molar mass ${molarMass} kg mol⁻¹. Use R = 8.31 J mol⁻¹ K⁻¹.`, Math.sqrt(2 * 8.31 * temperature / molarMass), "m s⁻¹", `cmp = √(2RT/M) = √[2(8.31)(${temperature})/${molarMass}]`);
      if (mode === 8) return draft(`Find the mean speed of a gas at ${temperature} K with molar mass ${molarMass} kg mol⁻¹. Use R = 8.31 J mol⁻¹ K⁻¹.`, Math.sqrt(8 * 8.31 * temperature / (Math.PI * molarMass)), "m s⁻¹", `cmean = √(8RT/πM) = √[8(8.31)(${temperature})/(π×${molarMass})]`);
      const volume = 0.02 + n / 100;
      const moles = 1 + n / 5;
      return draft(`${moles} mol of ideal gas occupies ${volume} m³ at ${temperature} K. Find its pressure. Use R = 8.31 J mol⁻¹ K⁻¹.`, moles * 8.31 * temperature / volume, "Pa", `P = nRT/V = ${moles}(8.31)(${temperature})/${volume}`);
    }
    case "Oscillations and Waves": {
      const mass = 0.2 + n / 10;
      const spring = 20 + 5 * n;
      const period = 0.2 + n / 10;
      if (mode === 0) return draft(`A ${mass} kg mass is attached to a spring of constant ${spring} N m⁻¹. Find the oscillation period.`, 2 * Math.PI * Math.sqrt(mass / spring), "s", `T = 2π√(m/k) = 2π√(${mass}/${spring})`);
      if (mode === 1) {
        const length = 0.2 + n / 10;
        return draft(`Find the period of a simple pendulum of length ${length} m. Take g = 10 m s⁻².`, 2 * Math.PI * Math.sqrt(length / g), "s", `T = 2π√(L/g) = 2π√(${length}/10)`);
      }
      if (mode === 2) {
        const amplitude = 0.02 * n;
        const omega = 2 * Math.PI / period;
        return draft(`An oscillator has period ${period} s and amplitude ${amplitude} m. Find its maximum speed.`, omega * amplitude, "m s⁻¹", `vmax = ωA = (2π/${period})(${amplitude})`);
      }
      if (mode === 3) {
        const amplitude = 0.01 * n;
        const omega = 2 * Math.PI / period;
        return draft(`An oscillator has period ${period} s and amplitude ${amplitude} m. Find its maximum acceleration.`, omega ** 2 * amplitude, "m s⁻²", `amax = ω²A = (2π/${period})²(${amplitude})`);
      }
      if (mode === 4) {
        const amplitude = 0.02 * n;
        return draft(`A ${mass} kg oscillator on a ${spring} N m⁻¹ spring has amplitude ${amplitude} m. Find its total energy.`, 0.5 * spring * amplitude ** 2, "J", `E = ½kA² = ½(${spring})(${amplitude})²`);
      }
      if (mode === 5) {
        const frequency = 2 + n;
        const wavelength = 0.5 + n / 10;
        return draft(`A wave has frequency ${frequency} Hz and wavelength ${wavelength} m. Find its speed.`, frequency * wavelength, "m s⁻¹", `v = fλ = ${frequency}(${wavelength})`);
      }
      if (mode === 6) {
        const tension = 10 + 5 * n;
        const linearDensity = 0.01 * n;
        return draft(`A stretched string has tension ${tension} N and linear density ${linearDensity} kg m⁻¹. Find the wave speed.`, Math.sqrt(tension / linearDensity), "m s⁻¹", `v = √(T/μ) = √(${tension}/${linearDensity})`);
      }
      if (mode === 7) {
        const first = 100 + 10 * n;
        const second = first + 3 + n;
        return draft(`Two tuning forks have frequencies ${first} Hz and ${second} Hz. Find the beat frequency.`, Math.abs(second - first), "Hz", `fbeat = |f₂ − f₁| = |${second} − ${first}|`);
      }
      if (mode === 8) {
        const waveSpeed = 300 + 20 * n;
        const length = 0.5 + n / 10;
        return draft(`An open pipe of length ${length} m contains air with sound speed ${waveSpeed} m s⁻¹. Find its fundamental frequency.`, waveSpeed / (2 * length), "Hz", `f₁ = v/(2L) = ${waveSpeed}/(2×${length})`);
      }
      const waveSpeed = 300 + 20 * n;
      const length = 0.5 + n / 10;
      return draft(`A pipe closed at one end has length ${length} m. If sound speed is ${waveSpeed} m s⁻¹, find its fundamental frequency.`, waveSpeed / (4 * length), "Hz", `f₁ = v/(4L) = ${waveSpeed}/(4×${length})`);
    }
  }
}

const jeeMainClass11PhysicsDifficultyGroups: QuestionBankItem[] = JEE_MAIN_CLASS11_CHAPTERS.flatMap(
  ({ chapter, slug }) =>
    (["BASIC", "MODERATE", "HARD"] as const).flatMap((difficulty) =>
      createGroup(
        {
          exam: "JEE_MAIN",
          academicClass: "CLASS_11",
          chapter,
          difficulty,
          slug: `jee-main-class11-${slug}`,
          numericPrecision: 3,
        },
        Array.from({ length: 50 }, (_, index) => class11PhysicsDraft(chapter, difficulty, index)),
      ),
    ),
);

// JEE Advanced has no official XI/XII split; its classes here use conventional chapter mapping.
export const questionBank: QuestionBankItem[] = [
  ...jeeMainClass11PhysicsDifficultyGroups,
  ...createGroup(
    {
      exam: "JEE_MAIN",
      academicClass: "CLASS_11",
      chapter: "Units and Measurements",
      difficulty: "BASIC",
      slug: "units-and-measurements",
    },
    mainClass11Units,
  ),
  ...createGroup(
    {
      exam: "JEE_ADVANCED",
      academicClass: "CLASS_11",
      chapter: "Kinematics",
      difficulty: "MODERATE",
      slug: "kinematics",
    },
    advancedClass11Kinematics,
  ),
  ...createGroup(
    {
      exam: "JEE_MAIN",
      academicClass: "CLASS_12",
      chapter: "Current Electricity",
      difficulty: "MODERATE",
      slug: "current-electricity",
    },
    mainClass12Current,
  ),
  ...createGroup(
    {
      exam: "JEE_ADVANCED",
      academicClass: "CLASS_12",
      chapter: "Ray Optics and Optical Instruments",
      difficulty: "MODERATE",
      slug: "ray-optics",
    },
    advancedClass12RayOptics,
  ),
  ...createGroup(
    {
      exam: "JEE_MAIN",
      academicClass: "CLASS_11",
      chapter: "Units and Measurements",
      difficulty: "MODERATE",
      slug: "units-and-measurements",
      numericPrecision: 2,
    },
    mainClass11UnitsModerate,
  ),
  ...createGroup(
    {
      exam: "JEE_MAIN",
      academicClass: "CLASS_11",
      chapter: "Units and Measurements",
      difficulty: "HARD",
      slug: "units-and-measurements",
      numericPrecision: 2,
    },
    mainClass11UnitsHard,
  ),
  ...createGroup(
    {
      exam: "JEE_ADVANCED",
      academicClass: "CLASS_11",
      chapter: "Kinematics",
      difficulty: "BASIC",
      slug: "kinematics",
      numericPrecision: 2,
    },
    advancedClass11KinematicsBasic,
  ),
  ...createGroup(
    {
      exam: "JEE_ADVANCED",
      academicClass: "CLASS_11",
      chapter: "Kinematics",
      difficulty: "HARD",
      slug: "kinematics",
      numericPrecision: 2,
    },
    advancedClass11KinematicsHard,
  ),
  ...createGroup(
    {
      exam: "JEE_MAIN",
      academicClass: "CLASS_12",
      chapter: "Current Electricity",
      difficulty: "BASIC",
      slug: "current-electricity",
      numericPrecision: 2,
    },
    mainClass12CurrentBasic,
  ),
  ...createGroup(
    {
      exam: "JEE_MAIN",
      academicClass: "CLASS_12",
      chapter: "Current Electricity",
      difficulty: "HARD",
      slug: "current-electricity",
      numericPrecision: 2,
    },
    mainClass12CurrentHard,
  ),
  ...createGroup(
    {
      exam: "JEE_ADVANCED",
      academicClass: "CLASS_12",
      chapter: "Ray Optics and Optical Instruments",
      difficulty: "BASIC",
      slug: "ray-optics",
      numericPrecision: 2,
    },
    advancedClass12RayOpticsBasic,
  ),
  ...createGroup(
    {
      exam: "JEE_ADVANCED",
      academicClass: "CLASS_12",
      chapter: "Ray Optics and Optical Instruments",
      difficulty: "HARD",
      slug: "ray-optics",
      numericPrecision: 2,
    },
    advancedClass12RayOpticsHard,
  ),
];
