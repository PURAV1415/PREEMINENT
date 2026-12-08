import { buildMcqGroup, computedMcq, type McqDraft } from "./helpers.js";
import type { QuestionBankItem } from "./types.js";

const electrostatics = "Electrostatics";
const magnetism = "Magnetic Effects of Current and Magnetism";

const fmt = (unit: string) => (value: number) => {
  const formatted = Number(value.toPrecision(3)).toString();
  return unit ? `${formatted} ${unit}` : formatted;
};

function numeric(
  chapter: string,
  text: string,
  answer: number,
  unit: string,
  seed: number,
  explanation: string,
): McqDraft {
  return computedMcq(
    chapter,
    text,
    answer,
    [answer * 2, answer / 2, answer * 1.5],
    fmt(unit),
    seed,
    explanation,
  );
}

function ten<T extends number[]>(
  rows: T[],
  create: (row: T, index: number) => McqDraft,
): McqDraft[] {
  return rows.map(create);
}

const electroBasic: McqDraft[] = [
  ...ten(
    [
      [2, 3, 30], [1, 4, 20], [3, 2, 30], [2, 5, 50], [4, 1, 40],
      [3, 5, 50], [1, 6, 30], [2, 7, 70], [4, 3, 60], [5, 2, 50],
    ],
    ([q1, q2, r], i) => numeric(
      electrostatics,
      `Charges ${q1} μC and ${q2} μC are ${r} cm apart in vacuum. Find the force magnitude.`,
      90 * q1 * q2 / (r * r),
      "N",
      i,
      "Coulomb's law gives F = 90 q1 q2/r² N for charges in μC and separation in cm.",
    ),
  ),
  ...ten(
    [
      [1, 30], [2, 30], [3, 30], [4, 40], [2, 20],
      [5, 50], [3, 20], [1, 10], [6, 60], [4, 20],
    ],
    ([q, r], i) => numeric(
      electrostatics,
      `Find the electric field at ${r} cm from an isolated positive ${q} μC point charge in vacuum.`,
      90000 * q / (r * r),
      "kV/m",
      10 + i,
      "For a point charge E = kq/r²; the result is converted to kV/m.",
    ),
  ),
  ...ten(
    [
      [2, 30], [1, 20], [3, 60], [4, 40], [5, 50],
      [2, 60], [3, 30], [6, 60], [4, 80], [5, 25],
    ],
    ([q, r], i) => numeric(
      electrostatics,
      `What is the potential at ${r} cm from an isolated positive ${q} μC point charge?`,
      900 * q / r,
      "kV",
      20 + i,
      "The point-charge potential is V = kq/r; 900q/r gives kV for q in μC and r in cm.",
    ),
  ),
  ...ten(
    [
      [1], [2], [3], [4], [5], [6], [7], [8], [9], [10],
    ],
    ([q], i) => numeric(
      electrostatics,
      `A Gaussian surface encloses ${q} nC. Find the outward electric flux in units of 10² N·m²/C.`,
      q / (8.854 * 0.1),
      "×10² N·m²/C",
      30 + i,
      "Gauss's law gives Φ = Q/ε₀; use ε₀ = 8.854×10⁻¹² F/m.",
    ),
  ),
  ...ten(
    [
      [10, 2], [20, 2], [30, 3], [40, 4], [50, 5],
      [60, 3], [80, 4], [90, 6], [100, 5], [120, 8],
    ],
    ([area, gap], i) => numeric(
      electrostatics,
      `Find the vacuum capacitance of parallel plates with area ${area} cm² and gap ${gap} mm.`,
      0.885 * area / gap,
      "pF",
      40 + i,
      "C = ε₀A/d; for A in cm² and d in mm, C = 0.885A/d pF.",
    ),
  ),
];

const electroModerate: McqDraft[] = [
  ...ten(
    [
      [1, 20, 2, 40], [2, 30, 3, 60], [1, 10, 4, 40], [3, 30, 2, 20],
      [4, 40, 1, 20], [2, 20, 5, 50], [3, 60, 6, 30], [5, 50, 2, 25],
      [4, 20, 3, 60], [6, 60, 1, 30],
    ],
    ([q1, r1, q2, r2], i) => numeric(
      electrostatics,
      `Two positive charges ${q1} μC and ${q2} μC are ${r1} cm and ${r2} cm from P in the same direction. Find E at P.`,
      90000 * (q1 / r1 ** 2 + q2 / r2 ** 2),
      "kV/m",
      i,
      "The fields point in the same direction, so add kq₁/r₁² and kq₂/r₂².",
    ),
  ),
  ...ten(
    [
      [1, 2], [2, 3], [3, 4], [4, 5], [5, 6],
      [2, 7], [3, 8], [4, 9], [5, 10], [6, 12],
    ],
    ([q, deltaV], i) => numeric(
      electrostatics,
      `A ${q} μC charge moves through a potential difference of ${deltaV} kV. Find the magnitude of work in mJ.`,
      q * deltaV,
      "mJ",
      10 + i,
      "Work magnitude is qΔV; μC multiplied by kV gives mJ.",
    ),
  ),
  ...ten(
    [
      [2, 3, 6], [3, 6, 9], [4, 8, 8], [2, 4, 8], [5, 10, 10],
      [3, 9, 18], [4, 6, 12], [5, 15, 30], [6, 12, 12], [8, 16, 16],
    ],
    ([c1, c2, c3], i) => numeric(
      electrostatics,
      `Capacitors ${c1}, ${c2} and ${c3} μF are connected in series. Find their equivalent capacitance.`,
      1 / (1 / c1 + 1 / c2 + 1 / c3),
      "μF",
      20 + i,
      "For series capacitors, 1/Ceq = 1/C₁ + 1/C₂ + 1/C₃.",
    ),
  ),
  ...ten(
    [
      [2, 10], [4, 10], [5, 20], [8, 5], [10, 6],
      [12, 5], [6, 20], [15, 4], [20, 3], [25, 2],
    ],
    ([cap, voltage], i) => numeric(
      electrostatics,
      `A ${cap} μF capacitor is charged to ${voltage} V. Find its stored energy in mJ.`,
      0.0005 * cap * voltage * voltage,
      "mJ",
      30 + i,
      "The stored energy is U = ½CV²; with C in μF, U = 0.0005CV² mJ.",
    ),
  ),
  ...ten(
    [
      [2, 3, 30], [3, 2, 60], [4, 5, 90], [5, 2, 30], [6, 3, 60],
      [2, 8, 60], [3, 7, 30], [4, 4, 60], [5, 6, 90], [6, 5, 30],
    ],
    ([p, field, angle], i) => numeric(
      electrostatics,
      `A dipole of moment ${p} μC·cm is in a ${field} kV/m field at ${angle}°. Find torque in μN·m.`,
      10 * p * field * Math.sin(angle * Math.PI / 180),
      "μN·m",
      40 + i,
      "Dipole torque is pE sin θ; the stated units give 10pE sin θ μN·m.",
    ),
  ),
];

const electroHard: McqDraft[] = [
  ...ten(
    [
      [2, 20, 1, 40], [3, 30, 2, 60], [4, 40, 3, 20], [5, 50, 2, 25],
      [6, 60, 4, 30], [7, 70, 3, 35], [8, 40, 2, 20], [9, 90, 5, 45],
      [4, 20, 6, 60], [5, 25, 3, 75],
    ],
    ([q1, r1, q2, r2], i) => numeric(
      electrostatics,
      `Charges ${q1} μC and ${q2} μC are at distances ${r1} cm and ${r2} cm from P. Their potentials add. Find V at P.`,
      900 * (q1 / r1 + q2 / r2),
      "kV",
      i,
      "Electric potential is a scalar: V = kq₁/r₁ + kq₂/r₂.",
    ),
  ),
  ...ten(
    [
      [2, 4, 8], [3, 6, 12], [4, 8, 16], [5, 10, 20], [6, 12, 24],
      [2, 6, 18], [3, 9, 27], [4, 12, 24], [5, 15, 30], [6, 18, 36],
    ],
    ([c1, c2, c3], i) => numeric(
      electrostatics,
      `Capacitors ${c1}, ${c2} and ${c3} μF are connected in parallel. Find the energy at 12 V in mJ.`,
      0.0005 * (c1 + c2 + c3) * 144,
      "mJ",
      10 + i,
      "Parallel capacitances add; use U = ½CeqV².",
    ),
  ),
  ...ten(
    [
      [3, 2], [4, 3], [5, 4], [6, 5], [8, 2],
      [10, 3], [12, 4], [15, 5], [18, 2], [20, 4],
    ],
    ([cap, dielectric], i) => numeric(
      electrostatics,
      `A capacitor has capacitance ${cap} μF. A dielectric of relative permittivity ${dielectric} fully fills it. Find new C in μF.`,
      cap * dielectric,
      "μF",
      20 + i,
      "With complete dielectric filling, C' = κC.",
    ),
  ),
  ...ten(
    [
      [1, 2, 5], [2, 3, 6], [3, 4, 8], [4, 5, 10], [5, 6, 12],
      [2, 5, 10], [3, 6, 12], [4, 8, 16], [5, 10, 15], [6, 12, 18],
    ],
    ([charge, va, vb], i) => numeric(
      electrostatics,
      `A ${charge} μC charge moves from ${va} kV to ${vb} kV. Find the magnitude of work by the electric field in mJ.`,
      charge * Math.abs(vb - va),
      "mJ",
      30 + i,
      "Work by the field has magnitude |q(Va−Vb)|; μC·kV equals mJ.",
    ),
  ),
  ...ten(
    [
      [2, 3, 30], [3, 4, 60], [4, 5, 45], [5, 6, 90], [6, 2, 30],
      [7, 3, 60], [8, 4, 45], [9, 5, 90], [10, 6, 30], [12, 2, 60],
    ],
    ([p, field, angle], i) => numeric(
      electrostatics,
      `A dipole with p = ${p} μC·cm is held at ${angle}° to E = ${field} kV/m. Find |potential energy| in μJ.`,
      10 * p * field * Math.abs(Math.cos(angle * Math.PI / 180)),
      "μJ",
      40 + i,
      "Dipole potential energy is U = −pE cos θ; convert units to μJ.",
    ),
  ),
];

const magnetBasic: McqDraft[] = [
  ...ten(
    [
      [1, 2, 3, 90], [2, 1, 4, 90], [3, 2, 2, 90], [4, 3, 2, 90],
      [2, 3, 5, 30], [3, 4, 2, 60], [5, 2, 3, 90], [1, 5, 4, 30],
      [4, 2, 5, 60], [6, 1, 3, 90],
    ],
    ([q, speed, field, angle], i) => numeric(
      magnetism,
      `A ${q} μC charge moves at ${speed}×10⁶ m/s in ${field} mT at ${angle}° to B. Find magnetic force in mN.`,
      q * speed * field * Math.sin(angle * Math.PI / 180),
      "mN",
      i,
      "The Lorentz-force magnitude is qvB sin θ; these units give the result in mN.",
    ),
  ),
  ...ten(
    [
      [2, 10], [3, 15], [4, 20], [5, 25], [6, 30],
      [2, 5], [3, 10], [4, 8], [5, 20], [6, 15],
    ],
    ([current, radius], i) => numeric(
      magnetism,
      `A long straight wire carries ${current} A. Find B at ${radius} cm from it in μT.`,
      20 * current / radius,
      "μT",
      10 + i,
      "For a long wire, B = μ₀I/(2πr) = 20I/r μT for r in cm.",
    ),
  ),
  ...ten(
    [
      [1, 2, 10], [2, 3, 15], [3, 2, 20], [4, 1, 10], [2, 5, 25],
      [3, 4, 20], [5, 2, 25], [4, 3, 15], [6, 2, 30], [2, 6, 20],
    ],
    ([turns, current, radius], i) => numeric(
      magnetism,
      `A circular coil has ${turns} turns, radius ${radius} cm and current ${current} A. Find B at its centre in mT.`,
      0.06283 * turns * current / radius,
      "mT",
      20 + i,
      "At a circular coil centre B = μ₀NI/(2R).",
    ),
  ),
  ...ten(
    [
      [2, 3, 4], [3, 4, 6], [4, 5, 5], [5, 2, 10], [6, 3, 9],
    ],
    ([i1, i2, distance], i) => numeric(
      magnetism,
      `Parallel wires carry ${i1} A and ${i2} A, separated by ${distance} cm. Find force per metre in units of 10⁻⁵ N/m.`,
      2 * i1 * i2 / distance,
      "×10⁻⁵ N/m",
      30 + i,
      "F/L = μ₀I₁I₂/(2πd); for d in cm, the result is 2I₁I₂/d in 10⁻⁵ N/m.",
    ),
  ),
  ...ten(
    [[-0.0002], [0.0001], [200], [0.0003], [-0.0005]],
    ([chi]) => {
      const answer = chi < 0 ? "Diamagnetic" : chi < 1 ? "Paramagnetic" : "Ferromagnetic";
      const options = ["Diamagnetic", "Paramagnetic", "Ferromagnetic", "Non-magnetic"];
      const correct = options.indexOf(answer);
      return {
        chapter: magnetism,
        text: `A material has magnetic susceptibility χ = ${chi}. Which class best fits this value?`,
        options: options as [string, string, string, string],
        answer: (["A", "B", "C", "D"] as const)[correct],
        explanation: chi < 0
          ? "Diamagnetic materials have small negative susceptibility."
          : chi < 1
            ? "Paramagnetic materials have small positive susceptibility."
            : "Ferromagnetic materials have very large positive susceptibility.",
      };
    },
  ),
  ...ten(
    [
      [1, 2, 3, 90], [2, 1, 4, 30], [3, 2, 2, 60], [4, 3, 5, 90],
      [2, 4, 6, 30], [3, 3, 4, 60], [5, 2, 2, 90], [4, 1, 3, 30],
      [2, 5, 5, 60], [6, 2, 4, 90],
    ],
    ([turns, current, area, angle], i) => numeric(
      magnetism,
      `A ${turns}-turn coil of area ${area} cm² carries ${current} A in a ${angle}° angle to a 1 mT field. Find torque in 10⁻⁷ N·m.`,
      turns * current * area * Math.sin(angle * Math.PI / 180),
      "×10⁻⁷ N·m",
      40 + i,
      "The coil torque is NIAB sin θ; with area in cm² and B in mT, it is the stated unit.",
    ),
  ),
];

const magnetModerate: McqDraft[] = [
  ...ten(
    [
      [2, 0.958, 0.2], [3, 0.958, 0.3], [4, 0.958, 0.4], [5, 0.958, 0.5],
      [2, 0.479, 0.25], [3, 0.479, 0.3], [4, 0.479, 0.4], [5, 0.479, 0.5],
      [6, 0.958, 0.4], [7, 0.479, 0.35],
    ],
    ([speed, qm, field], i) => numeric(
      magnetism,
      `A particle has v = ${speed}×10⁶ m/s and q/m = ${qm}×10⁸ C/kg. In B = ${field} T, find its circular radius in cm.`,
      speed / (qm * field),
      "cm",
      i,
      "The magnetic orbit radius is r = v/[(q/m)B]; convert metres to centimetres.",
    ),
  ),
  ...ten(
    [
      [2, 20, 3, 30], [3, 15, 2, 30], [4, 20, 5, 25], [5, 10, 3, 15],
      [6, 30, 2, 10], [4, 10, 2, 20], [3, 12, 5, 20], [5, 25, 4, 20],
      [6, 15, 3, 30], [2, 8, 4, 16],
    ],
    ([i1, r1, i2, r2], i) => numeric(
      magnetism,
      `Two long wires produce fields in the same direction at P. Their currents are ${i1} A, ${i2} A and distances are ${r1} cm, ${r2} cm. Find B in μT.`,
      20 * (i1 / r1 + i2 / r2),
      "μT",
      10 + i,
      "Add the parallel field magnitudes B = μ₀I/(2πr) for the stated same-direction fields.",
    ),
  ),
  ...ten(
    [
      [1, 2], [2, 3], [3, 2], [4, 1], [5, 2],
      [2, 5], [3, 4], [4, 3], [5, 4], [6, 2],
    ],
    ([density, current], i) => numeric(
      magnetism,
      `An ideal solenoid has turn density ${density}×10³ m⁻¹ and current ${current} A. Find its internal field in mT.`,
      1.2566 * density * current,
      "mT",
      20 + i,
      "For a long solenoid B = μ₀nI; n is the turns per metre.",
    ),
  ),
  ...ten(
    [
      [10, 2, 3], [12, 3, 2], [15, 2, 4], [20, 3, 3], [8, 5, 2],
    ],
    ([turns, current, area], i) => numeric(
      magnetism,
      `A coil has ${turns} turns, current ${current} A and area ${area} m². Find its magnetic dipole moment.`,
      turns * current * area,
      "A·m²",
      30 + i,
      "The magnetic dipole moment of a current loop is m = NIA.",
    ),
  ),
  ...ten(
    [
      [0.02, 0.2], [0.05, 0.4], [0.1, 0.5], [0.15, 0.8], [0.2, 1],
    ],
    ([chi, vacuumField], i) => numeric(
      magnetism,
      `A linear material has χ = ${chi} in vacuum field B₀ = ${vacuumField} T. Find B inside it.`,
      (1 + chi) * vacuumField,
      "T",
      34 + i,
      "For a linear material, μr = 1 + χ and B = μrB₀.",
    ),
  ),
  ...ten(
    [
      [2, 0.1, 10], [3, 0.15, 20], [4, 0.2, 15], [5, 0.25, 20], [6, 0.3, 10],
      [2, 0.25, 5], [3, 0.3, 10], [4, 0.15, 5], [5, 0.2, 10], [6, 0.25, 15],
    ],
    ([voltage, ig, resistance], i) => numeric(
      magnetism,
      `A galvanometer has full-scale current ${ig} mA and resistance ${resistance} Ω. Find series resistance for a ${voltage} V voltmeter in kΩ.`,
      voltage / ig - resistance / 1000,
      "kΩ",
      40 + i,
      "For a voltmeter, Rseries = V/Ig − G; V/Ig is kΩ when Ig is in mA.",
    ),
  ),
];

const magnetHard: McqDraft[] = [
  ...ten(
    [
      [2, 2, 4, 30], [3, 3, 6, 45], [4, 2, 5, 60], [5, 4, 8, 30],
      [6, 3, 9, 45], [2, 5, 10, 60], [3, 4, 8, 30], [4, 6, 12, 45],
      [5, 3, 6, 60], [6, 5, 10, 30],
    ],
    ([current, length, field, angle], i) => numeric(
      magnetism,
      `A ${length} m wire carrying ${current} A lies at ${angle}° to a ${field} mT field. Find force in mN.`,
      current * length * field * Math.sin(angle * Math.PI / 180),
      "mN",
      i,
      "Use F = ILB sin θ; A·m·mT gives force in mN.",
    ),
  ),
  ...ten(
    [
      [1, 10, 2], [2, 20, 1], [3, 15, 2], [4, 20, 1], [5, 25, 2],
      [2, 10, 1], [3, 30, 2], [4, 15, 1], [5, 20, 2], [6, 30, 1],
    ],
    ([moment, radius, factor], i) => numeric(
      magnetism,
      `A dipole of moment ${moment} A·m² is ${radius} cm away on its ${factor === 2 ? "axial" : "equatorial"} line. Find B in mT.`,
      (factor * 100 * moment) / (radius ** 3),
      "mT",
      10 + i,
      "Dipole field is μ₀(2m)/(4πr³) axially and μ₀m/(4πr³) equatorially.",
    ),
  ),
  ...ten(
    [
      [2, 3, 30], [3, 4, 60], [4, 5, 120], [5, 6, 30], [6, 2, 60],
      [7, 3, 120], [8, 4, 30], [9, 5, 60], [10, 6, 120], [12, 2, 30],
    ],
    ([moment, field, angle], i) => numeric(
      magnetism,
      `A magnetic dipole moment ${moment} A·m² is in a ${field} mT field at ${angle}°. Find |potential energy| in mJ.`,
      moment * field * Math.abs(Math.cos(angle * Math.PI / 180)),
      "mJ",
      20 + i,
      "Dipole potential energy is U = −mB cos θ; A·m² times mT gives mJ.",
    ),
  ),
  ...ten(
    [
      [0.02, 2, 0.5], [0.025, 3, 0.6], [0.03, 4, 0.5], [0.035, 5, 0.7], [0.04, 6, 0.5],
      [0.045, 3, 0.8], [0.05, 4, 0.6], [0.055, 5, 0.7], [0.06, 6, 0.8], [0.065, 2, 0.6],
    ],
    ([igMa, coilR, totalA], i) => numeric(
      magnetism,
      `A galvanometer has Ig = ${igMa} mA and G = ${coilR} Ω. Find shunt resistance for ${totalA} A full scale.`,
      (igMa / 1000 * coilR) / (totalA - igMa / 1000),
      "Ω",
      30 + i,
      "Ammeter shunt S = IgG/(I−Ig), with currents in amperes.",
    ),
  ),
  ...ten(
    [
      [2, 1, 2], [3, 2, 4], [4, 3, 6], [5, 2, 5], [6, 4, 8],
      [3, 1, 3], [4, 2, 5], [5, 3, 6], [6, 2, 4], [7, 3, 5],
    ],
    ([current, radius, wireRadius], i) => numeric(
      magnetism,
      `A solid wire of radius ${wireRadius} cm carries ${current} A uniformly. Find B at radius ${radius} cm inside it in μT.`,
      20 * current * radius / (wireRadius * wireRadius),
      "μT",
      40 + i,
      "Inside a uniformly conducting wire, B = μ₀Ir/(2πR²); the point is inside (r < R).",
    ),
  ),
];

function group(
  prefix: string,
  difficulty: "BASIC" | "MODERATE" | "HARD",
  drafts: McqDraft[],
): QuestionBankItem[] {
  return buildMcqGroup(prefix, "JEE_MAIN", "CLASS_12", "Physics", difficulty, drafts);
}

export const jeeMainPhysicsGapsBank: QuestionBankItem[] = [
  ...group("jee-main-12-electrostatics-basic", "BASIC", electroBasic),
  ...group("jee-main-12-electrostatics-moderate", "MODERATE", electroModerate),
  ...group("jee-main-12-electrostatics-hard", "HARD", electroHard),
  ...group("jee-main-12-magnetic-effects-basic", "BASIC", magnetBasic),
  ...group("jee-main-12-magnetic-effects-moderate", "MODERATE", magnetModerate),
  ...group("jee-main-12-magnetic-effects-hard", "HARD", magnetHard),
];
