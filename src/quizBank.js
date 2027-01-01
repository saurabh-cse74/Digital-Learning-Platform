// Chapter numbers follow the combined index, including books with an offset.
const skills = [
  "position shapes count teens sum sum length tens pattern clock product change data",
  "product solid count shapes lines sum length share clock change data",
  "words solid count product shapes place share share count product capacity sum clock change",
  "solid solid pattern place share length product capacity share data symmetry clock product data",
  "sum fraction angles share length capacity shapes capacity product symmetry area clock share map data",
  "pattern angles multiple data gcd area fraction construct symmetry integer",
  "place expression decimal linear angles multiple triangle fraction construct integer gcd decimal coordinate angles linear",
  "square power integer quadrilateral multiple expand ratio fraction pythagoras inverse angles median square trapezium",
  "coordinate zero square expand integer area chance pattern logic median multiple parallelogram linear surface",
  "real zero simultaneous quadratic pattern similar coordinate trig height tangent disk volume median chance",
];
const science = [
  [/acids, bases/i, "acidity"],
  [/carbon and/i, "carbon"],
  [/human eye/i, "eye"],
  [/our environment/i, "foodchain"],
  [/^metals/i, "metals"],
  [/^life processes$/i, "pulse"],
  [/control and coordination/i, "reflex"],
  [/organisms reproduce/i, "fission"],
  [/electricity/i, "current"],
  [/motion/i, "speed"],
  [/measurement of length/i, "length"],
  [/work, energy/i, "work"],
  [/forces/i, "force"],
  [/pressure/i, "pressure"],
  [/sound waves/i, "wave"],
  [/inside the atom|atomic foundations/i, "atom"],
  [/temperature/i, "temp"],
  [/heredity/i, "genes"],
  [/light.*reflection|light.*mirrors/i, "mirror"],
  [/solutes/i, "solution"],
  [/chemical reactions/i, "reaction"],
];
function kind(grade, x) {
  if (x.subject === "Mathematics")
    return skills[grade - 1].split(" ")[x.number - 1];
  if (x.subject === "Science")
    return science.find(([r]) => r.test(x.title))?.[1];
}
export function shuffle(items) {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
function problem(skill, i, g) {
  const n = i + 2,
    a = 2 + (i % 10),
    b = 2 + Math.floor(i / 10),
    k = a * b;
  const object = ["beads", "shells", "pencils", "marbles", "buttons"][b - 2];
  let q, value, why;
  const make = (question, v, reason) => {
    q = question;
    value = v;
    why = reason;
  };
  switch (skill) {
    case "acidity": {
      if (b === 2)
        make(
          "A solution has pH " +
            (a % 6) +
            ". After dilution its pH rises by " +
            n +
            " tenths. What is the new pH?",
          Number(((a % 6) + n / 10).toFixed(1)),
          "Divide the rise in tenths by 10 and add it to the starting pH.",
        );
      else if (b === 3)
        make(
          "A solution starts at pH " +
            (8 + (a - 2) / 2) +
            ". How many pH units above neutral is that at 25°C?",
          1 + (a - 2) / 2,
          "Neutral pH is 7 at 25°C. Subtract 7.",
        );
      else if (b === 4)
        make(
          "A sample has pH " + a / 2 + ". How many pH units below 7 is it?",
          7 - a / 2,
          "Subtract the measured pH from 7.",
        );
      else
        make(
          "HCl and NaOH neutralise in a 1 to 1 mole ratio. How many mmol of NaOH exactly neutralise " +
            n +
            " mmol HCl?",
          n,
          "HCl + NaOH → NaCl + H₂O. The coefficients are equal.",
        );
      break;
    }
    case "carbon": {
      const extra = b === 2 ? 2 : b === 3 ? 0 : -2;
      const family =
        b === 2
          ? "alkane"
          : b === 3
            ? "alkene with one double bond"
            : "alkyne with one triple bond";
      if (b < 5)
        make(
          "An open-chain " +
            family +
            " has " +
            a +
            " carbon atoms. How many hydrogen atoms are present?",
          2 * a + extra,
          "Use the formula " +
            (extra === 2 ? "CₙH₂ₙ₊₂" : extra === 0 ? "CₙH₂ₙ" : "CₙH₂ₙ₋₂") +
            ".",
        );
      else
        make(
          "How many carbon atoms are in " +
            a +
            " molecules of C" +
            b +
            "H" +
            (2 * b + 2) +
            "?",
          a * b,
          "Multiply the carbon subscript by the molecule count.",
        );
      break;
    }
    case "eye":
      make(
        "A correcting lens has a focal length of " +
          (i % 2 ? "−" : "+") +
          n +
          " cm. Find its power in dioptres to two decimal places.",
        Number(((i % 2 ? -100 : 100) / n).toFixed(2)),
        "Convert centimetres to metres, then take the signed reciprocal.",
      );
      break;
    case "foodchain":
      make(
        "In a model food chain, 10% of energy transfers to the next level. If producers store " +
          n * 100 +
          " J, how many joules reach " +
          (i % 2 ? "primary" : "secondary") +
          " consumers?",
        i % 2 ? n * 10 : n,
        "Multiply by 0.1 for each step from producers to consumers.",
      );
      break;
    case "metals":
      make(
        "Magnesium forms Mg²⁺ by losing two electrons per atom. How many electrons do " +
          n +
          " atoms lose?",
        2 * n,
        "Multiply the atom count by the charge magnitude, 2.",
      );
      break;
    case "pulse":
      make(
        "A heart beats " +
          (n + 20) +
          " times in 30 seconds. At that steady rate, how many beats per minute?",
        2 * (n + 20),
        "One minute has two 30-second intervals.",
      );
      break;
    case "reflex":
      make(
        "A nerve signal travels " +
          k +
          " cm at " +
          a +
          " cm per millisecond. How many milliseconds does the journey take?",
        b,
        "Travel time equals distance divided by speed.",
      );
      break;
    case "fission":
      make(
        "Starting with " +
          a +
          " single cells, each divides into two every round. How many cells after " +
          b +
          " complete rounds with no losses?",
        a * 2 ** b,
        "Binary fission doubles the population in each round. Multiply by 2 raised to the number of rounds.",
      );
      break;
    case "tens":
      make(
        "I have " +
          (2 + Math.floor(i / 9)) +
          " tens and " +
          ((i % 9) + 1) +
          " ones. What number is that?",
        (2 + Math.floor(i / 9)) * 10 + (i % 9) + 1,
        "Each ten is worth 10. Add the ones.",
      );
      break;
    case "teens":
      make(
        "There are ten " +
          object +
          " and " +
          (a - 2) +
          " more. How many " +
          object +
          " altogether?",
        10 + a - 2,
        "Start at ten and count on " + (a - 2) + " steps.",
      );
      break;
    case "real": {
      if (b === 2)
        make(
          "Find the HCF of " + 3 * a + " and " + 5 * a + ".",
          a,
          "The numbers are 3 and 5 times " +
            a +
            ". Since 3 and 5 are coprime, their common factor is " +
            a +
            ".",
        );
      if (b === 3)
        make(
          "Two bells ring every " +
            2 * a +
            " and " +
            3 * a +
            " minutes. If they ring together now, how many minutes until they next coincide?",
          6 * a,
          "Find the LCM. The two intervals share a factor of " +
            a +
            ", so multiply it by 2 × 3.",
        );
      if (b === 4)
        make(
          "What is the exponent of 2 in the prime factorisation of " +
            3 * 2 ** a +
            "?",
          a,
          "Divide out 3. The remaining factor is 2 raised to " + a + ".",
        );
      if (b === 5)
        make(
          "What is the least positive integer that must multiply " +
            2 * a * a +
            " to give a perfect square?",
          2,
          "The number is 2 × " +
            a +
            "². One more factor of 2 makes all prime exponents even.",
        );
      if (b === 6)
        make(
          "What is the least number of decimal places needed to write 1/" +
            2 ** a +
            " exactly?",
          a,
          "Multiply numerator and denominator by 5^" +
            a +
            " to get a denominator of 10^" +
            a +
            ".",
        );
      break;
    }
    case "position": {
      const pair = [
        ["above", "below"],
        ["below", "above"],
        ["left of", "right of"],
        ["right of", "left of"],
        ["in front of", "behind"],
      ][i % 5];
      const toy = [
        "cat",
        "dog",
        "ball",
        "kite",
        "car",
        "doll",
        "drum",
        "duck",
        "rabbit",
        "train",
      ][i % 10];
      const ref = ["box", "chair", "table", "basket", "book"][b - 2];
      return {
        q:
          "The " +
          toy +
          " is " +
          pair[0] +
          " the " +
          ref +
          ". Where is the " +
          ref +
          " compared with the " +
          toy +
          "?",
        answer: pair[1],
        options: shuffle([pair[1], pair[0], "inside", "on"]),
        why:
          "Swap the objects and use the opposite direction. The " +
          ref +
          " is " +
          pair[1] +
          " the " +
          toy +
          ".",
      };
    }
    case "shapes":
    case "solid":
    case "symmetry":
    case "lines": {
      const group = {
        shapes: [
          ["triangle", 3],
          ["square", 4],
          ["rectangle", 4],
          ["pentagon", 5],
          ["hexagon", 6],
        ],
        solid: [
          ["cube", 6],
          ["cuboid", 6],
          ["triangular prism", 5],
          ["square pyramid", 5],
          ["tetrahedron", 4],
        ],
        symmetry: [
          ["square", 4],
          ["non-square rectangle", 2],
          ["equilateral triangle", 3],
          ["regular pentagon", 5],
          ["regular hexagon", 6],
        ],
        lines: [
          ["=", 2],
          ["L", 2],
          ["T", 2],
          ["Z", 3],
          ["X", 2],
        ],
      }[skill];
      const [shape, c] = group[b - 2],
        unit =
          {
            solid: "flat faces",
            symmetry: "lines of symmetry",
            lines: "straight strokes",
          }[skill] || "sides";
      make(
        "One " +
          shape +
          " has " +
          c +
          " " +
          unit +
          ". How many " +
          unit +
          " are there in " +
          a +
          " separate copies?",
        a * c,
        a + " groups of " + c + " give " + a * c + ".",
      );
      break;
    }
    case "words": {
      const w = ["RANI", "OM", "ANITA", "RAM", "KAVITA"][b - 2];
      make(
        "Write " + w + " " + a + " times. How many letters will you write?",
        w.length * a,
        w + " has " + w.length + " letters. Multiply by " + a + ".",
      );
      break;
    }
    case "count": {
      const v = g === 1 && n < 52 ? 1 + (i % 9) : n;
      const t = ["apples", "mangoes", "pears", "oranges", "plums", "bananas"][
        Math.floor(i / 9)
      ];
      make(
        "Count the " + t + ". " + "● ".repeat(v).trim(),
        v,
        "Count each dot once. There are " + v + " " + t + ".",
      );
      break;
    }
    case "sum": {
      const u = g === 1 ? (a % 6) + 1 : a + 10 * b;
      const v = g === 1 ? Math.floor(i / 6) : n;
      make(
        "You have " +
          u +
          " " +
          object +
          " and receive " +
          v +
          " more. How many now?",
        u + v,
        u + " + " + v + " = " + (u + v),
      );
      break;
    }
    case "length":
      make(
        "A ribbon is " +
          (n + b) +
          " cm long. Cut off " +
          b +
          " cm. How many cm remain?",
        n,
        "Subtract the cut length. " + (n + b) + " − " + b + " = " + n,
      );
      break;
    case "pattern":
      make(
        "Keep adding the same number. What follows " +
          [n, n + b, n + 2 * b].join(", ") +
          "?",
        n + 3 * b,
        "Add " + b + " to " + (n + 2 * b) + ".",
      );
      break;
    case "clock":
      make(
        "It is " +
          a +
          " o’clock. What hour will the clock show " +
          b +
          " hours later?",
        ((a + b - 1) % 12) + 1,
        "Count forward " + b + " hours, going from 12 back to 1.",
      );
      break;
    case "product":
      make(
        a +
          " bags each contain " +
          b +
          " " +
          object +
          ". How many " +
          object +
          " altogether?",
        k,
        a + " × " + b + " = " + k,
      );
      break;
    case "change":
      make(
        "You pay ₹" +
          (n + b) +
          " for a toy costing ₹" +
          b +
          ". How many rupees do you get back?",
        n,
        "Change = " + (n + b) + " − " + b,
      );
      break;
    case "data":
      make(
        "A tally shows " +
          (a + b) +
          " votes for red and " +
          b +
          " for blue. How many more chose red?",
        a,
        "Compare the tallies by subtracting " + b + " from " + (a + b) + ".",
      );
      break;
    case "share":
      make(
        "Share " +
          k +
          " " +
          object +
          " equally among " +
          b +
          " children. How many per child?",
        a,
        k + " ÷ " + b + " = " + a,
      );
      break;
    case "place": {
      let m = g >= 4 ? 1000 : 100;
      make(
        "In " +
          (m * n + a) +
          ", what is the value of the digit in the " +
          (m === 100 ? "hundreds" : "thousands") +
          " place?",
        (n % 10) * m,
        "The digit is " + (n % 10) + ". Multiply it by " + m + ".",
      );
      break;
    }
    case "capacity":
      make(
        "How many " +
          ((1000 / b) | 0) +
          " mL cups can be filled completely from " +
          a +
          " L?",
        Math.floor((a * 1000) / Math.floor(1000 / b)),
        "Divide " +
          a * 1000 +
          " mL by " +
          Math.floor(1000 / b) +
          " and count whole cups.",
      );
      break;
    case "area":
      make(
        "Find the area in cm² of a " + a + " cm by " + b + " cm rectangle.",
        k,
        "Area = length × width = " + k + " cm².",
      );
      break;
    case "map":
      make(
        "On a map 1 cm stands for " +
          b +
          " km. What distance in km does " +
          a +
          " cm represent?",
        k,
        "Multiply the map length by " + b + ".",
      );
      break;
    case "fraction":
      make(
        "What is " + (b - 1) + "/" + b + " of " + k + "?",
        k - a,
        "Divide by " +
          b +
          " to get " +
          a +
          ", then multiply by " +
          (b - 1) +
          ".",
      );
      break;
    case "angles":
      make(
        "Two adjacent angles form a straight line. One is " +
          (n + 20) +
          "°. Find the other in degrees.",
        160 - n,
        "A straight angle measures 180°. Subtract " + (n + 20) + "°.",
      );
      break;
    case "triangle":
      make(
        "Two angles in a triangle are " +
          (n + 20) +
          "° and fifty degrees. Find the third in degrees.",
        110 - n,
        "Subtract both angles from 180°.",
      );
      break;
    case "multiple":
      make(
        "What remainder do you get when dividing " + n * 7 + " by " + b + "?",
        (n * 7) % b,
        "Subtract the largest multiple of " +
          b +
          " no greater than " +
          n * 7 +
          ".",
      );
      break;
    case "gcd":
      make(
        "Find the highest common factor of " + 2 * n + " and " + 3 * n + ".",
        n,
        "These numbers are 2 × " +
          n +
          " and 3 × " +
          n +
          ". The factors 2 and 3 are coprime.",
      );
      break;
    case "construct":
      make(
        "What compass opening in mm draws a circle of diameter " +
          2 * n +
          " mm?",
        n,
        "Use the radius, half of the diameter.",
      );
      break;
    case "integer":
      make(
        "Start at −" +
          n +
          " on a number line and move " +
          a +
          " steps right. Where do you land?",
        a - n,
        "Moving right adds " + a + " to −" + n + ".",
      );
      break;
    case "expression":
      make(
        "Evaluate " + n + " + " + a + " × " + b + ".",
        n + k,
        "Multiply before adding. The product is " + k + ".",
      );
      break;
    case "decimal":
      make(
        "How many hundredths are in " + (n / 100).toFixed(2) + "?",
        n,
        "Multiply the decimal by 100.",
      );
      break;
    case "linear":
    case "zero":
      make(
        skill === "zero"
          ? "Find the zero of p(x) = " + b + "x − " + k + "."
          : "Solve for x if " + b + "x + 3 = " + (k + 3) + ".",
        a,
        "Isolate " + b + "x = " + k + " and divide by " + b + ".",
      );
      break;
    case "coordinate":
      make(
        "Find the horizontal distance between (" +
          a +
          ", " +
          b +
          ") and (" +
          (n + a) +
          ", " +
          b +
          ").",
        n,
        "The y-coordinates match. Subtract the smaller x-coordinate.",
      );
      break;
    case "square":
      make(
        "Find the positive square root of " + n * n + ".",
        n,
        n + " × " + n + " = " + n * n,
      );
      break;
    case "power":
      make(
        "Write 2^" +
          a +
          " × 2^" +
          b +
          " as one power of 2. What is the exponent?",
        a + b,
        "When multiplying powers with the same base, add the exponents.",
      );
      break;
    case "quadrilateral":
      make(
        "A quadrilateral has angles 90°, 95° and " +
          (60 + n) +
          "°. Find the fourth in degrees.",
        115 - n,
        "Subtract the three known angles from 360°.",
      );
      break;
    case "expand":
      make(
        "What is the coefficient of x in (x + " + a + ")(x + " + b + ")?",
        a + b,
        "The terms in x are " + a + "x and " + b + "x.",
      );
      break;
    case "ratio":
      make(
        "If " +
          a +
          " pens cost ₹" +
          k +
          ", how much do " +
          n +
          " pens cost at the same rate?",
        n * b,
        "One pen costs ₹" + b + ". Multiply by " + n + ".",
      );
      break;
    case "inverse":
      make(
        a +
          " equally fast workers finish a job in " +
          b +
          " days. How many days for one worker?",
        k,
        "The total work is " + k + " worker-days.",
      );
      break;
    case "pythagoras":
      make(
        "A right triangle has legs " +
          3 * n +
          " and " +
          4 * n +
          ". Find its hypotenuse.",
        5 * n,
        "Use the 3–4–5 right triangle scaled by " + n + ".",
      );
      break;
    case "median":
      make(
        "Find the median of " +
          [n + 4, n - 1, n, n + 1, n - 2].join(", ") +
          ".",
        n,
        "Sort the five values. The third is " + n + ".",
      );
      break;
    case "trapezium":
      make(
        "A trapezium has parallel sides " +
          a +
          " and " +
          (a + 2) +
          " and height " +
          b +
          ". Find its area.",
        (a + 1) * b,
        "Multiply the mean of the parallel sides by the height.",
      );
      break;
    case "chance":
      make(
        "Draw one counter at random from " +
          n +
          " red and " +
          (100 - n) +
          " blue counters. What percentage chance is red?",
        n,
        "There are " + n + " favourable outcomes out of 100.",
      );
      break;
    case "logic":
      make(
        "A claim says every multiple of " +
          n +
          " is a multiple of " +
          (n + 1) +
          ". What is the smallest positive counterexample?",
        n,
        "The first positive multiple is " +
          n +
          ", smaller than " +
          (n + 1) +
          ".",
      );
      break;
    case "parallelogram":
      make(
        "One angle of a parallelogram is " +
          (n + 50) +
          "°. Find an adjacent angle in degrees.",
        130 - n,
        "Adjacent angles add up to 180°.",
      );
      break;
    case "surface":
      make(
        "Find the surface area of a cube with edge " + n + ".",
        6 * n * n,
        "Six square faces give 6 × " + n + "².",
      );
      break;
    case "simultaneous":
      make(
        "If x + y = " + (n + b) + " and x − y = " + (n - b) + ", find x.",
        n,
        "Add the equations to obtain 2x = " + 2 * n + ".",
      );
      break;
    case "quadratic":
      if (b === 2) {
        make(
          "Find the discriminant of x² + " + a + "x + 1 = 0.",
          a * a - 4,
          "Use b² − 4ac, with leading and constant coefficients both 1.",
        );
        break;
      }
      if (b === 3) {
        make(
          "Find the repeated root of x² − " + 2 * a + "x + " + a * a + " = 0.",
          a,
          "This is a perfect square, (x − " + a + ")².",
        );
        break;
      }
      if (b === 4) {
        make(
          "A rectangle has area " +
            a * (a + 1) +
            " cm². Its length is 1 cm more than its width. Find its width in cm.",
          a,
          "Solve w(w+1) = " +
            a * (a + 1) +
            ". Only the positive root is a length.",
        );
        break;
      }
      if (b === 5) {
        make(
          "What is the positive solution of 3x² = " + 3 * a * a + "?",
          a,
          "Divide by three and take the positive square root.",
        );
        break;
      }
      make(
        "Find the larger root of x² − " + (n + 1) + "x + " + n + " = 0.",
        n,
        "Factor as (x − 1)(x − " + n + ").",
      );
      break;
    case "similar":
      make(
        "Similar triangles have side ratio 1 to " +
          n +
          ". How many times larger is the larger area?",
        n * n,
        "Square the scale factor " + n + ".",
      );
      break;
    case "trig":
      make(
        "In a right triangle, the side opposite θ is " +
          3 * n +
          " and the adjacent leg is " +
          4 * n +
          ". Find " +
          5 * n +
          " sin θ.",
        3 * n,
        "The hypotenuse is " + 5 * n + ", so sin θ = 3/5.",
      );
      break;
    case "height":
      make(
        "A vertical pole casts a " +
          n +
          " m shadow on level ground at 45° solar elevation. Find its height in m.",
        n,
        "Height = shadow length × tan 45°, and tan 45° = 1.",
      );
      break;
    case "tangent":
      make(
        "Two tangents from P touch a circle at A and B. PA = " +
          n +
          " cm. Find PB in cm.",
        n,
        "Tangents from the same exterior point have equal length.",
      );
      break;
    case "disk":
      make(
        "A circle has radius " + n + ". Its area is kπ. Find k.",
        n * n,
        "Area = πr².",
      );
      break;
    case "volume":
      make(
        "A cylinder has radius " +
          a +
          " and height " +
          b +
          ". Its volume is kπ. Find k.",
        a * a * b,
        "Volume = πr²h.",
      );
      break;
    case "current":
      if (b === 2) {
        make(
          "A resistor carries " +
            a +
            " A at " +
            a * a +
            " V. What is its resistance in ohms?",
          a,
          "Use R = V/I.",
        );
        break;
      }
      if (b === 3) {
        make(
          "Find the total resistance of " +
            a +
            " identical 3 Ω resistors in series, in ohms.",
          3 * a,
          "Series resistances add.",
        );
        break;
      }
      if (b === 4) {
        make(
          "A lamp draws " + a + " A at 4 V. Find its power in watts.",
          4 * a,
          "Electrical power = voltage × current.",
        );
        break;
      }
      if (b === 5) {
        make(
          "A steady " +
            a +
            " W lamp runs for 5 seconds. How many joules does it use?",
          5 * a,
          "Energy = power × time.",
        );
        break;
      }
      make(
        "A steady " +
          a +
          " A current flows for " +
          b +
          " seconds. How much charge passes in coulombs?",
        k,
        "Charge = current × time.",
      );
      break;
    case "speed":
      make(
        "A cart covers " + k + " m in " + b + " s. Find average speed in m/s.",
        a,
        "Divide distance by time.",
      );
      break;
    case "work":
      make(
        "A constant force of " +
          a +
          " N moves a block " +
          b +
          " m in the force direction. Find work in joules.",
        k,
        "Work = force × distance in the same direction.",
      );
      break;
    case "force":
      make(
        "A " +
          a +
          " kg cart accelerates at " +
          b +
          " m/s². Find net force in N.",
        k,
        "Newton’s second law gives F = ma.",
      );
      break;
    case "pressure":
      make(
        "A normal force of " +
          k +
          " N acts uniformly over " +
          b +
          " m². Find pressure in Pa.",
        a,
        "Divide force by area.",
      );
      break;
    case "wave":
      make(
        "A sound wave travels at 330 m/s with frequency " +
          n +
          " Hz. Find its wavelength in metres to two decimals.",
        Number((330 / n).toFixed(2)),
        "Wavelength = wave speed ÷ frequency.",
      );
      break;
    case "atom":
      make(
        "A neutral atom has " +
          n +
          " protons. How many electrons does it have?",
        n,
        "Equal positive and negative charges make an atom neutral.",
      );
      break;
    case "temp":
      make(
        "A thermometer rises from " +
          a +
          "°C to " +
          (a + b) +
          "°C. What is the increase in °C?",
        b,
        "Subtract the initial reading from the final reading.",
      );
      break;
    case "genes":
      make(
        "A cross Aa × aa gives each offspring a 50% chance of Aa. How many Aa offspring are expected among " +
          2 * n +
          "?",
        n,
        "Multiply the total by 1/2. The actual count can vary.",
      );
      break;
    case "mirror":
      make(
        "Light strikes a plane mirror at " +
          n +
          "° to the normal. What is the angle of reflection in degrees?",
        n,
        "The angles measured from the normal are equal.",
      );
      break;
    case "solution":
      make(
        "Dissolve " +
          a +
          " g of salt in " +
          n * 10 +
          " g of water without loss. Find the solution mass in grams.",
        a + n * 10,
        "Add the solute and solvent masses.",
      );
      break;
    case "reaction":
      make(
        "For 2H₂ + O₂ → 2H₂O, how many H₂ molecules react completely with " +
          n +
          " O₂ molecules?",
        2 * n,
        "The balanced equation gives a 2 to 1 ratio.",
      );
      break;
    default:
      throw Error("Unsupported skill");
  }
  const opts = [value];
  for (const offset of shuffle([-1, 1, 2, -2, 3, 4, 5])) {
    const v = Number((value + offset).toFixed(2));
    if (value < 0 || v >= 0) opts.push(v);
    if (opts.length === 4) break;
  }
  return { q, answer: String(value), options: shuffle(opts.map(String)), why };
}
// Reading strategies for chapters without a verified factual answer key.
const prompts =
  `What is the main idea?|Say it in one sentence and point to a supporting line or picture.
Which word would you teach first?|Give its meaning here and use it in a new sentence.
What do you notice at the beginning?|Identify a detail from the first section and say what it introduces.
What changes by the end?|Compare an early and a late detail.
Which two ideas go together?|Name both and explain the link using an example.
Which example best explains the title?|Give a specific example and connect it to the title.
What could a reader misunderstand?|State the confusion and correct it using the text.
How would you draw the main idea?|Label two features and explain what each stands for.
What question does the opening raise?|Give a question and show where you found an answer.
What can you tell from a picture or description?|Separate something you can see or read from something you guessed.
How could you act out one part?|Describe an action and the part it represents.
Which detail would you keep in a very short summary?|Explain why the main idea would be less clear without it.
What is an example from your home or school?|Name a real situation and a matching chapter detail.
What happened or was explained first, next and last?|Check all three against the order in the text.
Which part surprised you?|State what you expected and the detail that changed your mind.
What is a fact you can check?|Give the fact and show how to verify it.
Which two things in the chapter are different?|Compare them using one common feature.
What is one thing you can describe without naming it?|Give two accurate clues and then name it.
Can you make a true or false question?|Give the answer and correct any false statement.
What could be another title?|Give a title and two reasons it fits.
Which word can you explain with a gesture or sketch?|Name the word and explain how your gesture or sketch shows its meaning.
What would you ask the author or teacher?|Ask about one specific detail that needs more explanation.
How would you explain the chapter to a younger child?|Use simple words and keep one accurate example.
What important detail is easy to miss?|Locate it and explain what it adds.
How would you sort four words from the chapter?|Make two groups with meaningful labels and check each word fits.
What would you add to a classroom poster?|Include a heading, a clear picture and a correct caption.
What example would not fit the main idea?|Name the feature that rules it out.
Which sentence could be easier to read?|Retell it in your own words without changing its meaning.
What could you learn by comparing this with another chapter?|Name the other chapter and one similarity or difference.
What is one cause and its effect, here or in a related example?|Explain how the cause leads to the effect.
Can you create a short riddle about the topic?|Give clues that lead to one answer and check them against the chapter.
What belongs in a glossary for this chapter?|Define two terms in the way they are used here.
What could you use to make a simple model?|Match at least two parts of the model to the topic.
What would change if one important detail were different?|Name the detail and explain a likely consequence.
Which part would you read twice?|Explain a difficulty and how a second reading helps.
What would a good quiz question about the ending be?|Ask a precise question and supply the answer from the final section.
Which sentence or picture supports your main point?|Identify the evidence and explain why it fits.
What does the chapter remind you of?|Describe one memory and the exact link to the topic.
What are three things you remember without looking?|Check each against the book and correct any mistakes.
What is one opinion about this topic?|Explain why it is a judgement rather than a fact.
How would you finish the sentence “I learned that…”?|Use an accurate idea that goes beyond repeating the title.
What is an important number, name or label?|Give the detail and explain what it tells you.
How would you explain one idea with an everyday object?|Name the object and a feature it shares with the idea.
What can you predict from the title alone?|Compare the prediction with what the chapter actually says.
Which detail could you leave out of a summary?|Name it and explain why the main point still works without it.
How would you make a matching game?|Give two correct pairs and explain the connection in each.
What is a useful way to remember a hard word?|Name the word, its meaning and a memory clue.
What would you say to a classmate who missed this lesson?|Include the main point and a concrete example.
Which question still needs more information?|Identify what is missing and where you could check it.
How would you test what someone remembers tomorrow?|Give one recall question and a correct answer from the chapter.`.split(
    "\n",
  );
// Pair two tasks for MSQs. Each labelled choice must match its own task.
export function mixedQuestions(cards) {
  return cards.map((card, i) => {
    if (i % 5 < 3)
      return {
        ...card,
        options: shuffle(card.options),
        answers: [card.answer],
      };
    const pair = [card, cards[(i + 17) % cards.length]];
    const tasks = pair.map((x, j) => j + 1 + ". " + x.q);
    const answers = pair.map((x, j) => j + 1 + " → " + x.answer);
    const distractors = pair.map(
      (x, j) => j + 1 + " → " + x.options.find((opt) => opt !== x.answer),
    );
    return {
      strategy: card.strategy,
      q: tasks.join("\n"),
      options: shuffle([...answers, ...distractors]),
      answers,
      why: pair.map((x, j) => j + 1 + ". " + x.why).join("\n"),
    };
  });
}
export function bank(grade, x) {
  const skill = kind(grade, x);
  if (skill)
    return mixedQuestions(
      Array.from({ length: 50 }, (_, i) => problem(skill, i, grade)),
    );
  const tasks = prompts.map((line) => line.split("|"));
  return mixedQuestions(
    tasks.map(([task, answer], i) => ({
      strategy: true,
      q: task,
      answer,
      options: [0, 11, 23, 37].map((n) => tasks[(i + n) % tasks.length][1]),
      why: answer,
    })),
  );
}
export function isCorrect(item, picks) {
  return (
    picks.length === item.answers.length &&
    item.answers.every((v) => picks.includes(v))
  );
}
