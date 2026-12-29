import { attachIndex } from "./contents.mjs";
import { seniorSubjects } from "./senior.mjs";
import { practice } from "./practice.mjs";
import cb from "./cbse.json" with { type: "json" };
import advanced from "./courses.mjs";
const list = (s) => s.split("|");
const isc = list(
  "English|Modern English|Indian Language|Modern Foreign Language|Classical Language|Elective English|History|Political Science|Geography|Sociology|Psychology|Economics|Commerce|Accountancy|Business Studies|Mathematics|Physics|Chemistry|Biology|Home Science|Fashion Designing|Electricity & Electronics|Engineering Science|Computer Science|Geometrical & Mechanical Drawing|Geometrical & Building Drawing|Art|Music|Physical Education|Environmental Science|Biotechnology|Mass Media & Communication|Hospitality Management|Legal Studies|Artificial Intelligence|Robotics|Applied Mathematics",
);
const languages = list(
  "Hindi|Bengali|Tamil|Telugu|Marathi|Kannada|Malayalam|Gujarati|Punjabi|Urdu|Odia|Assamese|Sanskrit|French|German|Spanish",
);
const icse = list(
  "English Language|Literature in English|Second Language|History & Civics|Geography|Mathematics|Physics|Chemistry|Biology|Economics|Commercial Studies|Modern Foreign Language|Classical Language|Environmental Science|Computer Applications|Economic Applications|Commercial Applications|Art|Performing Arts|Home Science|Cookery|Fashion Designing|Physical Education|Yoga|Technical Drawing Applications|Environmental Applications|Mass Media & Communication|Robotics & Artificial Intelligence|SUPW",
);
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
const extras = [
  [
    "Accountancy",
    "Accounting equation|Assets equal liabilities plus owner’s equity. If a shop owns ₹90,000 and owes ₹30,000, the owner’s claim is ₹60,000.|Assets ₹80,000 less liabilities ₹25,000 gives equity of…|₹55,000|₹105,000",
    "Current ratio|Divide current assets by current liabilities. A business with ₹60,000 of current assets and ₹30,000 of current liabilities has a ratio of 2 to 1.|Ratio for 90,000 to 30,000?|3 to 1|2 to 1",
  ],
  [
    "Economics",
    "Opportunity cost|Choosing one activity can mean giving up another. The value of the best alternative forgone is the opportunity cost.|Which alternative matters?|The next best|Every possibility combined",
    "Nominal and real GDP|Nominal GDP uses current prices. Real GDP uses constant prices to isolate changes in production.|Which removes the effect of price changes?|Real GDP|Nominal GDP",
  ],
  [
    "History",
    "Reading sources|A diary written during an event is a primary source. Check the author’s position and compare it with other accounts.|Which is a primary source for a voyage?|A sailor’s log|A later textbook",
    "Archaeological evidence|Objects give evidence about production and exchange. A seal discovered far from its origin suggests contact but cannot alone prove a specific trade route.|What strengthens a trade hypothesis?|Similar finds along the route|One guess",
  ],
  [
    "Computer Science",
    "Binary numbers|Each position doubles from right to left. Binary 101 means 4 + 0 + 1, or 5.|Binary 110 equals…|6|3",
    "Relational databases|A table stores rows of records and columns of attributes. A primary key uniquely identifies each row.|Which makes a better student key?|Unique roll number|First name",
  ],
];
function make(board, grade) {
  const c = board === "CBSE",
    senior = grade > 10;
  const links = c ? cb[grade] || {} : {};
  let names = senior
    ? c
      ? Object.keys(links)
      : isc.concat(languages)
    : grade >= 9
      ? c
        ? Object.keys(links)
        : icse.concat(languages)
      : c
        ? [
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
          ]
        : [
            "Mathematics",
            "English Language",
            "Literature in English",
            "Hindi",
            "Computer Studies",
            "Arts Education",
            "Physical Education",
            ...(grade < 3
              ? ["Environmental Studies"]
              : grade < 6
                ? ["Science", "Social Studies"]
                : [
                    "Physics",
                    "Chemistry",
                    "Biology",
                    "History & Civics",
                    "Geography",
                    "Third Language",
                  ]),
          ];
  const courses = senior
    ? advanced
        .filter((x) => x.grade === grade)
        .map((x) => ({ ...x, lessons: [...x.lessons] }))
    : [];
  function add(subject, row, art) {
    const l = lesson(row);
    courses.push({ subject, title: l.name, art, lessons: [l] });
  }
  if (!senior) {
    add("Mathematics", math[grade - 1], grade < 6 ? 6 : 2);
    add(
      c
        ? grade === 10
          ? "English - Language and Literature"
          : "English"
        : "English Language",
      english[grade - 1],
      4,
    );
    add(
      c
        ? grade <= 2
          ? "My surroundings"
          : grade <= 5
            ? "The World Around Us"
            : "Science"
        : grade <= 2
          ? "Environmental Studies"
          : grade <= 5
            ? "Science"
            : "Physics",
      science[grade - 1],
      grade < 6 ? 3 : 5,
    );
    if (!c)
      add(
        "Literature in English",
        grade < 6
          ? "Story setting|A setting tells us where and when events happen. In a story about a rainy afternoon in Goa, the place is Goa.|Which tells us where?|In a forest|At noon"
          : "Narrative viewpoint|First-person narrators tell a story from their own perspective using I or we. They may lack information other characters have.|Find the first-person opening.|I found a map.|She found a map.",
        3,
      );
  } else {
    for (const [s, a, b] of extras)
      add(
        s,
        grade === 11 ? a : b,
        ["Accountancy", "Economics"].includes(s) ? 7 : 4,
      );
    if (!c)
      courses[0].lessons.push(
        lesson(
          grade === 11
            ? "Free-body diagrams|Isolate one object. Draw only forces acting on it. A resting book receives weight downward and the normal reaction upwards.|Which force acts on the book?|Support from the table|Its push on the table"
            : "Field lines|Electric field lines point away from positive charges and towards negative ones. Closer spacing indicates stronger fields.|Where is the field stronger?|Dense lines|Sparse lines",
        ),
      );
  }
  if (c && grade === 9)
    names = names.concat(
      Object.keys(cb[10]).filter((n) => n.startsWith("Skill")),
    );
  if (senior) {
    if (c) {
      add(
        "English Core",
        grade === 11
          ? "Note making|Choose a heading that covers the passage. Group related facts under short subheadings and give a key for unfamiliar abbreviations.|Which is the better heading for a passage about melting glaciers?|Glacier loss|Interesting things"
          : "Formal writing|A formal letter identifies a purpose, gives specific evidence and asks for a clear action. A concise subject line helps the reader respond.|Which subject is more precise?|Request for library hours extension|A request",
        4,
      );
      add(
        "Business Studies",
        grade === 11
          ? "Forms of business|A sole proprietor owns and controls the enterprise. In a partnership, partners share responsibilities according to their agreement.|Which has a single owner?|Sole proprietorship|Partnership"
          : "Management functions|Planning sets goals. Organising allocates work. Controlling compares outcomes with the plan and identifies deviations.|Which compares results with targets?|Controlling|Staffing",
        7,
      );
    } else {
      add(
        "English",
        grade === 11
          ? "Characterisation|A writer may reveal personality indirectly. A character who shares the last slice despite being hungry shows generosity through action.|Which shows indirect characterisation?|She gave away her lunch.|She was kind."
          : "Dramatic irony|Dramatic irony occurs when an audience knows something a character does not. Consider a scene where only the audience has seen a hidden letter.|Who knows more in this example?|Audience|Character",
        4,
      );
      add(
        "Commerce",
        grade === 11
          ? "Aids to trade|Warehousing bridges the time between production and demand. Transport moves goods between producers and buyers.|Which preserves stock until demand rises?|Warehousing|Advertising"
          : "Sources of finance|Equity represents ownership. A debenture generally represents borrowed funds, which the issuing company must repay under its terms.|Which represents ownership?|Equity share|Debenture",
        7,
      );
    }
  }
  const subjects = [
    ...new Set([...courses.map((x) => x.subject), ...names]),
  ].map((name, i) => {
    const base = courses.find((x) => x.subject === name);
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
      (c
        ? grade < 9
          ? "https://ncert.nic.in/textbook.php"
          : "https://cbseacademic.nic.in/curriculum_2027.html"
        : "https://cisce.org/");
    const card = practice(name, grade, c);
    if (base) {
      base.lessons = base.lessons.map((l) => ({
        ...l,
        text:
          l.text +
          "\n\n" +
          (c ? "Try it · " : "Think aloud · ") +
          (grade < 4
            ? c
              ? "Draw the example and label it."
              : "Tell someone a story using this idea."
            : c
              ? "Change one part of the example. Predict the result and explain your reasoning."
              : "Explain the idea in your own words. Give one example and one non-example."),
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
  });
  return {
    _id: board + "-" + grade,
    grade,
    board,
    subjects: senior ? seniorSubjects(subjects, grade, board) : subjects,
  };
}
export const libraries = ["CBSE", "CISCE"].flatMap((b) =>
  Array.from({ length: 12 }, (_, i) => attachIndex(make(b, i + 1))),
);
