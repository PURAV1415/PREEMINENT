import { buildMcqGroup, computedMcq, type McqDraft } from "./helpers.js";
import type { QuestionBankItem } from "./types.js";

const fmt = (unit: string, dp = 2) => (v: number) => {
  const num = Number.isInteger(v) ? String(v) : Number(v.toFixed(dp)).toString();
  return unit ? `${num} ${unit}` : num;
};

// ============================================================================
// NEET UG CLASS 11 PHYSICS — BASIC (50 Qs)
// Official NMC/NTA syllabus: Physical World & Measurement, Kinematics,
// Laws of Motion, Work Energy Power, System of Particles & Rigid Body,
// Gravitation, Properties of Bulk Matter, Thermodynamics, KTG, Oscillations & Waves
// ============================================================================
const c11BasicConceptual: McqDraft[] = [
  {
    chapter: "Physical World and Measurement",
    text: "Which fundamental quantity has the SI unit candela?",
    options: ["Amount of substance", "Luminous intensity", "Electric current", "Thermodynamic temperature"],
    answer: "B",
    explanation: "Candela (cd) is the SI base unit of luminous intensity.",
  },
  {
    chapter: "Physical World and Measurement",
    text: "Light-year is a unit used to measure:",
    options: ["Time", "Speed of light", "Astronomical distance", "Luminous flux"],
    answer: "C",
    explanation: "One light-year is the distance travelled by light in vacuum in one Julian year.",
  },
  {
    chapter: "Kinematics",
    text: "The area under a velocity–time graph represents:",
    options: ["Acceleration", "Displacement", "Jerk", "Average speed only"],
    answer: "B",
    explanation: "Integrating velocity v(t) over time gives net displacement.",
  },
  {
    chapter: "Kinematics",
    text: "The slope of a position–time (x–t) graph at an instant gives:",
    options: ["Acceleration", "Instantaneous velocity", "Displacement", "Momentum"],
    answer: "B",
    explanation: "Instantaneous velocity v = dx/dt equals the tangent slope of x vs t.",
  },
  {
    chapter: "Laws of Motion",
    text: "A cricketer pulls hands backward while catching a fast ball mainly to:",
    options: ["Increase momentum change", "Increase impact time and reduce impulsive force", "Decrease ball mass", "Increase kinetic energy"],
    answer: "B",
    explanation: "Since F_avg = Δp/Δt, extending stopping time Δt reduces the peak force on hands.",
  },
  {
    chapter: "Laws of Motion",
    text: "Action and reaction forces in Newton's third law:",
    options: ["Act on the same body", "Act on two different bodies simultaneously", "Cancel each other on one object", "Occur at different times"],
    answer: "B",
    explanation: "Action and reaction are equal and opposite forces acting on distinct interacting bodies.",
  },
  {
    chapter: "Work, Energy and Power",
    text: "Kilowatt-hour (kWh) is a commercial unit of:",
    options: ["Power", "Electrical energy", "Force", "Charge"],
    answer: "B",
    explanation: "1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J (energy).",
  },
  {
    chapter: "Work, Energy and Power",
    text: "Work done by a conservative force around any closed path is:",
    options: ["Positive", "Negative", "Zero", "Infinite"],
    answer: "C",
    explanation: "Conservative force work depends only on endpoints, so closed-loop work is zero.",
  },
  {
    chapter: "Motion of System of Particles and Rigid Body",
    text: "In absence of external force, velocity of the centre of mass of an isolated system:",
    options: ["Increases linearly", "Remains constant", "Becomes zero always", "Oscillates"],
    answer: "B",
    explanation: "F_ext = M a_cm = 0 implies v_cm is constant.",
  },
  {
    chapter: "Motion of System of Particles and Rigid Body",
    text: "Torque is the rotational analogue of:",
    options: ["Momentum", "Force", "Energy", "Mass"],
    answer: "B",
    explanation: "Torque τ = r × F produces angular acceleration just as force produces linear acceleration.",
  },
  {
    chapter: "Gravitation",
    text: "Escape velocity from Earth's surface (~11.2 km/s) depends on:",
    options: ["Mass of the projected body", "Angle of projection", "Mass and radius of Earth", "Direction of launch"],
    answer: "C",
    explanation: "v_e = √(2GM/R) depends only on planet mass M and radius R, not projectile mass.",
  },
  {
    chapter: "Gravitation",
    text: "What is the time period of a geostationary satellite orbiting Earth?",
    options: ["12 hours", "24 hours", "48 hours", "84.6 minutes"],
    answer: "B",
    explanation: "A geostationary satellite matches Earth's sidereal rotation period of 24 hours.",
  },
  {
    chapter: "Properties of Bulk Matter",
    text: "According to Hooke's law within the elastic limit, stress is directly proportional to:",
    options: ["Force", "Strain", "Area", "Volume"],
    answer: "B",
    explanation: "Hooke's law states Stress = Modulus × Strain within the proportional limit.",
  },
  {
    chapter: "Properties of Bulk Matter",
    text: "Bernoulli's principle for steady, incompressible, non-viscous fluid flow expresses conservation of:",
    options: ["Mass only", "Momentum", "Energy per unit volume", "Angular momentum"],
    answer: "C",
    explanation: "P + ½ρv² + ρgh = constant expresses mechanical energy conservation per unit volume.",
  },
  {
    chapter: "Thermodynamics",
    text: "Zeroth law of thermodynamics defines the physical concept of:",
    options: ["Entropy", "Temperature", "Internal energy", "Work"],
    answer: "B",
    explanation: "Thermal equilibrium transitivity establishes temperature as a state variable.",
  },
  {
    chapter: "Thermodynamics",
    text: "In an isochoric process of an ideal gas, work done by the gas is:",
    options: ["Maximum", "Zero", "Negative always", "Equal to nRT"],
    answer: "B",
    explanation: "At constant volume (ΔV = 0), boundary work W = ∫P dV = 0.",
  },
  {
    chapter: "Behaviour of Perfect Gas and Kinetic Theory",
    text: "Degree of freedom of a rigid diatomic gas molecule at room temperature (translational + rotational) is:",
    options: ["3", "5", "6", "7"],
    answer: "B",
    explanation: "3 translational + 2 rotational degrees of freedom = 5.",
  },
  {
    chapter: "Behaviour of Perfect Gas and Kinetic Theory",
    text: "At absolute zero (0 K), the ideal gas pressure theoretically becomes:",
    options: ["1 atm", "Zero", "Infinite", "Equal to vapour pressure"],
    answer: "B",
    explanation: "Kinetic energy of ideal gas molecules vanishes at 0 K, making pressure zero.",
  },
  {
    chapter: "Oscillations and Waves",
    text: "Restoring force in linear simple harmonic motion is always directed:",
    options: ["Away from mean position", "Toward the mean equilibrium position", "Perpendicular to displacement", "Along velocity"],
    answer: "B",
    explanation: "F = −kx always opposes displacement x and points back toward equilibrium.",
  },
  {
    chapter: "Oscillations and Waves",
    text: "When a wave passes from one medium to another, which wave property does NOT change?",
    options: ["Speed", "Wavelength", "Frequency", "Amplitude"],
    answer: "C",
    explanation: "Frequency is fixed by the source; speed and wavelength change proportionally across media.",
  },
];

const c11BasicComputed: McqDraft[] = Array.from({ length: 30 }, (_, i) => {
  const kind = i % 6;
  const k = Math.floor(i / 6); // 0..4
  if (kind === 0) {
    // Dropped from height h = 5 * (k+2)^2 m (g=10) -> t = k+2 s
    const t = k + 2;
    const h = 5 * t * t;
    return computedMcq(
      "Kinematics",
      `A stone is dropped from rest from height ${h} m (g = 10 m/s²). Time to hit the ground is:`,
      t,
      [t * 2, h / 10, t + 3],
      fmt("s", 1),
      i,
      `h = (1/2)gt² ⇒ ${h} = 5t² ⇒ t = ${t} s.`,
    );
  }
  if (kind === 1) {
    // KE = (1/2) m v^2
    const m = 2 + 2 * k;
    const v = 5;
    const ke = 0.5 * m * v * v;
    return computedMcq(
      "Work, Energy and Power",
      `Calculate the kinetic energy of a ${m} kg trolley moving at 5 m/s.`,
      ke,
      [m * v, m * v * v, ke / 2],
      fmt("J", 1),
      i,
      `KE = (1/2)mv² = 0.5 × ${m} × 25 = ${ke} J.`,
    );
  }
  if (kind === 2) {
    // Power P = W / t
    const w = 600 + 300 * k;
    const t = 10;
    const p = w / t;
    return computedMcq(
      "Work, Energy and Power",
      `A pump does ${w} J of work in 10 s. Find its average power output.`,
      p,
      [w * t, p * 2, p / 2],
      fmt("W", 1),
      i,
      `Power P = W/t = ${w}/10 = ${p} W.`,
    );
  }
  if (kind === 3) {
    // Dimensional formula or Hooke's law F = kx -> k = F/x
    const f = 20 + 10 * k;
    const x = 0.05; // m
    const kSpring = f / x;
    return computedMcq(
      "Properties of Bulk Matter",
      `A spring stretches by 5 cm under a ${f} N load. Find its spring constant k.`,
      kSpring,
      [f * x, f / 5, kSpring / 2],
      fmt("N/m", 0),
      i,
      `k = F/x = ${f} / 0.05 = ${kSpring} N/m.`,
    );
  }
  if (kind === 4) {
    // KTG rms speed ratio or T(K) = C + 273: if T doubles from 300 K to 1200 K, v_rms doubles -> generalize: T2 = n^2 * T1 -> ratio = n
    const n = 2 + (k % 3); // 2, 3, 4, 2, 3 -> use k+2 = 2..6!
    const factor = k + 2;
    const t1 = 100;
    const t2 = factor * factor * t1;
    return computedMcq(
      "Behaviour of Perfect Gas and Kinetic Theory",
      `An ideal gas is heated from 100 K to ${t2} K. Its RMS molecular speed increases by factor:`,
      factor,
      [factor * factor, factor / 2, factor + 2],
      fmt("×", 0),
      i,
      `v_rms ∝ √T, so factor = √(${t2}/100) = ${factor}×.`,
    );
  }
  // SHM frequency f = 1 / T
  const period = [0.5, 0.25, 0.2, 0.1, 0.05][k];
  const freq = 1 / period;
  return computedMcq(
    "Oscillations and Waves",
    `An oscillating spring block has time period ${period} s. Calculate its frequency.`,
    freq,
    [period, freq * 2, freq / 2],
    fmt("Hz", 1),
    i,
    `Frequency f = 1/T = 1/${period} = ${freq} Hz.`,
  );
});

// ============================================================================
// NEET UG CLASS 11 PHYSICS — MODERATE (50 Qs)
// ============================================================================
const c11ModerateConceptual: McqDraft[] = [
  {
    chapter: "Kinematics",
    text: "A ball is thrown vertically upward. Ignoring air drag, at the highest point its velocity and acceleration are:",
    options: ["v = 0, a = 0", "v = 0, a = g downward", "v = u, a = 0", "v = 0, a = g upward"],
    answer: "B",
    explanation: "Velocity momentarily vanishes at peak, while gravity continues exerting downward g.",
  },
  {
    chapter: "Laws of Motion",
    text: "In an elevator accelerating upward with acceleration a, the apparent weight of mass m is:",
    options: ["mg", "m(g − a)", "m(g + a)", "ma"],
    answer: "C",
    explanation: "Normal reaction N − mg = ma gives N = m(g + a).",
  },
  {
    chapter: "Work, Energy and Power",
    text: "In a perfectly elastic head-on collision between two identical masses (one initially at rest):",
    options: ["Both stick together", "They exchange velocities completely", "Moving mass rebounds at double speed", "Half kinetic energy is lost"],
    answer: "B",
    explanation: "Equal masses in 1D elastic collision swap velocities (first stops, second moves with u).",
  },
  {
    chapter: "Motion of System of Particles and Rigid Body",
    text: "Parallel axis theorem gives moment of inertia I about an axis at distance d from COM axis as:",
    options: ["I = I_cm − Md²", "I = I_cm + Md²", "I = I_cm + 2Md²", "I = I_cm / Md²"],
    answer: "B",
    explanation: "Steiner's parallel-axis theorem states I = I_cm + Md².",
  },
  {
    chapter: "Motion of System of Particles and Rigid Body",
    text: "Radius of gyration K of a uniform solid sphere of radius R about its diameter is:",
    options: ["R", "√(2/5) R", "√(1/2) R", "√(2/3) R"],
    answer: "B",
    explanation: "I = (2/5)MR² = MK² ⇒ K = √(2/5) R.",
  },
  {
    chapter: "Gravitation",
    text: "By Kepler's third law, orbital period T and semi-major axis r satisfy:",
    options: ["T ∝ r", "T² ∝ r³", "T³ ∝ r²", "T² ∝ r"],
    answer: "B",
    explanation: "Kepler's harmonic law states the square of orbital period is proportional to r³.",
  },
  {
    chapter: "Properties of Bulk Matter",
    text: "Young's modulus of a perfectly rigid body is:",
    options: ["Zero", "Unity", "Infinite", "Negative"],
    answer: "C",
    explanation: "Zero strain for finite stress makes Y = Stress/Strain → ∞.",
  },
  {
    chapter: "Properties of Bulk Matter",
    text: "By Wien's law, as a star's surface temperature increases, its peak emission wavelength:",
    options: ["Shifts toward longer red wavelengths", "Shifts toward shorter blue wavelengths", "Remains unchanged", "Becomes infinite"],
    answer: "B",
    explanation: "λ_m T = constant, so higher T shifts peak emission to shorter wavelengths.",
  },
  {
    chapter: "Thermodynamics",
    text: "Work done in an isothermal reversible expansion of n moles of ideal gas from V₁ to V₂ at T is:",
    options: ["nRT(V₂ − V₁)", "nRT ln(V₂/V₁)", "P(V₂ − V₁)", "0"],
    answer: "B",
    explanation: "Integrating P dV = (nRT/V)dV yields W = nRT ln(V₂/V₁).",
  },
  {
    chapter: "Thermodynamics",
    text: "For an ideal gas, Mayer's relation between molar specific heats C_p and C_v is:",
    options: ["C_p + C_v = R", "C_p − C_v = R", "C_p / C_v = R", "C_v − C_p = R"],
    answer: "B",
    explanation: "At constant pressure extra heat goes into expansion work R per mole per K: C_p − C_v = R.",
  },
  {
    chapter: "Behaviour of Perfect Gas and Kinetic Theory",
    text: "Mean free path λ of gas molecules of diameter d and number density n is proportional to:",
    options: ["1 / (n d²)", "n d²", "1 / d", "n / d²"],
    answer: "A",
    explanation: "λ = 1 / (√2 π n d²), inversely proportional to number density n and cross-section d².",
  },
  {
    chapter: "Oscillations and Waves",
    text: "If a simple pendulum clock is taken to the Moon (g_moon ≈ g/6), its time period:",
    options: ["Decreases by √6", "Increases by √6 (runs slow)", "Stays identical", "Becomes 6 times"],
    answer: "B",
    explanation: "T = 2π√(L/g) increases by √6 when g drops sixfold.",
  },
  {
    chapter: "Oscillations and Waves",
    text: "In a progressive transverse wave y = A sin(ωt − kx), the wave speed v equals:",
    options: ["ωk", "ω/k", "k/ω", "Aω"],
    answer: "B",
    explanation: "Phase velocity v = λf = (2π/k)(ω/2π) = ω/k.",
  },
  {
    chapter: "Physical World and Measurement",
    text: "Which quantity has the dimensional formula [M¹ L⁻¹ T⁻²]?",
    options: ["Force", "Momentum", "Pressure (or Stress)", "Power"],
    answer: "C",
    explanation: "Force/Area = [M¹ L¹ T⁻²]/[L²] = [M¹ L⁻¹ T⁻²].",
  },
  {
    chapter: "Work, Energy and Power",
    text: "If kinetic energy of a body increases by 300%, its linear momentum increases by:",
    options: ["100%", "150%", "200%", "300%"],
    answer: "A",
    explanation: "KE' = 4 KE ⇒ p' = √(2m·4KE) = 2p, which is a 100% increase.",
  },
];

const c11ModerateComputed: McqDraft[] = Array.from({ length: 35 }, (_, i) => {
  const kind = i % 7;
  const k = Math.floor(i / 7); // 0..4
  if (kind === 0) {
    // Work done W = F d cos 60 = 0.5 F d
    const f = 20 + 10 * k;
    const d = 4 + k;
    const w = 0.5 * f * d;
    return computedMcq(
      "Work, Energy and Power",
      `A ${f} N force pulls a crate ${d} m along a floor at 60° above horizontal. Find work done.`,
      w,
      [f * d, w * Math.sqrt(3), f / d],
      fmt("J", 1),
      i,
      `W = Fd cos 60° = ${f} × ${d} × 0.5 = ${w.toFixed(1)} J.`,
    );
  }
  if (kind === 1) {
    // Apparent weight in lift accelerating up: N = m(g + a)
    const m = 50 + 10 * k;
    const a = 2;
    const n = m * (10 + a);
    return computedMcq(
      "Laws of Motion",
      `A ${m} kg person stands in a lift accelerating upward at 2 m/s² (g=10 m/s²). Apparent weight:`,
      n,
      [m * 10, m * 8, m * 2],
      fmt("N", 0),
      i,
      `Apparent weight N = m(g + a) = ${m} × (10 + 2) = ${n} N.`,
    );
  }
  if (kind === 2) {
    // Stopping distance s = u^2 / (2 mu g)
    const u = 10 + 2 * k;
    const mu = 0.5;
    const s = (u * u) / (2 * mu * 10);
    return computedMcq(
      "Laws of Motion",
      `A car sliding at ${u} m/s stops due to road friction μ = 0.5 (g = 10 m/s²). Stopping distance:`,
      s,
      [s * 2, s / 2, u / 5],
      fmt("m", 1),
      i,
      `a = −μg = −5 m/s² ⇒ s = u²/(2a) = ${u}²/10 = ${s.toFixed(1)} m.`,
    );
  }
  if (kind === 3) {
    // Kepler T2 = T1 * (r2/r1)^(3/2) -> r2 = 4 r1 => T2 = 8 * T1
    const t1 = 1 + k; // years
    const t2 = 8 * t1;
    return computedMcq(
      "Gravitation",
      `A planet orbits at radius R with period ${t1} yr. Another at 4R has orbital period:`,
      t2,
      [4 * t1, 2 * t1, 16 * t1],
      fmt("yr", 0),
      i,
      `T₂ = T₁(4R/R)^{3/2} = ${t1} × 8 = ${t2} yr.`,
    );
  }
  if (kind === 4) {
    // Linear expansion dL = L alpha dT -> dL (mm)
    const l = 2 + k; // m
    const dT = 100; // K
    const alpha = 1.2e-5; // /K
    const dLmm = l * alpha * dT * 1000;
    return computedMcq(
      "Properties of Bulk Matter",
      `A ${l} m steel bar (α = 1.2×10⁻⁵ K⁻¹) is heated by 100 K. Find expansion in mm.`,
      dLmm,
      [dLmm * 10, dLmm / 10, dLmm * 2],
      fmt("mm", 1),
      i,
      `ΔL = LαΔT = ${l} × 1.2×10⁻⁵ × 100 = ${dLmm.toFixed(1)} mm.`,
    );
  }
  if (kind === 5) {
    // Heat engine efficiency eta = W / Q_in = (Q_in - Q_out)/Q_in
    const qIn = 500 + 100 * k;
    const qOut = 300;
    const eta = ((qIn - qOut) / qIn) * 100;
    return computedMcq(
      "Thermodynamics",
      `A heat engine absorbs ${qIn} J from a hot reservoir and rejects 300 J. Find its efficiency.`,
      eta,
      [(qOut / qIn) * 100, 100 - eta / 2, eta / 2],
      fmt("%", 1),
      i,
      `η = (Q_in − Q_out)/Q_in × 100 = (${qIn - qOut}/${qIn})×100 = ${eta.toFixed(1)}%.`,
    );
  }
  // Torque tau = I alpha
  const iMom = 2 + k;
  const alpha = 5 + k;
  const tau = iMom * alpha;
  return computedMcq(
    "Motion of System of Particles and Rigid Body",
    `A wheel of moment of inertia ${iMom} kg·m² has angular acceleration ${alpha} rad/s². Net torque:`,
    tau,
    [alpha / iMom, iMom + alpha, tau * 2],
    fmt("N·m", 0),
    i,
    `τ = Iα = ${iMom} × ${alpha} = ${tau} N·m.`,
  );
});

// ============================================================================
// NEET UG CLASS 11 PHYSICS — HARD (50 Qs)
// ============================================================================
const c11HardConceptual: McqDraft[] = [
  {
    chapter: "Motion of System of Particles and Rigid Body",
    text: "Moment of inertia of a uniform thin rod of mass M and length L about one end perpendicular to it is:",
    options: ["ML²/12", "ML²/3", "ML²/2", "ML²/6"],
    answer: "B",
    explanation: "By parallel-axis theorem, I = ML²/12 + M(L/2)² = ML²/3.",
  },
  {
    chapter: "Properties of Bulk Matter",
    text: "Terminal velocity of a spherical raindrop of radius r falling in air is proportional to:",
    options: ["r", "r²", "1/r", "√r"],
    answer: "B",
    explanation: "Balancing weight against Stokes drag 6πηrv_t gives v_t ∝ r².",
  },
  {
    chapter: "Thermodynamics",
    text: "During an adiabatic expansion of an ideal gas, its temperature:",
    options: ["Increases", "Decreases", "Remains constant", "Becomes zero immediately"],
    answer: "B",
    explanation: "Since q = 0, positive expansion work comes from internal energy (ΔU = −W < 0), cooling the gas.",
  },
  {
    chapter: "Behaviour of Perfect Gas and Kinetic Theory",
    text: "Ratio γ = C_p/C_v for a rigid diatomic ideal gas at room temperature is:",
    options: ["5/3", "7/5", "4/3", "9/7"],
    answer: "B",
    explanation: "With f = 5 degrees of freedom, γ = 1 + 2/f = 1 + 2/5 = 7/5.",
  },
  {
    chapter: "Oscillations and Waves",
    text: "A standing wave is formed by y₁ = A sin(ωt − kx) and y₂ = A sin(ωt + kx). Nodes occur where:",
    options: ["sin(kx) = ±1", "cos(kx) = 0", "sin(kx) = 0", "cos(ωt) = ±1"],
    answer: "B",
    explanation: "Sum = 2A cos(kx) sin(ωt), which vanishes at all t where cos(kx) = 0.",
  },
  {
    chapter: "Gravitation",
    text: "Escape velocity on a planet with twice Earth's mass and twice Earth's radius compared to Earth (v_e) is:",
    options: ["v_e", "√2 v_e", "2 v_e", "v_e / √2"],
    answer: "A",
    explanation: "v_e' = √(2G(2M)/(2R)) = √(2GM/R) = v_e.",
  },
  {
    chapter: "Work, Energy and Power",
    text: "A particle moves under central potential U(r) = −k/r. Force magnitude on it is:",
    options: ["k/r", "k/r² toward origin", "k/r² away from origin", "kr"],
    answer: "B",
    explanation: "F = −dU/dr = −k/r², attractive toward the origin.",
  },
  {
    chapter: "Kinematics",
    text: "A body starts from rest with uniform acceleration. Ratio of distances in 1st, 2nd, and 3rd seconds:",
    options: ["1 : 2 : 3", "1 : 4 : 9", "1 : 3 : 5", "1 : 2 : 4"],
    answer: "C",
    explanation: "s_n = u + (a/2)(2n − 1) gives odd integer ratios 1 : 3 : 5 for u = 0.",
  },
  {
    chapter: "Properties of Bulk Matter",
    text: "Work done in stretching a wire of Young's modulus Y within elastic limit per unit volume is:",
    options: ["Stress × Strain", "(1/2) × Stress × Strain", "Y × Strain", "2 × Stress × Strain"],
    answer: "B",
    explanation: "Elastic potential energy density u = (1/2) × Stress × Strain.",
  },
  {
    chapter: "Physical World and Measurement",
    text: "In the van der Waals equation (P + a/V²)(V − b) = RT, the dimensional formula of constant 'a' is:",
    options: ["[M¹ L⁵ T⁻²]", "[M¹ L² T⁻²]", "[M¹ L³ T⁻²]", "[M⁰ L³ T⁰]"],
    answer: "A",
    explanation: "[a] = [P][V²] = [M L⁻¹ T⁻²][L⁶] = [M¹ L⁵ T⁻²].",
  },
  {
    chapter: "Laws of Motion",
    text: "A cyclist leans inward by angle θ while negotiating a circular turn of radius r at speed v, where tan θ =",
    options: ["rg/v²", "v²/(rg)", "v/(rg)", "v²g/r"],
    answer: "B",
    explanation: "Horizontal normal component provides mv²/r while vertical balances mg ⇒ tan θ = v²/(rg).",
  },
  {
    chapter: "Oscillations and Waves",
    text: "Phase difference between displacement and acceleration in simple harmonic motion is:",
    options: ["0 rad", "π/2 rad", "π rad", "2π rad"],
    answer: "C",
    explanation: "a = −ω²x is always opposite in sign to displacement x, a phase difference of π rad.",
  },
  {
    chapter: "Motion of System of Particles and Rigid Body",
    text: "For a body rolling without slipping on a horizontal plane, velocity of the lowest point of contact is:",
    options: ["v_cm forward", "2v_cm forward", "Zero (instantaneously at rest)", "v_cm backward"],
    answer: "C",
    explanation: "Translational velocity v_cm forward cancels rotational ωR backward at the contact point.",
  },
  {
    chapter: "Thermodynamics",
    text: "Which thermodynamic process has molar heat capacity equal to zero?",
    options: ["Isothermal", "Isobaric", "Isochoric", "Adiabatic"],
    answer: "D",
    explanation: "Since ΔQ = 0 in an adiabatic process, C = ΔQ/(nΔT) = 0.",
  },
  {
    chapter: "Properties of Bulk Matter",
    text: "According to Torricelli's theorem, efflux speed from a hole at depth h below free water surface is:",
    options: ["√(gh)", "√(2gh)", "2gh", "gh"],
    answer: "B",
    explanation: "Applying Bernoulli's equation between top surface and orifice gives v = √(2gh).",
  },
];

const c11HardComputed: McqDraft[] = Array.from({ length: 35 }, (_, i) => {
  const kind = i % 7;
  const k = Math.floor(i / 7); // 0..4
  if (kind === 0) {
    // Conservation of momentum: recoil speed of gun m_b * v_b / M_g
    const mB = 0.02 + 0.01 * k; // kg
    const vB = 400; // m/s
    const mG = 4; // kg
    const vG = (mB * vB) / mG;
    return computedMcq(
      "Laws of Motion",
      `A ${mG} kg rifle fires a ${(mB * 1000).toFixed(0)} g bullet at 400 m/s. Find rifle recoil speed.`,
      vG,
      [vG * 2, vG / 2, vG * 10],
      fmt("m/s", 1),
      i,
      `Mv = mv_b ⇒ v = (${mB.toFixed(2)}×400)/4 = ${vG.toFixed(1)} m/s.`,
    );
  }
  if (kind === 1) {
    // Work-energy theorem: K_f - K_i = W -> spring compression (1/2)kx^2 = (1/2)mv^2 => x = v sqrt(m/k)
    const m = 2;
    const kSpring = 200;
    const v = 2 + k; // 2..6 m/s => x = v * sqrt(2/200) = v * 0.1 m = 10*v cm!
    const xCm = v * 10;
    return computedMcq(
      "Work, Energy and Power",
      `A 2 kg block at ${v} m/s compresses a massless spring (k = 200 N/m) on smooth floor. Max compression:`,
      xCm,
      [xCm * 2, xCm / 2, v],
      fmt("cm", 0),
      i,
      `½mv² = ½kx² ⇒ x = ${v}√(2/200) = ${v * 0.1} m = ${xCm} cm.`,
    );
  }
  if (kind === 2) {
    // Angular momentum conservation I1 w1 = I2 w2 -> disc + ring or skater: I1 = 4, w1 = 6+k, I2 = 2 -> w2 = 2*w1
    const w1 = 6 + 2 * k;
    const w2 = 2 * w1;
    return computedMcq(
      "Motion of System of Particles and Rigid Body",
      `A turntable rotates at ${w1} rad/s. Halving its moment of inertia internally changes ω to:`,
      w2,
      [w1 / 2, w1 * 4, w1],
      fmt("rad/s", 0),
      i,
      `L = I₁ω₁ = I₂ω₂ ⇒ ω₂ = 2 × ${w1} = ${w2} rad/s.`,
    );
  }
  if (kind === 3) {
    // Torricelli efflux velocity v = sqrt(2gh) for h = 5*(k+1)^2 / 10? Pick h = 0.2*(k+1)^2? Better: g=10, h = 5*(k+1)^2 => v = 10*(k+1) m/s? Or h = 0.8, 1.8, 3.2, 5.0, 7.2 m => 2*10*h = 16, 36, 64, 100, 144 => v = 4, 6, 8, 10, 12!
    const v = 4 + 2 * k;
    const h = (v * v) / 20;
    return computedMcq(
      "Properties of Bulk Matter",
      `Water exits a small orifice ${h.toFixed(1)} m below the tank surface (g = 10 m/s²). Efflux speed:`,
      v,
      [v * 2, v / 2, v * v],
      fmt("m/s", 1),
      i,
      `v = √(2gh) = √(2×10×${h.toFixed(1)}) = √${v * v} = ${v} m/s.`,
    );
  }
  if (kind === 4) {
    // Adiabatic TV^(gamma-1) = const for monoatomic gas (gamma = 5/3 -> gamma-1 = 2/3): V drops 8x -> T rises 8^(2/3) = 4x!
    const t1 = 200 + 50 * k;
    const t2 = t1 * 4;
    return computedMcq(
      "Thermodynamics",
      `Monoatomic ideal gas (γ=5/3) at ${t1} K is compressed adiabatically to 1/8 volume. Final T:`,
      t2,
      [t1 * 2, t1 * 8, t1 / 4],
      fmt("K", 0),
      i,
      `T₂ = T₁(V₁/V₂)^{2/3} = ${t1} × 8^{2/3} = ${t1} × 4 = ${t2} K.`,
    );
  }
  if (kind === 5) {
    // Standing wave node spacing = lambda / 2 -> speed v = f * lambda
    const f = 100 + 50 * k;
    const nodeGap = 0.5; // m => lambda = 1.0 m
    const v = f * 1.0;
    return computedMcq(
      "Oscillations and Waves",
      `Adjacent nodes in a ${f} Hz standing wave are 0.5 m apart. Calculate the wave speed.`,
      v,
      [v / 2, v * 2, v / 4],
      fmt("m/s", 0),
      i,
      `Node spacing = λ/2 = 0.5 m ⇒ λ = 1.0 m; v = fλ = ${f} × 1.0 = ${v} m/s.`,
    );
  }
  // Centre of mass of two masses 2 kg at x=0 and m2 at x=6 -> x_cm = 6*m2/(2+m2)
  const m2 = [2, 4, 6, 10, 14][k];
  const xcm = (6 * m2) / (2 + m2);
  return computedMcq(
    "Motion of System of Particles and Rigid Body",
    `Masses 2 kg at x = 0 and ${m2} kg at x = 6 m lie on the x-axis. Find x_cm.`,
    xcm,
    [3, (6 * 2) / (2 + m2), xcm + 1],
    fmt("m", 2),
    i,
    `x_cm = (2×0 + ${m2}×6)/(2 + ${m2}) = ${6 * m2}/${2 + m2} = ${xcm.toFixed(2)} m.`,
  );
});

// ============================================================================
// NEET UG CLASS 12 PHYSICS — BASIC (50 Qs)
// Official NMC/NTA syllabus: Electrostatics, Current Electricity,
// Magnetic Effects of Current & Magnetism, EMI & AC, EM Waves, Optics,
// Dual Nature, Atoms & Nuclei, Electronic Devices
// ============================================================================
const c12BasicConceptual: McqDraft[] = [
  {
    chapter: "Electrostatics",
    text: "What is the SI unit of electric dipole moment?",
    options: ["C/m", "C·m", "N/C", "V·m"],
    answer: "B",
    explanation: "Dipole moment p = q × 2a has SI unit coulomb-metre (C·m).",
  },
  {
    chapter: "Electrostatics",
    text: "Work done in moving a test charge between any two points on an equipotential surface is:",
    options: ["Positive", "Negative", "Zero", "Infinite"],
    answer: "C",
    explanation: "Since ΔV = 0 across an equipotential surface, W = qΔV = 0.",
  },
  {
    chapter: "Current Electricity",
    text: "Electrical resistivity of a metallic wire depends on:",
    options: ["Its length", "Its cross-sectional area", "Material and temperature", "Applied voltage"],
    answer: "C",
    explanation: "Resistivity ρ is an intrinsic property of the material and varies with temperature.",
  },
  {
    chapter: "Current Electricity",
    text: "What happens to the resistance of a pure semiconductor (e.g. silicon) when temperature increases?",
    options: ["Increases linearly", "Decreases exponentially", "Remains constant", "Becomes infinite"],
    answer: "B",
    explanation: "Thermal generation boosts carrier concentration strongly, giving negative temperature coefficient.",
  },
  {
    chapter: "Magnetic Effects of Current and Magnetism",
    text: "The SI unit of magnetic field (magnetic flux density B) is:",
    options: ["Weber", "Tesla", "Henry", "Gauss only"],
    answer: "B",
    explanation: "Tesla (1 T = 1 Wb/m²) is the SI unit of magnetic field B.",
  },
  {
    chapter: "Magnetic Effects of Current and Magnetism",
    text: "Magnetic force on a stationary charge placed in a uniform magnetic field is:",
    options: ["qB", "Zero", "qvB", "qE"],
    answer: "B",
    explanation: "Lorentz magnetic force F = q(v × B) vanishes when velocity v = 0.",
  },
  {
    chapter: "Electromagnetic Induction and Alternating Currents",
    text: "Eddy currents are produced when:",
    options: ["A metal is kept in a static magnetic field", "Magnetic flux linked with a bulk conductor changes", "DC flows in a resistor", "An insulator is heated"],
    answer: "B",
    explanation: "Changing magnetic flux induces circulating loops of current inside bulk conductors.",
  },
  {
    chapter: "Electromagnetic Induction and Alternating Currents",
    text: "Power factor of a purely resistive AC circuit is:",
    options: ["0", "0.5", "1", "Infinity"],
    answer: "C",
    explanation: "In a pure resistor, voltage and current are in phase (φ = 0°), so cos φ = 1.",
  },
  {
    chapter: "Electromagnetic Waves",
    text: "Which electromagnetic wave has the shortest wavelength?",
    options: ["Radio waves", "Microwaves", "X-rays", "Gamma rays"],
    answer: "D",
    explanation: "Gamma rays carry the highest frequency and shortest wavelength in the EM spectrum.",
  },
  {
    chapter: "Electromagnetic Waves",
    text: "In an electromagnetic wave propagating in vacuum, electric and magnetic field vectors are:",
    options: ["Parallel to each other", "Mutually perpendicular and perpendicular to propagation", "Anti-parallel", "Independent of each other"],
    answer: "B",
    explanation: "EM waves are transverse: E ⊥ B and both are perpendicular to wave velocity.",
  },
  {
    chapter: "Optics",
    text: "The twinkling of stars is caused by:",
    options: ["Dispersion by clouds", "Atmospheric refraction through varying air densities", "Total internal reflection in space", "Polarization of starlight"],
    answer: "B",
    explanation: "Fluctuating refractive indices in turbulent atmosphere continuously bend starlight.",
  },
  {
    chapter: "Optics",
    text: "Which lens is used to correct myopia (nearsightedness)?",
    options: ["Convex lens", "Concave (diverging) lens", "Cylindrical lens", "Plano-convex lens"],
    answer: "B",
    explanation: "A concave lens diverges incoming rays so the image focuses back onto the retina.",
  },
  {
    chapter: "Dual Nature of Matter and Radiation",
    text: "Rest mass of a photon is:",
    options: ["9.1 × 10⁻³¹ kg", "1.67 × 10⁻²⁷ kg", "Zero", "hν/c²"],
    answer: "C",
    explanation: "Photons travel at c and have zero rest mass.",
  },
  {
    chapter: "Dual Nature of Matter and Radiation",
    text: "The photoelectric effect demonstrates which nature of light?",
    options: ["Purely wave nature", "Particle (quantum/photon) nature", "Magnetic nature", "Longitudinal nature"],
    answer: "B",
    explanation: "Instantaneous emission and threshold frequency confirm light energy is quantized in photons.",
  },
  {
    chapter: "Atoms and Nuclei",
    text: "Alpha (α) particles emitted in radioactive decay are:",
    options: ["High-energy electrons", "Doubly ionized helium nuclei (⁴₂He²⁺)", "Electromagnetic photons", "Neutral neutrons"],
    answer: "B",
    explanation: "An α-particle consists of 2 protons and 2 neutrons (⁴₂He nucleus).",
  },
  {
    chapter: "Atoms and Nuclei",
    text: "Energy generation in the Sun and stars occurs primarily via:",
    options: ["Nuclear fission of uranium", "Nuclear fusion of light hydrogen nuclei", "Chemical combustion", "Beta decay alone"],
    answer: "B",
    explanation: "Thermonuclear fusion of hydrogen into helium powers main-sequence stars.",
  },
  {
    chapter: "Electronic Devices",
    text: "Which logic gate acts as a 'universal gate' from which all other basic gates can be built?",
    options: ["AND gate", "OR gate", "NAND gate", "XOR gate"],
    answer: "C",
    explanation: "Both NAND and NOR are universal gates capable of implementing any Boolean function.",
  },
  {
    chapter: "Electronic Devices",
    text: "In an LED (Light Emitting Diode), light is emitted under:",
    options: ["Reverse bias", "Forward bias", "Zero bias", "Thermal breakdown"],
    answer: "B",
    explanation: "Forward bias injects electrons and holes across the junction where radiative recombination occurs.",
  },
  {
    chapter: "Magnetic Effects of Current and Magnetism",
    text: "An ideal ammeter should have:",
    options: ["Infinite resistance", "Zero resistance", "High capacitance", "Zero current rating"],
    answer: "B",
    explanation: "Connected in series, an ideal ammeter has zero resistance so it does not alter circuit current.",
  },
  {
    chapter: "Optics",
    text: "Speed of electromagnetic waves in vacuum equals:",
    options: ["√(μ₀ε₀)", "1 / √(μ₀ε₀)", "μ₀ / ε₀", "ε₀ / μ₀"],
    answer: "B",
    explanation: "Maxwell showed c = 1/√(μ₀ε₀) ≈ 3 × 10⁸ m/s.",
  },
];

const c12BasicComputed: McqDraft[] = Array.from({ length: 30 }, (_, i) => {
  const kind = i % 6;
  const k = Math.floor(i / 6); // 0..4
  if (kind === 0) {
    // Series resistors R1 + R2 + R3 -> Ohm's law I = V / R_eq
    const rEq = 6 + 3 * k;
    const v = 2 * rEq; // I = 2 A
    return computedMcq(
      "Current Electricity",
      `Resistors of 2 Ω, 2 Ω, and ${rEq - 4} Ω are in series across a ${v} V battery. Find circuit current.`,
      2,
      [1, 4, v / 2],
      fmt("A", 1),
      i,
      `R_eq = 2 + 2 + ${rEq - 4} = ${rEq} Ω ⇒ I = ${v}/${rEq} = 2 A.`,
    );
  }
  if (kind === 1) {
    // Magnetic force F = q v B (sin 90 = 1)
    const q = 2 + k; // uC? Use C for clean numbers or mC
    const v = 10;
    const b = 0.5;
    const f = q * v * b;
    return computedMcq(
      "Magnetic Effects of Current and Magnetism",
      `A ${q} C charge moves at 10 m/s perpendicular to a 0.5 T magnetic field. Magnetic force:`,
      f,
      [q * v, b * v, f * 2],
      fmt("N", 1),
      i,
      `F = qvB sin 90° = ${q} × 10 × 0.5 = ${f.toFixed(1)} N.`,
    );
  }
  if (kind === 2) {
    // Mirror equation 1/f = 1/v + 1/u -> concave f = -10, u = -15 => v = -30; generalize f = -(10+5k), u = 2f -> v = 2f!
    // Even better: object at 2f from concave mirror -> image at 2f = -2|f|; or convex lens f = 10+5k, u = -2f -> v = +2f
    const f = 10 + 5 * k;
    const u = 2 * f;
    const v = 2 * f;
    return computedMcq(
      "Optics",
      `An object sits ${u} cm in front of a convex lens of focal length ${f} cm. Find image distance.`,
      v,
      [f, f / 2, 3 * f],
      fmt("cm", 0),
      i,
      `Object at 2F (${u} cm) forms a real image on the other side at 2F = ${v} cm.`,
    );
  }
  if (kind === 3) {
    // Capacitive reactance X_C = 1 / (2 pi f C) -> use omega C: X_C = 1 / (omega * C)
    const omega = 100 * (k + 1); // rad/s
    const c = 100e-6; // 100 uF = 10^-4 F -> omega*C = 0.01*(k+1) => X_C = 100 / (k+1)
    const xc = 100 / (k + 1);
    return computedMcq(
      "Electromagnetic Induction and Alternating Currents",
      `Find capacitive reactance X_C of a 100 μF capacitor at angular frequency ω = ${omega} rad/s.`,
      xc,
      [xc * 2, xc / 2, omega * 0.1],
      fmt("Ω", 1),
      i,
      `X_C = 1/(ωC) = 1/(${omega} × 10⁻⁴) = ${xc.toFixed(1)} Ω.`,
    );
  }
  if (kind === 4) {
    // Mass-energy E = mc^2 or atomic mass defect: 1 amu ≈ 931.5 MeV -> dm = 0.01*(k+1) u
    const dm = 0.01 * (k + 1);
    const eMeV = dm * 931.5;
    return computedMcq(
      "Atoms and Nuclei",
      `A nuclear reaction has mass defect ${dm.toFixed(2)} u (1 u = 931.5 MeV). Energy released is:`,
      eMeV,
      [eMeV * 2, eMeV / 2, dm * 100],
      fmt("MeV", 2),
      i,
      `E = Δm × 931.5 MeV = ${dm.toFixed(2)} × 931.5 = ${eMeV.toFixed(2)} MeV.`,
    );
  }
  // NAND / AND / OR / NOT? Let's do electric power P = V^2 / R
  const v = 20 + 10 * k;
  const r = 10;
  const p = (v * v) / r;
  return computedMcq(
    "Current Electricity",
    `A 10 Ω heater coil is connected across a ${v} V DC source. Power dissipated is:`,
    p,
    [v * r, v / r, p / 2],
    fmt("W", 0),
    i,
    `P = V²/R = ${v}²/10 = ${p} W.`,
  );
});

// ============================================================================
// NEET UG CLASS 12 PHYSICS — MODERATE (50 Qs)
// ============================================================================
const c12ModerateConceptual: McqDraft[] = [
  {
    chapter: "Electrostatics",
    text: "Electric field inside a uniformly charged thin spherical shell is:",
    options: ["σ/ε₀", "Zero", "kq/r²", "σ/(2ε₀)"],
    answer: "B",
    explanation: "A Gaussian surface inside the shell encloses zero charge, so E = 0.",
  },
  {
    chapter: "Current Electricity",
    text: "Drift velocity v_d of free electrons in a metallic conductor is proportional to:",
    options: ["Relaxation time τ and electric field E", "1/E", "Cross-sectional area", "1/τ"],
    answer: "A",
    explanation: "v_d = (eEτ)/m is directly proportional to electric field E and mean relaxation time τ.",
  },
  {
    chapter: "Magnetic Effects of Current and Magnetism",
    text: "Force per unit length between two long parallel wires carrying currents I₁, I₂ separated by d is:",
    options: ["μ₀ I₁ I₂ / (2π d)", "μ₀ I₁ I₂ / (4π d²)", "μ₀ I₁ I₂ d / (2π)", "μ₀ (I₁ + I₂)/(2πd)"],
    answer: "A",
    explanation: "F/L = μ₀ I₁ I₂ / (2π d) defines the ampere.",
  },
  {
    chapter: "Magnetic Effects of Current and Magnetism",
    text: "At the magnetic equator of Earth, the angle of dip (inclination) is:",
    options: ["90°", "45°", "0°", "60°"],
    answer: "C",
    explanation: "Earth's magnetic field lines are horizontal at the magnetic equator, so dip = 0°.",
  },
  {
    chapter: "Electromagnetic Induction and Alternating Currents",
    text: "Magnetic energy stored in an inductor of inductance L carrying steady current I is:",
    options: ["LI", "½ L I²", "½ L² I", "L I²"],
    answer: "B",
    explanation: "Work done establishing current I against back-EMF equals U = ½LI².",
  },
  {
    chapter: "Electromagnetic Waves",
    text: "Which electromagnetic radiation is used in RADAR and satellite communication?",
    options: ["Infrared", "Microwaves", "Ultraviolet", "X-rays"],
    answer: "B",
    explanation: "Short-wavelength microwaves penetrate the ionosphere and allow narrow-beam transmission.",
  },
  {
    chapter: "Optics",
    text: "In an astronomical telescope under normal adjustment, the magnifying power is:",
    options: ["f_o + f_e", "f_o / f_e", "f_e / f_o", "f_o · f_e"],
    answer: "B",
    explanation: "With final image at infinity, M = f_objective / f_eyepiece.",
  },
  {
    chapter: "Optics",
    text: "When light undergoes refraction from air into glass, which quantity decreases?",
    options: ["Frequency", "Wavelength and speed", "Phase constant", "Time period"],
    answer: "B",
    explanation: "Frequency remains constant while speed (v = c/μ) and wavelength (λ' = λ/μ) decrease.",
  },
  {
    chapter: "Dual Nature of Matter and Radiation",
    text: "If an electron and a proton have the same de Broglie wavelength, they necessarily have equal:",
    options: ["Kinetic energy", "Speed", "Linear momentum magnitude", "Frequency"],
    answer: "C",
    explanation: "From λ = h/p, equal de Broglie wavelength means identical momentum p.",
  },
  {
    chapter: "Atoms and Nuclei",
    text: "During β⁻ (beta-minus) decay of a nucleus, what happens to mass number A and atomic number Z?",
    options: ["A decreases by 4, Z by 2", "A stays unchanged, Z increases by 1", "A stays unchanged, Z decreases by 1", "Both A and Z increase by 1"],
    answer: "B",
    explanation: "A neutron converts to proton + electron + antineutrino: Z increases by 1, A unchanged.",
  },
  {
    chapter: "Atoms and Nuclei",
    text: "Nuclear density of heavy vs light nuclei:",
    options: ["Increases linearly with A", "Decreases with A", "Is nearly constant and independent of A", "Varies as A^(1/3)"],
    answer: "C",
    explanation: "Since volume V ∝ R³ ∝ A, density M/V is nearly independent of mass number A (~2.3×10¹⁷ kg/m³).",
  },
  {
    chapter: "Electronic Devices",
    text: "In a p-n junction diode under reverse bias, the current is mainly due to:",
    options: ["Majority carrier diffusion", "Minority carrier drift", "Avalanche electrons only at 0.7 V", "Ion movement"],
    answer: "B",
    explanation: "Reverse bias widens the barrier, blocking majority diffusion and allowing tiny minority drift.",
  },
  {
    chapter: "Electronic Devices",
    text: "What is the Boolean expression for a two-input NOR gate?",
    options: ["Y = A · B", "Y = ¬(A · B)", "Y = ¬(A + B)", "Y = A ⊕ B"],
    answer: "C",
    explanation: "NOR is NOT of OR: Y = (A + B)' = ¬(A + B).",
  },
  {
    chapter: "Current Electricity",
    text: "When n identical cells each of EMF E and internal resistance r are connected in parallel, net EMF is:",
    options: ["nE", "E", "E/n", "n²E"],
    answer: "B",
    explanation: "Identical cells in parallel maintain the same terminal open-circuit EMF E with r_eq = r/n.",
  },
  {
    chapter: "Optics",
    text: "Intensity ratio at maxima to minima in interference of two coherent beams of amplitudes a₁, a₂ is:",
    options: ["(a₁ + a₂)/(a₁ − a₂)", "(a₁ + a₂)² / (a₁ − a₂)²", "(a₁² + a₂²)/(a₁² − a₂²)", "a₁/a₂"],
    answer: "B",
    explanation: "I_max ∝ (a₁ + a₂)² and I_min ∝ (a₁ − a₂)².",
  },
];

const c12ModerateComputed: McqDraft[] = Array.from({ length: 35 }, (_, i) => {
  const kind = i % 7;
  const k = Math.floor(i / 7); // 0..4
  if (kind === 0) {
    // Parallel plate capacitor C = eps0 A / d; if d halved and K inserted: C' = 2 K C0
    const c0 = 4 + 2 * k;
    const kDiel = 3;
    const cNew = 2 * kDiel * c0;
    return computedMcq(
      "Electrostatics",
      `A ${c0} μF air capacitor has plate gap halved and filled with dielectric K = 3. New C is:`,
      cNew,
      [c0 * kDiel, c0 * 2, cNew / 4],
      fmt("μF", 0),
      i,
      `C' = K(ε₀A/(d/2)) = 2K·C₀ = 2 × 3 × ${c0} = ${cNew} μF.`,
    );
  }
  if (kind === 1) {
    // Terminal voltage V = E - I r
    const emf = 12;
    const rInt = 0.5 + 0.5 * k;
    const curr = 2;
    const vTerm = emf - curr * rInt;
    return computedMcq(
      "Current Electricity",
      `A 12 V cell of internal resistance ${rInt.toFixed(1)} Ω delivers 2 A current. Terminal voltage:`,
      vTerm,
      [emf, emf + curr * rInt, curr * rInt],
      fmt("V", 1),
      i,
      `V = E − Ir = 12 − 2×${rInt.toFixed(1)} = ${vTerm.toFixed(1)} V.`,
    );
  }
  if (kind === 2) {
    // Cyclotron radius r = mv / (qB) -> kinetic energy or period T = 2 pi m / (qB); simple: magnetic field at centre of circular loop B = mu0 I / (2R)
    // Express B in units of mu0! I = 4 + 2k, R = 0.5 m => B = I / (2*0.5) * mu0 = I * mu0!
    const curr = 4 + 2 * k;
    const r = 0.5;
    const coeff = curr / (2 * r);
    return computedMcq(
      "Magnetic Effects of Current and Magnetism",
      `A circular loop of radius 0.5 m carries ${curr} A. Field at its centre equals how many μ₀?`,
      coeff,
      [coeff / 2, coeff * 2, curr / (4 * r)],
      fmt("μ₀", 1),
      i,
      `B = μ₀I/(2R) = μ₀(${curr})/(2×0.5) = ${coeff} μ₀.`,
    );
  }
  if (kind === 3) {
    // Energy stored in inductor U = (1/2) L I^2
    const l = 0.2 * (k + 1); // H
    const curr = 5; // A
    const u = 0.5 * l * curr * curr;
    return computedMcq(
      "Electromagnetic Induction and Alternating Currents",
      `Calculate magnetic energy stored in a ${l.toFixed(1)} H inductor carrying 5 A current.`,
      u,
      [l * curr, l * curr * curr, u / 2],
      fmt("J", 1),
      i,
      `U = ½LI² = 0.5 × ${l.toFixed(1)} × 25 = ${u.toFixed(1)} J.`,
    );
  }
  if (kind === 4) {
    // Critical angle sin i_c = 1/mu -> for mu = 2/sqrt(3) (60°), sqrt(2) (45°), 2 (30°), ... vary mu for clean angles or find refractive index from angle!
    const angleCases = [
      { angle: "30°", mu: 2.0 },
      { angle: "45°", mu: 1.41 },
      { angle: "60°", mu: 1.15 },
      { angle: "37° (sin37°=0.6)", mu: 1.67 },
      { angle: "53° (sin53°=0.8)", mu: 1.25 },
    ];
    const ac = angleCases[k];
    return computedMcq(
      "Optics",
      `Critical angle for a medium–air interface is ${ac.angle}. Find its refractive index.`,
      ac.mu,
      [1 / ac.mu, ac.mu * 2, ac.mu + 0.5],
      fmt("", 2),
      i,
      `μ = 1 / sin(i_c) = ${ac.mu.toFixed(2)}.`,
    );
  }
  if (kind === 5) {
    // De Broglie lambda(A) = 12.27 / sqrt(V) -> V = 100*(k+1)^2 => sqrt(V) = 10*(k+1) => lambda = 1.227 / (k+1)
    const n = k + 1;
    const volt = 100 * n * n;
    const lam = 12.27 / (10 * n);
    return computedMcq(
      "Dual Nature of Matter and Radiation",
      `An electron is accelerated from rest through ${volt} V. Find its de Broglie wavelength.`,
      lam,
      [lam * 2, lam * 10, lam / 2],
      fmt("Å", 2),
      i,
      `λ ≈ 12.27 / √${volt} = 12.27 / ${10 * n} = ${lam.toFixed(2)} Å.`,
    );
  }
  // Activity A = A0 / 2^n -> after 2 half-lives (1/4), 3 (1/8), 4 (1/16)... pick A0 = 160 * (k+1) Bq after 4 half-lives -> 10*(k+1) Bq
  const a0 = 160 * (k + 1);
  const aFinal = a0 / 16;
  return computedMcq(
    "Atoms and Nuclei",
    `A sample with initial activity ${a0} Bq decays for 4 half-lives. Remaining activity is:`,
    aFinal,
    [a0 / 4, a0 / 8, a0 / 32],
    fmt("Bq", 0),
    i,
    `After 4 half-lives, A = A₀ / 2⁴ = ${a0} / 16 = ${aFinal} Bq.`,
  );
});

// ============================================================================
// NEET UG CLASS 12 PHYSICS — HARD (50 Qs)
// ============================================================================
const c12HardConceptual: McqDraft[] = [
  {
    chapter: "Electrostatics",
    text: "An electric dipole in a uniform electric field experiences:",
    options: ["Net force and net torque always", "Zero net force, torque τ = p × E", "Net force qE, zero torque", "Zero force and zero torque always"],
    answer: "B",
    explanation: "+q and −q experience equal opposite forces (F_net = 0) forming a couple τ = p × E.",
  },
  {
    chapter: "Current Electricity",
    text: "Wheatstone bridge is most sensitive when:",
    options: ["All four resistances are very large", "All four resistances are of the same order of magnitude", "Battery voltage is zero", "Galvanometer resistance is infinite"],
    answer: "B",
    explanation: "Equal-order resistances maximize fractional change in bridge imbalance.",
  },
  {
    chapter: "Magnetic Effects of Current and Magnetism",
    text: "A proton and an α-particle enter a perpendicular magnetic field with equal kinetic energy. Ratio of radii r_p / r_α:",
    options: ["1 : 2", "1 : 1", "2 : 1", "1 : 4"],
    answer: "B",
    explanation: "r = √(2mK)/(qB); for α, m_α = 4m_p and q_α = 2q_p, so √4 / 2 = 1 → ratio 1 : 1.",
  },
  {
    chapter: "Electromagnetic Induction and Alternating Currents",
    text: "In an AC circuit with V = V₀ sin(ωt) and I = I₀ sin(ωt − π/3), the power factor is:",
    options: ["0", "0.5", "√3/2", "1"],
    answer: "B",
    explanation: "Power factor cos φ = cos(π/3) = 0.5.",
  },
  {
    chapter: "Electromagnetic Waves",
    text: "Displacement current arises in a region whenever:",
    options: ["Steady DC flows", "Electric flux through the region changes with time", "Magnetic field is static", "Conductivity is infinite"],
    answer: "B",
    explanation: "Maxwell's displacement current I_d = ε₀ dΦ_E / dt.",
  },
  {
    chapter: "Optics",
    text: "A convex lens of glass (μ = 1.5) is immersed in a liquid of refractive index 1.5. Its focal length becomes:",
    options: ["Zero", "Unchanged", "Infinite (behaves as plane glass plate)", "Negative"],
    answer: "C",
    explanation: "1/f = (μ_lens/μ_med − 1)(1/R₁ − 1/R₂) = 0 when μ_lens = μ_med ⇒ f = ∞.",
  },
  {
    chapter: "Optics",
    text: "In YDSE, if one of the two slits is covered with opaque black paper, the screen shows:",
    options: ["Uniform darkness", "Bright and dark fringes of doubled width", "Single-slit diffraction pattern (no interference fringes)", "Unchanged interference fringes"],
    answer: "C",
    explanation: "With only one slit open, two-beam interference vanishes and single-slit diffraction remains.",
  },
  {
    chapter: "Dual Nature of Matter and Radiation",
    text: "If wavelength of incident light is halved (above threshold), stopping potential V₀:",
    options: ["Halves", "Doubles", "Increases by more than double", "Stays constant"],
    answer: "C",
    explanation: "eV₀' = 2(hc/λ) − ϕ = 2(eV₀ + ϕ) − ϕ = 2eV₀ + ϕ > 2eV₀.",
  },
  {
    chapter: "Atoms and Nuclei",
    text: "In Bohr's hydrogen atom, ratio of kinetic energy to total energy (K / E) in any stationary orbit is:",
    options: ["1 : 1", "-1 : 1", "2 : 1", "-2 : 1"],
    answer: "B",
    explanation: "E = −K, so K/E = −1.",
  },
  {
    chapter: "Electronic Devices",
    text: "The output of an AND gate followed by a NOT gate (NAND) is LOW (0) if and only if:",
    options: ["Both inputs are 0", "At least one input is 0", "Both inputs are 1", "Inputs are unequal"],
    answer: "C",
    explanation: "NAND = NOT(A·B) gives 0 exclusively when A = 1 and B = 1.",
  },
  {
    chapter: "Electrostatics",
    text: "Three capacitors of 3 μF each are connected to get 4.5 μF. How are they arranged?",
    options: ["All in series", "All in parallel", "Two in series, in parallel with third", "Two in parallel, in series with third"],
    answer: "C",
    explanation: "Two 3 μF in series = 1.5 μF; in parallel with 3 μF = 1.5 + 3 = 4.5 μF.",
  },
  {
    chapter: "Current Electricity",
    text: "Two bulbs rated 25 W–220 V and 100 W–220 V are connected in series across 220 V. Which glows brighter?",
    options: ["100 W bulb", "25 W bulb", "Both equally", "Neither glows"],
    answer: "B",
    explanation: "25 W bulb has 4× higher resistance; in series (same I), P = I²R makes 25 W dissipate more.",
  },
  {
    chapter: "Magnetic Effects of Current and Magnetism",
    text: "Susceptibility χ of a diamagnetic substance is:",
    options: ["Large and positive", "Small and positive", "Small and negative, temperature-independent", "Inversely proportional to T"],
    answer: "C",
    explanation: "Diamagnetism is an induced orbital response giving small negative χ independent of T.",
  },
  {
    chapter: "Atoms and Nuclei",
    text: "Ratio of wavelengths of the first Lyman line (2→1) to the first Balmer line (3→2) in hydrogen is:",
    options: ["27 : 5", "5 : 27", "4 : 9", "9 : 4"],
    answer: "B",
    explanation: "1/λ_L = 3R/4, 1/λ_B = 5R/36 ⇒ λ_L/λ_B = (4/3)/(36/5) = 5/27.",
  },
  {
    chapter: "Electromagnetic Induction and Alternating Currents",
    text: "Core of a transformer is laminated primarily to minimize energy loss due to:",
    options: ["Hysteresis", "Copper heating", "Eddy currents", "Flux leakage"],
    answer: "C",
    explanation: "Insulated thin laminations break eddy-current paths and raise resistance, curbing eddy losses.",
  },
];

const c12HardComputed: McqDraft[] = Array.from({ length: 35 }, (_, i) => {
  const kind = i % 7;
  const k = Math.floor(i / 7); // 0..4
  if (kind === 0) {
    // Two point charges +q and +4q separated by distance d -> null point distance from +q = d / 3
    const d = 30 + 15 * k; // cm
    const x = d / 3;
    return computedMcq(
      "Electrostatics",
      `Charges +q and +4q are ${d} cm apart. Distance from +q where net electric field is zero:`,
      x,
      [d / 2, (2 * d) / 3, d / 4],
      fmt("cm", 1),
      i,
      `kq/x² = k(4q)/(d−x)² ⇒ d − x = 2x ⇒ x = d/3 = ${d}/3 = ${x.toFixed(1)} cm.`,
    );
  }
  if (kind === 1) {
    // Galvanometer conversion to voltmeter: R_series = V/I_g - R_g
    const ig = 0.002; // 2 mA
    const rg = 50; // ohm
    const vRange = 2 * (k + 1); // 2, 4, 6, 8, 10 V
    const rSeries = vRange / ig - rg;
    return computedMcq(
      "Magnetic Effects of Current and Magnetism",
      `A galvanometer (R_g=50 Ω, I_g=2 mA) is converted into a 0–${vRange} V voltmeter. Series R needed:`,
      rSeries,
      [rSeries + 100, vRange / ig, rSeries / 2],
      fmt("Ω", 0),
      i,
      `R_s = V/I_g − R_g = ${vRange}/0.002 − 50 = ${rSeries} Ω.`,
    );
  }
  if (kind === 2) {
    // Combined focal length of two thin lenses in contact: 1/F = 1/f1 + 1/f2 -> convex f1 = 20, concave f2 = -40 -> F = 40
    const f1 = 10 + 5 * k;
    const f2 = -2 * f1;
    const fEq = (f1 * f2) / (f1 + f2); // +2*f1!
    return computedMcq(
      "Optics",
      `A convex lens (f = +${f1} cm) and concave lens (f = ${f2} cm) touch coaxially. Equivalent f:`,
      fEq,
      [f1 + f2, f1 / 2, -fEq],
      fmt("cm", 0),
      i,
      `1/F = 1/${f1} − 1/${-f2} = 1/${fEq} ⇒ F = +${fEq} cm.`,
    );
  }
  if (kind === 3) {
    // YDSE intensity at path difference lambda/3, lambda/4, etc.: I = 4 I0 cos^2(phi/2)
    const phases = [
      { label: "0 (central max)", ratio: 4.0, exp: "φ = 0 ⇒ I = 4I₀ cos²(0) = 4 I₀." },
      { label: "λ/6 (φ = π/3)", ratio: 3.0, exp: "φ/2 = π/6 ⇒ I = 4I₀ cos²(30°) = 3 I₀." },
      { label: "λ/4 (φ = π/2)", ratio: 2.0, exp: "φ/2 = π/4 ⇒ I = 4I₀ cos²(45°) = 2 I₀." },
      { label: "λ/3 (φ = 2π/3)", ratio: 1.0, exp: "φ/2 = π/3 ⇒ I = 4I₀ cos²(60°) = 1 I₀." },
      { label: "λ/2 (φ = π)", ratio: 0.0, exp: "φ/2 = π/2 ⇒ I = 4I₀ cos²(90°) = 0." },
    ];
    const p = phases[k];
    return computedMcq(
      "Optics",
      `In YDSE with equal slits (each intensity I₀), find intensity at path difference ${p.label}.`,
      p.ratio,
      [p.ratio === 4 ? 2 : 4, p.ratio === 1 ? 0.5 : 1.5, 2.5],
      fmt("I₀", 1),
      i,
      p.exp,
    );
  }
  if (kind === 4) {
    // Threshold wavelength lambda0 = hc/phi -> phi = [2.0, 2.5, 3.1, 4.0, 5.0] eV (hc = 1240 eV nm)
    const phi = [2.0, 2.5, 3.1, 4.0, 5.0][k];
    const lam0 = 1240 / phi;
    return computedMcq(
      "Dual Nature of Matter and Radiation",
      `A metal has work function ${phi.toFixed(1)} eV (hc = 1240 eV·nm). Find threshold wavelength λ₀.`,
      lam0,
      [lam0 / 2, lam0 * 2, phi * 100],
      fmt("nm", 0),
      i,
      `λ₀ = hc/ϕ = 1240/${phi.toFixed(1)} = ${lam0.toFixed(0)} nm.`,
    );
  }
  if (kind === 5) {
    // Average power in AC: P = V_rms * I_rms * cos(phi); V_rms = 200, I_rms = 2+k, cos(phi) = 0.5
    const irms = 2 + k;
    const p = 200 * irms * 0.5;
    return computedMcq(
      "Electromagnetic Induction and Alternating Currents",
      `An AC load has V_rms = 200 V, I_rms = ${irms} A, and phase lag 60°. Average power consumed:`,
      p,
      [200 * irms, p * Math.sqrt(3), p / 2],
      fmt("W", 0),
      i,
      `P = V_rms·I_rms·cos 60° = 200 × ${irms} × 0.5 = ${p} W.`,
    );
  }
  // Equivalent resistance of n equal resistors R in parallel: R / n -> choose R = 60, n = 2..6
  const n = 2 + k;
  const r = 60;
  const rEq = r / n;
  return computedMcq(
    "Current Electricity",
    `${n} identical resistors of 60 Ω each are connected in parallel. Find equivalent resistance.`,
    rEq,
    [r * n, r / (n * n), rEq + 5],
    fmt("Ω", 0),
    i,
    `In parallel, R_eq = R/n = 60/${n} = ${rEq} Ω.`,
  );
});

export const neetPhysicsBank: QuestionBankItem[] = [
  ...buildMcqGroup("neet-phy-11-basic", "NEET_UG", "CLASS_11", "Physics", "BASIC", [
    ...c11BasicConceptual,
    ...c11BasicComputed,
  ]),
  ...buildMcqGroup("neet-phy-11-mod", "NEET_UG", "CLASS_11", "Physics", "MODERATE", [
    ...c11ModerateConceptual,
    ...c11ModerateComputed,
  ]),
  ...buildMcqGroup("neet-phy-11-hard", "NEET_UG", "CLASS_11", "Physics", "HARD", [
    ...c11HardConceptual,
    ...c11HardComputed,
  ]),
  ...buildMcqGroup("neet-phy-12-basic", "NEET_UG", "CLASS_12", "Physics", "BASIC", [
    ...c12BasicConceptual,
    ...c12BasicComputed,
  ]),
  ...buildMcqGroup("neet-phy-12-mod", "NEET_UG", "CLASS_12", "Physics", "MODERATE", [
    ...c12ModerateConceptual,
    ...c12ModerateComputed,
  ]),
  ...buildMcqGroup("neet-phy-12-hard", "NEET_UG", "CLASS_12", "Physics", "HARD", [
    ...c12HardConceptual,
    ...c12HardComputed,
  ]),
];
