// Original concept cards. The first matching subject pattern selects the exercise.
const topics = [
  [
    /Cost Accounting/,
    "Unit cost|Divide the total cost of a batch by the number of units made. For 50 identical items costing ₹500, each costs ₹10.|Unit cost for 20 items costing ₹600?|₹30|₹60",
  ],
  [
    /Accountancy/,
    "Double entry|Every transaction has equal debit and credit amounts. Buying furniture for cash increases furniture and reduces cash.|Which asset decreases?|Cash|Furniture",
  ],
  [
    /Applied Mathematics/,
    "Compound growth|After two periods at 10% growth, multiply the starting value by 1.1 twice. The second increase also applies to the first increase.|What does 100 become?|121|120",
  ],
  [
    /Mathematics/,
    "Irrational numbers|A rational number can be expressed as the ratio of two integers with nonzero denominator. Square roots of positive integers that are not perfect squares are irrational.|Which is irrational?|√7|√9",
  ],
  [
    /Science at/,
    "Velocity graphs|The slope of a velocity versus time graph gives acceleration. A horizontal line represents constant velocity.|What is the slope of a horizontal line?|Zero|One",
  ],
  [
    /Chemistry/,
    "Separating mixtures|Filtration separates an insoluble solid from a liquid. Dissolved salt passes through ordinary filter paper with the water.|Which can be filtered from water?|Sand|Dissolved salt",
  ],
  [
    /Biotech/,
    "Fermentation|Yeast can break down sugars without oxygen and release carbon dioxide. Trapped gas bubbles make bread dough expand.|Which gas raises the dough?|Carbon dioxide|Oxygen",
  ],
  [
    /Biology/,
    "Photosynthesis|Plants use light energy to turn carbon dioxide and water into sugars. Oxygen is released. Chlorophyll helps absorb the light.|Which gas supplies carbon?|Carbon dioxide|Oxygen",
  ],
  [
    /Computer|Computational|Information Technology|Informatics/,
    "Algorithms|An algorithm is an ordered set of steps. To find the largest value, start with the first one and replace it whenever a larger one appears.|What is the largest of 4, 9 and 6?|9|6",
  ],
  [
    /Robotics/,
    "Sensors and actuators|A sensor measures a condition. An actuator changes the physical world. A robot can read distance from a sensor and use a motor to turn.|Which causes movement?|Motor|Distance sensor",
  ],
  [
    /Artificial Intelligence|Data Science/,
    "Model evaluation|A model learns patterns from training examples. Separate unseen test examples help reveal whether the pattern works on new data.|Where do we measure generalisation?|Unseen test data|Only training examples",
  ],
  [
    /Web Applications/,
    "Page structure|HTML describes page structure, CSS controls appearance and JavaScript can respond to interaction.|Which controls text colour?|CSS|HTML headings",
  ],
  [
    /History|Social Studies|Social Science/,
    "Understanding timelines|A timeline places events in date order. For example, Indian independence in 1947 came before the Constitution took effect in 1950.|Which year came earlier?|1947|1950",
  ],
  [
    /Geography|Geospatial/,
    "Map scale|A scale of 1:100,000 means 1 cm on a map represents 100,000 cm or 1 km on the ground.|What does 4 cm represent?|4 km|400 km",
  ],
  [
    /Political|Legal/,
    "Separation of powers|A legislature makes laws, the executive implements them and courts interpret them. Distinguishing these roles helps explain checks on power.|Which body interprets laws in a dispute?|Judiciary|Legislature",
  ],
  [
    /Sociology/,
    "Social norms|Norms are shared expectations about behaviour. Waiting in a queue is an example of a norm that people learn from others.|Which is a learned norm?|Queuing|Blinking",
  ],
  [
    /Psychology/,
    "Attention and memory|Attention selects information for processing. Recalling a fact without looking is retrieval practice. Checking the answer afterward helps correct mistakes.|Which tests retrieval?|Answering from memory|Copying a paragraph",
  ],
  [
    /Entrepreneurship|Business|Commerce|Commercial|Retail|Salesmanship|Marketing/,
    "Revenue and profit|Revenue equals units sold times selling price. Profit is revenue less all costs. Selling ten books at ₹50 earns ₹500 in revenue.|If costs total ₹400, what is the profit?|₹100|₹500",
  ],
  [
    /Taxation/,
    "Percentages in invoices|In a fictional invoice a 5% charge on ₹200 adds ₹10. The total is the original price plus the charge.|Total including this charge?|₹210|₹205",
  ],
  [
    /Econom|Banking|Financial Markets|Insurance/,
    "Simple interest|Simple interest uses the original principal each year. At 5% a year, ₹1,000 earns ₹50 each year.|Interest over two years?|₹100|₹50",
  ],
  [
    /Home Science|Nutrition|Food|Cookery/,
    "Food groups|Cereals supply carbohydrates. Pulses supply plant protein. A meal of rice, dal and vegetables combines different food groups.|Which is a pulse?|Lentil|Rice",
  ],
  [
    /Agriculture|Horticulture|Environmental/,
    "Water conservation|Drip irrigation delivers small amounts of water near roots. It reduces the amount exposed to evaporation compared with flooding a field.|Where does a drip line deliver water?|Near roots|Above the leaves",
  ],
  [
    /Physical|Yoga|Cadet|NCC/,
    "Balance|A wider base helps with stability. A toy tower with a wide base can tilt farther before its centre of mass moves beyond its support.|Which base gives more stability at the same height?|Wide|Narrow",
  ],
  [
    /Electrical|Electronics|Electricity/,
    "Series circuits|A simple series circuit has one path. Opening a switch anywhere in that path stops the current everywhere in the loop.|How many paths are there?|One|Two",
  ],
  [
    /Automotive|Engineering Science|Refrigeration/,
    "Energy transfer|A motor converts electrical energy to mechanical motion. A generator converts mechanical motion to electrical energy.|Which can turn a fan blade?|Motor|Battery alone",
  ],
  [
    /Drawing|Graphics/,
    "Orthographic views|A plan shows the top view. An elevation shows a vertical view. A cylindrical can standing upright looks circular from above.|Which view shows its circular lid?|Plan|Front elevation",
  ],
  [
    /Hospitality|Front Office|Tourism|Land Transportation/,
    "Planning a journey|An itinerary puts visits in time order. Include travel time between stops. Leaving a museum at 11:20 for a 30-minute walk means arriving at 11:50.|Is an 11:40 booking feasible on foot?|No|Yes",
  ],
  [
    /Media|General Studies|Knowledge Tradition/,
    "Checking sources|Separate a claim from its evidence. Trace a quotation to the original document and check its context and date before citing it.|Which is stronger evidence?|A dated original document|An anonymous repost",
  ],
  [
    /Library|Office Procedures|Shorthand/,
    "Finding records|An index connects keywords with the location of information. Alphabetical order groups entries by their first differing letter.|Which comes first?|Atlas|Atom",
  ],
  [
    /Textile|Fashion|Apparel/,
    "Woven fabrics|In a woven fabric, warp threads run lengthwise. Weft threads cross them to form a cloth.|Which runs across the warp?|Weft|Another warp",
  ],
  [
    /Health|Diagnostics|Beauty/,
    "Measurement and observation|A measurement includes a value and a unit. Recording a duration as 20 seconds is more precise than describing it as short.|Which records time clearly?|20 seconds|A little while",
  ],
  [
    /Performing|Music|Vocal|Melodic|Percussion|Dance/,
    "Rhythm and tempo|A beat is a regular pulse. Tempo tells us how fast that pulse goes. Counting four beats twice gives eight beats.|Which tempo is faster?|100 beats per minute|60 beats per minute",
  ],
  [
    /Art|Painting|Design/,
    "Visual contrast|Light and dark values can make a shape stand out. A dark shape on white paper is easier to see than a pale shape.|Which colour contrasts most with white?|Black|Cream",
  ],
  [
    /Hindi/,
    "संज्ञा और क्रिया|किसी व्यक्ति, स्थान या वस्तु का नाम संज्ञा है। क्रिया काम बताती है। वाक्य “रीना पढ़ती है” में रीना संज्ञा है।|“मोहन खेलता है” में संज्ञा कौन है?|मोहन|खेलता है",
  ],
  [
    /Sanskrit/,
    "Reading a sentence|In बालकः पठति the word बालकः names the boy and पठति describes the action of reading.|Which word is the verb?|पठति|बालकः",
  ],
  [
    /Skill|Vocational|Work Experience|SUPW|Kaushal/,
    "Project planning|Before beginning a project, define the goal and list materials. Build a small sample, test it, and revise the plan using observations.|What helps improve a sample?|Test results|Ignoring feedback",
  ],
  [
    /./,
    "Reading for meaning|A main idea tells what a passage is mostly about. Supporting details give examples. In a short passage about a garden, roses and lilies could be examples of flowers.|Which word covers both examples?|Flowers|Roses",
  ],
];
export function practice(subject, grade, cbse) {
  const row = topics.find(([re]) => re.test(subject))[1];
  const [name, text, q, a, b] = row.split("|");
  const task =
    grade < 3
      ? cbse
        ? "Draw one example."
        : "Tell the idea as a short story."
      : grade < 6
        ? cbse
          ? "Give an example from home or school."
          : "Make a labelled drawing and explain it aloud."
        : grade <= 10
          ? cbse
            ? "Write a short case using the idea and give a reason for your answer."
            : "Define the key term, then illustrate it with a new example."
          : grade === 11
            ? cbse
              ? "Apply the idea to a local example and state one assumption."
              : "Contrast two examples and justify the distinction."
            : cbse
              ? "Create a case-based question and write a model answer."
              : "Explain the idea, evaluate a counterexample and state a limitation.";
  const answer = (grade + Number(cbse)) % 2;
  return {
    name,
    text: text + "\n\n" + subject + " activity · " + task,
    q,
    answer,
    options: answer ? [b, a] : [a, b],
  };
}
