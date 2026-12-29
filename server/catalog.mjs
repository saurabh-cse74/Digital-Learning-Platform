import { attachIndex } from "./contents.mjs";
import { practice } from "./practice.mjs";
import cb from "./cbse.json" with { type: "json" };
const list = (s) => s.split("|");
const math = [
  "Counting on|Start at 4 and count two more steps, 5 then 6. This is 4 + 2.|3 + 2|5|6",
  "Place value|Each group of ten makes one ten. In 43 there are four tens and three ones.|How many tens in 72?|7|2",
  "Equal groups|Multiplication counts equal groups. Three bags of four apples hold 4 + 4 + 4 = 12 apples.|Five pairs of socks contain how many socks?|10|7",
  "Equivalent fractions|Multiply the top and bottom by the same positive number to keep a fraction unchanged. Half a cake is two quarters.|Which equals 2/3?|4/6|2/6",
  "Decimal numbers|The first digit after the decimal point counts tenths. Seven tenths is 0.7. A hundredth is ten times smaller than a tenth.|Write nine hundredths.|0.09|0.9",
  "Prime factors|A prime has exactly two positive factors. Break 30 into 3 × 10, then 3 × 2 × 5. All three factors are prime.|Which is prime?|17|21",
  "Simple equations|Keep both sides balanced. To solve 2x + 3 = 11 subtract 3 from both sides, then divide by 2. This gives x = 4.|Solve 3x + 1 = 16.|5|6",
  "Comparing quantities|Percent means per hundred. A 20% discount on ₹300 saves 20 × 300 ÷ 100 = ₹60.|What is 15% of 200?|30|15",
  "Polynomials|A zero of a polynomial makes its value zero. Substitute 3 into x² − 9 to get 9 − 9 = 0.|Find a zero of x² − 16.|4|8",
  "Quadratic equations|Factor x² − 5x + 6 as (x − 2)(x − 3). A product is zero when at least one factor is zero, so the roots are 2 and 3.|Find the roots of x² − 7x + 12.|3 and 4|2 and 6",
];
const science = [
  "Living things|Plants grow and need water. Stones do not grow like plants.|Which is living?|A tree|A stone",
  "Plant parts|Roots hold a plant in the ground and take up water. Stems carry water to leaves.|Which part takes water from soil?|Roots|Flowers",
  "Water cycle|Heat changes water into vapour. Cooling changes vapour into droplets. Drops in clouds can fall as rain.|What forms drops on a cold glass?|Condensation|Evaporation",
  "Food chains|Grass makes food using light. A rabbit eats grass and a fox eats the rabbit. Arrows point from food to eater.|Which is a producer?|Grass|Fox",
  "States of matter|Melting turns solid ice into liquid water. Freezing reverses this change. The substance is still water.|What happens when ice warms into water?|Melting|Freezing",
  "Measuring motion|Speed tells how much distance is covered per unit of time. A cyclist covering 60 m in 10 s averages 6 m/s.|Average speed for 20 m in 5 s?|4 m/s|5 m/s",
  "Heat transfer|Conduction transfers energy through a material without bulk movement. A metal spoon in warm soup conducts heat along its handle.|Which conducts heat faster?|Copper|Wood",
  "Pressure|Pressure is force divided by contact area. Wide straps spread the same load over more area and reduce pressure.|At fixed force, doubling area makes pressure…|Half|Double",
  "Motion and velocity|Velocity includes direction. A runner who returns to the start has zero displacement even after running a long distance. Average velocity is displacement divided by elapsed time.|Average velocity for one complete lap?|Zero|Always positive",
  "Electricity|Ohm’s law gives V = IR for an ohmic conductor at constant temperature. A 6 V supply across 3 Ω produces 2 A.|Current through 4 Ω at 12 V?|3 A|48 A",
];
const english = [
  "Nouns|A noun names a person, place or thing. In “Ria runs”, Ria is a name.|Find the noun.|Ball|Quickly",
  "Action words|A verb can tell what someone does. In “Birds fly”, fly tells what birds do.|Find the verb in “Dogs bark”.|Bark|Dogs",
  "Adjectives|Adjectives describe nouns. A bright kite has a word telling us what the kite looks like.|Which describes a flower?|Red|Slowly",
  "Past tense|Regular verbs often add -ed in the past. Some change completely, like go becoming went.|Yesterday we ___ home.|went|go",
  "Pronouns|A pronoun stands in for a noun. Use they for a group acting together.|Ravi and Rita arrived. ___ smiled.|They|Them",
  "Subject agreement|A singular subject usually takes a singular verb. Ignore an intervening phrase such as “of books”.|The pile of books ___ tall.|is|are",
  "Similes|A simile compares different things using like or as. It gives a reader a vivid picture.|Which is a simile?|As light as a feather|A light feather",
  "Active voice|In active voice the subject performs the action. In passive voice the subject receives it.|Which uses active voice?|Mira wrote a poem.|A poem was written by Mira.",
  "Reported speech|Reports often shift tense when the reporting verb is in the past. “I am ready” can become “She said she was ready.”|Choose the grammatical report.|He said he was tired.|He said he were tired.",
  "Conditional sentences|Use if plus past tense and would plus a base verb for imagined situations in the present.|If I had wings, I ___ fly.|would|will",
];
function lesson(row) {
  const [name, text, q, right, wrong] = list(row),
    answer = q.length % 2;
  return {
    name,
    text,
    q,
    options: answer ? [wrong, right] : [right, wrong],
    answer,
  };
}
function make(grade) {
  const links = cb[grade] || {};
  const names =
    grade >= 9
      ? Object.keys(links)
      : [
          "Mathematics",
          "English",
          "Hindi",
          grade <= 2
            ? "My surroundings"
            : grade <= 5
              ? "The World Around Us"
              : "Science",
          "Art Education",
          "Physical Education",
          ...(grade > 5
            ? [
                "Social Science",
                "Sanskrit",
                "Vocational Education",
                "Computational Thinking",
              ]
            : []),
        ];
  if (grade === 9)
    names.push(...Object.keys(cb[10]).filter((n) => n.startsWith("Skill")));
  const courses = new Map();
  function add(name, row, art) {
    const l = lesson(row);
    courses.set(name, { title: l.name, art, lessons: [l] });
  }
  add("Mathematics", math[grade - 1], grade < 6 ? 6 : 2);
  add(
    grade === 10 ? "English - Language and Literature" : "English",
    english[grade - 1],
    4,
  );
  add(
    grade <= 2
      ? "My surroundings"
      : grade <= 5
        ? "The World Around Us"
        : "Science",
    science[grade - 1],
    grade < 6 ? 3 : 5,
  );
  const subjects = [...new Set([...courses.keys(), ...names])].map(
    (name, i) => {
      const base = courses.get(name);
      const group = /^Mathematics/.test(name)
        ? "Mathematics"
        : /^(Science|My surroundings|The World Around Us|Environmental Studies|Computational Thinking)/.test(
              name,
            )
          ? "Science"
          : /^(Social Science|Social Studies|History & Civics|Geography)/.test(
                name,
              )
            ? "Social studies"
            : /^(Art|Performing|Music|Carnatic|Hindustani|Painting|Physical Education|Health and Physical|Yoga)/.test(
                  name,
                )
              ? "Arts & PE"
              : /^(Vocational|Kaushal|Work Experience|SUPW)/.test(name)
                ? "Vocational"
                : /^Skill|Hospitality|Fashion|Drawing|Mass Media|Electricity|Robotics/.test(
                      name,
                    )
                  ? "Vocational"
                  : /Physics|Chemistry|Biology|Mathematics|Biotech|Computer|Engineering|Informatics|Intelligence/.test(
                        name,
                      )
                    ? "Science"
                    : /Accountancy|Business|Commerce|Economics|Entrepreneurship/.test(
                          name,
                        )
                      ? "Commerce"
                      : /History|Geography|Political|Sociology|Psychology|Legal|Art|Music|Dance|Vocal|Melodic|Percussion|Home Science|Physical|Environmental/.test(
                            name,
                          )
                        ? "Humanities"
                        : "Languages & more";
      const resource =
        links[name] ||
        (grade < 9
          ? "https://ncert.nic.in/textbook.php"
          : "https://cbseacademic.nic.in/curriculum_2027.html");
      const card = practice(name, grade);
      if (base) {
        base.lessons = base.lessons.map((l) => ({
          ...l,
          text:
            l.text +
            "\n\n" +
            "Try it · " +
            (grade < 4
              ? "Draw the example and label it."
              : "Change one part of the example. Predict the result and explain your reasoning."),
        }));
      }
      return {
        name,
        group,
        resource,
        direct: !!links[name],
        art: base?.art ?? i % 4,
        title: base?.title || card.name,
        lessons: base?.lessons || [card],
        starter: !base,
      };
    },
  );
  return {
    _id: "CBSE-" + grade,
    grade,
    board: "CBSE",
    subjects,
  };
}
export const libraries = Array.from({ length: 10 }, (_, i) =>
  attachIndex(make(i + 1)),
);
