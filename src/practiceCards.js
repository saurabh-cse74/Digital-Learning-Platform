// Original practice prompts and solutions in NCERT chapter order.
const maths = [
  `A ball is inside a box. Where is the box relative to the ball?|It surrounds the ball.
Which rolls in every direction, a ball or a book?|A ball has a curved surface.
Count three red beads and two blue beads.|Five. Count on from three to four and five.
How many more than ten is fourteen?|Four. 10 + 4 = 14.
Take two away from seven.|Five. Count back twice.
You pick 12 peas and then 5 more. How many?|17. Add five ones to twelve.
Which is longer, a pencil or the same pencil placed end to end twice?|Two pencil lengths are longer than one.
What comes just before 50?|49. Add one to check.
Continue red, blue, red, blue.|Red comes next because the pair repeats.
Does breakfast usually come before or after lunch?|Before lunch.
How many wheels on three bicycles?|2 + 2 + 2 = 6.
You spend ₹3 from ₹10. What remains?|₹7 because 3 + 7 = 10.
There are four toy cars and two dolls. Which group is larger?|Cars. Four is greater than two.`,
  `Count three groups of five shells.|5 + 5 + 5 = 15.
What solid has six identical square faces?|A cube. Each corner joins three faces.
Write 86 as tens and ones.|8 tens and 6 ones.
Which shape has three straight sides?|A triangle.
What direction is a line across a level tabletop from left to right?|Horizontal.
A chain has 24 flowers. Remove 9.|15. Take away 10 then add one back.
A ribbon is 8 hand spans long. Another is 5. Find the difference.|Three hand spans, using the same hand.
Share 18 fruits among 3 children equally.|6 each. Three sixes make eighteen.
What day comes two days after Monday?|Wednesday.
What change do you get from ₹50 for a ₹32 toy?|₹18. Add 18 to 32 to check.
Six children chose milk and nine chose juice. How many more chose juice?|9 − 6 = 3.`,
  `How many letters are in RANI and AMAN?|Four in each. Both names are the same length.
Which solid has two flat circular ends?|A cylinder.
What is 9 more than 191?|200, or two hundreds.
How many seats are in 4 rows of 6?|24 because 4 × 6 = 24.
Can three equal sticks form a closed shape?|Yes, an equilateral triangle.
Write 374 in expanded form.|300 + 70 + 4.
How many bracelets can you make with 30 beads and 5 beads per bracelet?|30 ÷ 5 = 6.
Split three rotis equally between six children.|Each child gets half a roti.
What is the number just before 600?|599.
How many plates for five groups of seven children?|5 × 7 = 35.
How many 250 mL cups fill a litre?|Four. 4 × 250 = 1,000 mL.
Subtract 148 from 300.|152. Check that 148 + 152 = 300.
A bus leaves at 2:15 and arrives at 3:00. How long was the ride?|45 minutes.
Five tickets cost ₹8 each. Find the total.|₹40.`,
  `How many edges does a cube have?|12. Count four on each end and four joining them.
What is the top view of an upright cylindrical tin?|A circle.
What follows 3, 6, 12, 24 if the rule is to double?|48.
What is the value of 6 in 6,409?|6,000.
Share 5 litres equally among 10 people.|Half a litre each.
Write 2 m 35 cm in centimetres.|235 cm.
A team cleans 14 streets a day for 5 days. How many different streets if none repeats?|70 streets.
How many grams are in 2 kg 50 g?|2,050 g.
Pack 72 cards in sets of 8.|9 sets.
A reserve recorded 56 deer and 29 elephants. How many more deer?|27.
How many lines of symmetry does a non-square rectangle have?|Two through the midpoints of opposite sides.
Find the time 80 minutes after 9:40.|11:00.
Three buses hold 46 passengers each. Find their total capacity.|138 passengers.
A graph uses one block for five people. What do seven blocks show?|35 people.`,
  `A train travels 245 km and then 178 km. Find the total.|423 km.
Find three quarters of 28.|28 ÷ 4 × 3 = 21.
How many degrees are in three quarter-turns?|3 × 90° = 270°.
A trip of 840 km takes four equal stages. How long is each?|210 km.
Change 3.6 km to metres.|3,600 m.
Divide 12 L of milk into 500 mL packs.|12,000 ÷ 500 = 24 packs.
How many triangles can join along one diagonal of a square to make that square?|Two congruent triangles.
How many 200 g packets make 3 kg?|3,000 ÷ 200 = 15.
How many trees are in 12 rows of 15?|180 trees.
What is the smallest rotation that leaves a plain square unchanged?|90° for a positive turn.
Find the area of a quilt 9 tiles long and 7 wide.|63 square tiles.
Write 3 minutes 25 seconds in seconds.|180 + 25 = 205 seconds.
How many 75 cm jumps cover 3 m?|300 ÷ 75 = 4.
A map uses 1 cm for 4 km. What does 6 cm represent?|24 km.
A pictograph has 4½ symbols, each worth 10. How many items?|45.`,
  `Find the next square after 1, 4, 9, 16.|25 is 5 × 5.
What angle completes 62° to a right angle?|90° − 62° = 28°.
Reverse 42 and subtract the smaller number from the larger.|42 − 24 = 18.
What is the mode of 3, 7, 7, 9?|7 occurs twice.
Factor 84 into primes.|2² × 3 × 7.
Find the perimeter and area of a 7 cm by 4 cm rectangle.|22 cm and 28 cm².
Add 1/3 and 1/4.|4/12 + 3/12 = 7/12.
Which tool draws all points 4 cm from a centre?|A compass opened to 4 cm draws the circle.
How many lines of symmetry does an equilateral triangle have?|Three, one through each vertex and the opposite midpoint.
Move eight steps right from −5.|3, since −5 + 8 = 3.`,
  `Write 3 million in lakhs.|30 lakh because a lakh is 100,000.
Evaluate 6 + 4 × 3.|18. Multiply before adding.
Which is greater, 0.8 or 0.75?|0.80 exceeds 0.75 by 0.05.
Find 3n + 2 for n = 5.|17.
Two lines meet at 65°. Find the adjacent angle on a straight line.|115° because their sum is 180°.
Is 234 divisible by 3?|Yes. Its digit sum is 9.
Two triangle angles are 48° and 67°. Find the third.|180° − 115° = 65°.
Find 3/5 of 10/9.|Cancel common factors to get 2/3.
Do sides of lengths 3, 4 and 5 fix a triangle up to congruence?|Yes, by the side-side-side test.
Compute −8 − (−3).|−8 + 3 = −5.
Find the least positive common multiple of 12 and 18.|36.
Calculate 1.2 × 0.3.|0.36. Multiply 12 by 3 and restore two decimal places.
How far right and up from the origin is (3, 2)?|Three units right and two up.
Why can regular hexagons tile a floor?|Three 120° angles meet to form 360°.
Solve 4x − 5 = 15.|Add 5 then divide by 4 to get x = 5.`,
  `What positive integer is both 8 squared and 4 cubed?|64.
Simplify 2³ × 2⁵.|2⁸ = 256.
Name a rational number between −1 and 0.|−1/2 is one example.
Find the missing angle of a quadrilateral with angles 85°, 90°, 100°.|360° − 275° = 85°.
Why is the sum of two odd integers even?|Write them as 2a + 1 and 2b + 1. Their sum is 2(a + b + 1).
Expand (x + 2)(x + 3).|x² + 5x + 6 by distribution.
Five pens cost ₹60. Find the cost of eight at the same rate.|₹12 × 8 = ₹96.
Write 37.5% as a fraction.|375/1000 = 3/8.
Find a right triangle’s hypotenuse if the legs are 6 and 8.|√(36 + 64) = 10.
If six workers finish in four days, how long would eight equally productive workers take?|24 worker-days divided by 8 gives 3 days.
What is the sum of the interior angles of a pentagon?|Three triangles give 540°.
Find the median of 2, 5, 8, 9.|The two middle values average to 6.5.
Factor x² − 49.|The difference of squares gives (x − 7)(x + 7).
Find the area of a trapezium with parallel sides 6 and 10 and height 4.|Half the sum of the parallel sides times height gives 32 square units.`,
  `Which quadrant contains (−4, 3)?|Quadrant II because x is negative and y positive.
Find the zero of 3x − 12.|3x = 12, so x = 4.
Is √50 rational?|No. It equals 5√2.
Expand (2x − 3)².|4x² − 12x + 9.
A balance rises ₹20 then drops ₹35. What is the net change?|−₹15.
What happens to a square’s area if its side doubles?|It quadruples because (2s)² = 4s².
What is the probability of a prime result on a fair six-sided die?|2, 3 and 5 give 3/6 = 1/2.
Find term 10 of 4, 7, 10, … with constant difference.|4 + 9 × 3 = 31.
Is the converse of “every square is a rectangle” true?|No. A 2 by 3 rectangle is a counterexample.
Calculate the mean of 3, 5 and 10.|18 ÷ 3 = 6.
Give a procedure to test an integer for evenness.|Divide by 2 and test whether the remainder is zero.
What does a diagonal of a parallelogram form?|Two congruent triangles.
Give two solutions of x + 2y = 6.|(6, 0) and (2, 2) both satisfy the equation.
Find the total surface area of a cube of side 5.|6 × 25 = 150 square units.`,
  `Find the HCF of 72 and 108.|The common prime powers give 2² × 3² = 36.
Find the zeros of x² − 5x + 6.|(x − 2)(x − 3) gives 2 and 3.
Solve x + y = 7 and x − y = 1.|Add to get 2x = 8. Then x = 4 and y = 3.
How many real roots does x² + x + 1 have?|None. Its discriminant is 1 − 4 = −3.
Find the 12th term if the first is 3 and the common difference is 4.|3 + 11 × 4 = 47.
What is the ratio of areas of similar triangles with sides in ratio 2 to 5?|4 to 25, the square of the side ratio.
Find the distance between (1, 2) and (4, 6).|√(3² + 4²) = 5.
If sin θ = 3/5 for an acute angle, find cos θ.|The positive square root of 1 − 9/25 is 4/5.
A pole casts a 6 m shadow at 45° solar elevation on level ground. Find its height.|6 tan 45° = 6 m.
What angle does a tangent make with the radius at contact?|90°.
Find the area of a quadrant of radius 4.|π × 16 / 4 = 4π square units.
Find the volume of a cylinder of radius 3 and height 5.|πr²h = 45π cubic units.
Find the mean of values 2 and 5 with frequencies 3 and 2.|(6 + 10)/5 = 3.2.
Two fair coins are tossed independently. Find the chance of exactly one head.|HT and TH are two of four equally likely outcomes, giving 1/2.`,
  `How many subsets has a four-element set?|Each member is in or out. There are 2⁴ = 16 choices.
What is the real domain of √(x − 3)?|x ≥ 3 keeps the radicand nonnegative.
Convert 150° to radians.|150π/180 = 5π/6.
Solve z² = −9 over the complex numbers.|z = ±3i.
Solve −2x < 8.|Dividing by −2 reverses the sign, so x > −4.
Choose two representatives from six students.|6 × 5 / 2 = 15 unordered pairs.
Find the coefficient of x² in (1 + x)⁵.|Choosing two of five factors gives 10.
Sum the first five powers of 2 starting at 1.|1 + 2 + 4 + 8 + 16 = 31.
Find the slope through (2, 3) and (5, 9).|(9 − 3)/(5 − 2) = 2.
Find the focus of y² = 12x.|Compare with 4ax to get (3, 0).
Find the distance from the origin to (2, −3, 6).|√(4 + 9 + 36) = 7.
Evaluate the limit of (x² − 4)/(x − 2) as x tends to 2.|Cancel x − 2 for x ≠ 2. The limit of x + 2 is 4.
Find the population variance of 1, 3, 5.|Mean 3 gives squared deviations 4, 0, 4. Divide by 3 to get 8/3.
Draw a card from a standard deck. What is the probability of a heart or a king?|Count the king of hearts once. (13 + 4 − 1)/52 = 4/13.`,
  `Is f(x) = x² one-to-one on the real numbers?|No. Both 2 and −2 map to 4.
Find the principal value of arcsin(−1/2).|−π/6 lies in the principal range.
Can a 2 × 3 matrix multiply a 3 × 4 matrix?|Yes. Inner dimensions match and the product is 2 × 4.
Evaluate the determinant of rows (2, 3) and (1, 4).|2 × 4 − 3 × 1 = 5.
Is the absolute value function differentiable at zero?|No. The one-sided slopes are −1 and 1.
Where is x² − 4x minimised?|The derivative 2x − 4 vanishes at 2. The second derivative is positive.
Integrate 3x² + 2 with respect to x.|x³ + 2x + C. Differentiate to check.
Find the area under y = x² from 0 to 2.|Evaluate x³/3 at the bounds to obtain 8/3.
Solve dy/dx = 2x with y(0) = 3.|Integrate to get y = x² + C. Substitution gives C = 3.
Are (1, 2, 0) and (2, −1, 3) perpendicular?|Yes. Their dot product is 2 − 2 + 0 = 0.
Give a direction vector from (1, 2, 3) to (3, 1, 7).|Subtract the initial coordinates to get (2, −1, 4).
Maximise 2x + y with x, y nonnegative and x + y ≤ 4.|At the vertices the values are 0, 8 and 4. The maximum is 8 at (4, 0).
Given a fair die shows an even number, what is the probability of 6?|The reduced sample space is 2, 4, 6. The probability is 1/3.`,
];
const biology = [
  `Why use a scientific name?|It gives researchers a common identifier even when local names vary.
How do fungi obtain food?|They digest materials outside their cells and absorb nutrients.
What distinguishes gymnosperms from flowering plants?|Their seeds are not enclosed within an ovary.
What is bilateral symmetry?|One plane divides the body into mirror-image halves.
Why is a potato a modified stem?|Its eyes are buds that can grow into shoots.
What does xylem transport?|Water and dissolved minerals, mainly from roots towards leaves.
What helps a frog exchange gases through its skin?|A moist surface and a rich blood supply support diffusion.
Why is the plasma membrane selectively permeable?|Its lipid layer and transport proteins allow some substances through more readily than others.
What joins amino acids in a protein?|Peptide bonds link successive amino acids.
When is DNA replicated?|During the S phase of interphase before cell division.
Where does the oxygen released in photosynthesis come from?|Water is split in the light reactions.
Where does glycolysis occur?|In the cytoplasm, where glucose is converted to pyruvate.
Why do shoots bend towards light?|Greater elongation on the shaded side bends the shoot towards the light.
How do alveoli support gas exchange?|Thin walls and a large surface allow rapid diffusion.
Which chamber pumps blood into the aorta?|The left ventricle.
What is the functional unit of a kidney?|A nephron filters blood plasma and modifies the filtrate.
What happens to a sarcomere during contraction?|Actin slides past myosin, bringing the Z lines closer.
What is the role of myelin?|It insulates axons and speeds impulse conduction between nodes.
How does a hormone act selectively?|Only cells with suitable receptors respond to its signal.`,
  `What two fusions occur in double fertilisation?|One male gamete joins the egg. The other joins the two polar nuclei in the typical embryo sac.
Where does implantation occur?|The blastocyst embeds in the uterine endometrium.
What is the distinction between contraception and infertility?|Contraception is deliberate prevention of pregnancy. Infertility is difficulty achieving pregnancy.
What genotypes result from Aa × Aa?|Each parent contributes A or a. The expected ratio is 1 AA to 2 Aa to 1 aa.
How does transcription differ from translation?|Transcription copies DNA information into RNA. Translation reads messenger RNA to build a polypeptide.
What does natural selection act on?|Differences in expressed traits can affect reproductive success. Heritable variants can then change in frequency.
What accounts for a faster secondary immune response?|Memory cells formed after earlier exposure respond rapidly.
Why does curd become sour?|Lactic acid bacteria convert milk sugars into lactic acid.
What is the role of a vector in gene technology?|It carries genetic information into a host cell.
How can a therapeutic protein made by biotechnology differ from an antibiotic?|A replacement protein supplies a body function, while an antibiotic acts against bacteria.
What is carrying capacity?|The population size that available resources can sustain under given conditions.
Why does less energy reach higher trophic levels?|Organisms use energy for metabolism and lose heat. Only a fraction becomes biomass available to consumers.
Contrast in situ and ex situ conservation.|A sanctuary protects species in their habitat. A seed bank preserves material outside it.`,
];
export function workedCheck(library, entry) {
  if (library.board !== "CBSE") return;
  const bank =
    entry.subject === "Mathematics"
      ? maths[library.grade - 1]
      : entry.subject === "Biology"
        ? biology[library.grade - 11]
        : null;
  return bank?.split("\n")[entry.number - 1]?.split("|");
}
