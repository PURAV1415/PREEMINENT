import { buildMcqGroup, computedMcq, type McqDraft } from "./helpers.js";
import type { QuestionBankItem } from "./types.js";

const fmt = (unit: string, dp = 2) => (v: number) => {
  const num = Number.isInteger(v) ? String(v) : Number(v.toFixed(dp)).toString();
  return unit ? `${num} ${unit}` : num;
};

// ============================================================================
// MHT-CET CLASS 11 PHYSICS — BASIC (50 Qs)
// Official Class 11 chapters: Vectors, Error Analysis, Motion in a Plane,
// Laws of Motion, Gravitation, Thermal Properties of Matter, Sound, Optics,
// Electrostatics, Semiconductors
// ============================================================================
const c11BasicConceptual: McqDraft[] = [
  {
    chapter: "Vectors",
    text: "Which physical quantity among the following is a vector?",
    options: ["Mass", "Speed", "Displacement", "Work"],
    answer: "C",
    explanation: "Displacement has both magnitude and direction, whereas mass, speed, and work are scalars.",
  },
  {
    chapter: "Vectors",
    text: "The dot product of two mutually perpendicular non-zero vectors A and B is:",
    options: ["AB", "0", "-AB", "AB/2"],
    answer: "B",
    explanation: "A·B = AB cos 90° = 0.",
  },
  {
    chapter: "Vectors",
    text: "What is the unit vector along the positive z-axis in a right-handed Cartesian system?",
    options: ["i + j", "k", "i × j × k", "j"],
    answer: "B",
    explanation: "Standard unit vectors along x, y, z axes are i, j, and k respectively.",
  },
  {
    chapter: "Error Analysis",
    text: "Which error can be reduced by taking the arithmetic mean of a large number of observations?",
    options: ["Instrumental error", "Random error", "Zero error", "Personal bias"],
    answer: "B",
    explanation: "Random errors fluctuate in sign and magnitude and average out over many trials.",
  },
  {
    chapter: "Error Analysis",
    text: "How many significant figures are present in the measurement 0.04050 m?",
    options: ["3", "4", "5", "6"],
    answer: "B",
    explanation: "Leading zeros are not significant; 4, 0, 5, and trailing 0 after decimal are significant (4).",
  },
  {
    chapter: "Motion in a Plane",
    text: "At the highest point of an oblique projectile, the angle between velocity and acceleration is:",
    options: ["0°", "45°", "90°", "180°"],
    answer: "C",
    explanation: "At the peak, velocity is purely horizontal while gravity acts vertically downward (90°).",
  },
  {
    chapter: "Motion in a Plane",
    text: "In uniform circular motion, which quantity remains constant in both magnitude and direction?",
    options: ["Velocity", "Linear acceleration", "Angular velocity", "Centripetal force"],
    answer: "C",
    explanation: "Angular velocity has constant magnitude and fixed axis direction; linear vectors rotate.",
  },
  {
    chapter: "Laws of Motion",
    text: "Newton's first law of motion defines:",
    options: ["Momentum only", "Inertia and force", "Impulse", "Power"],
    answer: "B",
    explanation: "The first law introduces inertia and qualitatively defines force as what changes motion.",
  },
  {
    chapter: "Laws of Motion",
    text: "The SI unit of impulse is equivalent to the SI unit of:",
    options: ["Energy", "Power", "Linear momentum", "Torque"],
    answer: "C",
    explanation: "Impulse J = FΔt = Δp has units N·s = kg·m/s, identical to momentum.",
  },
  {
    chapter: "Laws of Motion",
    text: "When a bus starts suddenly, standing passengers tend to fall backward due to:",
    options: ["Inertia of motion", "Inertia of rest", "Inertia of direction", "Centrifugal force"],
    answer: "B",
    explanation: "The lower body moves with the bus while the upper body resists change from rest.",
  },
  {
    chapter: "Gravitation",
    text: "The universal gravitational constant G depends on:",
    options: ["Masses of bodies", "Medium between bodies", "Temperature", "None of these"],
    answer: "D",
    explanation: "G is a universal constant independent of mass, medium, or temperature.",
  },
  {
    chapter: "Gravitation",
    text: "Where is the acceleration due to gravity on Earth's surface greatest?",
    options: ["At the equator", "At the poles", "At 45° latitude", "At the centre of Earth"],
    answer: "B",
    explanation: "Earth's polar flattening (smaller radius) and zero rotation effect maximize g at the poles.",
  },
  {
    chapter: "Gravitation",
    text: "Kepler's second law (law of areas) is a direct consequence of conservation of:",
    options: ["Linear momentum", "Angular momentum", "Kinetic energy", "Mass"],
    answer: "B",
    explanation: "Central gravitational force exerts zero torque, conserving angular momentum L = 2m(dA/dt).",
  },
  {
    chapter: "Thermal Properties of Matter",
    text: "At what temperature do the Celsius and Fahrenheit scales read the exact same numerical value?",
    options: ["0°", "-32°", "-40°", "40°"],
    answer: "C",
    explanation: "Setting C = (9/5)C + 32 gives (4/5)C = -32, so C = -40.",
  },
  {
    chapter: "Thermal Properties of Matter",
    text: "Which mode of heat transfer does not require any material medium?",
    options: ["Conduction", "Convection", "Radiation", "Both conduction and convection"],
    answer: "C",
    explanation: "Thermal radiation propagates as electromagnetic waves even through vacuum.",
  },
  {
    chapter: "Thermal Properties of Matter",
    text: "Water has its maximum density at approximately:",
    options: ["0 °C", "4 °C", "10 °C", "100 °C"],
    answer: "B",
    explanation: "Due to anomalous expansion, water reaches maximum density near 4 °C.",
  },
  {
    chapter: "Sound",
    text: "Sound waves in air are:",
    options: ["Transverse mechanical waves", "Longitudinal mechanical waves", "Electromagnetic waves", "Stationary waves always"],
    answer: "B",
    explanation: "Sound in gases travels via compressions and rarefactions parallel to propagation.",
  },
  {
    chapter: "Sound",
    text: "Pitch of a musical note depends primarily on its:",
    options: ["Amplitude", "Frequency", "Intensity", "Speed"],
    answer: "B",
    explanation: "Higher frequency corresponds to higher perceived pitch.",
  },
  {
    chapter: "Sound",
    text: "According to Laplace, propagation of sound in air is an:",
    options: ["Isothermal process", "Isobaric process", "Isochoric process", "Adiabatic process"],
    answer: "D",
    explanation: "Rapid compressions and rarefactions allow negligible heat exchange, making it adiabatic.",
  },
  {
    chapter: "Optics",
    text: "Total internal reflection occurs when light travels from:",
    options: ["Rarer to denser medium", "Denser to rarer medium at angle > critical angle", "Vacuum to glass", "Air to water at 0°"],
    answer: "B",
    explanation: "TIR requires denser-to-rarer incidence with angle exceeding the critical angle.",
  },
  {
    chapter: "Optics",
    text: "Which mirror always forms a virtual, erect, and diminished image of a real object?",
    options: ["Plane mirror", "Concave mirror", "Convex mirror", "Parabolic concave mirror"],
    answer: "C",
    explanation: "A convex mirror diverges rays from any real object, giving a diminished virtual erect image.",
  },
  {
    chapter: "Optics",
    text: "Optical fibres work on the principle of:",
    options: ["Dispersion", "Diffraction", "Total internal reflection", "Polarization"],
    answer: "C",
    explanation: "Light stays confined in the higher-index core via repeated total internal reflections.",
  },
  {
    chapter: "Electrostatics",
    text: "The SI unit of electric flux is:",
    options: ["N·m²/C", "N/C", "V/m", "C/m²"],
    answer: "A",
    explanation: "Flux Φ = E·A has units (N/C)·m² = N·m²/C (or V·m).",
  },
  {
    chapter: "Electrostatics",
    text: "Electric field lines due to an isolated positive point charge are:",
    options: ["Radially inward", "Radially outward", "Closed circular loops", "Parallel straight lines"],
    answer: "B",
    explanation: "Field lines originate on positive charges and point radially outward.",
  },
  {
    chapter: "Semiconductors",
    text: "In an intrinsic semiconductor at room temperature, the ratio of electrons to holes is:",
    options: ["Greater than 1", "Less than 1", "Equal to 1", "Zero"],
    answer: "C",
    explanation: "Thermal excitation creates electron-hole pairs in equal numbers (n_e = n_h).",
  },
  {
    chapter: "Semiconductors",
    text: "To convert pure silicon into a p-type semiconductor, it is doped with a:",
    options: ["Pentavalent impurity", "Trivalent impurity", "Tetravalent impurity", "Hexavalent impurity"],
    answer: "B",
    explanation: "Trivalent acceptors (B, Al, In) create an excess of holes, forming p-type silicon.",
  },
  {
    chapter: "Semiconductors",
    text: "In a p-n junction diode, the depletion layer consists mainly of:",
    options: ["Free electrons", "Free holes", "Immobile ions", "Neutral atoms only"],
    answer: "C",
    explanation: "Diffusion leaves behind fixed donor positive ions and acceptor negative ions.",
  },
  {
    chapter: "Semiconductors",
    text: "When a p-n junction diode is forward biased, the width of the depletion layer:",
    options: ["Increases", "Decreases", "Becomes infinite", "Oscillates"],
    answer: "B",
    explanation: "Forward bias opposes the built-in barrier potential and narrows the depletion region.",
  },
  {
    chapter: "Error Analysis",
    text: "Which pair of physical quantities has identical dimensional formulas?",
    options: ["Force and energy", "Torque and work", "Power and momentum", "Pressure and force"],
    answer: "B",
    explanation: "Both torque (r × F) and work (F·d) have dimensions [M¹ L² T⁻²].",
  },
  {
    chapter: "Motion in a Plane",
    text: "For a given speed of projection, the horizontal range of a projectile is maximum at angle:",
    options: ["30°", "45°", "60°", "90°"],
    answer: "B",
    explanation: "Range R = u² sin(2θ)/g is maximum when sin(2θ) = 1, i.e. θ = 45°.",
  },
];

const c11BasicComputed: McqDraft[] = Array.from({ length: 20 }, (_, i) => {
  const variant = i % 10;
  if (variant === 0) {
    const a = 3 + i;
    const b = 4 + i;
    const ans = Math.hypot(a, b);
    return computedMcq(
      "Vectors",
      `Two perpendicular forces of ${a} N and ${b} N act at a point. Find the resultant magnitude.`,
      ans,
      [a + b, Math.abs(a - b), Math.sqrt(a * b)],
      fmt("N"),
      i,
      `Resultant R = √(${a}² + ${b}²) = ${ans.toFixed(2)} N.`,
    );
  }
  if (variant === 1) {
    const m = 2 + (i % 5);
    const v = 5 + i;
    const ans = m * v;
    return computedMcq(
      "Laws of Motion",
      `A body of mass ${m} kg moves at ${v} m/s. Calculate its linear momentum.`,
      ans,
      [m + v, v / m, m * v * v],
      fmt("kg·m/s", 1),
      i,
      `Momentum p = mv = ${m} × ${v} = ${ans} kg·m/s.`,
    );
  }
  if (variant === 2) {
    const f = 50 + 10 * i;
    const v = 330;
    const ans = v / f;
    return computedMcq(
      "Sound",
      `A sound wave of frequency ${f} Hz travels at 330 m/s in air. What is its wavelength?`,
      ans,
      [f / v, v * f, ans * 2],
      fmt("m", 2),
      i,
      `λ = v/f = 330/${f} = ${ans.toFixed(2)} m.`,
    );
  }
  if (variant === 3) {
    const f = 10 + 2 * i;
    const ans = 100 / f;
    return computedMcq(
      "Optics",
      `A convex lens has a focal length of ${f} cm. Find its power in dioptre.`,
      ans,
      [f / 100, -ans, 1 / f],
      fmt("D", 2),
      i,
      `Power P = 100/f(cm) = 100/${f} = ${ans.toFixed(2)} D.`,
    );
  }
  if (variant === 4) {
    const c = 20 + 5 * (i % 6);
    const ans = (9 / 5) * c + 32;
    return computedMcq(
      "Thermal Properties of Matter",
      `Convert ${c} °C to the Fahrenheit temperature scale.`,
      ans,
      [c + 32, (5 / 9) * c + 32, c + 273],
      fmt("°F", 1),
      i,
      `F = (9/5)×${c} + 32 = ${ans} °F.`,
    );
  }
  if (variant === 5) {
    const q1 = 2 + (i % 4);
    const r = 1 + (i % 3);
    const ans = (9 * q1) / (r * r);
    return computedMcq(
      "Electrostatics",
      `Find the electric field (in 10⁹ N/C) at ${r} m from a ${q1} C point charge in vacuum (k=9×10⁹).`,
      ans,
      [9 * q1 * r, (9 * q1) / r, ans * 2],
      fmt("×10⁹ N/C", 2),
      i,
      `E = kq/r² = 9×10⁹×${q1}/${r}² = ${ans.toFixed(2)}×10⁹ N/C.`,
    );
  }
  if (variant === 6) {
    const l = 4 + Math.floor(i / 10);
    const dl = 0.2;
    const ans = (dl / l) * 100;
    return computedMcq(
      "Error Analysis",
      `A rod of length ${l}.0 cm is measured with an uncertainty of 0.2 cm. Find percentage error.`,
      ans,
      [dl * l, l / dl, ans * 2],
      fmt("%", 2),
      i,
      `% error = (0.2/${l}.0) × 100 = ${ans.toFixed(2)}%.`,
    );
  }
  if (variant === 7) {
    const u = 10 + 2 * (i % 6);
    const g = 10;
    const ans = (u * u) / g;
    return computedMcq(
      "Motion in a Plane",
      `A ball is projected at 45° with speed ${u} m/s (g = 10 m/s²). Find its horizontal range.`,
      ans,
      [(u * u) / (2 * g), u * g, (2 * u) / g],
      fmt("m", 1),
      i,
      `Range R = u² sin 90° / g = ${u}²/10 = ${ans} m.`,
    );
  }
  if (variant === 8) {
    const n = 2 + (i % 4);
    const ans = 1 / (n * n);
    return computedMcq(
      "Gravitation",
      `At distance ${n}R from Earth's centre (radius R), g is what fraction of surface gravity g₀?`,
      ans,
      [1 / n, n * n, 1 / (2 * n)],
      fmt("g₀", 3),
      i,
      `g(r) = g₀(R/r)² = g₀/${n}² = ${ans.toFixed(3)} g₀.`,
    );
  }
  const f = 15 + 5 * (i % 4);
  const ans = 2 * f;
  return computedMcq(
    "Optics",
    `A spherical concave mirror has focal length ${f} cm. What is its radius of curvature?`,
    ans,
    [f / 2, f, 3 * f],
    fmt("cm", 1),
    i,
    `Radius of curvature R = 2f = 2 × ${f} = ${ans} cm.`,
  );
});

// ============================================================================
// MHT-CET CLASS 11 PHYSICS — MODERATE (50 Qs)
// ============================================================================
const c11ModerateConceptual: McqDraft[] = [
  {
    chapter: "Vectors",
    text: "If |A + B| = |A − B| for two non-zero vectors A and B, the angle between them is:",
    options: ["0°", "45°", "90°", "180°"],
    answer: "C",
    explanation: "|A+B|² = |A-B|² simplifies to 4A·B = 0, so A is perpendicular to B (90°).",
  },
  {
    chapter: "Vectors",
    text: "Which expression equals the area of a parallelogram with adjacent sides A and B?",
    options: ["|A · B|", "|A × B|", "|A × B|/2", "|A| + |B|"],
    answer: "B",
    explanation: "The cross-product magnitude |A × B| = AB sin θ equals the parallelogram area.",
  },
  {
    chapter: "Error Analysis",
    text: "If X = A² B³ / √C, the maximum fractional error ΔX/X equals:",
    options: ["2(ΔA/A)+3(ΔB/B)+0.5(ΔC/C)", "2(ΔA/A)+3(ΔB/B)-0.5(ΔC/C)", "(ΔA/A)+(ΔB/B)+(ΔC/C)", "2(ΔA/A)+3(ΔB/B)+2(ΔC/C)"],
    answer: "A",
    explanation: "Maximum relative error adds |power| × relative error for every factor.",
  },
  {
    chapter: "Motion in a Plane",
    text: "In projectile motion, two complementary angles θ and (90° − θ) with equal speed yield:",
    options: ["Equal maximum heights", "Equal times of flight", "Equal horizontal ranges", "Equal peak velocities"],
    answer: "C",
    explanation: "sin(2θ) = sin(2(90°−θ)), so horizontal range R is identical for complementary angles.",
  },
  {
    chapter: "Motion in a Plane",
    text: "A particle executes uniform circular motion of radius r with angular speed ω. Its acceleration is:",
    options: ["rω tangential", "rω² toward the centre", "rω² away from centre", "Zero"],
    answer: "B",
    explanation: "Uniform circular motion has purely centripetal acceleration a = rω² toward the centre.",
  },
  {
    chapter: "Laws of Motion",
    text: "A rocket moves upward by ejecting exhaust gases downward. This illustrates conservation of:",
    options: ["Kinetic energy", "Linear momentum", "Potential energy", "Angular momentum"],
    answer: "B",
    explanation: "Rocket propulsion is governed by conservation of linear momentum of rocket + exhaust.",
  },
  {
    chapter: "Laws of Motion",
    text: "Limiting static friction between two dry surfaces is independent of:",
    options: ["Normal reaction", "Nature of surfaces", "Apparent area of contact", "Coefficient of static friction"],
    answer: "C",
    explanation: "Amontons' law: f_max = μ_s N is independent of macroscopic contact area.",
  },
  {
    chapter: "Gravitation",
    text: "If Earth's radius shrinks by 1% with mass constant, acceleration due to gravity on surface:",
    options: ["Decreases by 2%", "Increases by 2%", "Increases by 1%", "Decreases by 1%"],
    answer: "B",
    explanation: "g = GM/R², so Δg/g = −2ΔR/R = −2(−1%) = +2%.",
  },
  {
    chapter: "Gravitation",
    text: "A satellite orbits close to Earth. Its orbital speed v₀ and escape speed vₑ satisfy:",
    options: ["vₑ = v₀", "vₑ = √2 v₀", "vₑ = 2 v₀", "v₀ = √2 vₑ"],
    answer: "B",
    explanation: "vₑ = √(2GM/R) and near-surface v₀ = √(GM/R), hence vₑ = √2 v₀.",
  },
  {
    chapter: "Thermal Properties of Matter",
    text: "If α, β, γ are coefficients of linear, superficial, and cubical expansion, then α : β : γ is:",
    options: ["1 : 1 : 1", "1 : 2 : 3", "3 : 2 : 1", "1 : 4 : 9"],
    answer: "B",
    explanation: "For an isotropic solid, β = 2α and γ = 3α, giving 1 : 2 : 3.",
  },
  {
    chapter: "Thermal Properties of Matter",
    text: "According to Newton's law of cooling, rate of cooling is proportional to:",
    options: ["T⁴ − T₀⁴", "T − T₀ (for small excess)", "T²", "1/(T − T₀)"],
    answer: "B",
    explanation: "For small temperature excess over surroundings, −dT/dt ∝ (T − T₀).",
  },
  {
    chapter: "Sound",
    text: "Beats are produced when two sound waves of slightly different frequencies interfere. Beat frequency is:",
    options: ["f₁ + f₂", "|f₁ − f₂|", "(f₁ + f₂)/2", "2|f₁ − f₂|"],
    answer: "B",
    explanation: "The number of beats heard per second equals the frequency difference |f₁ − f₂|.",
  },
  {
    chapter: "Sound",
    text: "When a source moves toward a stationary observer, the apparent frequency:",
    options: ["Decreases", "Increases", "Stays constant", "Becomes zero"],
    answer: "B",
    explanation: "By the Doppler effect, approaching motion compresses wavefronts, raising frequency.",
  },
  {
    chapter: "Optics",
    text: "A prism produces minimum deviation when:",
    options: ["Angle of incidence is 90°", "Angle of incidence equals angle of emergence", "Prism angle is 0°", "Refracted ray is parallel to normal"],
    answer: "B",
    explanation: "At minimum deviation, the ray passes symmetrically through the prism with i = e.",
  },
  {
    chapter: "Optics",
    text: "For a thin prism of small refracting angle A and refractive index μ, the deviation is:",
    options: ["(μ + 1)A", "(μ − 1)A", "A/(μ − 1)", "μA"],
    answer: "B",
    explanation: "Small-angle prism deviation is δ = (μ − 1)A.",
  },
  {
    chapter: "Electrostatics",
    text: "Electric potential inside a hollow charged conducting sphere is:",
    options: ["Zero everywhere", "Constant and equal to surface potential", "Inversely proportional to r", "Infinite at centre"],
    answer: "B",
    explanation: "Since E = 0 inside a conductor, potential is uniform throughout its interior.",
  },
  {
    chapter: "Electrostatics",
    text: "Force between two charges in air is F. Placed at same distance in medium of dielectric constant K, force is:",
    options: ["KF", "F/K", "K²F", "F/√K"],
    answer: "B",
    explanation: "Permittivity increases by factor K, reducing Coulomb force to F/K.",
  },
  {
    chapter: "Semiconductors",
    text: "In an n-type semiconductor, majority and minority charge carriers are respectively:",
    options: ["Holes and electrons", "Electrons and holes", "Protons and electrons", "Ions and electrons"],
    answer: "B",
    explanation: "Pentavalent donors supply excess electrons (majority); holes are minority carriers.",
  },
  {
    chapter: "Semiconductors",
    text: "Mass-action law for a semiconductor in thermal equilibrium states:",
    options: ["nₑ + nₕ = nᵢ", "nₑ · nₕ = nᵢ²", "nₑ / nₕ = nᵢ", "nₑ − nₕ = nᵢ²"],
    answer: "B",
    explanation: "The product of electron and hole concentrations equals the square of intrinsic concentration.",
  },
  {
    chapter: "Semiconductors",
    text: "A full-wave rectifier uses input AC of 50 Hz. The fundamental ripple frequency of its output is:",
    options: ["25 Hz", "50 Hz", "100 Hz", "200 Hz"],
    answer: "C",
    explanation: "Full-wave rectification flips every half-cycle, doubling the ripple frequency to 100 Hz.",
  },
];

const c11ModerateComputed: McqDraft[] = Array.from({ length: 30 }, (_, i) => {
  const variant = i % 10;
  if (variant === 0) {
    const ax = 2 + (i % 4), ay = 3 + (i % 3), az = 1;
    const bx = 1 + (i % 3), by = -2, bz = 4 + (i % 3);
    const dot = ax * bx + ay * by + az * bz;
    return computedMcq(
      "Vectors",
      `If A = ${ax}i + ${ay}j + k and B = ${bx}i − 2j + ${bz}k, compute A · B.`,
      dot,
      [dot + 4, dot - 3, ax * bx - ay * by + az * bz],
      fmt("", 0),
      i,
      `A·B = (${ax})(${bx}) + (${ay})(-2) + (1)(${bz}) = ${dot}.`,
    );
  }
  if (variant === 1) {
    const u = 20 + 5 * Math.floor(i / 10);
    const g = 10;
    const hMax = (u * u * 0.25) / (2 * g); // sin30 = 0.5 => sin^2 = 0.25
    return computedMcq(
      "Motion in a Plane",
      `A projectile is launched at 30° with speed ${u} m/s (g = 10 m/s²). Find maximum height.`,
      hMax,
      [(u * u) / (2 * g), hMax * 2, hMax * 4],
      fmt("m", 2),
      i,
      `H = u² sin²(30°)/(2g) = (${u}² × 0.25)/20 = ${hMax.toFixed(2)} m.`,
    );
  }
  if (variant === 2) {
    const m = 4 + Math.floor(i / 10);
    const mu = 0.25;
    const g = 10;
    const fMax = mu * m * g;
    return computedMcq(
      "Laws of Motion",
      `A ${m} kg block rests on a horizontal floor (μ_s = 0.25, g = 10 m/s²). Find limiting friction.`,
      fMax,
      [m * g, fMax * 2, fMax / 2],
      fmt("N", 1),
      i,
      `f_max = μ_s mg = 0.25 × ${m} × 10 = ${fMax} N.`,
    );
  }
  if (variant === 3) {
    const r = 2 + Math.floor(i / 10);
    const v = 4 + 2 * Math.floor(i / 10);
    const a = (v * v) / r;
    return computedMcq(
      "Motion in a Plane",
      `A car turns on a circular track of radius ${r} m at constant speed ${v} m/s. Find centripetal acc.`,
      a,
      [v / r, v * r, (v * v) * r],
      fmt("m/s²", 2),
      i,
      `Centripetal acceleration a_c = v²/r = ${v}²/${r} = ${a.toFixed(2)} m/s².`,
    );
  }
  if (variant === 4) {
    const pA = 2, pB = 1, pC = 3;
    const eA = 1 + (i % 3), eB = 2, eC = 1;
    const totalErr = pA * eA + pB * eB + pC * eC;
    return computedMcq(
      "Error Analysis",
      `Given Z = A²B/C³ with % errors A:${eA}%, B:${eB}%, C:${eC}%. Find max % error in Z.`,
      totalErr,
      [eA + eB + eC, pA * eA + pB * eB - pC * eC, totalErr + 2],
      fmt("%", 0),
      i,
      `Max % error = 2(${eA}) + 1(${eB}) + 3(${eC}) = ${totalErr}%.`,
    );
  }
  if (variant === 5) {
    const t1 = 10 + i;
    const m = 2;
    const c = 400;
    const q = m * c * t1;
    return computedMcq(
      "Thermal Properties of Matter",
      `Find heat required to raise temperature of ${m} kg copper (c = 400 J/kg·K) by ${t1} K.`,
      q,
      [m * c + t1, c * t1, q / 2],
      fmt("J", 0),
      i,
      `Q = mcΔT = ${m} × 400 × ${t1} = ${q} J.`,
    );
  }
  if (variant === 6) {
    const f1 = 256 + 4 * (i % 5);
    const b = 4 + (i % 3);
    const f2 = f1 + b;
    return computedMcq(
      "Sound",
      `Two tuning forks produce ${b} beats/s. If one fork has frequency ${f1} Hz, a possible other is:`,
      f2,
      [f1 + 2 * b, f1 - 2 * b, f1 * b],
      fmt("Hz", 0),
      i,
      `|f₂ − ${f1}| = ${b} ⇒ f₂ = ${f1} ± ${b} Hz (${f2} Hz matches).`,
    );
  }
  if (variant === 7) {
    const mu = 1.5;
    const c = 3;
    const v = c / mu;
    return computedMcq(
      "Optics",
      `Light enters glass of refractive index 1.5 from vacuum (c = 3×10⁸ m/s). Find speed in glass.`,
      v + (i % 3) * 0, // exact 2.0
      [1.5, 4.5, 2.5],
      fmt("×10⁸ m/s", 2),
      i,
      `v = c/μ = 3×10⁸ / 1.5 = 2×10⁸ m/s.`,
    );
  }
  if (variant === 8) {
    const q = 2 + Math.floor(i / 10);
    const v = 50 + 10 * Math.floor(i / 10);
    const w = q * v;
    return computedMcq(
      "Electrostatics",
      `How much work is done in moving a ${q} C charge across a potential difference of ${v} V?`,
      w,
      [v / q, q / v, w * 2],
      fmt("J", 1),
      i,
      `Work W = qΔV = ${q} × ${v} = ${w} J.`,
    );
  }
  const f1 = 20 + 5 * Math.floor(i / 10);
  const f2 = 20;
  const p = 100 / f1 + 100 / f2;
  return computedMcq(
    "Optics",
    `Two thin convex lenses of focal lengths ${f1} cm and 20 cm are kept in contact. Combined power is:`,
    p,
    [100 / (f1 + f2), p / 2, 100 / f1 - 100 / f2],
    fmt("D", 2),
    i,
    `P = P₁ + P₂ = 100/${f1} + 100/20 = ${p.toFixed(2)} D.`,
  );
});

// Make sure variant 7 in c11ModerateComputed doesn't create duplicate texts! Let's replace variant 7 above with varying mu/speed!
for (let i = 0; i < c11ModerateComputed.length; i++) {
  if (i % 10 === 7) {
    const n = 1.2 + 0.1 * (i % 4); // 1.2, 1.3, 1.4, 1.5 -> wait i%10===7 => i=7,17,27 => i%4 = 3,1,3! Use Math.floor(i/10)
    const idx = Math.floor(i / 10);
    const mu = [1.2, 1.5, 2.0][idx];
    const v = 3 / mu;
    c11ModerateComputed[i] = computedMcq(
      "Optics",
      `Light enters a medium of refractive index ${mu} from vacuum (c = 3×10⁸ m/s). Speed in medium:`,
      v,
      [3 * mu, mu / 3, v + 0.6],
      fmt("×10⁸ m/s", 2),
      i,
      `v = c/μ = 3×10⁸ / ${mu} = ${v.toFixed(2)}×10⁸ m/s.`,
    );
  }
}

// ============================================================================
// MHT-CET CLASS 11 PHYSICS — HARD (50 Qs)
// ============================================================================
const c11HardConceptual: McqDraft[] = [
  {
    chapter: "Gravitation",
    text: "Inside a uniform solid sphere of mass M and radius R, gravitational field at distance r < R:",
    options: ["Varies as 1/r²", "Varies linearly with r", "Is constant everywhere", "Is zero everywhere"],
    answer: "B",
    explanation: "By Gauss's law for gravity, g(r) = GMr/R³, proportional to r inside the sphere.",
  },
  {
    chapter: "Gravitation",
    text: "Binding energy of a satellite of mass m in a circular orbit of radius r around mass M is:",
    options: ["GMm/r", "GMm/(2r)", "−GMm/(2r)", "2GMm/r"],
    answer: "B",
    explanation: "Total energy E = −GMm/(2r), so binding energy needed to free it is +GMm/(2r).",
  },
  {
    chapter: "Thermal Properties of Matter",
    text: "According to Wien's displacement law, peak wavelength λ_m and absolute temperature T obey:",
    options: ["λ_m / T = constant", "λ_m T = constant", "λ_m T² = constant", "λ_m ∝ T⁴"],
    answer: "B",
    explanation: "Wien's law states λ_m T = b ≈ 2.898 × 10⁻³ m·K.",
  },
  {
    chapter: "Thermal Properties of Matter",
    text: "If absolute temperature of a blackbody doubles, total emissive power increases by a factor of:",
    options: ["2", "4", "8", "16"],
    answer: "D",
    explanation: "Stefan–Boltzmann law E = σT⁴ gives (2T)⁴/T⁴ = 16.",
  },
  {
    chapter: "Sound",
    text: "In an organ pipe closed at one end, only which harmonics are present?",
    options: ["All harmonics", "Even harmonics only", "Odd harmonics only", "Prime harmonics only"],
    answer: "C",
    explanation: "A closed pipe has a node at the closed end and antinode at open end, giving 1, 3, 5...",
  },
  {
    chapter: "Sound",
    text: "At constant temperature, doubling the pressure of an ideal gas changes speed of sound in it by:",
    options: ["Factor √2", "Factor 2", "Factor 1/√2", "0% (no change)"],
    answer: "D",
    explanation: "v = √(γRT/M) depends on temperature and molar mass, not pressure at constant T.",
  },
  {
    chapter: "Optics",
    text: "Dispersion without deviation for two thin prisms requires:",
    options: ["A₁ + A₂ = 0", "(μ₁ − 1)A₁ = −(μ₂ − 1)A₂", "μ₁A₁ = μ₂A₂", "A₁ = A₂"],
    answer: "B",
    explanation: "Net deviation δ₁ + δ₂ = (μ₁−1)A₁ + (μ₂−1)A₂ = 0 when prisms oppose each other.",
  },
  {
    chapter: "Electrostatics",
    text: "A Gaussian sphere encloses an electric dipole of moment p. Net electric flux through it is:",
    options: ["p/ε₀", "2q/ε₀", "Zero", "−q/ε₀"],
    answer: "C",
    explanation: "Total enclosed charge of a dipole (+q − q) is zero, so Gauss's law gives zero flux.",
  },
  {
    chapter: "Laws of Motion",
    text: "Maximum safe speed on a flat circular curve of radius R with friction μ is:",
    options: ["√(μRg)", "μRg", "√(Rg/μ)", "μ²Rg"],
    answer: "A",
    explanation: "Centripetal force mv²/R ≤ μmg gives v_max = √(μRg).",
  },
  {
    chapter: "Laws of Motion",
    text: "Angle of repose θ on an inclined plane with coefficient of static friction μ_s satisfies:",
    options: ["sin θ = μ_s", "cos θ = μ_s", "tan θ = μ_s", "cot θ = μ_s"],
    answer: "C",
    explanation: "At incipient sliding, mg sin θ = μ_s mg cos θ, giving tan θ = μ_s.",
  },
  {
    chapter: "Semiconductors",
    text: "A Zener diode is specifically operated in which region as a voltage regulator?",
    options: ["Forward active region", "Reverse breakdown region", "Zero-bias region", "Cut-off region"],
    answer: "B",
    explanation: "A Zener diode maintains nearly constant voltage across itself in reverse breakdown.",
  },
  {
    chapter: "Semiconductors",
    text: "Which logic gate gives output 1 only when both inputs are 0?",
    options: ["NAND", "NOR", "XOR", "AND"],
    answer: "B",
    explanation: "NOR output Y = ¬(A + B) equals 1 solely when A = 0 and B = 0.",
  },
  {
    chapter: "Motion in a Plane",
    text: "At what projection angle is the maximum height of a projectile equal to its horizontal range?",
    options: ["tan⁻¹(1)", "tan⁻¹(2)", "tan⁻¹(4)", "tan⁻¹(1/4)"],
    answer: "C",
    explanation: "H = R ⇒ u²sin²θ/(2g) = u²(2sinθcosθ)/g ⇒ tan θ = 4.",
  },
  {
    chapter: "Vectors",
    text: "If A × B = 0 and A · B = −AB for non-zero vectors, the angle between A and B is:",
    options: ["0°", "90°", "180°", "270°"],
    answer: "C",
    explanation: "Cross product zero and dot product −AB uniquely indicate antiparallel vectors (180°).",
  },
  {
    chapter: "Optics",
    text: "Chromatic aberration in lenses occurs because:",
    options: ["Lens surfaces are spherical", "Refractive index varies with wavelength", "Aperture is too small", "Light is monochromatic"],
    answer: "B",
    explanation: "Dispersion causes different colours to have different focal lengths in a lens.",
  },
];

const c11HardComputed: McqDraft[] = Array.from({ length: 35 }, (_, i) => {
  const kind = i % 7;
  const k = Math.floor(i / 7); // 0..4
  if (kind === 0) {
    // At what depth below Earth surface does g become g0 * (1 - 1/n)? => d = R/n
    const n = 2 + k;
    const ans = 6400 / n;
    return computedMcq(
      "Gravitation",
      `Take Earth's radius R = 6400 km. At what depth is gravity g₀(1 − 1/${n})?`,
      ans,
      [6400 * (1 - 1 / n), 6400 / (2 * n), 3200 / n],
      fmt("km", 1),
      i,
      `g_d = g₀(1 − d/R) ⇒ d = R/${n} = 6400/${n} = ${ans.toFixed(1)} km.`,
    );
  }
  if (kind === 1) {
    // Two masses m1, m2 connected over smooth pulley -> acceleration = (m1 - m2)g / (m1 + m2)
    const m2 = 2 + k;
    const m1 = m2 + 2 + (k % 2);
    const a = ((m1 - m2) * 10) / (m1 + m2);
    return computedMcq(
      "Laws of Motion",
      `Masses ${m1} kg and ${m2} kg hang over a smooth massless pulley (g=10 m/s²). Acceleration:`,
      a,
      [((m1 + m2) * 10) / (m1 - m2), ((m1 - m2) * 10) / m1, 10],
      fmt("m/s²", 2),
      i,
      `a = (m₁−m₂)g/(m₁+m₂) = (${m1 - m2}×10)/${m1 + m2} = ${a.toFixed(2)} m/s².`,
    );
  }
  if (kind === 2) {
    // Lens maker: 1/f = (mu - 1)(2/R) for symmetric biconvex
    const r = 20 + 10 * k;
    const mu = 1.5;
    const f = r / (2 * (mu - 1));
    return computedMcq(
      "Optics",
      `An equiconvex glass lens (μ = 1.5) has radii of curvature ${r} cm. Find its focal length.`,
      f,
      [r / 2, r * 2, r / 3],
      fmt("cm", 1),
      i,
      `1/f = (1.5−1)(1/${r} + 1/${r}) = 1/${r} ⇒ f = ${f} cm.`,
    );
  }
  if (kind === 3) {
    // Apparent frequency Doppler: source approaching stationary observer f' = f * v / (v - vs)
    const vs = 10 * (k + 1); // 10..50
    const v = 330;
    const f = (v - vs) * 2;
    const fApp = (f * v) / (v - vs);
    return computedMcq(
      "Sound",
      `A whistle of ${f} Hz approaches a stationary listener at ${vs} m/s (v_sound=330 m/s). Apparent f:`,
      fApp,
      [(f * (v - vs)) / v, (f * v) / (v + vs), f],
      fmt("Hz", 0),
      i,
      `f' = f·v/(v − v_s) = ${f}×330/${v - vs} = ${fApp} Hz.`,
    );
  }
  if (kind === 4) {
    // Electrostatics: point charges q1, q2 along line, or dipole torque tau = p E sin 30
    const p = 2 + k; // 10^-6 C m
    const e = 4 + k; // 10^5 N/C
    const tau = p * e * 0.5 * 0.1; // in N m => p*10^-6 * e*10^5 = p*e*0.1
    return computedMcq(
      "Electrostatics",
      `A dipole (${p}×10⁻⁶ C·m) is at 30° to a ${e}×10⁵ N/C field. Torque magnitude is:`,
      tau,
      [tau * 2, tau * Math.sqrt(3), tau * 10],
      fmt("N·m", 2),
      i,
      `τ = pE sin 30° = (${p}×10⁻⁶)(${e}×10⁵)(0.5) = ${tau.toFixed(2)} N·m.`,
    );
  }
  if (kind === 5) {
    // Projectile time of flight T = 2u sin 30 / g = u/g
    const u = 30 + 10 * k;
    const t = u / 10;
    return computedMcq(
      "Motion in a Plane",
      `A shell is fired at 30° above ground with speed ${u} m/s (g=10 m/s²). Time of flight is:`,
      t,
      [2 * t, t / 2, t * Math.sqrt(3)],
      fmt("s", 1),
      i,
      `T = 2u sin 30° / g = u/g = ${u}/10 = ${t} s.`,
    );
  }
  // Thermal conduction: rate H = k A dT / L
  const a = 2 + k; // cm^2 -> 10^-4 m^2
  const dT = 100;
  const kCond = 200;
  const l = 0.5;
  const h = (kCond * a * 1e-4 * dT) / l; // Watts
  return computedMcq(
    "Thermal Properties of Matter",
    `A ${l} m rod (k=200 W/m·K, area ${a} cm²) has ΔT = 100 K across ends. Heat flow rate is:`,
    h,
    [h * 2, h / 2, h * 10],
    fmt("W", 1),
    i,
    `dQ/dt = kAΔT/L = 200×(${a}×10⁻⁴)×100/${l} = ${h.toFixed(1)} W.`,
  );
});

// ============================================================================
// MHT-CET CLASS 12 PHYSICS — BASIC (50 Qs)
// Official Class 12 chapters: Rotational Dynamics, Mechanical Properties of Fluids,
// KTG & Radiation, Thermodynamics, Oscillations, Superposition of Waves,
// Wave Optics, Electrostatics, Current Electricity, Magnetic Fields,
// Magnetic Materials, EMI, AC Circuits, Dual Nature, Atoms & Nuclei, Semiconductors
// ============================================================================
const c12BasicConceptual: McqDraft[] = [
  {
    chapter: "Rotational Dynamics",
    text: "The SI unit of moment of inertia is:",
    options: ["kg·m", "kg·m²", "kg/m²", "N·m"],
    answer: "B",
    explanation: "Moment of inertia I = Σmr² has SI unit kg·m².",
  },
  {
    chapter: "Rotational Dynamics",
    text: "What is the moment of inertia of a uniform thin ring of mass M and radius R about its axis?",
    options: ["(1/2)MR²", "MR²", "(2/5)MR²", "(1/4)MR²"],
    answer: "B",
    explanation: "Every mass element of a thin ring lies at distance R from its central axis: I = MR².",
  },
  {
    chapter: "Mechanical Properties of Fluids",
    text: "Surface tension of a pure liquid generally:",
    options: ["Increases with temperature", "Decreases with temperature", "Is independent of temperature", "Becomes infinite at boiling point"],
    answer: "B",
    explanation: "Higher temperature weakens intermolecular cohesive forces, lowering surface tension.",
  },
  {
    chapter: "Mechanical Properties of Fluids",
    text: "If the angle of contact between a liquid and a solid is obtuse, the liquid:",
    options: ["Wets the solid", "Does not wet the solid", "Rises in a capillary tube", "Forms a concave meniscus"],
    answer: "B",
    explanation: "Obtuse contact angle (> 90°) means cohesion exceeds adhesion, so the liquid does not wet.",
  },
  {
    chapter: "Kinetic Theory of Gases and Radiation",
    text: "The average translational kinetic energy per molecule of an ideal gas depends only on:",
    options: ["Pressure", "Volume", "Absolute temperature", "Molar mass"],
    answer: "C",
    explanation: "KE_avg = (3/2)k_B T, depending solely on absolute temperature T.",
  },
  {
    chapter: "Thermodynamics",
    text: "In an isothermal process of an ideal gas, which quantity remains constant?",
    options: ["Pressure", "Volume", "Internal energy", "Heat exchange is zero"],
    answer: "C",
    explanation: "Ideal gas internal energy U depends only on temperature, which is constant in isothermal change.",
  },
  {
    chapter: "Thermodynamics",
    text: "The first law of thermodynamics is a statement of conservation of:",
    options: ["Momentum", "Mass", "Energy", "Angular momentum"],
    answer: "C",
    explanation: "ΔQ = ΔU + W expresses conservation of energy.",
  },
  {
    chapter: "Oscillations",
    text: "In simple harmonic motion, acceleration of the particle is maximum at:",
    options: ["Mean position", "Extreme positions", "Half-amplitude only", "Every point equally"],
    answer: "B",
    explanation: "|a| = ω²|x| reaches its maximum value ω²A at the extreme positions x = ±A.",
  },
  {
    chapter: "Superposition of Waves",
    text: "Distance between two consecutive nodes in a stationary wave of wavelength λ is:",
    options: ["λ", "λ/2", "λ/4", "2λ"],
    answer: "B",
    explanation: "Adjacent nodes (or antinodes) in a standing wave are separated by λ/2.",
  },
  {
    chapter: "Wave Optics",
    text: "According to Huygens' wave theory, a wavefront from a point source at finite distance is:",
    options: ["Plane", "Cylindrical", "Spherical", "Elliptical"],
    answer: "C",
    explanation: "A point source emits isotropic waves whose locus of equal phase is a sphere.",
  },
  {
    chapter: "Wave Optics",
    text: "Which phenomenon proves that light waves are transverse in nature?",
    options: ["Interference", "Diffraction", "Polarization", "Reflection"],
    answer: "C",
    explanation: "Only transverse waves can be polarized.",
  },
  {
    chapter: "Electrostatics",
    text: "A parallel-plate capacitor stores energy primarily in the:",
    options: ["Connecting wires", "Electric field between plates", "Battery terminals", "Outer air far from plates"],
    answer: "B",
    explanation: "Electrostatic energy is stored in the electric field with density (1/2)εE².",
  },
  {
    chapter: "Current Electricity",
    text: "Kirchhoff's junction rule (first law) is based on conservation of:",
    options: ["Energy", "Charge", "Momentum", "Mass"],
    answer: "B",
    explanation: "Sum of currents entering a junction equals sum leaving because charge cannot accumulate.",
  },
  {
    chapter: "Current Electricity",
    text: "Which instrument measures EMF of a cell without drawing any current at null point?",
    options: ["Ammeter", "Voltmeter", "Potentiometer", "Galvanometer"],
    answer: "C",
    explanation: "At null deflection, a potentiometer draws zero current from the cell under test.",
  },
  {
    chapter: "Magnetic Fields due to Electric Current",
    text: "The magnetic field inside a long straight current-carrying solenoid is:",
    options: ["Zero", "Uniform and parallel to the axis", "Radially outward", "Inversely proportional to current"],
    answer: "B",
    explanation: "Inside a long ideal solenoid, B = μ₀nI is uniform and directed along the axis.",
  },
  {
    chapter: "Magnetic Materials",
    text: "Which type of magnetic material is weakly repelled by a magnet?",
    options: ["Ferromagnetic", "Paramagnetic", "Diamagnetic", "Ferrimagnetic"],
    answer: "C",
    explanation: "Diamagnetic substances have small negative susceptibility and are weakly repelled.",
  },
  {
    chapter: "Magnetic Materials",
    text: "Curie temperature is the temperature above which a ferromagnetic material becomes:",
    options: ["Diamagnetic", "Paramagnetic", "Superconducting", "Insulating"],
    answer: "B",
    explanation: "Thermal agitation destroys spontaneous domain alignment above T_c, yielding paramagnetism.",
  },
  {
    chapter: "Electromagnetic Induction",
    text: "Lenz's law of electromagnetic induction follows directly from conservation of:",
    options: ["Charge", "Momentum", "Energy", "Mass"],
    answer: "C",
    explanation: "Induced currents oppose the flux change that produces them, upholding energy conservation.",
  },
  {
    chapter: "Electromagnetic Induction",
    text: "The SI unit of self-inductance is:",
    options: ["Weber", "Tesla", "Henry", "Farad"],
    answer: "C",
    explanation: "Self-inductance is measured in henry (H = Wb/A).",
  },
  {
    chapter: "AC Circuits",
    text: "In a purely inductive AC circuit, the current:",
    options: ["Leads voltage by 90°", "Lags voltage by 90°", "Is in phase with voltage", "Lags voltage by 45°"],
    answer: "B",
    explanation: "Across an ideal inductor, alternating current lags behind voltage by π/2 rad.",
  },
  {
    chapter: "AC Circuits",
    text: "Average power consumed over one complete cycle in a purely capacitive AC circuit is:",
    options: ["V_rms I_rms", "Zero", "I_rms² X_C", "V_0 I_0 / 2"],
    answer: "B",
    explanation: "Phase angle φ = 90°, so P_avg = V_rms I_rms cos 90° = 0.",
  },
  {
    chapter: "Dual Nature of Radiation and Matter",
    text: "Stopping potential in a photoelectric experiment depends on the:",
    options: ["Intensity of light", "Frequency of incident light and metal work function", "Area of emitter plate", "Distance from light source"],
    answer: "B",
    explanation: "eV₀ = hν − ϕ₀, so V₀ depends on frequency ν and work function ϕ₀.",
  },
  {
    chapter: "Structure of Atoms and Nuclei",
    text: "The nuclear force between two nucleons at distances ~1 fm is:",
    options: ["Purely gravitational", "Strong, short-range, and charge-independent", "Purely electrostatic", "Long-range repulsive"],
    answer: "B",
    explanation: "Nuclear force is short-range, strongly attractive around 1 fm, and charge-independent.",
  },
  {
    chapter: "Semiconductor Devices",
    text: "A photodiode is normally operated in:",
    options: ["Forward bias", "Reverse bias", "Zero bias always", "Thermal breakdown"],
    answer: "B",
    explanation: "In reverse bias, fractional change in minority-carrier photocurrent is much more distinct.",
  },
  {
    chapter: "Semiconductor Devices",
    text: "In a common-emitter NPN transistor amplifier, the phase difference between input and output voltage is:",
    options: ["0°", "90°", "180°", "45°"],
    answer: "C",
    explanation: "Common-emitter configuration introduces a 180° phase inversion.",
  },
];

const c12BasicComputed: McqDraft[] = Array.from({ length: 25 }, (_, i) => {
  const kind = i % 5;
  const k = Math.floor(i / 5);
  if (kind === 0) {
    const m = 4 + 2 * k;
    const r = 2 + k;
    const ans = 0.5 * m * r * r;
    return computedMcq(
      "Rotational Dynamics",
      `Find moment of inertia of a uniform solid disc of mass ${m} kg and radius ${r} m about its axis.`,
      ans,
      [m * r * r, 0.25 * m * r * r, 2 * m * r * r],
      fmt("kg·m²", 1),
      i,
      `For a uniform disc, I = (1/2)MR² = 0.5 × ${m} × ${r}² = ${ans} kg·m².`,
    );
  }
  if (kind === 1) {
    const c1 = 4 + k;
    const c2 = 4 + k;
    const ans = (c1 * c2) / (c1 + c2);
    return computedMcq(
      "Electrostatics",
      `Two capacitors of ${c1} μF each are connected in series. Find the equivalent capacitance.`,
      ans,
      [c1 + c2, c1, c1 * c2],
      fmt("μF", 2),
      i,
      `In series, C_eq = C/2 = ${c1}/2 = ${ans} μF.`,
    );
  }
  if (kind === 2) {
    const iPeak = 10 + 2 * k;
    const irms = iPeak / Math.SQRT2;
    return computedMcq(
      "AC Circuits",
      `An alternating current has peak value ${iPeak} A. Calculate its RMS value.`,
      irms,
      [iPeak * Math.SQRT2, iPeak / 2, (2 * iPeak) / Math.PI],
      fmt("A", 2),
      i,
      `I_rms = I₀/√2 = ${iPeak}/1.414 = ${irms.toFixed(2)} A.`,
    );
  }
  if (kind === 3) {
    const w = 100 + 20 * k; // J heat
    const dU = 40 + 10 * k;
    const work = w - dU;
    return computedMcq(
      "Thermodynamics",
      `A gas absorbs ${w} J of heat and its internal energy rises by ${dU} J. Work done by gas is:`,
      work,
      [w + dU, -work, dU - w],
      fmt("J", 0),
      i,
      `By first law, W = Q − ΔU = ${w} − ${dU} = ${work} J.`,
    );
  }
  const f = 50 + 10 * k;
  const l = 0.1;
  const xl = 2 * Math.PI * f * l;
  return computedMcq(
    "AC Circuits",
    `Find inductive reactance of a 0.1 H coil at frequency ${f} Hz (use π = 3.14).`,
    2 * 3.14 * f * l,
    [3.14 * f * l, 1 / (2 * 3.14 * f * l), f * l],
    fmt("Ω", 2),
    i,
    `X_L = 2πfL = 2 × 3.14 × ${f} × 0.1 = ${(2 * 3.14 * f * l).toFixed(2)} Ω.`,
  );
});

// ============================================================================
// MHT-CET CLASS 12 PHYSICS — MODERATE (50 Qs)
// ============================================================================
const c12ModerateConceptual: McqDraft[] = [
  {
    chapter: "Rotational Dynamics",
    text: "For a vehicle moving on a banked curved road (neglecting friction), optimum speed depends on:",
    options: ["Mass of vehicle", "Radius of curve and banking angle", "Tyre width", "Engine power"],
    answer: "B",
    explanation: "v = √(rg tan θ) depends only on radius r, g, and banking angle θ.",
  },
  {
    chapter: "Mechanical Properties of Fluids",
    text: "Excess pressure inside a spherical soap bubble of radius R and surface tension T is:",
    options: ["2T/R", "4T/R", "T/R", "T/(2R)"],
    answer: "B",
    explanation: "A soap bubble has two liquid-air interfaces, giving ΔP = 4T/R.",
  },
  {
    chapter: "Kinetic Theory of Gases and Radiation",
    text: "For a monoatomic ideal gas, the ratio of specific heats γ = C_p / C_v is:",
    options: ["1.33", "1.40", "1.67", "1.20"],
    answer: "C",
    explanation: "Monoatomic gas has 3 degrees of freedom: C_v = 3R/2, C_p = 5R/2, γ = 5/3 ≈ 1.67.",
  },
  {
    chapter: "Thermodynamics",
    text: "Efficiency of a Carnot engine working between sink T₂ and source T₁ (in kelvin) is:",
    options: ["1 − T₁/T₂", "1 − T₂/T₁", "T₂/T₁", "T₁/T₂ − 1"],
    answer: "B",
    explanation: "Carnot efficiency η = 1 − T_sink/T_source = 1 − T₂/T₁.",
  },
  {
    chapter: "Oscillations",
    text: "At what displacement from mean position in SHM (amplitude A) is KE equal to PE?",
    options: ["A/2", "A/√2", "A/4", "√3 A/2"],
    answer: "B",
    explanation: "PE = (1/2)kx² equals half total energy (1/4)kA² when x = A/√2.",
  },
  {
    chapter: "Superposition of Waves",
    text: "End correction e for a cylindrical pipe of inner radius r is approximately:",
    options: ["0.3 r", "0.6 r", "1.2 r", "2.0 r"],
    answer: "B",
    explanation: "Rayleigh's end correction for an open end is e ≈ 0.6 r = 0.3 d.",
  },
  {
    chapter: "Wave Optics",
    text: "In Young's double-slit experiment, if slit separation d is halved, fringe width β:",
    options: ["Halves", "Doubles", "Quadruples", "Remains unchanged"],
    answer: "B",
    explanation: "β = λD/d is inversely proportional to d, so halving d doubles β.",
  },
  {
    chapter: "Wave Optics",
    text: "At Brewster's angle i_p for air-glass interface (index μ), the reflected and refracted rays are:",
    options: ["Parallel", "At 45°", "Mutually perpendicular", "At 60°"],
    answer: "C",
    explanation: "By Brewster's law tan i_p = μ, reflected and refracted rays meet at 90°.",
  },
  {
    chapter: "Current Electricity",
    text: "In a balanced Wheatstone bridge, if the battery and galvanometer are interchanged, the bridge:",
    options: ["Becomes unbalanced", "Remains balanced", "Burns out", "Reverses current to zero"],
    answer: "B",
    explanation: "The balance condition R₁/R₂ = R₃/R₄ is symmetric under cell-galvanometer swap.",
  },
  {
    chapter: "Magnetic Fields due to Electric Current",
    text: "Two long parallel conductors carrying currents in the same direction:",
    options: ["Repel each other", "Attract each other", "Exert zero force", "Rotate perpendicularly"],
    answer: "B",
    explanation: "Parallel currents in the same direction attract via Lorentz magnetic force.",
  },
  {
    chapter: "Magnetic Fields due to Electric Current",
    text: "To convert a moving-coil galvanometer into an ammeter, we connect a:",
    options: ["High resistance in series", "Low resistance (shunt) in parallel", "High resistance in parallel", "Low resistance in series"],
    answer: "B",
    explanation: "A low-resistance parallel shunt bypasses most current and lowers overall resistance.",
  },
  {
    chapter: "Electromagnetic Induction",
    text: "A transformer cannot step up or step down:",
    options: ["AC voltage", "AC current", "DC voltage", "Alternating magnetic flux"],
    answer: "C",
    explanation: "Steady DC produces constant flux (dΦ/dt = 0), so no EMF is induced in secondary.",
  },
  {
    chapter: "AC Circuits",
    text: "At series resonance in an LCR circuit, the impedance Z is equal to:",
    options: ["X_L + X_C", "R", "√(R² + X_L²)", "Zero"],
    answer: "B",
    explanation: "At resonance X_L = X_C, so Z = √(R² + (X_L − X_C)²) = R.",
  },
  {
    chapter: "Dual Nature of Radiation and Matter",
    text: "Photoelectric current at saturation (above threshold frequency) is directly proportional to:",
    options: ["Frequency of light", "Intensity of incident light", "Work function", "Stopping potential"],
    answer: "B",
    explanation: "Greater intensity means more photons/s, ejecting proportionally more electrons/s.",
  },
  {
    chapter: "Structure of Atoms and Nuclei",
    text: "Ratio of nuclear radii of mass numbers A₁ = 27 and A₂ = 125 is:",
    options: ["27 : 125", "3 : 5", "9 : 25", "5 : 3"],
    answer: "B",
    explanation: "R = R₀ A^(1/3), so R₁/R₂ = (27/125)^(1/3) = 3/5.",
  },
  {
    chapter: "Structure of Atoms and Nuclei",
    text: "In a hydrogen atom, angular momentum of an electron in the 3rd Bohr orbit is:",
    options: ["h/π", "3h/(2π)", "2h/π", "h/(2π)"],
    answer: "B",
    explanation: "L = nh/(2π); for n = 3, L = 3h/(2π).",
  },
  {
    chapter: "Semiconductor Devices",
    text: "For a common-emitter transistor, current gain β and common-base gain α are related as:",
    options: ["β = α/(1 + α)", "β = α/(1 − α)", "β = (1 − α)/α", "β = 1 − α"],
    answer: "B",
    explanation: "Since I_E = I_B + I_C, β = I_C/I_B = α/(1 − α).",
  },
  {
    chapter: "Oscillations",
    text: "If length of a simple pendulum is quadrupled, its time period becomes:",
    options: ["Half", "Double", "Four times", "Unchanged"],
    answer: "B",
    explanation: "T = 2π√(L/g) scales as √L, so 4L doubles the period.",
  },
  {
    chapter: "Rotational Dynamics",
    text: "When a diver pulls arms inward while spinning in air, angular speed increases because:",
    options: ["Torque increases", "Angular momentum is conserved as I decreases", "Gravity speeds rotation", "Mass decreases"],
    answer: "B",
    explanation: "With zero external torque, L = Iω is constant, so reducing I raises ω.",
  },
  {
    chapter: "Mechanical Properties of Fluids",
    text: "Terminal velocity of a small sphere falling through a viscous fluid is proportional to:",
    options: ["r", "r²", "1/r", "1/r²"],
    answer: "B",
    explanation: "By Stokes' law, v_t = 2r²(ρ−σ)g/(9η), proportional to r².",
  },
];

const c12ModerateComputed: McqDraft[] = Array.from({ length: 30 }, (_, i) => {
  const kind = i % 10;
  const k = Math.floor(i / 10);
  if (kind === 0) {
    const t2 = 300;
    const t1 = 400 + 100 * k; // 400, 500, 600
    const eta = (1 - t2 / t1) * 100;
    return computedMcq(
      "Thermodynamics",
      `A Carnot engine operates between ${t1} K and 300 K. Find its percentage efficiency.`,
      eta,
      [(t2 / t1) * 100, 100 - eta / 2, eta / 2],
      fmt("%", 1),
      i,
      `η = (1 − 300/${t1}) × 100% = ${eta.toFixed(1)}%.`,
    );
  }
  if (kind === 1) {
    const c = 4 + 2 * k; // uF
    const v = 100;
    const energy = 0.5 * c * v * v * 1e-3; // mJ
    return computedMcq(
      "Electrostatics",
      `A ${c} μF capacitor is charged to 100 V. Calculate the electrostatic energy stored (in mJ).`,
      energy,
      [energy * 2, energy / 2, c * v],
      fmt("mJ", 1),
      i,
      `U = (1/2)CV² = 0.5×(${c}×10⁻⁶)×100² = ${energy} mJ.`,
    );
  }
  if (kind === 2) {
    const e1 = 1.5;
    const l1 = 150 + 30 * k;
    const l2 = 200 + 40 * k;
    const e2 = (e1 * l2) / l1;
    return computedMcq(
      "Current Electricity",
      `On a potentiometer, a 1.5 V cell balances at ${l1} cm. Another cell balances at ${l2} cm; its EMF:`,
      e2,
      [(e1 * l1) / l2, e2 * 2, e2 / 2],
      fmt("V", 2),
      i,
      `E₂/E₁ = l₂/l₁ ⇒ E₂ = 1.5×(${l2}/${l1}) = ${e2.toFixed(2)} V.`,
    );
  }
  if (kind === 3) {
    const r = 12 + 4 * k;
    const xl = 16 + 4 * k;
    const xc = 7 + 4 * k;
    const z = Math.hypot(r, xl - xc);
    return computedMcq(
      "AC Circuits",
      `A series LCR circuit has R = ${r} Ω, X_L = ${xl} Ω, X_C = ${xc} Ω. Find its impedance.`,
      z,
      [r + xl - xc, r + xl + xc, Math.abs(xl - xc)],
      fmt("Ω", 2),
      i,
      `Z = √(R² + (X_L−X_C)²) = √(${r}² + ${xl - xc}²) = ${z.toFixed(2)} Ω.`,
    );
  }
  if (kind === 4) {
    const n1 = 100 + 50 * k;
    const n2 = 500 + 100 * k;
    const v1 = 220;
    const v2 = (v1 * n2) / n1;
    return computedMcq(
      "Electromagnetic Induction",
      `An ideal transformer has ${n1} primary turns and ${n2} secondary turns. For 220 V input, V_out:`,
      v2,
      [(v1 * n1) / n2, v2 / 2, v2 * 2],
      fmt("V", 1),
      i,
      `V₂/V₁ = N₂/N₁ ⇒ V₂ = 220 × (${n2}/${n1}) = ${v2.toFixed(1)} V.`,
    );
  }
  if (kind === 5) {
    const l = 0.5 + 0.5 * k;
    const di = 4 + 2 * k;
    const dt = 0.1;
    const emf = (l * di) / dt;
    return computedMcq(
      "Electromagnetic Induction",
      `Current in a ${l} H coil drops by ${di} A in 0.1 s. Magnitude of induced self-EMF is:`,
      emf,
      [l * di * dt, emf / 2, emf * 2],
      fmt("V", 1),
      i,
      `e = L(ΔI/Δt) = ${l} × (${di}/0.1) = ${emf} V.`,
    );
  }
  if (kind === 6) {
    const lam = 600; // nm
    const dBig = 1.0 + 0.5 * k; // m
    const dSmall = 1.0; // mm
    const beta = (lam * 1e-9 * dBig) / (dSmall * 1e-3) * 1e3; // mm
    return computedMcq(
      "Wave Optics",
      `In YDSE with λ = 600 nm, slit gap d = 1 mm, screen distance D = ${dBig} m, fringe width β is:`,
      beta,
      [beta * 2, beta / 2, beta * 10],
      fmt("mm", 2),
      i,
      `β = λD/d = (600×10⁻⁹ × ${dBig}) / 10⁻³ = ${beta.toFixed(2)} mm.`,
    );
  }
  if (kind === 7) {
    const tHalf = 10 + 5 * k; // days
    const tTotal = 3 * tHalf;
    const remFrac = 1 / 8; // (1/2)^3
    return computedMcq(
      "Structure of Atoms and Nuclei",
      `A radioactive sample has half-life ${tHalf} days. Fraction remaining after ${tTotal} days is:`,
      remFrac,
      [1 / 3, 1 / 4, 1 / 16],
      fmt("", 3),
      i,
      `${tTotal}/${tHalf} = 3 half-lives ⇒ N/N₀ = (1/2)³ = 1/8 (0.125).`,
    );
  }
  if (kind === 8) {
    const alpha = [0.95, 0.96, 0.98][k];
    const beta = alpha / (1 - alpha);
    return computedMcq(
      "Semiconductor Devices",
      `A transistor has common-base current gain α = ${alpha}. Calculate common-emitter gain β.`,
      beta,
      [1 / alpha, alpha * 10, beta + 10],
      fmt("", 1),
      i,
      `β = α/(1 − α) = ${alpha}/(1 − ${alpha}) = ${beta.toFixed(1)}.`,
    );
  }
  // Oscillations: omega = sqrt(k/m) => T = 2pi sqrt(m/k) or v_max = omega A
  const omega = 10 + 5 * k;
  const amp = 0.2;
  const vMax = omega * amp;
  return computedMcq(
    "Oscillations",
    `A particle executes SHM with angular frequency ${omega} rad/s and amplitude 0.2 m. Max speed is:`,
    vMax,
    [omega / amp, omega * amp * amp, vMax * 2],
    fmt("m/s", 1),
    i,
    `v_max = ωA = ${omega} × 0.2 = ${vMax} m/s.`,
  );
});

// ============================================================================
// MHT-CET CLASS 12 PHYSICS — HARD (50 Qs)
// ============================================================================
const c12HardConceptual: McqDraft[] = [
  {
    chapter: "Rotational Dynamics",
    text: "A solid cylinder and a hollow cylinder of equal mass and radius roll down an incline. Which arrives first?",
    options: ["Hollow cylinder", "Solid cylinder", "Both arrive together", "Depends on mass"],
    answer: "B",
    explanation: "Acceleration a = g sin θ / (1 + I/(MR²)); solid cylinder has smaller I/(MR²) = 1/2 vs 1.",
  },
  {
    chapter: "Kinetic Theory of Gases and Radiation",
    text: "By Prevost's theory of heat exchange, a body at constant temperature:",
    options: ["Stops radiating heat", "Emits and absorbs radiation at equal rates", "Only absorbs heat", "Reflects 100% of heat"],
    answer: "B",
    explanation: "Dynamic thermal equilibrium means rate of emission equals rate of absorption.",
  },
  {
    chapter: "Superposition of Waves",
    text: "Fundamental frequency of an open pipe of length L is equal to that of a closed pipe of length:",
    options: ["2L", "L", "L/2", "L/4"],
    answer: "C",
    explanation: "v/(2L) = v/(4L_closed) gives L_closed = L/2.",
  },
  {
    chapter: "Wave Optics",
    text: "In single-slit Fraunhofer diffraction (width a), first minimum occurs at angle θ satisfying:",
    options: ["a sin θ = λ/2", "a sin θ = λ", "a sin θ = 2λ", "a cos θ = λ"],
    answer: "B",
    explanation: "Destructive interference between the two slit halves occurs at a sin θ = λ.",
  },
  {
    chapter: "Electrostatics",
    text: "When a dielectric slab (K > 1) is inserted into an isolated charged capacitor, stored energy:",
    options: ["Increases by factor K", "Decreases by factor K", "Remains constant", "Becomes zero"],
    answer: "B",
    explanation: "Charge Q is constant; U = Q²/(2C) decreases to U/K as C increases to KC.",
  },
  {
    chapter: "Current Electricity",
    text: "A wire is stretched uniformly to double its length (constant volume). Its resistance becomes:",
    options: ["2R", "4R", "R/2", "R/4"],
    answer: "B",
    explanation: "Volume V = AL is constant, so doubling L halves A and R = ρL/A becomes 4R.",
  },
  {
    chapter: "Magnetic Fields due to Electric Current",
    text: "Cyclotron frequency of a charged particle in a uniform magnetic field is independent of its:",
    options: ["Mass", "Charge", "Magnetic field B", "Speed (non-relativistic)"],
    answer: "D",
    explanation: "f = qB/(2πm) does not depend on particle speed or orbit radius.",
  },
  {
    chapter: "Magnetic Materials",
    text: "The area enclosed by a B–H hysteresis loop represents:",
    options: ["Magnetic permeability", "Energy loss per unit volume per cycle", "Curie constant", "Retentivity directly"],
    answer: "B",
    explanation: "Area of the B–H loop equals hysteresis energy dissipated per unit volume per cycle.",
  },
  {
    chapter: "AC Circuits",
    text: "Quality factor (Q-factor) of a series LCR resonant circuit is given by:",
    options: ["(1/R)√(L/C)", "R√(C/L)", "(1/R)√(C/L)", "R√(L/C)"],
    answer: "A",
    explanation: "At resonance Q = ω₀L/R = (1/R)√(L/C).",
  },
  {
    chapter: "Dual Nature of Radiation and Matter",
    text: "In the photoelectric effect, slope of the stopping potential V₀ vs frequency ν graph equals:",
    options: ["h", "h/e", "e/h", "ϕ₀/e"],
    answer: "B",
    explanation: "From V₀ = (h/e)ν − ϕ₀/e, the slope of V₀ vs ν is h/e.",
  },
  {
    chapter: "Structure of Atoms and Nuclei",
    text: "In a hydrogen atom, which spectral series lies entirely in the ultraviolet region?",
    options: ["Lyman series", "Balmer series", "Paschen series", "Brackett series"],
    answer: "A",
    explanation: "Transitions terminating at n = 1 (Lyman series) fall in the UV region.",
  },
  {
    chapter: "Thermodynamics",
    text: "Slope of an adiabatic P–V curve compared to an isothermal curve at the same point is:",
    options: ["γ times steeper", "1/γ times steeper", "Equal", "γ² times steeper"],
    answer: "A",
    explanation: "(dP/dV)_adiabatic = −γP/V = γ(dP/dV)_isothermal.",
  },
  {
    chapter: "Mechanical Properties of Fluids",
    text: "Work done in blowing a soap bubble from radius R to 2R with surface tension T is:",
    options: ["8πR²T", "16πR²T", "24πR²T", "32πR²T"],
    answer: "C",
    explanation: "W = T·ΔA = T·2·[4π(2R)² − 4πR²] = 24πR²T.",
  },
  {
    chapter: "Oscillations",
    text: "Two springs of constants k₁ and k₂ connected in series have effective spring constant:",
    options: ["k₁ + k₂", "k₁k₂/(k₁ + k₂)", "(k₁ + k₂)/2", "√(k₁k₂)"],
    answer: "B",
    explanation: "In series, 1/k_eq = 1/k₁ + 1/k₂, giving k_eq = k₁k₂/(k₁ + k₂).",
  },
  {
    chapter: "Semiconductor Devices",
    text: "A solar cell operates in which quadrant of its I–V characteristic?",
    options: ["First quadrant", "Second quadrant", "Third quadrant", "Fourth quadrant"],
    answer: "D",
    explanation: "A solar cell supplies power (positive V, negative/reverse I), operating in quadrant IV.",
  },
];

const c12HardComputed: McqDraft[] = Array.from({ length: 35 }, (_, i) => {
  const kind = i % 7;
  const k = Math.floor(i / 7); // 0..4
  if (kind === 0) {
    // Rolling solid sphere: KE_total = (7/10) m v^2
    const m = 2 + k;
    const v = 5;
    const ke = 0.7 * m * v * v;
    return computedMcq(
      "Rotational Dynamics",
      `A solid sphere of mass ${m} kg rolls without slipping at 5 m/s. Find its total kinetic energy.`,
      ke,
      [0.5 * m * v * v, 0.2 * m * v * v, m * v * v],
      fmt("J", 1),
      i,
      `K_tot = (1/2)mv²(1 + 2/5) = (7/10)×${m}×25 = ${ke.toFixed(1)} J.`,
    );
  }
  if (kind === 1) {
    // Resonance frequency f0 = 1 / (2 pi sqrt(LC))
    // Choose L*C so sqrt(LC) is clean: L = 1 mH * (k+1)^2, C = 1 uF -> sqrt(LC) = (k+1)*10^-4.5? Better: L = 0.01 H, C = (k+1)^2 * 10^-6 F? No: L = 1/(pi^2) or use omega0 = 1/sqrt(LC)
    const n = k + 1;
    const lMh = 10 * n; // mH -> 10n * 10^-3
    const cUf = 10 * n; // uF -> 10n * 10^-6 -> LC = 100n^2 * 10^-9? Better: L=10*n*n mH, C=10 uF => LC = 100*n^2 * 10^-9? Wait: L = 0.01*n^2 H, C = 100 uF => LC = n^2 * 10^-6 => sqrt(LC) = n*10^-3 => omega0 = 1000/n rad/s!
    const lH = 0.01 * n * n;
    const cUfClean = 100;
    const omega0 = 1000 / n;
    return computedMcq(
      "AC Circuits",
      `Find resonant angular frequency ω₀ of an LCR circuit with L = ${lH.toFixed(2)} H and C = 100 μF.`,
      omega0,
      [omega0 * 2, omega0 / 2, 1000 * n],
      fmt("rad/s", 1),
      i,
      `ω₀ = 1/√(LC) = 1/√(${lH.toFixed(2)}×10⁻⁴) = 1000/${n} = ${omega0.toFixed(1)} rad/s.`,
    );
  }
  if (kind === 2) {
    // Motional EMF e = B L v
    const b = 0.2 + 0.1 * k;
    const l = 0.5;
    const v = 4 + 2 * k;
    const emf = b * l * v;
    return computedMcq(
      "Electromagnetic Induction",
      `A 0.5 m rod moves at ${v} m/s perpendicular to a ${b.toFixed(1)} T magnetic field. Induced EMF:`,
      emf,
      [emf * 2, emf / 2, b * v],
      fmt("V", 2),
      i,
      `e = BLv = ${b.toFixed(1)} × 0.5 × ${v} = ${emf.toFixed(2)} V.`,
    );
  }
  if (kind === 3) {
    // Parallel-plate capacitor with dielectric K: C = K eps0 A / d -> new capacitance when C0 given and half-filled in series/parallel? Simple: K*C0
    const c0 = 6 + 3 * k;
    const kDiel = 2 + (k % 3);
    const cNew = c0 * kDiel;
    return computedMcq(
      "Electrostatics",
      `An air capacitor has capacitance ${c0} μF. Filled completely with dielectric K = ${kDiel}, C becomes:`,
      cNew,
      [c0 / kDiel, c0 + kDiel, cNew * 2],
      fmt("μF", 1),
      i,
      `Filling with dielectric multiplies capacitance by K: C = ${kDiel} × ${c0} = ${cNew} μF.`,
    );
  }
  if (kind === 4) {
    // Wire stretched to n times length -> R' = n^2 R
    const n = 2 + (k % 3);
    const r0 = 5 + 5 * k;
    const rNew = n * n * r0;
    return computedMcq(
      "Current Electricity",
      `A ${r0} Ω wire is stretched uniformly to ${n} times its original length. New resistance is:`,
      rNew,
      [n * r0, r0 / n, r0 / (n * n)],
      fmt("Ω", 0),
      i,
      `At constant volume, R' = n²R = ${n}² × ${r0} = ${rNew} Ω.`,
    );
  }
  if (kind === 5) {
    // Photoelectric K_max = hc/lambda - phi (hc = 1240 eV nm)
    const lam = [200, 250, 310, 400, 500][k];
    const phi = 1.5;
    const kMax = 1240 / lam - phi;
    return computedMcq(
      "Dual Nature of Radiation and Matter",
      `Photons of λ = ${lam} nm strike a metal of work function 1.50 eV (hc=1240 eV·nm). K_max is:`,
      kMax,
      [1240 / lam + phi, 1240 / lam, Math.abs(kMax - 1.0)],
      fmt("eV", 2),
      i,
      `E = 1240/${lam} = ${(1240 / lam).toFixed(2)} eV; K_max = E − 1.50 = ${kMax.toFixed(2)} eV.`,
    );
  }
  // Capillary rise h = h0 * r0 / r
  const r0 = 0.4;
  const h0 = 3 + k; // cm
  const rNew = 0.2;
  const hNew = (h0 * r0) / rNew;
  return computedMcq(
    "Mechanical Properties of Fluids",
    `Water rises ${h0} cm in a capillary of radius 0.4 mm. Rise in a 0.2 mm radius tube is:`,
    hNew,
    [h0 / 2, h0, hNew * 2],
    fmt("cm", 1),
    i,
    `Since h ∝ 1/r, halving the radius doubles the rise: h = 2 × ${h0} = ${hNew} cm.`,
  );
});

export const mhtCetPhysicsBank: QuestionBankItem[] = [
  ...buildMcqGroup("mht-phy-11-basic", "MHT_CET", "CLASS_11", "Physics", "BASIC", [
    ...c11BasicConceptual,
    ...c11BasicComputed,
  ]),
  ...buildMcqGroup("mht-phy-11-mod", "MHT_CET", "CLASS_11", "Physics", "MODERATE", [
    ...c11ModerateConceptual,
    ...c11ModerateComputed,
  ]),
  ...buildMcqGroup("mht-phy-11-hard", "MHT_CET", "CLASS_11", "Physics", "HARD", [
    ...c11HardConceptual,
    ...c11HardComputed,
  ]),
  ...buildMcqGroup("mht-phy-12-basic", "MHT_CET", "CLASS_12", "Physics", "BASIC", [
    ...c12BasicConceptual,
    ...c12BasicComputed,
  ]),
  ...buildMcqGroup("mht-phy-12-mod", "MHT_CET", "CLASS_12", "Physics", "MODERATE", [
    ...c12ModerateConceptual,
    ...c12ModerateComputed,
  ]),
  ...buildMcqGroup("mht-phy-12-hard", "MHT_CET", "CLASS_12", "Physics", "HARD", [
    ...c12HardConceptual,
    ...c12HardComputed,
  ]),
];
