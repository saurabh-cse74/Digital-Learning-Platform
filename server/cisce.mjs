// Original teaching sequences. School book choices and term schedules vary.
const sequences = {};
function plan(subject, first, ...years) {
  years.forEach((row, i) => {
    (sequences[first + i] ??= {})[subject] = row.split("|");
  });
}
plan(
  "Mathematics",
  1,
  "Sorting and ordering|Numbers to 99|Adding by counting on|Taking away|Flat and solid shapes|Comparing lengths and weights|Days and coins|Picture graphs|Repeating patterns",
  "Hundreds, tens and ones|Addition with regrouping|Subtraction with borrowing|Equal groups|Sharing equally|Lines and shapes|Length, mass and capacity|Clocks and calendars|Money problems|Tables and patterns",
  "Four-digit numbers|Addition and subtraction stories|Multiplication tables|Division with remainders|Halves and quarters|Symmetry and shapes|Measuring with units|Time intervals|Bills and change|Pictographs and patterns",
  "Large numbers and estimation|Four operations|Factors and multiples|Equivalent fractions|Angles and symmetry|Perimeter and area|Metric conversions|Time and money|Bar graphs|Number patterns",
  "Indian and international place value|Multi-step operations|Factors, HCF and LCM|Fractions and decimals|Negative numbers on a line|Points, angles and triangles|Area, perimeter and volume|Percentages|Graphs and averages|Pattern rules",
  "Whole numbers and estimation|Factors and primes|Integers|Fractions and decimals|Sets|Ratio and the unitary method|Variables and simple equations|Lines, angles and polygons|Constructions and symmetry|Area and perimeter|Data and bar graphs",
  "Integers and rational numbers|Powers and roots|Sets and Venn diagrams|Ratio and proportion|Percentage, profit and interest|Algebraic expressions|Linear equations|Triangles and congruence|Constructions and symmetry|Area and volume|Averages and chance",
  "Rational numbers and exponents|Squares and cubes|Sets and operations|Direct and inverse variation|Discount and compound interest|Identities and factorisation|Equations and inequalities|Quadrilaterals and circles|Constructions|Surface area and volume|Frequency tables and probability",
  "Rational and irrational numbers|Compound interest|Expansions|Factorisation|Simultaneous linear equations|Indices|Logarithms|Triangles and inequalities|Midpoint and intercept theorems|Quadrilaterals|Area theorems|Circles|Data and frequency graphs|Plane and solid mensuration|Trigonometric ratios|Coordinates and distance",
  "GST and invoices|Recurring deposits|Shares and dividends|Linear inequations|Quadratic equations|Ratio and proportion|Factor and remainder theorems|Matrices|Arithmetic and geometric progressions|Reflection|Section and midpoint formulae|Equation of a line|Similarity|Loci and constructions|Circles and tangents|Cylinders, cones and spheres|Trigonometric identities|Heights and distances|Histograms and ogives|Measures of central tendency|Probability",
  "Sets|Relations and functions|Trigonometry|Complex numbers|Quadratic equations|Inequalities|Permutations and combinations|Binomial expansion|Sequences and series|Straight lines|Limits and derivatives|Statistics|Probability|Geometry option · Conic sections and 3D coordinates|Applications option · Statistics and financial mathematics",
  "Relations and functions|Inverse trigonometry|Matrices|Determinants|Continuity and differentiability|Applications of derivatives|Integration|Differential equations|Conditional probability|Section B · Vectors|Section B · Three-dimensional geometry|Section B · Area by integration|Section C · Applied calculus|Section C · Linear regression|Section C · Linear programming",
);
plan(
  "Environmental Studies",
  1,
  "My body and senses|Families and friends|Food at home|Where water comes from|Homes and clothes|Air around us|Clean habits|Our neighbourhood|Local plants|Animals nearby|Travel and messages|Day and night",
  "Growing and changing|People who help us|Food from plants and animals|Saving water|Homes in different places|Clothes and seasons|Moving air|Safety and hygiene|Neighbourhood services|Parts of plants|Animal homes|Roads and transport|Ways to communicate|Sun, Moon and seasons|Directions and time",
);
plan(
  "Science",
  3,
  "Living and non-living things|Our body systems|Birds and beaks|Insects|Parts of plants|Food from plants|Solids, liquids and gases|Properties of water|Saving water|Clean air",
  "Food and digestion|Teeth and care|Breathing|Plant adaptations|Animal adaptations|Materials and mixing|Air and water|Light and shadows|Force, work and energy|Caring for habitats",
  "Bones and muscles|Nerves and senses|Nutrition and hygiene|Seed dispersal and germination|Habitats and food chains|States of matter|Air and combustion|Light and shadows|Sound|Simple machines",
);
plan(
  "Social Studies",
  3,
  "Families and change|Neighbourhood institutions|Occupations|Celebrations|Rules and responsibilities|Maps and directions|Land and water|Our environment",
  "Historical sources|Timelines|Local government|Responsibilities of citizens|Earth and its movements|Physical regions of India|Rivers and resources|Climate and occupations",
  "Human evolution and early settlements|Discoveries and inventions|The freedom movement|The Constitution|Elections|The United Nations|Globe and coordinates|Weather and climate|Natural regions|Environmental challenges",
);
plan(
  "Physics",
  6,
  "Matter and its forms|Measuring length, mass and time|Forces and friction|Simple machines|Light and shadows|Magnets",
  "Physical quantities and measurement|Motion and speed|Energy transformations|Reflection of light|Heat transfer|Vibrations and sound|Simple circuits and magnetism",
  "Matter and kinetic theory|Density and measurement|Force and pressure|Work and energy|Light and mirrors|Heat and changes of state|Sound and pitch|Electricity and magnetism",
  "Measurement and experimentation|Motion in one dimension|Newton’s laws|Fluid pressure and atmosphere|Upthrust and flotation|Thermal expansion and heat|Reflection and spherical mirrors|Sound propagation|Current electricity|Magnetic fields",
  "Moments and equilibrium|Work, power and energy|Machines|Refraction at plane surfaces|Lenses|Spectrum|Sound and resonance|Electric circuits|Household electricity|Electromagnetism|Calorimetry|Radioactivity",
);
plan(
  "Chemistry",
  6,
  "What chemistry studies|Materials and matter|Elements and compounds|Mixtures and separation|Air and its constituents|Water and solutions",
  "Particles in matter|Physical and chemical changes|Atoms, molecules and mixtures|Atomic structure|Symbols and formulae|Metals and non-metals|Air and oxygen",
  "Matter and changes of state|Chemical reactions|Separation methods|Atomic structure|Formulae and equations|Hydrogen|Water and solutions|Carbon and its compounds",
  "Chemical language|Types of reaction|Water and crystallisation|Atomic structure and bonding|Periodic classification|Hydrogen|Gas laws|Atmospheric pollution",
  "Periodic properties|Chemical bonding|Acids, bases and salts|Analytical chemistry|Mole concept and stoichiometry|Electrolysis|Metallurgy|Hydrogen chloride|Ammonia|Nitric acid|Sulphuric acid|Organic chemistry",
);
plan(
  "Biology",
  6,
  "Leaves and photosynthesis|Flowers and pollination|Cell structure|Digestive system|Respiratory system|Circulation|Health and hygiene|Habitats and adaptation",
  "Plant and animal tissues|Kingdoms and classification|Photosynthesis|Respiration in plants|Excretion|Nervous coordination|Allergies and disease|Food chains",
  "Transport in plants|Plant and animal reproduction|Ecosystems|Endocrine system|Circulation|Adolescence|Health and hygiene|Food production",
  "Cells and tissues|Flower structure|Pollination and fertilisation|Seeds and germination|Plant respiration|Five kingdoms|Bacteria and fungi|Nutrition and digestion|Skeleton and skin|Human respiration|Health and immunity|Waste management",
  "Cell division|Chromosomes and inheritance|Absorption by roots|Transpiration|Photosynthesis|Plant hormones|Circulation|Excretion|Nervous system and sense organs|Endocrine system|Reproductive system|Human evolution|Population|Pollution",
  "Diversity of life|Biological classification|Plants and animals|Flowering plant structure|Animal tissues and organs|Cells and organelles|Biomolecules|Cell division|Photosynthesis and respiration|Plant growth|Human physiology|Practical observation and records",
  "Flowering plant reproduction|Human reproduction and health|Inheritance|DNA and gene expression|Evolution|Human health and disease|Useful microbes|Biotechnology principles and applications|Populations and interactions|Ecosystems|Biodiversity and conservation|Data interpretation and practical records",
);
plan(
  "History & Civics",
  6,
  "River civilisations|Vedic society|Jainism and Buddhism|Kingdoms and republics|Mauryas|Guptas|Village councils|Urban local bodies",
  "Christianity in medieval Europe|Islam and its spread|Delhi Sultanate|Vijayanagara and Bahmani states|Mughals|Composite culture|The Constitution|Directive principles",
  "Modern transformations|Nationalism|Eighteenth-century India|Company rule|British policies|Revolt of 1857|Reform movements|Struggle for independence|Legislature, executive and judiciary|United Nations",
  "Constitutional values|Rights, duties and directive principles|Elections|Rural and urban government|Harappan civilisation|Vedic period|Jainism and Buddhism|Mauryas|Sangam age|Guptas|Cholas|Delhi Sultanate|Mughal India|Composite culture|Renaissance and Reformation|Industrial Revolution",
  "Union Parliament|President and Vice-President|Prime Minister and Council of Ministers|Supreme Court|High Courts and subordinate courts|1857 uprising|Nationalism and the early Congress|Swadeshi and assertive nationalism|Muslim League|Gandhian movements|Subhas Chandra Bose and the INA|Independence and Partition|First World War|Dictatorships|Second World War|United Nations and agencies|Non-Aligned Movement",
);
plan(
  "Geography",
  6,
  "Maps and symbols|Landforms|Oceans and rivers|Agriculture|Minerals|North America|South America",
  "Maps and scales|Atmosphere|Weather and climate|Weathering and soil|Industries|Energy sources|Europe|Africa|Australia|Antarctica",
  "Topographical maps|Population|Migration|Urbanisation|Disasters|Asia|India’s physical regions|India’s climate and vegetation|Resources and agriculture",
  "Earth in space|Latitude and longitude|Rotation and revolution|Earth structure|Landforms and rocks|Volcanoes and earthquakes|Weathering and erosion|Oceans and currents|Atmosphere and insolation|Pressure and wind|Humidity and rainfall|Pollution|Natural regions|World map practice",
  "Topographical sheets|Map of India|Climate of India|Soils|Natural vegetation|Water resources|Minerals and power|Agriculture and crops|Agro-based industry|Mineral-based industry|Transport|Waste management",
  "Earth structure|Rocks and landforms|Volcanism and earthquakes|Weathering and erosion|Atmosphere and climate|Oceans|Biosphere|Natural hazards|Scales and contours|Weather records",
  "India’s location and relief|Drainage|Climate|Natural vegetation|Population and migration|Settlements|Agriculture|Water and power|Industries|Transport and communication|Regional development|Map work and statistics",
);
plan(
  "English Language",
  1,
  "Letter sounds|Naming words|Action words|Picture talk|Simple sentences",
  "Reading aloud|Nouns and pronouns|Describing words|Questions and answers|Writing about daily routines",
  "Listening for detail|Articles and plurals|Present and past|Prepositions|Picture composition|Paragraphs",
  "Reading for gist|Parts of speech|Tenses|Subject and predicate|Punctuation|Informal letters|Narration",
  "Making inferences|Subject and verb agreement|Adverbs and conjunctions|Direct speech|Descriptive paragraphs|Letters and messages",
  "Reading evidence|Noun and verb phrases|Tenses|Conjunctions|Dialogue writing|Formal and personal letters|Story writing",
  "Fact and opinion|Modifiers|Clauses|Voice|Reported speech|Notices and emails|Descriptive composition",
  "Inference and tone|Sentence transformation|Verb forms|Prepositions|Precis writing|Letters and emails|Argumentative writing",
  "Narrative and descriptive essays|Formal and informal letters|Notice and email|Comprehension and vocabulary|Summary writing|Verb forms|Prepositions|Joining sentences|Transformations|Listening and speaking",
  "Timed composition|Letter format and register|Paired notice and email|Inference and vocabulary|Directed summary|Tense consistency|Prepositional phrases|Sentence synthesis|Meaning-preserving transformations|Oral presentation",
);
plan(
  "Literature in English",
  1,
  "Rhymes and sounds|People in a story|Retelling through pictures",
  "Poem rhythms|Where a story happens|Beginning, middle and end|Favourite characters",
  "Fables|Character traits|Rhyme patterns|Main idea|Retelling a scene",
  "Plot and setting|Character motives|Simile and imagery|Dialogue|Themes",
  "Narrator and viewpoint|Conflict and resolution|Poetic devices|Reading drama|Evidence from a passage",
  "Fiction and non-fiction|Narrative voice|Figurative language|Stanzas and rhythm|Acting a scene|Character sketches",
  "Setting and atmosphere|Plot structure|Metaphor and personification|Speaker and tone|Dramatic conflict|Textual evidence",
  "Perspective and irony|Symbols and themes|Sound devices|Drama and stage directions|Comparative reading|Extract responses",
);
plan(
  "Computer Studies",
  1,
  "Computer uses|Parts of a computer|Mouse control|Keyboard letters|Drawing shapes",
  "Input and output|Starting and closing apps|Typing words|Saving a drawing|Digital care",
  "Hardware and software|Operating systems|Files and folders|Text editing|Drawing tools|Sequencing steps",
  "Storage devices|File organisation|Document formatting|Slide design|Block coding|Responsible internet use",
  "Memory and storage|Tables in documents|Slides and transitions|Spreadsheet cells|Loops in block coding|Internet communication",
  "Computer generations|File management|Word processing|Visual presentations|Algorithms and flowcharts|Coding with events|Online safety",
  "Number systems|Hardware components|Spreadsheets and charts|Algorithms and decisions|HTML structure|Networking basics|Digital citizenship",
  "Operating system functions|Spreadsheet formulas|Database tables|Program logic and loops|HTML lists and links|Cloud collaboration|Digital footprints",
);
plan(
  "History",
  11,
  "Colonial economy and society|Social and religious reform|Indian nationalism|Swadeshi and revolutionary politics|Gandhi and early movements|Industrial society|Imperialism|First World War|Russian Revolution|Interwar political change|Source analysis",
  "Final phase of the freedom struggle|Transfer of power and Partition|Building independent India|Democracy and national integration|Social movements|World War II|Decolonisation|Cold War|International organisations|West Asia|Comparing historical interpretations",
);
plan(
  "Political Science",
  11,
  "Meaning and scope of politics|State and nation|Sovereignty|Law|Liberty and equality|Justice|Rights and duties|Political ideas|Political thinkers",
  "Forms of government|Constitutions|Franchise and representation|Legislatures|Executives|Judiciaries|Fundamental rights|Indian federalism|Local self-government|Democratic challenges",
);
plan(
  "Economics",
  9,
  "Scarcity and choice|Economic systems|Sectors of the Indian economy|Poverty and unemployment|Food security|Human resources|Basic data presentation",
  "Factors of production|Demand and supply|Elasticity|Market structures|Money and inflation|Banking|Public finance|Consumer awareness",
  "Economic concepts|Indian development|Poverty and employment|Economic reform|Sustainability|Data collection|Central tendency|Dispersion|Correlation|Index numbers",
  "Demand and elasticity|Supply and price determination|Production and costs|Revenue and market forms|Income and employment|Money and banking|Public finance|Balance of payments|National income",
);
plan(
  "Psychology",
  11,
  "Fields and methods|Biological bases of behaviour|Sensation and perception|Attention|Learning|Memory|Thinking|Motivation and emotion",
  "Intelligence and aptitude|Personality|Development across the lifespan|Stress and coping|Psychological disorders|Therapies|Social thought and behaviour|Applications of psychology",
);
plan(
  "Sociology",
  11,
  "Sociological imagination|Research methods|Society and culture|Groups and institutions|Socialisation|Social processes|Social change",
  "Indian social structure|Tribal communities|Kinship and marriage|Family|Economic organisation|Political organisation|Religion|Social stratification|Development and social change",
);
plan(
  "Legal Studies",
  11,
  "Law and society|Types and sources of law|Constitutional principles|Courts and legal professions|Reading a judgement",
  "Justice system|Civil and criminal law|Contracts|Human rights|Dispute resolution|Access to justice|Case analysis",
);
const paired = {
  "Computer Applications": [
    "Java objects and classes|Values and types|Expressions|Input|Math library|Decisions|Loops|Nested loops|Tracing programs",
    "Java revision|Methods and overloading|Constructors|Encapsulation|Library classes|Arrays|Searching and sorting|Strings|Program design",
  ],
  "Commercial Studies": [
    "Business activities|Forms of enterprise|Trade|Business communication|Bookkeeping|Banking",
    "Stakeholders|Marketing|Business finance|Cost concepts|Human resources|Consumer protection",
  ],
  "Economic Applications": [
    "Basic economic decisions|Economic systems|Development indicators|Indian sectors|Local market survey",
    "Production resources|Demand and supply graphs|Markets|Banks and credit|Government budgets|Consumer issues",
  ],
  "Commercial Applications": [
    "Organisations|Business functions|Communication skills|Accounts|Field project",
    "Markets and products|Advertising|Sales and distribution|Finance and budgeting|Human resources|Business ethics",
  ],
  "Environmental Science": [
    "Ecosystem structure|Cycles in nature|Population|Resources|Pollution|Local survey",
    "Biodiversity loss|Food and farming|Water and energy|Waste|Environmental policy|Sustainable development",
  ],
  "Environmental Applications": [
    "Mapping habitats|Neighbourhood resources|Water audit|Solid waste survey|Community action",
    "Conservation planning|Urban growth|Energy audit|Sustainable livelihoods|Impact assessment",
  ],
  "Robotics & Artificial Intelligence": [
    "Robot components|Sensors|Actuators|Sequences and control|Data and labels|Responsible AI",
    "Feedback loops|Robot navigation|Data preparation|Classification|Model evaluation|Project documentation",
  ],
  "Technical Drawing Applications": [
    "Drawing instruments|Lettering and scales|Geometric construction|Orthographic views",
    "Projections|Isometric drawings|Section views|Dimensioning|Working drawings",
  ],
  "Mass Media & Communication": [
    "Communication models|Print|Radio|Television|Media literacy",
    "Reporting|Editing|Advertising|Digital media|Media ethics|Production project",
  ],
  Cookery: [
    "Kitchen organisation|Food groups|Measuring ingredients|Cooking methods|Planning snacks",
    "Balanced menus|Food storage|Regional dishes|Costing|Presentation",
  ],
  "Fashion Designing": [
    "Fibres and fabrics|Colour wheel|Sketching|Stitches|Pattern basics",
    "Fabric selection|Seams and finishes|Pattern adaptation|Garment construction|Design portfolio",
  ],
  Yoga: [
    "Origins and principles|Posture awareness|Balance|Breath awareness|Relaxation",
    "Sequences|Alignment|Concentration|Mindfulness|Practice journal",
  ],
  SUPW: [
    "Community mapping|Choosing a local need|Planning materials|Group work|Service diary",
    "Needs assessment|Project timetable|Community service|Evaluation|Reflection report",
  ],
  "Performing Arts": [
    "Performance traditions|Rhythm|Voice and gesture|Rehearsal|Ensemble work",
    "Repertoire|Interpretation|Stagecraft|Performance|Critical reflection",
  ],
  Music: [
    "Pitch and rhythm|Notation|Musical forms|Composers|Repertoire",
    "Melodic analysis|Rhythmic cycles|Improvisation|Performance technique|Listening journal",
  ],
};
for (const [s, rows] of Object.entries(paired))
  plan(s, s === "Music" ? 11 : 9, ...rows);
plan(
  "Home Science",
  9,
  "Family and community|Food groups|Textiles|Home organisation|Hygiene",
  "Home management|Child development|Nutrition|Fabric care|Consumer education",
  "Family resources|Life stages|Food science|Clothing construction|Communication",
  "Human development|Meal planning|Resource management|Textile selection|Community outreach",
);
plan(
  "Art",
  9,
  "Line and shape|Tone|Still life|Nature drawing|Pattern",
  "Observation|Perspective|Composition|Illustration|Design",
  "Object studies|Life drawing|Landscape|Colour relationships|Portfolio",
  "Advanced still life|Figure composition|Imaginative drawing|Applied design|Critical portfolio",
);
const practical = {
  "Arts Education": [
    "Lines and textures|Mixing colours|Paper shapes|Songs and movement",
    "Patterns in nature|Printing and collage|Clay forms|Group storytelling",
    "Perspective|Colour schemes|Craft traditions|Ensemble performance|Portfolio",
  ],
  "Physical Education": [
    "Moving in space|Balance|Throwing and catching|Taking turns",
    "Coordination|Running and jumping|Team games|Fair play|Healthy routines",
    "Fitness components|Athletics|Team tactics|Rules and officiating|Training diary",
  ],
};
const references = [
  "https://cisce.org/wp-content/uploads/2022/10/PrimaryCurriculum.pdf",
  "https://www.cisce.org/wp-content/uploads/2022/10/UpperPrimary.pdf",
];
export function councilBooks(grade, subject) {
  const name = subject.name;
  const source =
    grade <= 5 ? references[0] : grade <= 8 ? references[1] : subject.resource;
  if (name === "Hindi" && grade >= 9) {
    const first = grade === 9;
    const source = first
      ? "https://cisce.org/wp-content/uploads/2026/04/ICSE-2028-Appendix-I-List-of-Prescribed-Textbooks.pdf"
      : "https://www.cisce.org/wp-content/uploads/2025/02/34.-Appendix-I-List-of-Prescribed-Books.pdf";
    const titles = [
      "साहित्य सागर · कहानियाँ",
      "साहित्य सागर · कविताएँ",
      "एकांकी संचय",
      "नया रास्ता",
    ];
    const options = [
      "बात अठन्नी की|काकी|महायज्ञ का पुरस्कार|नेताजी का चश्मा|अपना-अपना भाग्य",
      "साखी|गिरिधर की कुंडलियाँ|स्वर्ग बना सकते हैं|वह जन्मभूमि मेरी|मेघ आए",
      "संस्कार और भावना|बहू की विदा|मातृभूमि का मान",
      "सर्ग 1–13",
    ];
    if (!first) {
      options[0] += "|बड़े घर की बेटी|संदेह|भीड़ में खोया आदमी|भेड़ें और भेड़िए|दो कलाकार";
      options[1] += "|सूर के पद|विनय के पद|भिक्षुक|चलना हमारा काम है|मातृ मंदिर की ओर";
      options[2] += "|सूखी डाली|महाभारत की एक साँझ|दीपदान";
      options[3] += "|सर्ग 14–26";
    }
    return options.map((t, i) => ({
      book: titles[i],
      topics: t.split("|"),
      kind: "ICSE options · " + (first ? "2028" : "2027"),
      source,
    }));
  }
  if (name === "Literature in English" && grade >= 9) {
    const ix = grade === 9;
    const texts = ix
      ? [
          "Act I|Act II",
          "Bonku Babu’s Friend|Oliver Asks for More|The Model Millionaire|The Home-coming|The Boy Who Broke the Bank",
          "The Night Mail|Skimbleshanks: The Railway Cat|I Remember, I Remember|A Doctor’s Journal Entry for August 6, 1945|A Work of Artifice",
        ]
      : [
          "Act III|Act IV|Act V",
          "With the Photographer|The Elevator|The Girl Who Can|The Pedestrian|The Last Lesson",
          "Haunted Houses|The Glove and the Lions|When Great Trees Fall|A Considerable Speck|The Power of Music",
        ];
    return texts.map((t, i) => ({
      book: [
        "Julius Caesar",
        "Treasure Chest · Short stories",
        "Treasure Chest · Poems",
      ][i],
      topics: t.split("|"),
      kind: "ICSE texts · " + (ix ? "2028" : "2027"),
      source: ix
        ? "https://cisce.org/wp-content/uploads/2026/04/ICSE-2028-Appendix-I-List-of-Prescribed-Textbooks.pdf"
        : "https://www.cisce.org/wp-content/uploads/2025/02/34.-Appendix-I-List-of-Prescribed-Books.pdf",
    }));
  }
  const band = grade < 3 ? 0 : grade < 6 ? 1 : 2;
  const topics = sequences[grade][name] || practical[name]?.[band]?.split("|");
  if (topics)
    return [
      {
        book: name + " · Class " + grade,
        topics,
        kind: "Course outline",
        source,
      },
    ];
  // School language options vary, so these are exercises, never prescribed titles.
  const skills = [
    "Sounds and letters|Picture words|Greetings|Reciting a rhyme",
    "Word families|Naming and action words|Simple sentences|Oral retelling",
    "Vocabulary and spelling|Gender and number|Sentence order|Reading a story|Short paragraphs",
    "Word meanings|Pronouns and verbs|Tense|Reading poems|Informal letters",
    "Synonyms and opposites|Grammar in context|Prose comprehension|Poetic images|Description",
    "Script and pronunciation|Sentence patterns|Listening for detail|Prose and verse|Dialogue",
    "Word formation|Tenses and agreement|Close reading|Translation practice|Letter writing",
    "Idioms|Sentence transformations|Comparing texts|Narrative writing|Speaking practice",
    "Reading comprehension|Vocabulary in context|Grammar and syntax|Composition|Correspondence|Prescribed prose|Prescribed poetry",
    "Timed comprehension|Editing sentences|Idiomatic usage|Essay planning|Formal and personal writing|Literary extracts|Oral practice",
  ];
  return [
    {
      book: name + " · Language practice",
      topics: skills[grade - 1].split("|"),
      kind: "Study outline",
      source:
        grade === 9
          ? "https://cisce.org/wp-content/uploads/2026/04/ICSE-2028-Appendix-I-List-of-Prescribed-Textbooks.pdf"
          : grade === 10
            ? "https://www.cisce.org/wp-content/uploads/2025/02/34.-Appendix-I-List-of-Prescribed-Books.pdf"
            : source,
    },
  ];
}
