// Senior humanities exercises. Keep subject names in sync with the board directories.
const units = {
  Geography: [
    [
      "Earth’s interior",
      "Seismic waves tell us about layers we cannot directly observe. S waves travel through solids and cannot cross the liquid outer core. Their absence beyond that layer is one clue to its physical state.",
      "Which wave cannot travel through the liquid outer core?",
      "S wave",
      "P wave",
    ],
    [
      "Population density",
      "Divide population by land area to compare places of different sizes. A district with 120,000 residents across 400 km² averages 300 people per km². This average can hide crowded towns and sparsely settled villages.",
      "What is the density of 90,000 people across 300 km²?",
      "300 people per km²",
      "30 people per km²",
    ],
  ],
  "Political Science": [
    [
      "Federalism",
      "A federal constitution distributes authority among levels of government. A constitutional division of responsibilities protects regional decision-making even when national priorities differ.",
      "What is central to federalism?",
      "Constitutionally divided powers",
      "All decisions made by one authority",
    ],
    [
      "International cooperation",
      "Two neighbouring countries sharing a river may negotiate a treaty to coordinate water use. A joint commission can compare measurements and identify disagreements early.",
      "Which action supports cooperation?",
      "Sharing agreed measurements",
      "Withholding all flow data",
    ],
  ],
  Psychology: [
    [
      "Selective attention",
      "In a busy classroom you can follow a friend’s voice while other conversations continue. Attention prioritises some information, so you may miss details from other conversations.",
      "Which process explains focusing on one voice?",
      "Selective attention",
      "Long-term storage",
    ],
    [
      "Attribution",
      "We explain behaviour through personal traits or circumstances. Saying a student was late because a bus broke down is a situational explanation. Calling the student careless is a personal explanation.",
      "Which explanation is situational?",
      "A road closure",
      "A careless attitude",
    ],
  ],
  Sociology: [
    [
      "Socialisation",
      "Children learn shared expectations by interacting with family, peers and teachers. Learning to take turns in a group game is one example.",
      "Which example involves socialisation?",
      "Learning a greeting",
      "Growing taller",
    ],
    [
      "Urbanisation",
      "Urbanisation occurs when the urban share of the population rises. A city can gain residents while the urban share stays unchanged if the total population grows at the same rate.",
      "Which change shows urbanisation?",
      "Urban share rises from 30% to 40%",
      "Urban share stays at 30%",
    ],
  ],
};
export function seniorLesson(subject, grade, board) {
  const row = units[subject]?.[grade - 11];
  if (!row) return null;
  const [name, body, q, right, wrong] = row;
  const text =
    body +
    (board === "CBSE"
      ? "\n\nApply the idea to a new example from your district."
      : "\n\nDefine the main term and explain how the example illustrates it.");
  const answer = (grade + name.length) % 2;
  return {
    name,
    text,
    q,
    options: answer ? [wrong, right] : [right, wrong],
    answer,
  };
}
const groups = {
  Mathematics: ["Mathematics"],
  Biology: ["Biology"],
  Humanities: [
    "History",
    "Geography",
    "Political Science",
    "Economics",
    "Psychology",
    "Sociology",
    "Legal Studies",
    "Fine Arts",
    "Art",
    "Music",
    "Dance",
    "Carnatic Melodic",
    "Carnatic Vocal",
    "Carnatic Percussion",
    "Hindustani Melodic",
    "Hindustani Vocal",
    "Hindustani Percussion",
    "Home Science",
  ],
};
export function seniorSubjects(subjects, grade, board) {
  return Object.entries(groups).flatMap(([group, names]) =>
    names.flatMap((name) => {
      const s = subjects.find((x) => x.name === name);
      if (!s) return [];
      const extra = seniorLesson(name, grade, board);
      const lessons =
        extra && !s.lessons.some((l) => l.name === extra.name)
          ? [...s.lessons, extra]
          : s.lessons;
      return [{ ...s, group, lessons, starter: extra ? false : s.starter }];
    }),
  );
}
