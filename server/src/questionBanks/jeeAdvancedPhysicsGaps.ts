import { defaultMarking } from "./helpers.js";
import type {
  AcademicClass,
  OptionLabel,
  QuestionBankItem,
  QuestionDifficulty,
} from "./types.js";

type ChapterSpec = {
  chapter: string;
  slug: string;
  academicClass: AcademicClass;
};

type Calculation = {
  prompt: string;
  answer: number;
  unit: string;
  law: string;
};

const chapters: ChapterSpec[] = [
  { chapter: "Units and Measurements", slug: "units-measurements", academicClass: "CLASS_11" },
  { chapter: "Laws of Motion", slug: "laws-motion", academicClass: "CLASS_11" },
  { chapter: "Work, Energy and Power", slug: "work-energy-power", academicClass: "CLASS_11" },
  { chapter: "Rotational Motion", slug: "rotational-motion", academicClass: "CLASS_11" },
  { chapter: "Gravitation", slug: "gravitation", academicClass: "CLASS_11" },
  { chapter: "Properties of Solids and Liquids", slug: "properties-solids-liquids", academicClass: "CLASS_11" },
  { chapter: "Thermal Properties of Matter", slug: "thermal-properties-matter", academicClass: "CLASS_11" },
  { chapter: "Thermodynamics", slug: "thermodynamics", academicClass: "CLASS_11" },
  { chapter: "Kinetic Theory of Gases", slug: "kinetic-theory-gases", academicClass: "CLASS_11" },
  { chapter: "Oscillations and Waves", slug: "oscillations-waves", academicClass: "CLASS_11" },
  { chapter: "Electrostatics", slug: "electrostatics", academicClass: "CLASS_12" },
  { chapter: "Current Electricity", slug: "current-electricity", academicClass: "CLASS_12" },
  { chapter: "Magnetic Effects of Current and Magnetism", slug: "magnetic-effects", academicClass: "CLASS_12" },
  { chapter: "Electromagnetic Induction and Alternating Currents", slug: "emi-ac", academicClass: "CLASS_12" },
  { chapter: "Electromagnetic Waves", slug: "electromagnetic-waves", academicClass: "CLASS_12" },
  { chapter: "Wave Optics", slug: "wave-optics", academicClass: "CLASS_12" },
  { chapter: "Dual Nature of Matter and Radiation", slug: "dual-nature", academicClass: "CLASS_12" },
  { chapter: "Atoms and Nuclei", slug: "atoms-nuclei", academicClass: "CLASS_12" },
];

const difficulties: QuestionDifficulty[] = ["BASIC", "MODERATE", "HARD"];
const labels: OptionLabel[] = ["A", "B", "C", "D"];
const format = (value: number): string => {
  if (!Number.isFinite(value)) throw new Error("Non-finite answer in JEE Advanced Physics bank");
  return Number(value.toPrecision(4)).toString();
};

function calculate(chapter: string, family: number, n: number, tier: number): Calculation {
  const m = n + tier;
  const g = 10;

  switch (chapter) {
    case "Units and Measurements": {
      if (family === 0) {
        const main = 2 + m;
        const divisions = 3 + (m % 5);
        const least = 0.01;
        return {
          prompt: `A vernier caliper reads ${main} mm on its main scale; ${divisions} divisions coincide. Its least count is 0.01 mm. Find the reading.`,
          answer: main + divisions * least,
          unit: "mm",
          law: "Reading = main scale + coincident divisions × least count",
        };
      }
      if (family === 1) {
        const length = 20 + 2 * m;
        const error = 0.1 + 0.01 * m;
        return {
          prompt: `A length is (${length} ± ${error}) cm. Find its percentage uncertainty.`,
          answer: (100 * error) / length,
          unit: "%",
          law: "Percentage uncertainty = 100 × absolute uncertainty / measured value",
        };
      }
      if (family === 2) {
        const x = 2 + m;
        const y = 3 + (m % 6);
        return {
          prompt: `For Q = x²y, x = ${x} ± 1% and y = ${y} ± 2%. Find the maximum percentage uncertainty in Q.`,
          answer: 4,
          unit: "%",
          law: "For Q = x²y, maximum percentage uncertainty = 2(1%) + 2%",
        };
      }
      if (family === 3) {
        const pitch = 0.5;
        const divisions = 50;
        const coincident = 3 + m;
        return {
          prompt: `A screw gauge has pitch ${pitch} mm and ${divisions} circular divisions. ${coincident} divisions coincide at zero main-scale reading. Find the reading.`,
          answer: (pitch / divisions) * coincident,
          unit: "mm",
          law: "Least count = pitch / divisions; reading = coincident divisions × least count",
        };
      }
      const observed = 4 + m;
      const trueValue = observed + 0.2 * (1 + (m % 4));
      return {
        prompt: `An instrument reads ${observed} cm when the true length is ${format(trueValue)} cm. Find the absolute error.`,
        answer: Math.abs(trueValue - observed),
        unit: "cm",
        law: "Absolute error = |observed value − true value|",
      };
    }
    case "Laws of Motion": {
      const mass = 2 + m;
      const acceleration = 1 + (m % 6);
      if (family === 0) return {
        prompt: `A ${mass} kg cart accelerates at ${acceleration} m s⁻² on a smooth track. Find its net force.`,
        answer: mass * acceleration, unit: "N", law: "F = ma",
      };
      if (family === 1) {
        const force = 4 + m;
        const time = 2 + (m % 5);
        return {
          prompt: `A constant ${force} N force acts on a body for ${time} s. Find the impulse.`,
          answer: force * time, unit: "N s", law: "Impulse = force × time",
        };
      }
      if (family === 2) {
        const mu = 0.2 + 0.05 * (m % 5);
        return {
          prompt: `A ${mass} kg block rests on a horizontal surface with μs = ${mu}. Take g = 10 m s⁻². Find limiting friction.`,
          answer: mu * mass * g, unit: "N", law: "Limiting friction = μsN = μsmg",
        };
      }
      if (family === 3) {
        const applied = 20 + 3 * m;
        const resistance = 5 + m;
        return {
          prompt: `A ${mass} kg block is pulled horizontally by ${applied} N; friction is ${resistance} N. Find its acceleration.`,
          answer: (applied - resistance) / mass, unit: "m s⁻²", law: "a = (applied force − friction) / mass",
        };
      }
      const v0 = 2 + m;
      const v1 = v0 + acceleration * (1 + (m % 3));
      return {
        prompt: `A ${mass} kg body changes velocity from ${v0} to ${v1} m s⁻¹. Find its change in momentum.`,
        answer: mass * (v1 - v0), unit: "kg m s⁻¹", law: "Change in momentum = m(v − u)",
      };
    }
    case "Work, Energy and Power": {
      const mass = 2 + m;
      const speed = 3 + m;
      if (family === 0) {
        const force = 8 + 2 * m;
        const distance = 2 + (m % 7);
        return {
          prompt: `A ${force} N force moves an object ${distance} m in its direction. Find the work done.`,
          answer: force * distance, unit: "J", law: "W = Fs",
        };
      }
      if (family === 1) return {
        prompt: `Find the kinetic energy of a ${mass} kg particle moving at ${speed} m s⁻¹.`,
        answer: 0.5 * mass * speed ** 2, unit: "J", law: "K = ½mv²",
      };
      if (family === 2) {
        const k = 100 + 20 * m;
        const extension = (2 + (m % 8)) / 100;
        return {
          prompt: `A spring of constant ${k} N m⁻¹ is stretched by ${extension} m. Find its stored energy.`,
          answer: 0.5 * k * extension ** 2, unit: "J", law: "U = ½kx²",
        };
      }
      if (family === 3) {
        const work = 60 + 10 * m;
        const time = 2 + (m % 7);
        return {
          prompt: `A motor performs ${work} J of work uniformly in ${time} s. Find its average power.`,
          answer: work / time, unit: "W", law: "P = W/t",
        };
      }
      const height = 2 + m;
      return {
        prompt: `A ${mass} kg object falls from rest through ${height} m. Take g = 10 m s⁻². Find its speed before impact.`,
        answer: Math.sqrt(2 * g * height), unit: "m s⁻¹", law: "Conservation of energy gives v = √(2gh)",
      };
    }
    case "Rotational Motion": {
      const mass = 2 + m;
      const radius = 0.2 + 0.05 * m;
      const omega = 2 + m;
      if (family === 0) {
        if (m % 2 === 1) {
          const m1 = 2 + m;
          const m2 = 4 + m;
          const x1 = 1 + m;
          const x2 = x1 + 3 + (m % 5);
          return {
            prompt: `Point masses ${m1} kg and ${m2} kg lie at x = ${x1} m and x = ${x2} m. Find their centre-of-mass coordinate.`,
            answer: (m1 * x1 + m2 * x2) / (m1 + m2),
            unit: "m",
            law: "xcm = Σmixi/Σmi",
          };
        }
        const force = 10 + 3 * m;
        return {
          prompt: `A ${force} N force acts perpendicular to a ${radius} m lever arm. Find the torque magnitude.`,
          answer: force * radius, unit: "N m", law: "τ = rF",
        };
      }
      if (family === 1) return {
        prompt: `A solid disk has mass ${mass} kg and radius ${radius} m. Find its moment of inertia about its centre.`,
        answer: 0.5 * mass * radius ** 2, unit: "kg m²", law: "I = ½MR²",
      };
      if (family === 2) return {
        prompt: `A rotor has I = ${mass} kg m² and angular speed ${omega} rad s⁻¹. Find its angular momentum.`,
        answer: mass * omega, unit: "kg m² s⁻¹", law: "L = Iω",
      };
      if (family === 3) {
        const torque = 3 * (1 + m);
        const inertia = 2 + m;
        return {
          prompt: `A net torque of ${torque} N m acts on a body with I = ${inertia} kg m². Find its angular acceleration.`,
          answer: torque / inertia, unit: "rad s⁻²", law: "τ = Iα",
        };
      }
      if (m % 2 === 1) {
        const m1 = 2 + m;
        const m2 = 3 + m;
        const initialSpeed = 2 + m;
        return {
          prompt: `A ${m1} kg cart moving at ${initialSpeed} m s⁻¹ sticks to a stationary ${m2} kg cart. Find their common speed.`,
          answer: (m1 * initialSpeed) / (m1 + m2),
          unit: "m s⁻¹",
          law: "Conservation of momentum: v = m₁u₁/(m₁ + m₂)",
        };
      }
      const v = 2 + m;
      return {
        prompt: `A solid cylinder rolls without slipping at ${v} m s⁻¹. Find its total kinetic energy per kg of mass.`,
        answer: 0.75 * v ** 2, unit: "J kg⁻¹", law: "K/M = ½v² + ½(I/MR²)v² = ¾v²",
      };
    }
    case "Gravitation": {
      const mass = 1 + (m % 8);
      if (family === 0) {
        const m1 = 2 + m;
        const m2 = 3 + (m % 9);
        const r = 2 + (m % 7);
        return {
          prompt: `Two masses ${m1} kg and ${m2} kg are ${r} m apart. Find their force using G = 6.67×10⁻¹¹ N m² kg⁻².`,
          answer: (6.67e-11 * m1 * m2) / r ** 2, unit: "N", law: "F = Gm₁m₂/r²",
        };
      }
      if (family === 1) {
        const r = 6.4e6 * (1 + m / 10);
        return {
          prompt: `At radius ${format(r)} m from a planet's centre, find g if GM = 4.0×10¹⁴ m³ s⁻².`,
          answer: 4e14 / r ** 2, unit: "m s⁻²", law: "g = GM/r²",
        };
      }
      if (family === 2) {
        const r = 5e6 + m * 2e5;
        return {
          prompt: `Find escape speed from a planet with GM = 4.0×10¹⁴ m³ s⁻² and radius ${format(r)} m.`,
          answer: Math.sqrt(8e14 / r), unit: "m s⁻¹", law: "ve = √(2GM/R)",
        };
      }
      if (family === 3) {
        const r = 6e6 * (1 + m / 12);
        return {
          prompt: `A satellite orbits at radius ${format(r)} m around a planet with GM = 4.0×10¹⁴ m³ s⁻². Find its speed.`,
          answer: Math.sqrt(4e14 / r), unit: "m s⁻¹", law: "Circular orbit speed v = √(GM/r)",
        };
      }
      const height = 2 + m;
      return {
        prompt: `Find the gravitational potential energy of a ${mass} kg mass raised ${height} m near Earth. Take g = 10 m s⁻².`,
        answer: mass * 10 * height, unit: "J", law: "Near Earth's surface, ΔU = mgh",
      };
    }
    case "Properties of Solids and Liquids": {
      const force = 20 + 4 * m;
      if (family === 0) {
        const area = 2 + m;
        return {
          prompt: `A force of ${force} N acts normally on an area of ${area} mm². Find the pressure in MPa.`,
          answer: force / area, unit: "MPa", law: "Pressure = force / area; 1 N mm⁻² = 1 MPa",
        };
      }
      if (family === 1) {
        const density = 800 + 40 * m;
        const depth = 1 + (m % 8);
        return {
          prompt: `Find gauge pressure ${depth} m below the surface of a liquid of density ${density} kg m⁻³. Take g = 10 m s⁻².`,
          answer: density * 10 * depth / 1000, unit: "kPa", law: "P = ρgh",
        };
      }
      if (family === 2) {
        const volume = (1 + m / 10) / 1000;
        return {
          prompt: `A body displaces ${volume} m³ of water. Find the buoyant force; take water density = 1000 kg m⁻³ and g = 10 m s⁻².`,
          answer: 1000 * 10 * volume, unit: "N", law: "Buoyant force = ρgV",
        };
      }
      if (family === 3) {
        const young = 2e11;
        const strain = (1 + m / 10) * 1e-4;
        return {
          prompt: `A wire has Young's modulus 2×10¹¹ Pa and strain ${format(strain)}. Find its tensile stress.`,
          answer: young * strain / 1e6, unit: "MPa", law: "Young's modulus = stress / strain",
        };
      }
      const tension = 0.02 + 0.005 * m;
      const radius = 0.001 + 0.0002 * m;
      return {
        prompt: `Water rises in a capillary of radius ${format(radius)} m. If surface tension is ${format(tension)} N m⁻¹, find height; use ρ = 1000 kg m⁻³, g = 10 m s⁻², cosθ = 1.`,
        answer: 2 * tension / (1000 * 10 * radius),
        unit: "m",
        law: "h = 2T cosθ/(ρgr)",
      };
    }
    case "Thermal Properties of Matter": {
      const mass = 0.2 + 0.1 * m;
      if (family === 0) {
        const c = 4200;
        const deltaT = 2 + m;
        return {
          prompt: `How much heat warms ${mass} kg of water by ${deltaT} °C? Use c = 4200 J kg⁻¹ K⁻¹.`,
          answer: mass * c * deltaT, unit: "J", law: "Q = mcΔT",
        };
      }
      if (family === 1) {
        const alpha = (1 + (m % 8)) * 1e-5;
        const length = 1 + m;
        const deltaT = 10 + 2 * m;
        return {
          prompt: `A rod of length ${length} m has α = ${format(alpha)} K⁻¹. Find its expansion for a ${deltaT} K rise.`,
          answer: alpha * length * deltaT, unit: "m", law: "ΔL = αLΔT",
        };
      }
      if (family === 2) {
        const latent = 3.34e5;
        return {
          prompt: `Find the heat needed to melt ${mass} kg of ice at 0 °C. Use latent heat = 3.34×10⁵ J kg⁻¹.`,
          answer: mass * latent, unit: "J", law: "Q = mL",
        };
      }
      if (family === 3) {
        const conductivity = 200 + 20 * m;
        const area = 0.01 + 0.002 * m;
        const thickness = 0.01 * (1 + (m % 4));
        const deltaT = 10 + m;
        return {
          prompt: `A slab has k = ${conductivity} W m⁻¹ K⁻¹, area ${area} m², thickness ${thickness} m and ΔT = ${deltaT} K. Find heat flow per second.`,
          answer: conductivity * area * deltaT / thickness,
          unit: "W",
          law: "Heat flow rate = kAΔT/L",
        };
      }
      const hotMass = 1 + (m % 5);
      const coldRise = 2 + (m % 7);
      return {
        prompt: `${hotMass} kg of water cools by ${coldRise} °C. Find the heat released; use c = 4200 J kg⁻¹ K⁻¹.`,
        answer: hotMass * 4200 * coldRise, unit: "J", law: "Heat released = mcΔT",
      };
    }
    case "Thermodynamics": {
      const nMol = 1 + (m % 5);
      if (family === 0) {
        const heat = 100 + 20 * m;
        const work = 30 + 10 * m;
        return {
          prompt: `A gas absorbs ${heat} J of heat and does ${work} J of work. Find its change in internal energy.`,
          answer: heat - work, unit: "J", law: "First law: ΔU = Q − W",
        };
      }
      if (family === 1) {
        const p = 1e5 + 2e4 * m;
        const deltaV = 0.001 * (1 + (m % 7));
        return {
          prompt: `A gas expands at constant pressure ${format(p)} Pa by ${format(deltaV)} m³. Find work done by the gas.`,
          answer: p * deltaV, unit: "J", law: "At constant pressure, W = PΔV",
        };
      }
      if (family === 2) {
        const cv = 12.5;
        const deltaT = 5 + 2 * m;
        return {
          prompt: `${nMol} mol of a monoatomic ideal gas warms by ${deltaT} K at constant volume. Use Cv = 12.5 J mol⁻¹ K⁻¹. Find ΔU.`,
          answer: nMol * cv * deltaT, unit: "J", law: "At constant volume, ΔU = nCvΔT",
        };
      }
      if (family === 3) {
        const hot = 600 + 20 * m;
        const cold = 300 + 5 * m;
        return {
          prompt: `A Carnot engine operates between ${hot} K and ${cold} K. Find its efficiency as a percentage.`,
          answer: 100 * (1 - cold / hot), unit: "%", law: "η = 100(1 − Tc/Th)",
        };
      }
      const pressure = 1e5 + 1e4 * m;
      const volume = 0.01 + 0.002 * m;
      return {
        prompt: `${nMol} mol of ideal gas occupies ${format(volume)} m³ at ${format(pressure)} Pa. Find PV/n in J mol⁻¹.`,
        answer: pressure * volume / nMol, unit: "J mol⁻¹", law: "Ideal gas state gives PV/n",
      };
    }
    case "Kinetic Theory of Gases": {
      const temp = 200 + 10 * m;
      if (family === 0) {
        const molarMass = (2 + (m % 10)) * 1e-3;
        return {
          prompt: `Find rms speed of a gas at ${temp} K with molar mass ${format(molarMass)} kg mol⁻¹. Use R = 8.3 J mol⁻¹ K⁻¹.`,
          answer: Math.sqrt((3 * 8.3 * temp) / molarMass), unit: "m s⁻¹", law: "vrms = √(3RT/M)",
        };
      }
      if (family === 1) {
        const kelvin = 250 + 5 * m;
        return {
          prompt: `Find the mean translational kinetic energy per molecule at ${kelvin} K. Use kB = 1.38×10⁻²³ J K⁻¹.`,
          answer: 1.5 * 1.38e-23 * kelvin, unit: "J", law: "Mean translational energy = 3kBT/2",
        };
      }
      if (family === 2) {
        const pressure = 1e5 + 1e4 * m;
        const volume = 0.01 + 0.002 * m;
        return {
          prompt: `An ideal gas has pressure ${format(pressure)} Pa in volume ${format(volume)} m³. Find its translational kinetic energy.`,
          answer: 1.5 * pressure * volume, unit: "J", law: "Total translational kinetic energy = 3PV/2",
        };
      }
      if (family === 3) {
        const old = 200 + 10 * m;
        const next = old + 50;
        return {
          prompt: `A gas temperature rises from ${old} K to ${next} K. Find the ratio of its rms speeds after and before.`,
          answer: Math.sqrt(next / old), unit: "", law: "For fixed gas, vrms ∝ √T",
        };
      }
      const density = 1 + 0.1 * m;
      const pressure = 1e5 + 1e4 * m;
      return {
        prompt: `A gas has pressure ${format(pressure)} Pa and density ${format(density)} kg m⁻³. Find mean square molecular speed.`,
        answer: 3 * pressure / density, unit: "m² s⁻²", law: "Kinetic theory gives p = ρ⟨c²⟩/3",
      };
    }
    case "Oscillations and Waves": {
      const mass = 0.2 + 0.1 * m;
      if (family === 0) {
        const k = 20 + 5 * m;
        return {
          prompt: `A mass ${mass} kg attached to a spring of constant ${k} N m⁻¹ oscillates freely. Find its period.`,
          answer: 2 * Math.PI * Math.sqrt(mass / k), unit: "s", law: "T = 2π√(m/k)",
        };
      }
      if (family === 1) {
        const length = 0.4 + 0.05 * m;
        return {
          prompt: `Find the small-oscillation period of a simple pendulum of length ${length} m. Take g = 10 m s⁻².`,
          answer: 2 * Math.PI * Math.sqrt(length / 10), unit: "s", law: "T = 2π√(L/g)",
        };
      }
      if (family === 2) {
        const frequency = 100 + 20 * m;
        const wavelength = 0.5 + 0.1 * m;
        return {
          prompt: `A sound wave has frequency ${frequency} Hz and wavelength ${wavelength} m. Find its speed.`,
          answer: frequency * wavelength, unit: "m s⁻¹", law: "Wave speed v = fλ",
        };
      }
      if (family === 3) {
        const length = 0.5 + 0.1 * m;
        const tension = 20 + 5 * m;
        const linearDensity = 0.01 + 0.002 * m;
        return {
          prompt: `A string has length ${length} m, tension ${tension} N and linear density ${linearDensity} kg m⁻¹. Find its fundamental frequency.`,
          answer: Math.sqrt(tension / linearDensity) / (2 * length),
          unit: "Hz",
          law: "f₁ = √(T/μ)/(2L)",
        };
      }
      const amplitude = 0.02 * (1 + (m % 8));
      const omega = 2 + m;
      return {
        prompt: `A particle in SHM has amplitude ${amplitude} m and angular frequency ${omega} rad s⁻¹. Find its maximum speed.`,
        answer: amplitude * omega, unit: "m s⁻¹", law: "vmax = ωA",
      };
    }
    case "Electrostatics": {
      const q = 1 + (m % 9);
      if (family === 0) {
        const q2 = 2 + (m % 7);
        const r = 0.1 + 0.02 * m;
        return {
          prompt: `Charges ${q} μC and ${q2} μC are ${r} m apart in vacuum. Find the force magnitude; use k = 9×10⁹ N m² C⁻².`,
          answer: 9e9 * q * q2 * 1e-12 / r ** 2, unit: "N", law: "Coulomb's law: F = k|q₁q₂|/r²",
        };
      }
      if (family === 1) {
        const r = 0.2 + 0.05 * m;
        return {
          prompt: `Find the electric field ${r} m from an isolated ${q} μC point charge in vacuum; use k = 9×10⁹ N m² C⁻².`,
          answer: 9e9 * q * 1e-6 / r ** 2, unit: "N C⁻¹", law: "E = k|q|/r²",
        };
      }
      if (family === 2) {
        const r = 0.1 + 0.02 * m;
        return {
          prompt: `Find the potential ${r} m from an isolated ${q} μC point charge in vacuum; use k = 9×10⁹ N m² C⁻².`,
          answer: 9e9 * q * 1e-6 / r, unit: "V", law: "V = kq/r",
        };
      }
      if (family === 3) {
        const c1 = 4 + (m % 7);
        const c2 = 7 + (m % 5);
        return {
          prompt: `Capacitors ${c1} μF and ${c2} μF are in series. Find their equivalent capacitance.`,
          answer: (c1 * c2) / (c1 + c2), unit: "μF", law: "For series capacitors, 1/Ceq = 1/C₁ + 1/C₂",
        };
      }
      const capacitance = 2 + (m % 8);
      const voltage = 10 + 2 * m;
      return {
        prompt: `A ${capacitance} μF capacitor is charged to ${voltage} V. Find its stored energy in mJ.`,
        answer: 0.0005 * capacitance * voltage ** 2,
        unit: "mJ",
        law: "U = ½CV²",
      };
    }
    case "Current Electricity": {
      const current = 1 + (m % 8);
      if (family === 0) {
        const resistance = 2 + m;
        return {
          prompt: `A ${resistance} Ω resistor carries ${current} A. Find its potential difference.`,
          answer: resistance * current, unit: "V", law: "Ohm's law: V = IR",
        };
      }
      if (family === 1) {
        const r1 = 2 + m;
        const r2 = 3 + (m % 8);
        return {
          prompt: `Resistors ${r1} Ω and ${r2} Ω are connected in parallel. Find their equivalent resistance.`,
          answer: (r1 * r2) / (r1 + r2), unit: "Ω", law: "For parallel resistors, 1/Req = 1/R₁ + 1/R₂",
        };
      }
      if (family === 2) {
        const resistivity = (1 + (m % 8)) * 1e-6;
        const length = 2 + m;
        const area = (1 + (m % 5)) * 1e-6;
        return {
          prompt: `A wire has ρ = ${format(resistivity)} Ω m, length ${length} m and area ${format(area)} m². Find its resistance.`,
          answer: resistivity * length / area, unit: "Ω", law: "R = ρL/A",
        };
      }
      if (family === 3) {
        const voltage = 6 + 2 * m;
        const resistance = 3 + (m % 7);
        return {
          prompt: `A ${voltage} V source is connected across a ${resistance} Ω resistor. Find the power dissipated.`,
          answer: voltage ** 2 / resistance, unit: "W", law: "P = V²/R",
        };
      }
      const emf = 6 + 2 * m;
      const internal = 1 + (m % 5);
      const load = 3 + m;
      return {
        prompt: `A cell of emf ${emf} V and internal resistance ${internal} Ω drives a ${load} Ω load. Find the current.`,
        answer: emf / (load + internal), unit: "A", law: "I = ε/(R + r)",
      };
    }
    case "Magnetic Effects of Current and Magnetism": {
      const charge = 1 + (m % 8);
      if (family === 0) {
        const velocity = 2 + m;
        const field = 0.1 + 0.02 * m;
        return {
          prompt: `A ${charge} μC charge moves at ${velocity} m s⁻¹ perpendicular to a ${field} T field. Find magnetic force.`,
          answer: charge * 1e-6 * velocity * field, unit: "N", law: "F = qvB for perpendicular motion",
        };
      }
      if (family === 1) {
        const length = 0.2 + 0.05 * m;
        const current = 1 + (m % 7);
        const field = 0.2 + 0.03 * m;
        return {
          prompt: `A ${length} m wire carries ${current} A perpendicular to a ${field} T field. Find the magnetic force.`,
          answer: length * current * field, unit: "N", law: "F = BIL",
        };
      }
      if (family === 2) {
        const current = 2 + m;
        const radius = 0.01 * (1 + (m % 9));
        return {
          prompt: `Find the field at the centre of a circular coil of radius ${radius} m carrying ${current} A. Use μ₀ = 4π×10⁻⁷ T m A⁻¹.`,
          answer: (2 * Math.PI * 1e-7 * current) / radius, unit: "T", law: "B = μ₀I/(2R)",
        };
      }
      if (family === 3) {
        const mass = 0.01 * (1 + (m % 8));
        const speed = 100 + 20 * m;
        const field = 0.1 + 0.02 * m;
        return {
          prompt: `A particle of charge ${charge} μC and mass ${mass} kg enters a ${field} T field perpendicularly at ${speed} m s⁻¹. Find orbit radius.`,
          answer: mass * speed / (charge * 1e-6 * field), unit: "m", law: "Magnetic force supplies centripetal force: r = mv/(qB)",
        };
      }
      const turns = 20 + 5 * m;
      const area = 0.01 + 0.002 * m;
      const field = 0.2 + 0.02 * m;
      return {
        prompt: `A ${turns}-turn loop of area ${area} m² carries 2 A in a ${field} T field. Find maximum torque.`,
        answer: turns * area * 2 * field, unit: "N m", law: "τmax = NIAB",
      };
    }
    case "Electromagnetic Induction and Alternating Currents": {
      const turns = 10 + 5 * m;
      if (family === 0) {
        const flux = 0.02 + 0.005 * m;
        const time = 0.1 + 0.02 * (m % 5);
        return {
          prompt: `${turns} coil turns experience a flux change of ${flux} Wb per turn in ${time} s. Find the average induced emf.`,
          answer: turns * flux / time, unit: "V", law: "Faraday's law: |ε| = N|ΔΦ|/Δt",
        };
      }
      if (family === 1) {
        const field = 0.2 + 0.02 * m;
        const length = 0.3 + 0.05 * (m % 6);
        const speed = 2 + m;
        return {
          prompt: `A ${length} m rod moves at ${speed} m s⁻¹ perpendicular to its length and a ${field} T field. Find motional emf.`,
          answer: field * length * speed, unit: "V", law: "Motional emf = Blv",
        };
      }
      if (family === 2) {
        const inductance = 0.1 + 0.05 * m;
        const rate = 2 + m;
        return {
          prompt: `Current in a ${inductance} H inductor changes at ${rate} A s⁻¹. Find induced emf magnitude.`,
          answer: inductance * rate, unit: "V", law: "|ε| = L|dI/dt|",
        };
      }
      if (family === 3) {
        const frequency = 20 + 5 * m;
        const inductance = 0.01 + 0.002 * m;
        return {
          prompt: `An inductor of ${inductance} H is connected to ${frequency} Hz AC. Find its reactance using π = 3.14.`,
          answer: 2 * 3.14 * frequency * inductance, unit: "Ω", law: "XL = 2πfL",
        };
      }
      const voltage = 100 + 10 * m;
      const resistance = 6 + m;
      const inductive = 12 + 2 * m;
      const capacitive = 4 + m;
      return {
        prompt: `A series LCR circuit has R = ${resistance} Ω, XL = ${inductive} Ω, XC = ${capacitive} Ω and Vrms = ${voltage} V. Find Irms.`,
        answer: voltage / Math.hypot(resistance, inductive - capacitive),
        unit: "A",
        law: "Irms = Vrms/√[R² + (XL − XC)²]",
      };
    }
    case "Electromagnetic Waves": {
      const c = 3e8;
      const frequency = 1e6 * (1 + m);
      if (family === 0) return {
        prompt: `An electromagnetic wave has frequency ${format(frequency)} Hz in vacuum. Find its wavelength.`,
        answer: c / frequency, unit: "m", law: "In vacuum, λ = c/f",
      };
      if (family === 1) {
        const wavelength = 1e-2 / (1 + m);
        return {
          prompt: `An electromagnetic wave has wavelength ${format(wavelength)} m in vacuum. Find its frequency.`,
          answer: c / wavelength, unit: "Hz", law: "In vacuum, f = c/λ",
        };
      }
      if (family === 2) {
        const electric = 10 + 2 * m;
        return {
          prompt: `The electric-field amplitude of a plane EM wave is ${electric} V m⁻¹. Find its magnetic-field amplitude.`,
          answer: electric / c, unit: "T", law: "For an EM wave, E₀/B₀ = c",
        };
      }
      if (family === 3) {
        const frequencyHz = 3e8 * (1 + m);
        return {
          prompt: `An EM wave has frequency ${format(frequencyHz)} Hz. Find its period.`,
          answer: 1 / frequencyHz, unit: "s", law: "Period T = 1/f",
        };
      }
      const wavelength = 3 / (1 + m);
      return {
        prompt: `An EM wave of wavelength ${format(wavelength)} m travels in vacuum. Find its angular frequency using c = 3×10⁸ m s⁻¹.`,
        answer: (2 * Math.PI * c) / wavelength,
        unit: "rad s⁻¹",
        law: "ω = 2πf = 2πc/λ",
      };
    }
    case "Wave Optics": {
      const wavelength = (400 + 20 * m) * 1e-9;
      if (family === 0) {
        const distance = 1 + 0.1 * m;
        const separation = 0.2 + 0.02 * m;
        return {
          prompt: `In a YDSE, λ = ${format(wavelength)} m, screen distance = ${distance} m and slit spacing = ${separation} mm. Find fringe width.`,
          answer: wavelength * distance / (separation * 1e-3), unit: "m", law: "β = λD/d",
        };
      }
      if (family === 1) {
        const slit = 0.2 + 0.02 * m;
        const angleSine = 0.001 * (1 + (m % 5));
        return {
          prompt: `In a YDSE with slit spacing ${slit} mm, the path difference is ${format(slit * 1e-3 * angleSine)} m. Find sinθ.`,
          answer: angleSine, unit: "", law: "Path difference = d sinθ",
        };
      }
      if (family === 2) {
        const order = 1 + (m % 5);
        const distance = 1 + 0.1 * m;
        const separation = 0.2 + 0.02 * m;
        return {
          prompt: `For YDSE, λ = ${format(wavelength)} m, D = ${distance} m, d = ${separation} mm. Find the distance of bright fringe ${order} from the centre.`,
          answer: order * wavelength * distance / (separation * 1e-3),
          unit: "m",
          law: "Bright fringe position yₙ = nλD/d",
        };
      }
      if (family === 3) {
        const beta = 0.5 + 0.1 * m;
        const distance = 1 + 0.1 * m;
        return {
          prompt: `A YDSE pattern has fringe width ${beta} mm on a screen ${distance} m away. If slit spacing is 0.5 mm, find wavelength.`,
          answer: (beta * 1e-3 * 0.5e-3) / distance,
          unit: "m",
          law: "From β = λD/d, λ = βd/D",
        };
      }
      const phase = 0.2 * (1 + (m % 8));
      return {
        prompt: `Two coherent waves have phase difference ${format(phase)} rad. Find their path difference for wavelength ${format(wavelength)} m.`,
        answer: wavelength * phase / (2 * Math.PI),
        unit: "m",
        law: "Phase difference δ = 2πΔx/λ",
      };
    }
    case "Dual Nature of Matter and Radiation": {
      const h = 6.63e-34;
      if (family === 0) {
        const frequency = (5 + m) * 1e14;
        const workFunctionEv = 1 + (m % 4);
        const threshold = workFunctionEv * 1.6e-19;
        return {
          prompt: `Light of frequency ${format(frequency)} Hz falls on a metal with work function ${workFunctionEv} eV. Find maximum photoelectron KE; use h = 6.63×10⁻³⁴ J s and e = 1.6×10⁻¹⁹ C.`,
          answer: Math.max(0, h * frequency - threshold) / 1.6e-19,
          unit: "eV",
          law: "Einstein's equation: Kmax = hf − φ",
        };
      }
      if (family === 1) {
        const voltage = 0.5 + 0.2 * m;
        return {
          prompt: `Photoelectrons are stopped by a potential of ${voltage} V. Find their maximum kinetic energy in eV.`,
          answer: voltage, unit: "eV", law: "Kmax = eVs; in eV, Kmax equals Vs in volts",
        };
      }
      if (family === 2) {
        const mass = (1 + (m % 5)) * 1.67e-27;
        const speed = 1e3 * (1 + m);
        return {
          prompt: `A particle of mass ${format(mass)} kg moves at ${format(speed)} m s⁻¹. Find its de Broglie wavelength; use h = 6.63×10⁻³⁴ J s.`,
          answer: h / (mass * speed), unit: "m", law: "λ = h/p = h/(mv)",
        };
      }
      if (family === 3) {
        const wavelengthNm = 200 + 10 * m;
        const frequency = 3e8 / (wavelengthNm * 1e-9);
        const thresholdFrequency = 4e14;
        return {
          prompt: `Light of wavelength ${wavelengthNm} nm illuminates a metal with threshold frequency 4×10¹⁴ Hz. Find maximum KE in eV; use h = 6.63×10⁻³⁴ J s.`,
          answer: Math.max(0, h * (frequency - thresholdFrequency) / 1.6e-19),
          unit: "eV",
          law: "Kmax = h(f − f₀)",
        };
      }
      const frequency = (4 + m) * 1e14;
      return {
        prompt: `A metal has threshold frequency ${format(frequency)} Hz. Find its work function in eV; use h = 6.63×10⁻³⁴ J s and e = 1.6×10⁻¹⁹ C.`,
        answer: h * frequency / 1.6e-19, unit: "eV", law: "Threshold condition: φ = hf₀",
      };
    }
    case "Atoms and Nuclei": {
      const nLevel = 1 + m;
      if (family === 0) {
        return {
          prompt: `For a hydrogen atom, find the magnitude of energy in level n = ${nLevel}. Use En = −13.6/n² eV.`,
          answer: 13.6 / nLevel ** 2, unit: "eV", law: "Bohr energy level magnitude = 13.6/n² eV",
        };
      }
      if (family === 1) {
        const halfLives = 1 + (m % 6);
        const initial = 80 + 10 * m;
        return {
          prompt: `A radioactive sample of mass ${initial} mg has half-life ${halfLives} h. Find the mass remaining after ${2 * halfLives} h.`,
          answer: initial / 4, unit: "mg", law: "After two half-lives, the remaining mass is one quarter",
        };
      }
      if (family === 2) {
        const halfLife = 2 + m;
        return {
          prompt: `A nuclide has half-life ${halfLife} days. Find its decay constant in day⁻¹.`,
          answer: Math.LN2 / halfLife, unit: "day⁻¹", law: "λ = ln 2 / T₁/₂",
        };
      }
      if (family === 3) {
        const massNumber = 40 + 2 * m;
        const defectPerNucleon = 0.0075 + 0.00002 * m;
        const massDefect = massNumber * defectPerNucleon;
        return {
          prompt: `A nucleus with mass number ${massNumber} has mass defect ${massDefect} u. Find its binding energy per nucleon using 1 u = 931.5 MeV/c².`,
          answer: defectPerNucleon * 931.5,
          unit: "MeV",
          law: "Binding energy per nucleon = mass defect × 931.5 / mass number",
        };
      }
      const initialN = 2 + m;
      const finalN = initialN + 1;
      return {
        prompt: `A hydrogen electron makes a transition from n = ${finalN} to n = ${initialN}. Find the emitted photon energy.`,
        answer: 13.6 * (1 / initialN ** 2 - 1 / finalN ** 2),
        unit: "eV",
        law: "Photon energy = 13.6(1/nf² − 1/ni²) eV",
      };
    }
    default:
      throw new Error(`Missing JEE Advanced Physics generator for ${chapter}`);
  }
}

function makeItem(
  spec: ChapterSpec,
  difficulty: QuestionDifficulty,
  index: number,
): QuestionBankItem {
  const tier = difficulty === "BASIC" ? 0 : difficulty === "MODERATE" ? 10 : 20;
  const variant = Math.floor(index / 5) + 1;
  const family = index % 5;
  const calculation = calculate(spec.chapter, family, variant, tier);
  const correct = format(calculation.answer);
  const candidates = [
    calculation.answer * 2,
    calculation.answer / 2,
    calculation.answer * 1.5,
    calculation.answer * 0.75,
    calculation.answer + Math.max(1, Math.abs(calculation.answer)) * 0.37,
    calculation.answer - Math.max(1, Math.abs(calculation.answer)) * 0.37,
  ];
  const distractors: string[] = [];
  for (const candidate of candidates) {
    const formatted = format(candidate);
    if (formatted !== correct && !distractors.includes(formatted)) distractors.push(formatted);
    if (distractors.length === 3) break;
  }
  for (let offset = 1; distractors.length < 3; offset++) {
    const formatted = format(calculation.answer + offset * Math.max(1, Math.abs(calculation.answer)));
    if (formatted !== correct && !distractors.includes(formatted)) distractors.push(formatted);
  }

  const answerIndex = index % labels.length;
  const answerText = calculation.unit ? `${correct} ${calculation.unit}` : correct;
  const options = [...distractors];
  options.splice(answerIndex, 0, correct);
  const optionsWithUnits = options.map((value) => calculation.unit ? `${value} ${calculation.unit}` : value);
  const explanation = `${calculation.law}; answer = ${answerText}.`;
  const strings = [calculation.prompt, explanation, ...optionsWithUnits];
  if (strings.some((value) => value.length > 191)) {
    throw new Error(`Question string exceeds 191 characters in ${spec.chapter}`);
  }
  if (new Set(optionsWithUnits).size !== 4) {
    throw new Error(`Duplicate options in ${spec.chapter} ${difficulty} question ${index + 1}`);
  }

  const { marks, negativeMarks } = defaultMarking("JEE_ADVANCED", "Physics", "MCQ");
  return {
    id: `jee-advanced-physics-${spec.slug}-${difficulty.toLowerCase()}-${String(index + 1).padStart(3, "0")}`,
    exam: "JEE_ADVANCED",
    academicClass: spec.academicClass,
    subject: "Physics",
    chapter: spec.chapter,
    difficulty,
    type: "MCQ",
    text: calculation.prompt,
    options: optionsWithUnits.map((text, optionIndex) => ({
      label: labels[optionIndex],
      text,
    })),
    correctAnswer: labels[answerIndex],
    explanation,
    marks,
    negativeMarks,
  };
}

export const jeeAdvancedPhysicsGapsBank: QuestionBankItem[] = chapters.flatMap((spec) =>
  difficulties.flatMap((difficulty) =>
    Array.from({ length: 50 }, (_, index) => makeItem(spec, difficulty, index)),
  ),
);
