const subjects = ["Physics", "Chemistry", "Mathematics", "Biology"];
const course = (id, grade, art, title, lessons) => ({
  id,
  grade,
  art,
  subject: subjects[art],
  title,
  lessons: lessons.map(([name, text, q, options, answer]) => ({
    name,
    text,
    q,
    options,
    answer,
  })),
});
export default [
  course("motion", 11, 0, "Laws of Motion", [
    [
      "Inertia",
      "An object stays at rest or keeps moving at constant velocity unless a net external force acts on it. When a bus stops suddenly, your body continues forward. A seat belt supplies the force that slows you down. Mass measures resistance to acceleration.",
      "Which object has more inertia?",
      ["A 2 kg ball", "A 5 kg ball", "Both are equal"],
      1,
    ],
    [
      "Force and acceleration",
      "Newton’s second law gives F = ma for constant mass. Use the net force, counting opposite directions with opposite signs. A 12 N push opposed by 4 N of friction on a 2 kg cart gives a = (12 − 4) / 2 = 4 m/s².",
      "What net force accelerates 3 kg at 2 m/s²?",
      ["1.5 N", "5 N", "6 N"],
      2,
    ],
    [
      "Action and reaction",
      "Newton’s third law pairs equal and opposite forces on different bodies. A rocket pushes exhaust backwards. The exhaust pushes the rocket forwards. These forces cannot cancel on the rocket because only one of them acts on it.",
      "Can a rocket accelerate in a vacuum?",
      ["Yes, by expelling mass", "No, it needs air"],
      0,
    ],
  ]),
  course("atom", 11, 1, "Structure of Atom", [
    [
      "Atomic number",
      "The nucleus contains protons and neutrons. Atomic number Z counts protons. Mass number A counts protons plus neutrons. Carbon-14 has Z = 6 and A = 14, so it contains 8 neutrons.",
      "How many neutrons does oxygen-16 have if Z = 8?",
      ["16", "8", "24"],
      1,
    ],
    [
      "Ions and electrons",
      "Neutral atoms have equal numbers of protons and electrons. Losing an electron forms a positive ion. Sodium has 11 protons, so Na⁺ has 10 electrons.",
      "How many electrons does Cl⁻ have if Z = 17?",
      ["16", "17", "18"],
      2,
    ],
    [
      "Electron shells",
      "The maximum number of electrons in a shell with principal quantum number n is 2n². The first shell holds two electrons. The second holds eight, split between the 2s and 2p subshells.",
      "What is the third shell capacity?",
      ["18", "12", "8"],
      0,
    ],
  ]),
  course("trig", 11, 2, "Trigonometric Functions", [
    [
      "Radians",
      "One radian subtends an arc equal to the radius. A full circle spans 2π radians or 360°. Multiply degrees by π/180 to convert them to radians.",
      "What is 60° in radians?",
      ["π/2", "π/3", "π/6"],
      1,
    ],
    [
      "Unit circle",
      "At angle θ measured anticlockwise from the positive x-axis, the unit circle point is (cos θ, sin θ). At π/2 the point is (0, 1). Tangent is sin θ divided by cos θ wherever the denominator is nonzero.",
      "What is cos π?",
      ["−1", "0", "1"],
      0,
    ],
    [
      "Identities",
      "The unit circle equation x² + y² = 1 gives cos² θ + sin² θ = 1. For an acute angle with sine 3/5, cosine is the positive square root of 1 − 9/25, which is 4/5.",
      "If sin θ = 1/2, what is cos² θ?",
      ["1/4", "1/2", "3/4"],
      2,
    ],
  ]),
  course("cell", 11, 3, "Cell Structure", [
    [
      "Cell membrane",
      "A phospholipid bilayer forms a selective barrier around a cell. Small nonpolar molecules such as oxygen diffuse through it down their concentration gradient. Charged ions generally need transport proteins.",
      "Which can diffuse directly through the bilayer?",
      ["Oxygen", "Sodium ions"],
      0,
    ],
    [
      "Organelles",
      "Ribosomes assemble amino acids into proteins. Mitochondria produce much of the ATP in aerobic eukaryotic cells. Chloroplasts capture light energy for photosynthesis in plants.",
      "Where are proteins assembled?",
      ["Mitochondria", "Ribosomes"],
      1,
    ],
  ]),
  course("charge", 12, 0, "Electric Charges and Fields", [
    [
      "Coulomb’s law",
      "The magnitude of the force between point charges in vacuum is k|q₁q₂|/r². Like charges repel and opposite charges attract. Doubling separation divides the force by four.",
      "If distance triples, force becomes…",
      ["1/3", "1/9", "9 times"],
      1,
    ],
    [
      "Electric field",
      "Electric field is force per unit positive test charge. A 2 C test charge experiencing 6 N feels a field of 3 N/C. The force on a negative charge points opposite the field.",
      "Which unit measures electric field?",
      ["N/C", "N·C"],
      0,
    ],
  ]),
  course("solution", 12, 1, "Solutions", [
    [
      "Molarity",
      "Molarity equals moles of solute divided by litres of solution. Dissolving 0.5 mol in a final volume of 250 mL gives 0.5/0.25 = 2 M.",
      "What is 1 mol in 2 L?",
      ["2 M", "0.5 M"],
      1,
    ],
    [
      "Dilution",
      "Adding solvent conserves moles of solute. Therefore M₁V₁ = M₂V₂. Diluting 100 mL of 2 M solution to 400 mL yields 0.5 M.",
      "Doubling the volume makes molarity…",
      ["Half", "Double"],
      0,
    ],
  ]),
  course("diff", 12, 2, "Differentiation", [
    [
      "Rate of change",
      "The derivative measures the instantaneous rate of change. Geometrically it gives the slope of a tangent. A line y = 3x + 2 rises three units for every unit of x.",
      "What is the derivative of 3x + 2?",
      ["2", "3"],
      1,
    ],
    [
      "Power rule",
      "For positive integer n, the derivative of xⁿ is n times x raised to the power n − 1. For example, differentiating x³ gives 3x². At x = 2 this slope equals 12.",
      "Differentiate x⁴.",
      ["4x³", "3x⁴"],
      0,
    ],
  ]),
  course("genes", 12, 3, "Principles of Inheritance", [
    [
      "Alleles",
      "Alleles are alternative versions of a gene. In complete dominance, one dominant allele masks the recessive trait in a heterozygote. If T is dominant for tallness, TT and Tt plants are tall.",
      "Which genotype is heterozygous?",
      ["TT", "Tt", "tt"],
      1,
    ],
    [
      "Monohybrid cross",
      "In a Tt × Tt cross each parent contributes T or t with equal probability. The four equally likely combinations are TT, Tt, tT and tt. Only tt displays the recessive trait under complete dominance.",
      "What fraction shows the recessive trait?",
      ["1/4", "1/2"],
      0,
    ],
  ]),
];
