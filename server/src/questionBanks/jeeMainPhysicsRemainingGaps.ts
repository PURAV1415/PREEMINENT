import { defaultMarking } from "./helpers.js";
import type { QuestionBankItem, QuestionDifficulty, OptionLabel } from "./types.js";

// Remaining NTA 2026 Physics units mapped to the approved NCERT Class XII allocation.
type Draft = {
  text: string;
  answer: number;
  unit: string;
  working: string;
};

type Family = (n: number) => Draft;

const labelOrder: OptionLabel[] = ["A", "B", "C", "D"];
const format = (value: number): string =>
  Number.isFinite(value) ? Number(value.toPrecision(5)).toString() : "0";
let questionSequence = 0;

function makeItem(
  chapter: string,
  slug: string,
  difficulty: QuestionDifficulty,
  index: number,
  draft: Draft,
): QuestionBankItem {
  const sequence = ++questionSequence;
  const correct = format(draft.answer);
  const unit = draft.unit ? ` ${draft.unit}` : "";
  const scale = Math.max(1, Math.abs(draft.answer) * 0.1);
  const fraction = 0.08 + sequence * 0.0001;
  const candidates = [
    draft.answer * 2,
    draft.answer / 2,
    draft.answer + scale * fraction,
    draft.answer - scale * fraction,
    draft.answer + scale * (0.4 + fraction),
    draft.answer - scale * (0.4 + fraction),
    draft.answer * 3,
    0,
  ];
  const distractors: string[] = [];
  for (const candidate of candidates) {
    const option = format(candidate);
    if (option !== correct && !distractors.includes(option)) distractors.push(option);
    if (distractors.length === 3) break;
  }
  let adjustment = 1;
  while (distractors.length < 3) {
    const option = format(draft.answer + adjustment * 11);
    if (option !== correct && !distractors.includes(option)) distractors.push(option);
    adjustment++;
  }

  const answerIndex = index % 4;
  const values = [...distractors];
  values.splice(answerIndex, 0, correct);
  const { marks, negativeMarks } = defaultMarking("JEE_MAIN", "Physics", "MCQ");
  return {
    id: `jee-main-physics-xii-${slug}-${difficulty.toLowerCase()}-${String(index + 1).padStart(3, "0")}`,
    exam: "JEE_MAIN",
    academicClass: "CLASS_12",
    subject: "Physics",
    chapter,
    difficulty,
    type: "MCQ",
    text: draft.text.replace(/\d+\.\d{5,}/g, (value) => format(Number(value))),
    options: values.map((text, optionIndex) => ({
      label: labelOrder[optionIndex],
      text: `${text}${unit}`,
    })),
    correctAnswer: labelOrder[answerIndex],
    explanation: `${draft.working}; answer = ${correct}${unit}.`,
    marks,
    negativeMarks,
  };
}

function makeChapter(
  chapter: string,
  slug: string,
  familiesByLevel: Record<QuestionDifficulty, Family[]>,
): QuestionBankItem[] {
  return (["BASIC", "MODERATE", "HARD"] as const).flatMap((difficulty) =>
    Array.from({ length: 50 }, (_, index) => {
      const family = familiesByLevel[difficulty][index % 10];
      const variant = Math.floor(index / 10) + 1;
      const tierOffset = difficulty === "BASIC" ? 0 : difficulty === "MODERATE" ? 5 : 10;
      const draft = family(variant + tierOffset);
      return makeItem(chapter, slug, difficulty, index, draft);
    }),
  );
}

const emiBasic: Family[] = [
  (n) => {
    const turns = 20 + 5 * n, flux = 0.1 + 0.02 * n, time = 0.1;
    return { text: `${turns} turns link a flux change of ${flux} Wb in ${time} s. Find the induced emf.`, answer: turns * flux / time, unit: "V", working: "ε = NΔΦ/Δt" };
  },
  (n) => {
    const field = 0.2 + 0.05 * n, length = 0.4 + 0.1 * n, speed = 2 + n;
    return { text: `A ${length} m rod moves at ${speed} m s⁻¹ perpendicular to both its length and a ${field} T field. Find its motional emf.`, answer: field * length * speed, unit: "V", working: "ε = Blv" };
  },
  (n) => {
    const flux = 0.2 + 0.05 * n, resistance = 2 + n;
    return { text: `A single loop's flux changes by ${flux} Wb. If its resistance is ${resistance} Ω, find the induced charge.`, answer: flux / resistance, unit: "C", working: "Q = ΔΦ/R" };
  },
  (n) => {
    const inductance = 0.2 + 0.1 * n, current = 1 + n, time = 0.2;
    return { text: `Current in a ${inductance} H inductor changes by ${current} A in ${time} s. Find the induced emf magnitude.`, answer: inductance * current / time, unit: "V", working: "ε = LΔI/Δt" };
  },
  (n) => {
    const inductance = 0.1 + 0.02 * n, current = 2 + n;
    return { text: `Find the energy stored in a ${inductance} H inductor carrying ${current} A.`, answer: 0.5 * inductance * current ** 2, unit: "J", working: "U = ½LI²" };
  },
  (n) => {
    const frequency = 10 + 5 * n, inductance = 0.01 + 0.002 * n;
    return { text: `An inductor of ${inductance} H is connected to ${frequency} Hz AC. Find its reactance using π = 3.14.`, answer: 2 * 3.14 * frequency * inductance, unit: "Ω", working: "Xₗ = 2πfL" };
  },
  (n) => {
    const frequency = 100 + 10 * n, capacitance = (1 + n) * 10;
    return { text: `A ${capacitance} μF capacitor is on ${frequency} Hz AC. Find Xc using π = 3.14.`, answer: 1e6 / (2 * 3.14 * frequency * capacitance), unit: "Ω", working: "Xc = 1/(2πfC)" };
  },
  (n) => {
    const primaryTurns = 500 + 50 * n, secondaryTurns = 100 + 10 * n, secondaryVoltage = 12 + 2 * n;
    return { text: `An ideal transformer has ${primaryTurns} primary and ${secondaryTurns} secondary turns. If Vs = ${secondaryVoltage} V, find Vp.`, answer: secondaryVoltage * primaryTurns / secondaryTurns, unit: "V", working: "Vp/Vs = Np/Ns" };
  },
  (n) => {
    const peak = 100 + 10 * n;
    return { text: `An AC source has peak voltage ${peak} V. Find its rms voltage to three significant figures.`, answer: peak / Math.sqrt(2), unit: "V", working: "Vrms = V₀/√2" };
  },
  (n) => {
    const inductance = 0.1 + 0.02 * n, capacitance = (100 / (1 + n)) * 1e-6;
    return { text: `An LC circuit has L = ${inductance} H and C = ${(capacitance * 1e6).toPrecision(3)} μF. Find its resonance frequency.`, answer: 1 / (2 * 3.14 * Math.sqrt(inductance * capacitance)), unit: "Hz", working: "f₀ = 1/(2π√LC)" };
  },
];

const emiModerate: Family[] = [
  ...emiBasic.slice(0, 5),
  (n) => {
    const resistance = 5 + n, inductive = 12 + 2 * n, capacitive = 4 + n;
    return { text: `A series LCR circuit has R = ${resistance} Ω, Xₗ = ${inductive} Ω and Xc = ${capacitive} Ω. Find its impedance.`, answer: Math.hypot(resistance, inductive - capacitive), unit: "Ω", working: "Z = √[R² + (Xₗ − Xc)²]" };
  },
  (n) => {
    const voltage = 120 + 10 * n, impedance = 12 + 2 * n;
    return { text: `An AC source of ${voltage} V rms is connected to an impedance of ${impedance} Ω. Find the rms current.`, answer: voltage / impedance, unit: "A", working: "Irms = Vrms/Z" };
  },
  (n) => {
    const primaryTurns = 200 + 20 * n, secondaryTurns = 500 + 50 * n, primaryVoltage = 12 + 2 * n;
    return { text: `An ideal transformer has ${primaryTurns} primary and ${secondaryTurns} secondary turns. Find Vs for Vp = ${primaryVoltage} V.`, answer: primaryVoltage * secondaryTurns / primaryTurns, unit: "V", working: "Vs/Vp = Ns/Np" };
  },
  (n) => {
    const voltage = 100 + 10 * n, current = 2 + n, phase = Math.acos(0.6);
    return { text: `A ${voltage} V rms source supplies ${current} A rms at power factor 0.6. Find the average power.`, answer: voltage * current * Math.cos(phase), unit: "W", working: "P = Vrms Irms cosφ" };
  },
  (n) => {
    const turns = 20 + 5 * n, flux = 0.04 + 0.01 * n, time = 0.02;
    return { text: `Flux through each of ${turns} turns falls uniformly from ${flux} Wb to zero in ${time} s. Find the average emf.`, answer: turns * flux / time, unit: "V", working: "εavg = NΔΦ/Δt" };
  },
];

const emiHard: Family[] = [
  (n) => {
    const field = 0.2 + 0.05 * n, length = 0.5 + 0.1 * n, speed = 3 + n, resistance = 2 + n;
    return { text: `A rod of length ${length} m moves at ${speed} m s⁻¹ perpendicular to its length and a ${field} T field. Circuit resistance is ${resistance} Ω. Find induced current.`, answer: field * length * speed / resistance, unit: "A", working: "I = Blv/R" };
  },
  (n) => {
    const turns = 30 + 5 * n, area = 0.02 + 0.005 * n, field = 0.5 + 0.1 * n, time = 0.1;
    return { text: `The normal to each of ${turns} coil turns rotates from perpendicular to parallel to a ${field} T field. Coil area is ${area} m²; rotation takes ${time} s. Find average emf.`, answer: turns * area * field / time, unit: "V", working: "εavg = NΔ(BA)/Δt" };
  },
  (n) => {
    const inductance = 0.2 + 0.05 * n, current = 2 + n, resistance = 4 + n;
    return { text: `A ${inductance} H coil carrying ${current} A is disconnected through a ${resistance} Ω resistor. Find its initial stored energy.`, answer: 0.5 * inductance * current ** 2, unit: "J", working: "U = ½LI²" };
  },
  (n) => {
    const resistance = 6 + n, inductive = 8 + n, capacitive = 2 + n, voltage = 100 + 10 * n;
    const impedance = Math.hypot(resistance, inductive - capacitive);
    return { text: `A series circuit has R = ${resistance} Ω, Xₗ = ${inductive} Ω, Xc = ${capacitive} Ω and Vrms = ${voltage} V. Find Irms.`, answer: voltage / impedance, unit: "A", working: "I = V/√[R² + (Xₗ − Xc)²]" };
  },
  (n) => {
    const frequency = 50 + 10 * n, inductance = 0.02 + 0.005 * n, capacitance = 100 / (1 + n);
    const xl = 2 * 3.14 * frequency * inductance, xc = 1e6 / (2 * 3.14 * frequency * capacitance);
    return { text: `At ${frequency} Hz, a series circuit has L = ${inductance} H, C = ${capacitance.toPrecision(3)} μF and R = 10 Ω. Find its impedance.`, answer: Math.hypot(10, xl - xc), unit: "Ω", working: "Z = √[R² + (2πfL − 1/(2πfC))²]" };
  },
  (n) => {
    const primaryTurns = 100 + 10 * n, secondaryTurns = 500 + 50 * n, primaryVoltage = 20 + 2 * n;
    return { text: `An ideal transformer has Np = ${primaryTurns}, Ns = ${secondaryTurns}, and Vp = ${primaryVoltage} V. Find its secondary voltage.`, answer: primaryVoltage * secondaryTurns / primaryTurns, unit: "V", working: "Vs/Vp = Ns/Np" };
  },
  (n) => {
    const peak = 50 + 10 * n, resistance = 5 + n;
    return { text: `A sinusoidal source has peak voltage ${peak} V across a ${resistance} Ω resistor. Find the average power.`, answer: peak ** 2 / (2 * resistance), unit: "W", working: "Pavg = Vrms²/R = V₀²/(2R)" };
  },
  (n) => {
    const flux = 0.02 + 0.01 * n, resistance = 2 + n, turns = 10 + n;
    return { text: `Flux per turn changes by ${flux} Wb in a ${turns}-turn coil of resistance ${resistance} Ω. Find total induced charge.`, answer: turns * flux / resistance, unit: "C", working: "Q = NΔΦ/R" };
  },
  (n) => {
    const voltage = 120 + 10 * n, resistance = 8 + n, reactance = 6 + n;
    const current = voltage / Math.hypot(resistance, reactance);
    return { text: `A series RL circuit has R = ${resistance} Ω, XL = ${reactance} Ω and Vrms = ${voltage} V. Find the rms current.`, answer: current, unit: "A", working: "Irms = Vrms/√(R² + XL²)" };
  },
  (n) => {
    const frequency = 50 + 5 * n, capacitance = (10 + n) * 10, voltage = 100 + 10 * n;
    const xc = 1e6 / (2 * 3.14 * frequency * capacitance);
    return { text: `A ${capacitance} μF capacitor at ${frequency} Hz has ${voltage} V rms across it. Find rms current.`, answer: voltage / xc, unit: "A", working: "I = V/Xc = 2πfCV" };
  },
];

const emWaveFamilies: Family[] = [
  (n) => {
    const wavelength = 1 + n;
    return { text: `An electromagnetic wave has wavelength ${wavelength} m in vacuum. Find its frequency in MHz.`, answer: 300 / wavelength, unit: "MHz", working: "f = c/λ, with c = 3×10⁸ m s⁻¹" };
  },
  (n) => {
    const frequency = 2 + n;
    return { text: `An EM wave has frequency ${frequency} MHz. Find its period in microseconds.`, answer: 1 / frequency, unit: "μs", working: "T = 1/f" };
  },
  (n) => {
    const magnetic = 1 + n;
    return { text: `The magnetic-field amplitude of a plane EM wave is ${magnetic} μT. Find its electric-field amplitude.`, answer: magnetic * 300, unit: "V/m", working: "E₀ = cB₀" };
  },
  (n) => {
    const electric = 300 + 30 * n;
    return { text: `A plane EM wave has electric-field amplitude ${electric} V/m. Find its magnetic-field amplitude in μT.`, answer: electric / 300, unit: "μT", working: "B₀ = E₀/c" };
  },
  (n) => {
    const electric = 10 + n;
    return { text: `For peak electric field ${electric} V/m, estimate average intensity using ½cε₀E₀² and cε₀/2 = 1.33×10⁻³.`, answer: 0.00133 * electric ** 2, unit: "W/m²", working: "Iavg = ½cε₀E₀²" };
  },
  (n) => {
    const rate = (1 + n) * 1e6;
    return { text: `Electric flux through a surface changes at ${rate.toExponential(2)} V·m/s. Find displacement current using ε₀ = 8.85×10⁻¹² F/m.`, answer: 8.85e-12 * rate * 1e6, unit: "μA", working: "Id = ε₀ dΦE/dt; convert A to μA" };
  },
  (n) => {
    const frequency = 3 + n, wavelength = 300 / frequency;
    return { text: `An EM wave has frequency ${frequency} MHz. Find its wavelength in metres in vacuum.`, answer: wavelength, unit: "m", working: "λ = c/f, with c = 300 m MHz" };
  },
  (n) => {
    const wavelength = 100 + 20 * n;
    return { text: `A radio wave has wavelength ${wavelength} m in vacuum. Find its frequency in MHz.`, answer: 300 / wavelength, unit: "MHz", working: "f = c/λ" };
  },
  (n) => {
    const frequency = 1 + n, energy = 4.136 * frequency;
    return { text: `A photon has frequency ${frequency} PHz. Find its energy in eV using h = 4.136×10⁻¹⁵ eV·s.`, answer: energy, unit: "eV", working: "E = hf" };
  },
  (n) => {
    const intensity = 300 + 30 * n;
    return { text: `An EM beam of intensity ${intensity} W/m² is fully absorbed. Find radiation pressure using c = 3×10⁸ m/s.`, answer: intensity / 3e8, unit: "Pa", working: "p = I/c for complete absorption" };
  },
];

const waveOpticsFamilies: Family[] = [
  (n) => {
    const wavelength = 500 + 20 * n, distance = 1 + 0.1 * n, slitGap = 0.2 + 0.02 * n;
    return { text: `In YDSE, λ = ${wavelength} nm, screen distance = ${distance} m and slit gap = ${slitGap} mm. Find fringe width.`, answer: wavelength * distance / slitGap / 1000, unit: "mm", working: "β = λD/d" };
  },
  (n) => {
    const wavelength = 500 + 20 * n, distance = 1 + 0.1 * n, slitGap = 0.2 + 0.02 * n, order = 2 + n % 4;
    const beta = wavelength * distance / slitGap / 1000;
    return { text: `In YDSE, β = ${beta.toPrecision(3)} mm. Find the position of the ${order}th bright fringe from the centre.`, answer: order * beta, unit: "mm", working: "yₘ = mβ" };
  },
  (n) => {
    const wavelength = 600 + 10 * n, slit = 0.1 + 0.02 * n, order = 1 + n % 3;
    return { text: `A slit of width ${slit} mm is illuminated by ${wavelength} nm light. Find the small-angle position of the ${order}th minimum in mrad.`, answer: order * wavelength / (slit * 1000), unit: "mrad", working: "a sinθ = mλ; for small θ, θ ≈ mλ/a" };
  },
  (n) => {
    const path = (1 + n) / 4;
    return { text: `Two coherent rays have path difference ${path} wavelengths. Find their phase difference in degrees.`, answer: path * 360, unit: "°", working: "φ = 2πΔ/λ" };
  },
  (n) => {
    const intensity = 80 + 10 * n, angle = n % 2 === 0 ? 60 : 30;
    const factor = angle === 60 ? 0.25 : 0.75;
    return { text: `Unpolarized light of intensity ${intensity} W/m² passes an ideal polarizer, then an analyzer at ${angle}°. Find the final intensity.`, answer: intensity * 0.5 * factor, unit: "W/m²", working: "I = (I₀/2)cos²θ" };
  },
  (n) => {
    const refractiveIndex = 1.2 + 0.1 * n;
    return { text: `Light is Brewster-polarized at an incidence angle whose tangent is ${refractiveIndex}. Find the refractive index of the surface.`, answer: refractiveIndex, unit: "", working: "At Brewster angle, n = tan iₚ" };
  },
  (n) => {
    const refractiveIndex = 1.3 + 0.05 * n, thickness = 10 + 2 * n;
    return { text: `A plate of thickness ${thickness} μm and refractive index ${refractiveIndex} is inserted normally. Find its optical path excess.`, answer: (refractiveIndex - 1) * thickness, unit: "μm", working: "Optical path excess = (n − 1)t" };
  },
  (n) => {
    const slitGap = 0.2 + 0.02 * n;
    const distance = 1 + 0.1 * n, thickness = 1 + n, refractiveIndex = 1.2 + 0.02 * n;
    const shift = distance * (refractiveIndex - 1) * thickness / slitGap;
    return { text: `In YDSE, a ${thickness} μm sheet of index ${refractiveIndex} is placed before one slit. D = ${distance} m, d = ${slitGap} mm. Find the fringe shift.`, answer: shift, unit: "mm", working: "x₀ = D(μ − 1)t/d" };
  },
  (n) => {
    const wavelength = 500 + 20 * n, slitWidth = 0.1 + 0.02 * n;
    return { text: `A single slit of width ${slitWidth} mm is lit with wavelength ${wavelength} nm. Find the angular width of the central maximum in mrad.`, answer: 2 * wavelength / (slitWidth * 1000), unit: "mrad", working: "Central width ≈ 2λ/a" };
  },
  (n) => {
    const fringeWidth = 0.5 + 0.1 * n, screenSpan = 10 + n ** 2;
    return { text: `A YDSE screen spans ${screenSpan} mm and fringe width is ${fringeWidth} mm. How many fringe spacings fit across it?`, answer: screenSpan / fringeWidth, unit: "spacings", working: "Number of spacings = screen span/β" };
  },
];

const dualNatureFamilies: Family[] = [
  (n) => {
    const wavelength = 400 + 20 * n;
    return { text: `Find the energy of a photon of wavelength ${wavelength} nm using hc = 1240 eV·nm.`, answer: 1240 / wavelength, unit: "eV", working: "E = hc/λ" };
  },
  (n) => {
    const frequency = 1 + n, workFunction = 1 + 0.2 * (n % 5);
    return { text: `Light of frequency ${frequency} PHz hits a metal of work function ${workFunction} eV. Find Kmax using h = 4.14 eV·fs.`, answer: Math.max(0, 4.14 * frequency - workFunction), unit: "eV", working: "Kmax = hf − φ" };
  },
  (n) => {
    const wavelength = 200 + 5 * n, workFunction = 1 + 0.1 * n;
    return { text: `A metal has work function ${workFunction} eV and is illuminated by ${wavelength} nm light. Find Kmax.`, answer: Math.max(0, 1240 / wavelength - workFunction), unit: "eV", working: "Kmax = hc/λ − φ" };
  },
  (n) => {
    const voltage = (1 + n) ** 2;
    return { text: `An electron is accelerated from rest through ${voltage} V. Find its de Broglie wavelength using λ(nm) = 1.227/√V.`, answer: 1.227 / Math.sqrt(voltage), unit: "nm", working: "λ = 1.227/√V nm" };
  },
  (n) => {
    const workFunction = 1 + 0.2 * n;
    return { text: `A metal has work function ${workFunction} eV. Find its threshold wavelength using hc = 1240 eV·nm.`, answer: 1240 / workFunction, unit: "nm", working: "λ₀ = hc/φ" };
  },
  (n) => {
    const wavelength = 200 + 10 * n, power = 1 + n;
    const photonEnergy = 1240 / wavelength * 1.602e-19;
    return { text: `A ${power} μW monochromatic beam has wavelength ${wavelength} nm. Find photons emitted per second.`, answer: power * 1e-6 / photonEnergy, unit: "s⁻¹", working: "Photon rate = optical power/(hc/λ)" };
  },
  (n) => {
    const frequency = 5 + n, workFunction = 2 + 0.1 * n;
    return { text: `Stopping potential for light of ${frequency} PHz is measured as ${4.14 * frequency - workFunction} V. Find the metal work function.`, answer: workFunction, unit: "eV", working: "φ = hf − eVs; in eV, eVs = Vs" };
  },
  (n) => {
    const wavelength = 400 + 20 * n;
    return { text: `Find the momentum of a photon of wavelength ${wavelength} nm using hc = 1.986×10⁻²⁵ J·m.`, answer: 1.986e-25 / (wavelength * 1e-9 * 3e8), unit: "kg m/s", working: "p = h/λ = (hc/λ)/c" };
  },
  (n) => {
    const potential = 4 + n;
    return { text: `An electron's de Broglie wavelength is given by 1.227/√V nm. Find V when λ = ${1.227 / Math.sqrt(potential)} nm.`, answer: potential, unit: "V", working: "V = (1.227/λ)²" };
  },
  (n) => {
    const wavelength = 250 + 15 * n, workFunction = 1 + 0.1 * n;
    return { text: `Light of wavelength ${wavelength} nm ejects electrons with Kmax = ${1240 / wavelength - workFunction} eV. Find the work function.`, answer: workFunction, unit: "eV", working: "φ = hc/λ − Kmax" };
  },
];

const atomNucleusFamilies: Family[] = [
  (n) => {
    const principal = 1 + n % 5, charge = 1 + n % 3;
    return { text: `Find the Bohr radius of the n = ${principal} orbit in a hydrogen-like ion with Z = ${charge}, using a₀ = 0.0529 nm.`, answer: 0.0529 * principal ** 2 / charge, unit: "nm", working: "rₙ = 0.0529n²/Z nm" };
  },
  (n) => {
    const principal = 1 + n % 5, charge = 1 + n % 3;
    return { text: `Find the energy of the n = ${principal} level of a hydrogen-like ion with Z = ${charge}. Use Eₙ = −13.6Z²/n² eV.`, answer: -13.6 * charge ** 2 / principal ** 2, unit: "eV", working: "Eₙ = −13.6Z²/n²" };
  },
  (n) => {
    const initial = 2 + n, final = 1;
    const energy = 13.6 * (1 / final ** 2 - 1 / initial ** 2);
    return { text: `A hydrogen atom falls from n = ${initial} to n = ${final}. Find the emitted photon energy.`, answer: energy, unit: "eV", working: "Eγ = 13.6(1/nf² − 1/ni²) eV" };
  },
  (n) => {
    const massDefect = 0.01 + 0.002 * n;
    return { text: `A nucleus has mass defect ${massDefect} u. Find its binding energy using 1 u = 931.5 MeV/c².`, answer: massDefect * 931.5, unit: "MeV", working: "B.E. = Δm × 931.5 MeV" };
  },
  (n) => {
    const massNumber = n;
    return { text: `Estimate the nuclear radius for mass number A = ${massNumber} using R = 1.2A^(1/3) fm.`, answer: 1.2 * Math.cbrt(massNumber), unit: "fm", working: "R = 1.2A^(1/3) fm" };
  },
  (n) => {
    const halfLives = 1 + n % 4, initial = (100 + 10 * n) * 2 ** halfLives;
    return { text: `A radioactive sample starts with ${initial} nuclei. How many remain after ${halfLives} half-lives?`, answer: initial / 2 ** halfLives, unit: "nuclei", working: "N = N₀/2ᵏ" };
  },
  (n) => {
    const halfLife = 2 + n, nuclei = (1 + n) * 1e6;
    return { text: `A sample contains ${nuclei.toExponential(2)} nuclei and has half-life ${halfLife} s. Find its activity.`, answer: Math.LN2 / halfLife * nuclei, unit: "Bq", working: "A = λN = (ln2/T₁/₂)N" };
  },
  (n) => {
    const protons = 2 + n, neutrons = 2 + 2 * n, mass = protons + neutrons;
    return { text: `A nucleus has ${protons} protons and ${neutrons} neutrons. Find its mass number.`, answer: mass, unit: "", working: "A = Z + N" };
  },
  (n) => {
    const time = (1 + n % 5) * 2, halfLife = 2, initial = (100 + 10 * n) * 2 ** (time / halfLife);
    return { text: `A sample has ${initial} atoms and half-life ${halfLife} h. Find the number left after ${time} h.`, answer: initial / 2 ** (time / halfLife), unit: "atoms", working: "N = N₀(½)^(t/T₁/₂)" };
  },
  (n) => {
    const binding = 7 + 0.1 * n, massNumber = 10 + n;
    return { text: `A nucleus of mass number ${massNumber} has binding energy ${binding * massNumber} MeV. Find binding energy per nucleon.`, answer: binding, unit: "MeV/nucleon", working: "B.E. per nucleon = total B.E./A" };
  },
];

const electronicFamilies: Family[] = [
  (n) => {
    const collector = 2 + n, base = 0.02 + 0.01 * n;
    return { text: `A transistor has collector current ${collector} mA and base current ${base} mA. Find current gain β.`, answer: collector / base, unit: "", working: "β = Ic/Ib" };
  },
  (n) => {
    const collector = 5 + n, base = 0.1 + 0.02 * n;
    return { text: `A transistor has Ic = ${collector} mA and Ib = ${base} mA. Find emitter current Ie.`, answer: collector + base, unit: "mA", working: "Ie = Ic + Ib" };
  },
  (n) => {
    const supply = 5 + n, resistor = 100 + 20 * n;
    return { text: `A silicon diode with 0.7 V drop is in series with ${resistor} Ω across ${supply} V. Find the current.`, answer: (supply - 0.7) / resistor * 1000, unit: "mA", working: "I = (V − 0.7)/R" };
  },
  (n) => {
    const frequency = 50 + 10 * n;
    return { text: `A full-wave rectifier is supplied with ${frequency} Hz AC. Find its ripple frequency.`, answer: 2 * frequency, unit: "Hz", working: "Full-wave ripple frequency = 2f" };
  },
  (n) => {
    const beta = 20 + 5 * n, base = 0.02 + 0.01 * n;
    return { text: `A transistor has β = ${beta} and base current ${base} mA. Find collector current.`, answer: beta * base, unit: "mA", working: "Ic = βIb" };
  },
  (n) => {
    const zener = 5 + n, supply = 10 + 2 * n, resistor = 100 + 10 * n;
    return { text: `A zener regulator holds ${zener} V from a ${supply} V source through ${resistor} Ω, with no load. Find zener current.`, answer: (supply - zener) / resistor * 1000, unit: "mA", working: "Iz = (Vs − Vz)/R" };
  },
  (n) => {
    const voltage = 5 + n, current = 2 + n;
    return { text: `An LED draws ${current} mA at ${voltage} V. Find its electrical power.`, answer: voltage * current, unit: "mW", working: "P(mW) = V × I(mA)" };
  },
  (n) => {
    const supply = 5 + n, upper = 1000 + 100 * n, lower = 2000 + 50 * n;
    return { text: `A divider has ${upper} Ω above and ${lower} Ω below a ${supply} V supply. Find the output across the lower resistor.`, answer: supply * lower / (upper + lower), unit: "V", working: "Vout = Vin Rlower/(Rupper + Rlower)" };
  },
  (n) => {
    const voltage = 1 + 0.1 * n, current = 2 + n;
    return { text: `A transistor carries ${current} mA at VCE = ${voltage} V. Find collector dissipation.`, answer: current * voltage, unit: "mW", working: "PC = VCE IC" };
  },
  (n) => {
    const supply = 9 + n, ledDrop = 2, current = 10 + n;
    return { text: `A ${ledDrop} V LED is run from ${supply} V at ${current} mA. Find the required series resistor.`, answer: (supply - ledDrop) / (current / 1000), unit: "Ω", working: "R = (Vs − VLED)/I" };
  },
];

const experimentalFamilies: Family[] = [
  (n) => {
    const main = 2 + n, vernier = 7 + n % 5, leastCount = 0.01;
    return { text: `A vernier caliper reads ${main} cm on the main scale and ${vernier} divisions coincide. LC = ${leastCount} cm. Find the reading.`, answer: main + vernier * leastCount, unit: "cm", working: "Reading = main-scale reading + vernier coincidence × LC" };
  },
  (n) => {
    const pitch = 0.5, divisions = 50 + 10 * n, coincident = 12 + n % 7;
    return { text: `A screw gauge has pitch ${pitch} mm and ${divisions} circular divisions. ${coincident} divisions coincide. Find the circular-scale reading.`, answer: pitch / divisions * coincident, unit: "mm", working: "LC = pitch/divisions; reading = coincidence × LC" };
  },
  (n) => {
    const length = 0.5 + 0.1 * n, time = 10 + n;
    return { text: `A pendulum makes 20 oscillations in ${time} s. Find g using T = ${time / 20} s and L = ${length} m, with π = 3.14.`, answer: 4 * 3.14 ** 2 * length / (time / 20) ** 2, unit: "m/s²", working: "g = 4π²L/T²" };
  },
  (n) => {
    const voltage = 2 + n, current = 0.1 + 0.02 * n;
    return { text: `In an Ohm's law experiment, V = ${voltage} V and I = ${current} A. Find the resistance.`, answer: voltage / current, unit: "Ω", working: "R = V/I" };
  },
  (n) => {
    const mass = 10 + 2 * n, volume = 2 + n;
    return { text: `A sample has mass ${mass} g and volume ${volume} cm³. Find its density.`, answer: mass / volume, unit: "g/cm³", working: "ρ = m/V" };
  },
  (n) => {
    const force = 10 + 2 * n, area = 1 + 0.2 * n, length = 1 + 0.1 * n, extension = 0.1 + 0.02 * n;
    return { text: `A ${length} m wire of area ${area} mm² extends ${extension} mm under ${force} N. Find Young's modulus in GPa.`, answer: force * length / (area * extension), unit: "GPa", working: "Y = FL/(AΔL); convert N/mm² to GPa" };
  },
  (n) => {
    const measured = 10 + n, uncertainty = 0.1 + 0.02 * n;
    return { text: `A length is measured as ${measured} cm with absolute uncertainty ±${uncertainty} cm. Find percentage uncertainty.`, answer: uncertainty / measured * 100, unit: "%", working: "Percentage uncertainty = (Δx/x)×100" };
  },
  (n) => {
    const positions = [1, 2, 3, 4, 5], times = positions.map((x) => x * (2 + n));
    const slope = (positions[4] - positions[0]) / (times[4] - times[0]);
    return { text: `A position-time graph passes through (t = ${times[0]} s, x = ${positions[0]} m) and (t = ${times[4]} s, x = ${positions[4]} m). Find its slope.`, answer: slope, unit: "m/s", working: "Slope = Δx/Δt" };
  },
  (n) => {
    const observed = 5 + n, zeroError = (n % 3 - 1) * 0.02;
    return { text: `A screw gauge shows ${observed} mm with zero error ${zeroError} mm. Find the corrected reading.`, answer: observed - zeroError, unit: "mm", working: "Correct reading = observed reading − zero error" };
  },
  (n) => {
    const readings = [10 + n, 10.2 + n, 9.9 + n, 10.1 + n];
    return { text: `Four repeated measurements are ${readings.join(", ")} mm. Find their arithmetic mean.`, answer: readings.reduce((sum, value) => sum + value, 0) / readings.length, unit: "mm", working: "Mean = sum of readings/number of readings" };
  },
];

const groups = [
  makeChapter("Electromagnetic Induction and Alternating Currents", "emi-ac", {
    BASIC: emiBasic,
    MODERATE: emiModerate,
    HARD: emiHard,
  }),
  makeChapter("Electromagnetic Waves", "electromagnetic-waves", {
    BASIC: emWaveFamilies,
    MODERATE: emWaveFamilies,
    HARD: emWaveFamilies,
  }),
  makeChapter("Wave Optics", "wave-optics", {
    BASIC: waveOpticsFamilies,
    MODERATE: waveOpticsFamilies,
    HARD: waveOpticsFamilies,
  }),
  makeChapter("Dual Nature of Matter and Radiation", "dual-nature", {
    BASIC: dualNatureFamilies,
    MODERATE: dualNatureFamilies,
    HARD: dualNatureFamilies,
  }),
  makeChapter("Atoms and Nuclei", "atoms-nuclei", {
    BASIC: atomNucleusFamilies,
    MODERATE: atomNucleusFamilies,
    HARD: atomNucleusFamilies,
  }),
  makeChapter("Electronic Devices", "electronic-devices", {
    BASIC: electronicFamilies,
    MODERATE: electronicFamilies,
    HARD: electronicFamilies,
  }),
  makeChapter("Experimental Skills", "experimental-skills", {
    BASIC: experimentalFamilies,
    MODERATE: experimentalFamilies,
    HARD: experimentalFamilies,
  }),
];

export const jeeMainPhysicsRemainingGaps: QuestionBankItem[] = groups.flat();
