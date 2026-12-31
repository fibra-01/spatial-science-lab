import type { LabData } from "./types";
import { enrichLessons } from "./enrichment";

export const mathematicsLab: LabData = {
  id: "mathematics",
  name: "Mathematics & Computational Science",
  shortName: "Mathematics",
  code: "04",
  tagline: "Patterns, proof and problem-solving.",
  description:
    "Build fluency in algebra, geometry, trigonometry, functions, statistics, probability and calculus, and see mathematics come alive through interactive graphs and numerical experiments.",
  accent: "#7a6a94",
  accentSoft: "#f2eff7",
  accentDeep: "#574b6d",
  stageInfo: "Rwanda S1–S6 · Advanced high-school & introductory university",
  lessons: enrichLessons([
    {
      id: "algebra-equations",
      title: "Algebra and Equations",
      level: "Foundation",
      stage: "S1–S4",
      duration: "35 min",
      simulationId: "equation-solver",
      summary:
        "Manipulate algebraic expressions, solve linear and quadratic equations, and model real situations with formulas.",
      objectives: [
        "Simplify expressions and expand or factorise algebraic brackets.",
        "Solve linear equations and inequalities using inverse operations.",
        "Solve quadratic equations by factorising and using the quadratic formula.",
        "Form equations to model word problems and check solutions.",
      ],
      sections: [
        {
          heading: "Expressions, terms and factorising",
          body: "An algebraic expression combines numbers, variables and operations. Like terms have the same variables raised to the same powers and can be collected. Expanding removes brackets using the distributive law; factorising reverses this. Common factorising patterns include taking out common factors, difference of two squares (a² − b² = (a − b)(a + b)) and trinomials.",
          formula: "a(b + c) = ab + ac; a² − b² = (a − b)(a + b)",
        },
        {
          heading: "Linear equations and inequalities",
          body: "An equation states that two expressions are equal. To solve, apply the same operation to both sides until the variable is isolated. For inequalities, the same operations apply, but multiplying or dividing by a negative number reverses the inequality sign. Always substitute your answer back to check.",
          formula: "If ax + b = c (a ≠ 0), then x = (c − b) ÷ a",
        },
        {
          heading: "Quadratic equations",
          body: "A quadratic equation has the form ax² + bx + c = 0 with a ≠ 0. Solutions are the x-intercepts of y = ax² + bx + c. Factorising works when factors are integers; completing the square reveals the vertex; the quadratic formula always works, and the discriminant b² − 4ac tells how many real roots exist (>0 two, =0 one repeated, <0 none).",
          formula: "x = [−b ± √(b² − 4ac)] ÷ 2a",
        },
        {
          heading: "Modelling with algebra",
          body: "Word problems become easier when you define a variable, translate relationships into an equation, solve, and interpret the answer in context. Check units and whether the answer makes sense; for example, a length cannot be negative.",
        },
      ],
      vocabulary: [
        { term: "Variable", meaning: "A symbol representing an unknown or changing value." },
        { term: "Coefficient", meaning: "The number multiplying a variable in a term." },
        { term: "Equation", meaning: "A statement that two expressions are equal." },
        { term: "Quadratic equation", meaning: "An equation of degree two, ax² + bx + c = 0." },
        { term: "Discriminant", meaning: "The value b² − 4ac, indicating the number and type of roots of a quadratic." },
        { term: "Factorise", meaning: "To write an expression as a product of factors." },
      ],
      workedExamples: [
        {
          title: "Solving a linear equation",
          problem: "Solve 5x − 7 = 2x + 11.",
          steps: [
            "Subtract 2x from both sides: 3x − 7 = 11.",
            "Add 7 to both sides: 3x = 18.",
            "Divide by 3: x = 6.",
            "Check: 5(6) − 7 = 23 and 2(6) + 11 = 23.",
          ],
          answer: "x = 6.",
        },
        {
          title: "Solving a quadratic",
          problem: "Solve x² − 5x + 6 = 0.",
          steps: [
            "Find two numbers that multiply to 6 and add to −5: −2 and −3.",
            "Factorise: (x − 2)(x − 3) = 0.",
            "Set each factor to zero: x − 2 = 0 or x − 3 = 0.",
            "Solutions: x = 2 or x = 3.",
          ],
          answer: "x = 2 or x = 3.",
        },
        {
          title: "Using the quadratic formula",
          problem: "Solve 2x² + 3x − 2 = 0 using the quadratic formula.",
          steps: [
            "a = 2, b = 3, c = −2.",
            "Discriminant = b² − 4ac = 9 − 4(2)(−2) = 9 + 16 = 25.",
            "x = (−3 ± √25) ÷ (2 × 2) = (−3 ± 5) ÷ 4.",
            "x = 2/4 = 0.5 or x = −8/4 = −2.",
          ],
          answer: "x = 0.5 or x = −2.",
        },
      ],
      guidedPractice: [
        {
          prompt: "Expand and simplify (x + 3)(x − 5).",
          hint: "Multiply each term in the first bracket by each term in the second.",
          solution:
            "x² − 5x + 3x − 15 = x² − 2x − 15.",
        },
      ],
      quiz: [
        {
          id: "math-alg-1",
          question: "Solve 3x + 4 = 19.",
          options: ["x = 3", "x = 4", "x = 5", "x = 6"],
          answer: 2,
          explanation: "3x = 15, so x = 5.",
        },
        {
          id: "math-alg-2",
          question: "How many real solutions does x² + 4x + 4 = 0 have?",
          options: ["No real solutions", "One repeated real solution", "Two distinct real solutions", "Infinitely many"],
          answer: 1,
          explanation:
            "The discriminant is b² − 4ac = 16 − 16 = 0, so there is one repeated real root (x = −2).",
        },
      ],
    },
    {
      id: "geometry",
      title: "Geometry: Shapes, Angles and Proof",
      level: "Foundation",
      stage: "S1–S4",
      duration: "35 min",
      simulationId: "geometry",
      summary:
        "Use angle facts, congruence and similarity, and area and volume formulas to solve geometric problems and justify reasoning.",
      objectives: [
        "Apply angle facts for lines, triangles and polygons.",
        "Prove triangles congruent using SSS, SAS, ASA or RHS.",
        "Use similarity and scale factors to find unknown lengths and areas.",
        "Calculate perimeter, area, surface area and volume of common shapes.",
      ],
      sections: [
        {
          heading: "Angles and polygons",
          body: "Angles on a straight line sum to 180°, angles around a point sum to 360°, and vertically opposite angles are equal. In a triangle, angles sum to 180°; in any n-sided polygon, interior angles sum to (n − 2) × 180°. Parallel lines create equal corresponding and alternate angles and supplementary co-interior angles.",
          formula: "Triangle sum = 180°; polygon interior sum = (n − 2) × 180°",
        },
        {
          heading: "Congruence and similarity",
          body: "Congruent shapes are identical in shape and size; triangles are congruent by SSS, SAS, ASA/AAS or RHS. Similar shapes have the same shape but may differ in size; corresponding angles are equal and corresponding sides are in the same ratio (scale factor k). If lengths scale by k, areas scale by k² and volumes by k³.",
          formula: "Area ratio = k²; Volume ratio = k³",
        },
        {
          heading: "Perimeter, area and circles",
          body: "Area formulas include rectangle lw, triangle ½bh, parallelogram bh and trapezium ½(a + b)h. A circle has circumference 2πr and area πr². Arc length and sector area are fractions of the full circumference or area based on the central angle.",
          formula: "Circle: C = 2πr, A = πr²",
        },
        {
          heading: "Surface area and volume",
          body: "Volume measures three-dimensional space. Common formulas: cuboid lwh, cylinder πr²h, cone ⅓πr²h, sphere 4/3πr³. Surface area is the total area of all faces or curved surfaces. Pythagoras' theorem links the sides of right triangles: a² + b² = c².",
          formula: "Cylinder V = πr²h; Sphere V = 4/3 πr³; a² + b² = c²",
        },
      ],
      vocabulary: [
        { term: "Congruent", meaning: "Exactly equal in shape and size." },
        { term: "Similar", meaning: "Having the same shape with corresponding angles equal and sides in proportion." },
        { term: "Scale factor", meaning: "The ratio of corresponding lengths in similar shapes." },
        { term: "Polygon", meaning: "A closed plane shape made of straight sides." },
        { term: "Pythagoras' theorem", meaning: "In a right triangle, the square of the hypotenuse equals the sum of the squares of the other two sides." },
        { term: "Sector", meaning: "A region bounded by two radii and an arc of a circle." },
      ],
      workedExamples: [
        {
          title: "Interior angles of a polygon",
          problem: "Find the sum of the interior angles of a hexagon and the size of each interior angle if it is regular.",
          steps: [
            "A hexagon has n = 6 sides.",
            "Interior angle sum = (6 − 2) × 180° = 4 × 180° = 720°.",
            "For a regular hexagon, each angle = 720° ÷ 6 = 120°.",
          ],
          answer: "Sum = 720°; each interior angle = 120°.",
        },
        {
          title: "Similar shapes",
          problem:
            "Two similar triangles have corresponding sides 4 cm and 10 cm. If the smaller triangle has area 12 cm², find the larger area.",
          steps: [
            "Scale factor k = 10 ÷ 4 = 2.5.",
            "Area scale factor = k² = 2.5² = 6.25.",
            "Larger area = 12 × 6.25 = 75 cm².",
          ],
          answer: "75 cm².",
        },
        {
          title: "Circle sector",
          problem: "Find the area of a sector of radius 6 cm with central angle 60° (leave answer in terms of π).",
          steps: [
            "Full circle area = πr² = 36π cm².",
            "Fraction of circle = 60° ÷ 360° = 1/6.",
            "Sector area = 36π × 1/6 = 6π cm².",
          ],
          answer: "6π cm² (≈ 18.85 cm²).",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A right triangle has legs 6 cm and 8 cm. Find the hypotenuse and the area.",
          hint: "Use Pythagoras for the hypotenuse; area = ½ × base × height.",
          solution:
            "Hypotenuse = √(6² + 8²) = √(36 + 64) = √100 = 10 cm. Area = ½ × 6 × 8 = 24 cm².",
        },
      ],
      quiz: [
        {
          id: "math-geo-1",
          question: "What is the sum of the interior angles of a pentagon?",
          options: ["360°", "540°", "720°", "900°"],
          answer: 1,
          explanation: "For n = 5, sum = (5 − 2) × 180° = 3 × 180° = 540°.",
        },
        {
          id: "math-geo-2",
          question:
            "If the sides of a cube are doubled, by what factor does its volume increase?",
          options: ["2", "4", "6", "8"],
          answer: 3,
          explanation: "Volume scales by the cube of the scale factor: 2³ = 8.",
        },
      ],
    },
    {
      id: "trigonometry",
      title: "Trigonometry: Angles and Triangles",
      level: "Intermediate",
      stage: "S2–S5",
      duration: "35 min",
      simulationId: "triangle",
      summary:
        "Connect angles and side ratios in right triangles, use sine and cosine rules, and explore the unit circle and trigonometric graphs.",
      objectives: [
        "Define sine, cosine and tangent ratios in right triangles.",
        "Solve right triangles and real-world problems involving angles of elevation and depression.",
        "Apply the sine rule and cosine rule to non-right triangles.",
        "Use the unit circle and sketch sine, cosine and tangent graphs.",
      ],
      sections: [
        {
          heading: "Right-triangle ratios",
          body: "In a right triangle, for angle θ: sin θ = opposite ÷ hypotenuse, cos θ = adjacent ÷ hypotenuse, and tan θ = opposite ÷ adjacent. Remember SOH-CAH-TOA. The inverse functions sin⁻¹, cos⁻¹ and tan⁻¹ find an angle from a ratio. These ratios depend only on the angle, not the size of the triangle.",
          formula: "sin θ = O/H, cos θ = A/H, tan θ = O/A",
        },
        {
          heading: "Angles in real contexts",
          body: "An angle of elevation is measured upward from the horizontal to an object; an angle of depression is measured downward from the horizontal. Drawing a clear right triangle and labelling known sides and angles turns a word problem into a trigonometric equation. Bearings are measured clockwise from north.",
        },
        {
          heading: "Sine and cosine rules",
          body: "For any triangle with sides a, b, c opposite angles A, B, C: the sine rule states a/sin A = b/sin B = c/sin C. The cosine rule states c² = a² + b² − 2ab cos C. Area can be found with ½ab sin C. Use the sine rule when you know a matching side–angle pair; use the cosine rule for SAS or SSS.",
          formula: "a/sin A = b/sin B = c/sin C; c² = a² + b² − 2ab cos C",
        },
        {
          heading: "Unit circle and periodic graphs",
          body: "On a unit circle, the coordinates of a point at angle θ are (cos θ, sin θ). Sine and cosine repeat every 360° (period 360°); tangent repeats every 180°. Sine and cosine graphs oscillate between −1 and 1, while tangent has asymptotes. These periodic patterns model waves, tides and circular motion.",
        },
      ],
      vocabulary: [
        { term: "Hypotenuse", meaning: "The longest side of a right triangle, opposite the right angle." },
        { term: "Sine ratio", meaning: "Opposite side divided by hypotenuse." },
        { term: "Angle of elevation", meaning: "The angle above the horizontal from the observer to an object." },
        { term: "Sine rule", meaning: "A ratio relationship between sides and opposite angles in any triangle." },
        { term: "Cosine rule", meaning: "A generalisation of Pythagoras' theorem to any triangle." },
        { term: "Period", meaning: "The interval over which a periodic function repeats." },
      ],
      workedExamples: [
        {
          title: "Finding a missing side",
          problem:
            "A ladder leans against a wall at 65° to the ground. If the ladder is 4.0 m long, how high up the wall does it reach?",
          steps: [
            "The wall height is opposite the 65° angle; the ladder is the hypotenuse.",
            "sin 65° = height ÷ 4.0.",
            "height = 4.0 × sin 65° ≈ 4.0 × 0.906 = 3.62 m.",
          ],
          answer: "About 3.62 m up the wall.",
        },
        {
          title: "Using the cosine rule",
          problem:
            "In a triangle, a = 5 cm, b = 7 cm and the included angle C = 60°. Find side c.",
          steps: [
            "Use c² = a² + b² − 2ab cos C.",
            "c² = 5² + 7² − 2(5)(7) cos 60°.",
            "c² = 25 + 49 − 70 × 0.5 = 74 − 35 = 39.",
            "c = √39 ≈ 6.24 cm.",
          ],
          answer: "c ≈ 6.24 cm.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "From a point 30 m from the base of a flagpole, the angle of elevation to the top is 40°. Find the height of the flagpole.",
          hint: "Height is opposite 40°; distance 30 m is adjacent. Use tan.",
          solution: "tan 40° = h ÷ 30 → h = 30 tan 40° ≈ 30 × 0.839 = 25.2 m.",
        },
      ],
      quiz: [
        {
          id: "math-trig-1",
          question: "Which ratio defines cosine in a right triangle?",
          options: ["Opposite/hypotenuse", "Adjacent/hypotenuse", "Opposite/adjacent", "Hypotenuse/adjacent"],
          answer: 1,
          explanation: "cos θ = adjacent ÷ hypotenuse (the CAH part of SOH-CAH-TOA).",
        },
        {
          id: "math-trig-2",
          question: "What is the exact value of sin 30°?",
          options: ["0", "0.5", "√3/2", "1"],
          answer: 1,
          explanation: "sin 30° = 1/2 = 0.5, from the standard 30–60–90 triangle.",
        },
      ],
    },
    {
      id: "functions-graphs",
      title: "Functions, Graphs and Transformations",
      level: "Intermediate",
      stage: "S3–S5",
      duration: "35 min",
      simulationId: "function-graph",
      summary:
        "Understand domain, range, composite and inverse functions, and connect algebraic equations to graphs of linear, quadratic, exponential and trigonometric functions.",
      objectives: [
        "Define a function and determine its domain and range.",
        "Recognise and sketch common function families.",
        "Find composite and inverse functions.",
        "Describe graph transformations and interpret gradients and intercepts.",
      ],
      sections: [
        {
          heading: "Functions, domain and range",
          body: "A function maps each input in its domain to exactly one output. The domain is the set of allowed inputs; the range is the set of possible outputs. For example, f(x) = √x has domain x ≥ 0 and range y ≥ 0. A vertical line test on a graph checks whether a relation is a function.",
        },
        {
          heading: "Common functions and graphs",
          body: "Linear functions y = mx + c have constant gradient m and y-intercept c. Quadratics y = ax² + bx + c form parabolas with vertex and line of symmetry; the sign of a determines whether the parabola opens up or down. y = k/x forms a hyperbola, and y = aˣ (a > 0) is an exponential curve. Understanding these shapes lets you match equations to graphs.",
          formula: "Linear y = mx + c; quadratic y = ax² + bx + c; power y = axⁿ",
        },
        {
          heading: "Composition and inverses",
          body: "Composite functions apply one function after another: (f ∘ g)(x) = f(g(x)). The inner function is evaluated first. An inverse function f⁻¹ reverses f, so f(f⁻¹(x)) = x. To find an inverse, swap x and y in y = f(x), then rearrange for y. The graph of an inverse is the reflection of the original graph in the line y = x.",
        },
        {
          heading: "Transformations",
          body: "For y = f(x): y = f(x) + k translates vertically by k; y = f(x − h) translates horizontally by h; y = af(x) stretches vertically by factor a; y = f(bx) stretches horizontally by factor 1/b; y = −f(x) reflects in the x-axis. Inside-bracket changes affect x and work in the opposite direction to intuition.",
          formula: "y = a f(b(x − h)) + k",
        },
      ],
      vocabulary: [
        { term: "Domain", meaning: "The set of valid input values for a function." },
        { term: "Range", meaning: "The set of output values produced by a function." },
        { term: "Gradient", meaning: "The rate of change of y with respect to x; slope of a line." },
        { term: "Composite function", meaning: "A function formed by applying one function to the result of another." },
        { term: "Inverse function", meaning: "The function that reverses the operation of the original function." },
        { term: "Asymptote", meaning: "A line that a curve approaches but does not cross." },
      ],
      workedExamples: [
        {
          title: "Interpreting a linear graph",
          problem:
            "A taxi charges a fixed base fee of 2000 RWF plus 500 RWF per kilometre. Write a function for cost C(d) and find the cost for 8 km.",
          steps: [
            "Fixed fee is the y-intercept: c = 2000.",
            "Rate per km is the gradient: m = 500.",
            "C(d) = 500d + 2000.",
            "C(8) = 500 × 8 + 2000 = 4000 + 2000 = 6000 RWF.",
          ],
          answer: "C(d) = 500d + 2000; cost for 8 km = 6000 RWF.",
        },
        {
          title: "Composite and inverse functions",
          problem: "Given f(x) = 2x + 3 and g(x) = x², find f(g(2)) and f⁻¹(x).",
          steps: [
            "g(2) = 2² = 4.",
            "f(g(2)) = f(4) = 2(4) + 3 = 11.",
            "For inverse: y = 2x + 3 → swap x and y: x = 2y + 3.",
            "Solve for y: y = (x − 3) ÷ 2, so f⁻¹(x) = (x − 3) ÷ 2.",
          ],
          answer: "f(g(2)) = 11; f⁻¹(x) = (x − 3)/2.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "The graph of y = x² is translated 3 units right and 2 units up. Write the new equation and state its vertex.",
          hint: "Right translation replaces x with x − 3; up adds 2 outside.",
          solution:
            "y = (x − 3)² + 2. Vertex is at (3, 2).",
        },
      ],
      quiz: [
        {
          id: "math-fn-1",
          question: "What is the gradient of the line y = 2x + 1?",
          options: ["1", "2", "−1", "−2"],
          answer: 1,
          explanation: "In y = mx + c, the coefficient of x is the gradient m = 2.",
        },
        {
          id: "math-fn-2",
          question: "If f(x) = 3x − 1, what is f⁻¹(x)?",
          options: ["(x + 1)/3", "3x + 1", "(x − 1)/3", "1/(3x − 1)"],
          answer: 0,
          explanation:
            "Set y = 3x − 1, swap x and y: x = 3y − 1, so 3y = x + 1 and y = (x + 1)/3.",
        },
      ],
    },
    {
      id: "statistics",
      title: "Statistics and Data Analysis",
      level: "Intermediate",
      stage: "S2–S5",
      duration: "35 min",
      simulationId: "statistics",
      summary:
        "Summarise data with measures of centre and spread, display distributions appropriately and interpret correlation responsibly.",
      objectives: [
        "Calculate mean, median, mode, range and interquartile range.",
        "Construct and interpret frequency tables, histograms and box plots.",
        "Understand standard deviation as a measure of spread.",
        "Distinguish correlation from causation when interpreting data.",
      ],
      sections: [
        {
          heading: "Measures of centre and spread",
          body: "The mean is the sum of values divided by the number of values; the median is the middle value when data are ordered; the mode is the most frequent value. Range = maximum − minimum. The interquartile range (IQR = Q3 − Q1) measures the spread of the middle 50% and is resistant to outliers. Mean is affected by extreme values, while median is more robust.",
          formula: "Mean = Σx ÷ n; IQR = Q3 − Q1",
        },
        {
          heading: "Displaying data",
          body: "Bar charts compare categories; histograms show continuous grouped data with bars touching; pie charts show proportions; scatter graphs show relationships between two numerical variables; box plots display median, quartiles and outliers. Choosing the right display depends on the data type and the question being asked.",
        },
        {
          heading: "Standard deviation and spread",
          body: "Standard deviation measures typical distance of values from the mean. A small standard deviation means data cluster tightly around the mean; a large one means greater spread. For a population, variance is the mean of squared deviations; standard deviation is its square root.",
          formula: "σ = √(Σ(x − μ)² ÷ N)",
        },
        {
          heading: "Correlation and critical thinking",
          body: "Correlation describes the strength and direction of a linear association between two variables, measured by the correlation coefficient r between −1 and 1. A strong correlation does not prove causation: a lurking third variable may influence both. Always inspect scatter plots for outliers and non-linear patterns, and consider how data were collected and sampled.",
        },
      ],
      vocabulary: [
        { term: "Mean", meaning: "The arithmetic average, sum of values divided by count." },
        { term: "Median", meaning: "The middle value of an ordered data set." },
        { term: "Interquartile range", meaning: "The difference between the upper and lower quartiles." },
        { term: "Standard deviation", meaning: "A measure of how spread out values are from the mean." },
        { term: "Outlier", meaning: "A value that lies unusually far from the rest of the data." },
        { term: "Correlation", meaning: "A statistical measure of the strength and direction of association between two variables." },
      ],
      workedExamples: [
        {
          title: "Comparing mean and median",
          problem:
            "The daily wages (in thousands of RWF) of seven workers are 3, 4, 4, 5, 6, 7, 27. Find the mean and median and explain which better represents typical pay.",
          steps: [
            "Sum = 3 + 4 + 4 + 5 + 6 + 7 + 27 = 56; mean = 56 ÷ 7 = 8 thousand RWF.",
            "Ordered data median is the 4th value = 5 thousand RWF.",
            "The value 27 is an outlier that raises the mean above all but one worker's pay.",
          ],
          answer:
            "Mean = 8 thousand RWF, median = 5 thousand RWF. The median better represents typical pay because the outlier pulls the mean upward.",
        },
        {
          title: "Interquartile range",
          problem: "For the ordered data 12, 15, 18, 20, 24, 27, 31, 35, find the median and IQR.",
          steps: [
            "There are 8 values, so median is average of 4th and 5th: (20 + 24) ÷ 2 = 22.",
            "Lower half: 12, 15, 18, 20 → Q1 = (15 + 18) ÷ 2 = 16.5.",
            "Upper half: 24, 27, 31, 35 → Q3 = (27 + 31) ÷ 2 = 29.",
            "IQR = Q3 − Q1 = 29 − 16.5 = 12.5.",
          ],
          answer: "Median = 22; IQR = 12.5.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A survey finds that students who eat breakfast score higher on tests. Explain why this does not prove that eating breakfast causes higher scores.",
          hint: "Think of possible confounding variables and study design.",
          solution:
            "A lurking variable such as family income, sleep habits or motivation could influence both breakfast habits and test performance. Observational correlation alone cannot establish causation; a controlled or randomised study would be needed to test cause.",
        },
      ],
      quiz: [
        {
          id: "math-stat-1",
          question: "Which measure is least affected by an extreme outlier?",
          options: ["Mean", "Median", "Range", "Sum"],
          answer: 1,
          explanation:
            "The median depends on position in ordered data, so extreme values have little effect, whereas the mean and range are strongly affected.",
        },
        {
          id: "math-stat-2",
          question: "What does a small standard deviation indicate?",
          options: [
            "Data are tightly clustered around the mean",
            "The mean is zero",
            "There are no outliers",
            "The data are always normally distributed",
          ],
          answer: 0,
          explanation:
            "Standard deviation measures typical distance from the mean; a small value means values are close to the mean.",
        },
      ],
    },
    {
      id: "probability",
      title: "Probability and Randomness",
      level: "Intermediate",
      stage: "S2–S5",
      duration: "35 min",
      simulationId: "probability",
      summary:
        "Quantify uncertainty with probability rules, tree diagrams and conditional probability, and explore expected value and simulation.",
      objectives: [
        "Calculate experimental and theoretical probabilities.",
        "Use the addition and multiplication rules for combined events.",
        "Use tree diagrams and Venn diagrams to organise outcomes.",
        "Apply conditional probability and expected value to real problems.",
      ],
      sections: [
        {
          heading: "Basic probability",
          body: "For equally likely outcomes, probability = number of favourable outcomes ÷ total number of outcomes. Probability is always between 0 and 1; an impossible event has probability 0 and a certain event probability 1. The complement rule states P(not A) = 1 − P(A). Experimental probability from trials approaches theoretical probability as the number of trials increases (the law of large numbers).",
          formula: "P(A) = favourable ÷ total; P(A′) = 1 − P(A)",
        },
        {
          heading: "Combined events",
          body: "For mutually exclusive events, P(A or B) = P(A) + P(B). For independent events, P(A and B) = P(A) × P(B). For non-mutually-exclusive events, subtract the overlap: P(A or B) = P(A) + P(B) − P(A and B). Tree diagrams show outcomes of successive events, multiplying along branches and adding across branches for alternative outcomes.",
          formula: "Independent: P(A ∩ B) = P(A)P(B)",
        },
        {
          heading: "Conditional probability",
          body: "Conditional probability P(B|A) is the probability of B given that A has occurred. It is defined as P(A and B) ÷ P(A) for P(A) > 0. Conditional probability is essential in medical testing, quality control and understanding base rates; a highly accurate test can still give many false positives when a condition is rare.",
          formula: "P(B|A) = P(A ∩ B) ÷ P(A)",
        },
        {
          heading: "Expected value and simulation",
          body: "Expected value is the long-run average outcome: E(X) = Σ x·P(x). It helps evaluate insurance, games and decisions. Random numbers and simulations can estimate probabilities for complex situations, such as a queue or a game, by repeating many trials and observing relative frequencies.",
          formula: "E(X) = Σ x P(x)",
        },
      ],
      vocabulary: [
        { term: "Sample space", meaning: "The set of all possible outcomes of an experiment." },
        { term: "Mutually exclusive", meaning: "Events that cannot both occur at the same time." },
        { term: "Independent events", meaning: "Events where one occurring does not change the probability of the other." },
        { term: "Conditional probability", meaning: "The probability of an event given that another event has occurred." },
        { term: "Expected value", meaning: "The long-run average outcome of a random variable." },
        { term: "Complement", meaning: "The event that A does not occur, with probability 1 − P(A)." },
      ],
      workedExamples: [
        {
          title: "Two independent events",
          problem:
            "A fair coin is flipped and a fair six-sided die is rolled. Find the probability of getting a head and an even number.",
          steps: [
            "P(head) = 1/2.",
            "Even numbers on a die: 2, 4, 6 → P(even) = 3/6 = 1/2.",
            "Events are independent, so multiply: P = 1/2 × 1/2 = 1/4.",
          ],
          answer: "Probability = 1/4 (25%).",
        },
        {
          title: "Probability without replacement",
          problem:
            "A bag has 4 red and 6 blue balls. Two balls are drawn without replacement. Find the probability both are red.",
          steps: [
            "First red: 4/10.",
            "Second red given first was red: 3/9 (one red removed).",
            "Multiply: (4/10) × (3/9) = 12/90 = 2/15.",
          ],
          answer: "Probability = 2/15 ≈ 0.133.",
        },
        {
          title: "Expected value",
          problem:
            "A game costs 500 RWF to play. You win 2000 RWF with probability 1/10 and otherwise win nothing. Calculate expected net gain per game.",
          steps: [
            "Expected winnings = (1/10) × 2000 + (9/10) × 0 = 200 RWF.",
            "Expected net gain = 200 − 500 = −300 RWF.",
            "On average a player loses 300 RWF per game; the game is not fair to the player.",
          ],
          answer: "Expected net gain = −300 RWF per game.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "Two fair dice are rolled. Find the probability that the sum is 7.",
          hint: "List pairs that sum to 7 out of 36 total outcomes.",
          solution:
            "Favourable pairs: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) → 6 outcomes. P = 6/36 = 1/6.",
        },
      ],
      quiz: [
        {
          id: "math-prob-1",
          question: "A fair six-sided die is rolled. What is the probability of rolling an even number?",
          options: ["1/6", "1/3", "1/2", "2/3"],
          answer: 2,
          explanation: "Three of six outcomes (2, 4, 6) are even, so P = 3/6 = 1/2.",
        },
        {
          id: "math-prob-2",
          question:
            "Two independent fair coins are flipped. What is the probability of getting two heads?",
          options: ["1/4", "1/3", "1/2", "3/4"],
          answer: 0,
          explanation: "P(head) = 1/2 for each coin; independent events multiply: 1/2 × 1/2 = 1/4.",
        },
      ],
    },
    {
      id: "differentiation",
      title: "Calculus: Differentiation",
      level: "Advanced",
      stage: "S5–S6",
      duration: "40 min",
      simulationId: "calculus",
      summary:
        "Understand the derivative as a rate of change and gradient of a tangent, master differentiation rules and apply them to optimisation and kinematics.",
      objectives: [
        "Interpret the derivative as a limit of gradient and instantaneous rate of change.",
        "Differentiate powers, polynomials, trigonometric and exponential functions.",
        "Apply the chain, product and quotient rules.",
        "Use derivatives to find gradients, tangents, maxima and minima.",
      ],
      sections: [
        {
          heading: "Derivative as a limit",
          body: "The derivative f′(x) measures how quickly f changes as x changes. Geometrically it is the gradient of the tangent to y = f(x) at a point. It is defined as the limit of the gradient of a chord as the two points get closer: f′(x) = lim(h→0) [f(x + h) − f(x)] ÷ h. If the derivative is positive, the function is increasing; negative, decreasing; zero, the tangent is horizontal.",
          formula: "f′(x) = limₕ→₀ [f(x+h) − f(x)] ÷ h",
        },
        {
          heading: "Rules for differentiation",
          body: "For powers, d/dx(xⁿ) = nxⁿ⁻¹. The derivative of a constant is zero, and the derivative of a sum is the sum of derivatives. The chain rule handles composite functions: dy/dx = dy/du × du/dx. The product rule: (uv)′ = u′v + uv′. The quotient rule: (u/v)′ = (u′v − uv′) ÷ v². Standard derivatives include d/dx(sin x) = cos x, d/dx(cos x) = −sin x and d/dx(eˣ) = eˣ.",
          formula: "d/dx(xⁿ) = nxⁿ⁻¹; chain: d/dx f(g(x)) = f′(g(x))·g′(x)",
        },
        {
          heading: "Tangents and optimisation",
          body: "The gradient of the tangent at x = a is f′(a). The tangent line is y − f(a) = f′(a)(x − a); the normal is perpendicular with gradient −1/f′(a). Stationary points occur where f′(x) = 0. The second derivative f″(x) classifies them: f″ > 0 gives a local minimum, f″ < 0 gives a local maximum, and f″ = 0 may be a point of inflexion. Optimisation problems use these ideas to maximise or minimise quantities such as area, cost or profit.",
        },
        {
          heading: "Rates of change",
          body: "If displacement is s(t), velocity is v(t) = s′(t) and acceleration is a(t) = v′(t) = s″(t). More generally, the derivative of any quantity with respect to time is its rate of change. Related rates problems connect two changing quantities through an equation; differentiate both sides with respect to time using the chain rule.",
        },
      ],
      vocabulary: [
        { term: "Derivative", meaning: "The instantaneous rate of change of a function; gradient of its tangent." },
        { term: "Tangent", meaning: "A straight line touching a curve with the same gradient at that point." },
        { term: "Chain rule", meaning: "Differentiation rule for composite functions." },
        { term: "Stationary point", meaning: "A point where the derivative is zero and the tangent is horizontal." },
        { term: "Second derivative", meaning: "The derivative of the derivative, used to classify stationary points and measure acceleration." },
        { term: "Rate of change", meaning: "How one quantity changes with respect to another, often time." },
      ],
      workedExamples: [
        {
          title: "Power rule",
          problem: "Differentiate y = 4x³ − 2x² + 7x − 5.",
          steps: [
            "Differentiate each term using d/dx(xⁿ) = nxⁿ⁻¹.",
            "d/dx(4x³) = 12x².",
            "d/dx(−2x²) = −4x.",
            "d/dx(7x) = 7; d/dx(−5) = 0.",
            "dy/dx = 12x² − 4x + 7.",
          ],
          answer: "dy/dx = 12x² − 4x + 7.",
        },
        {
          title: "Tangent and stationary point",
          problem:
            "For f(x) = x² − 4x + 1, find the stationary point, classify it, and find the equation of the tangent at x = 3.",
          steps: [
            "f′(x) = 2x − 4. Set 0: 2x − 4 = 0 → x = 2.",
            "f(2) = 4 − 8 + 1 = −3, so stationary point is (2, −3).",
            "f″(x) = 2 > 0, so it is a local minimum.",
            "At x = 3: f(3) = 9 − 12 + 1 = −2; f′(3) = 2. Tangent: y − (−2) = 2(x − 3) → y = 2x − 8.",
          ],
          answer: "Minimum at (2, −3); tangent at x = 3 is y = 2x − 8.",
        },
        {
          title: "Chain rule",
          problem: "Differentiate y = (3x + 2)⁵.",
          steps: [
            "Let u = 3x + 2, so y = u⁵.",
            "dy/du = 5u⁴ and du/dx = 3.",
            "dy/dx = dy/du × du/dx = 5u⁴ × 3 = 15(3x + 2)⁴.",
          ],
          answer: "dy/dx = 15(3x + 2)⁴.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A rectangle has perimeter 20 cm. Let width be x. Write its area A(x) and use differentiation to find dimensions that maximise area.",
          hint: "Length = 10 − x; A = x(10 − x). Find A′ and set to zero.",
          solution:
            "A(x) = 10x − x². A′(x) = 10 − 2x = 0 → x = 5. Then length = 5 cm, so a 5 cm × 5 cm square maximises area at 25 cm². A″ = −2 < 0 confirms maximum.",
        },
      ],
      quiz: [
        {
          id: "math-diff-1",
          question: "What is the derivative of f(x) = x³?",
          options: ["x²", "2x", "3x²", "3x"],
          answer: 2,
          explanation: "Power rule: d/dx(xⁿ) = nxⁿ⁻¹ with n = 3 gives 3x².",
        },
        {
          id: "math-diff-2",
          question: "At a local maximum of a smooth function, what are the values of f′(x) and f″(x)?",
          options: [
            "f′ = 0 and f″ > 0",
            "f′ = 0 and f″ < 0",
            "f′ > 0 and f″ = 0",
            "f′ < 0 and f″ > 0",
          ],
          answer: 1,
          explanation:
            "At a stationary point f′ = 0; a negative second derivative means the curve is concave down, giving a local maximum.",
        },
      ],
    },
    {
      id: "integration",
      title: "Calculus: Integration",
      level: "Advanced",
      stage: "S5–S6",
      duration: "40 min",
      simulationId: "calculus",
      summary:
        "Reverse differentiation to find antiderivatives, evaluate definite integrals as signed areas, and apply integration to motion and accumulation.",
      objectives: [
        "Find indefinite integrals using the power rule and standard forms.",
        "Evaluate definite integrals and interpret them as area under a curve.",
        "Use integration to solve motion and accumulation problems.",
        "Approximate areas numerically using trapezoids or rectangles.",
      ],
      sections: [
        {
          heading: "Antiderivatives",
          body: "Integration reverses differentiation. If F′(x) = f(x), then F is an antiderivative of f. The indefinite integral ∫f(x) dx = F(x) + C includes an arbitrary constant. The power rule is ∫xⁿ dx = xⁿ⁺¹/(n + 1) + C for n ≠ −1. Standard forms include ∫eˣ dx = eˣ + C, ∫(1/x) dx = ln|x| + C, ∫sin x dx = −cos x + C and ∫cos x dx = sin x + C.",
          formula: "∫xⁿ dx = xⁿ⁺¹ ÷ (n+1) + C (n ≠ −1)",
        },
        {
          heading: "Definite integrals and area",
          body: "The definite integral ∫ₐᵇ f(x) dx is evaluated as F(b) − F(a), where F is any antiderivative of f. It represents the signed area between the curve and the x-axis from a to b: area above the axis is positive and below is negative. For total geometric area, split where the curve crosses the axis and integrate absolute values or subtract negative regions.",
          formula: "∫ₐᵇ f(x) dx = F(b) − F(a)",
        },
        {
          heading: "Applications",
          body: "If velocity v(t) is the derivative of displacement s(t), then displacement over an interval is ∫v(t) dt. Total distance is ∫|v(t)| dt. Integration also finds accumulated change: total water flowing into a tank, total energy from power over time, or average value of a function over an interval.",
          formula: "Displacement = ∫ₐᵇ v(t) dt; Average value = 1/(b−a) ∫ₐᵇ f(x) dx",
        },
        {
          heading: "Numerical integration",
          body: "When a function has no simple antiderivative, approximate the area under the curve with rectangles (Riemann sums), trapezoids or Simpson's rule. Increasing the number of strips usually improves accuracy. The definite integral is the limit of the Riemann sum as strip width tends to zero.",
          formula: "Trapezoid rule: Area ≈ ½h[y₀ + 2(y₁ + ... + yₙ₋₁) + yₙ]",
        },
      ],
      vocabulary: [
        { term: "Antiderivative", meaning: "A function whose derivative is the given function." },
        { term: "Indefinite integral", meaning: "The family of all antiderivatives, including the constant of integration." },
        { term: "Definite integral", meaning: "The signed area under a curve between two limits." },
        { term: "Constant of integration", meaning: "The arbitrary constant C added to an indefinite integral." },
        { term: "Riemann sum", meaning: "An approximation of an integral using the sum of rectangle areas." },
        { term: "Trapezoid rule", meaning: "A numerical integration method approximating area with trapezoids." },
      ],
      workedExamples: [
        {
          title: "Indefinite integral",
          problem: "Find ∫(6x² − 4x + 3) dx.",
          steps: [
            "Integrate each term using the power rule.",
            "∫6x² dx = 6x³/3 = 2x³.",
            "∫−4x dx = −4x²/2 = −2x².",
            "∫3 dx = 3x + C.",
          ],
          answer: "2x³ − 2x² + 3x + C.",
        },
        {
          title: "Definite integral",
          problem: "Evaluate ∫₀² (x² + 1) dx.",
          steps: [
            "Antiderivative: x³/3 + x.",
            "Evaluate at 2: 8/3 + 2 = 14/3.",
            "Evaluate at 0: 0.",
            "Subtract: 14/3 − 0 = 14/3.",
          ],
          answer: "14/3 ≈ 4.67 square units.",
        },
        {
          title: "Displacement from velocity",
          problem:
            "A particle moves with velocity v(t) = 4t − 2 m/s. Find its displacement from t = 0 to t = 3 s.",
          steps: [
            "s = ∫₀³ (4t − 2) dt.",
            "Antiderivative: 2t² − 2t.",
            "At t = 3: 2(9) − 6 = 12.",
            "At t = 0: 0. Displacement = 12 m.",
          ],
          answer: "Displacement = 12 m.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "Find the area between y = x², the x-axis, and the lines x = 1 and x = 3.",
          hint: "The function is positive on [1, 3], so integrate directly.",
          solution:
            "∫₁³ x² dx = [x³/3]₁³ = 27/3 − 1/3 = 26/3 ≈ 8.67 square units.",
        },
      ],
      quiz: [
        {
          id: "math-int-1",
          question: "What is ∫ 2x dx?",
          options: ["x² + C", "2 + C", "2x² + C", "x²/2 + C"],
          answer: 0,
          explanation:
            "Using ∫xⁿ dx = xⁿ⁺¹/(n + 1) with n = 1: 2 × x²/2 = x² + C.",
        },
        {
          id: "math-int-2",
          question: "What does the definite integral ∫ₐᵇ f(x) dx represent geometrically?",
          options: [
            "The gradient of the curve at x = a",
            "The signed area between the curve and the x-axis from a to b",
            "The length of the curve from a to b",
            "The average of f(a) and f(b)",
          ],
          answer: 1,
          explanation:
            "A definite integral gives the signed area under the curve between the two limits; areas below the x-axis are negative.",
        },
      ],
    },
    {
      id: "numerical-methods",
      title: "Numerical and Computational Methods",
      level: "Advanced",
      stage: "S5–S6 & introductory university",
      duration: "40 min",
      simulationId: "root-finder",
      summary:
        "Turn mathematical problems into algorithms, approximate solutions iteratively and understand numerical error using safe, interactive methods.",
      objectives: [
        "Describe an algorithm as a precise finite sequence of steps.",
        "Use iteration and bisection to approximate solutions of equations.",
        "Explain sources of numerical error and convergence.",
        "Interpret flowcharts and pseudocode for simple numerical algorithms.",
      ],
      sections: [
        {
          heading: "Algorithms and computational thinking",
          body: "An algorithm is a finite, ordered set of unambiguous steps that solves a problem. Good algorithms are correct, efficient and terminate. Decomposition breaks a problem into smaller parts; pattern recognition finds regularities; abstraction hides unnecessary detail. Pseudocode and flowcharts communicate algorithms before coding.",
        },
        {
          heading: "Iteration and numerical root finding",
          body: "Many equations cannot be solved algebraically. Numerical methods start with an estimate and improve it repeatedly. The bisection method requires a continuous function with a sign change on an interval [a, b]. Evaluate the midpoint, check the sign, and replace the half that does not contain the root. Each step halves the interval, so the error shrinks predictably.",
          formula: "Midpoint m = (a + b) ÷ 2; update interval containing sign change",
        },
        {
          heading: "Fixed-point and Newton methods",
          body: "Fixed-point iteration rewrites f(x) = 0 as x = g(x) and repeatedly substitutes xₙ₊₁ = g(xₙ); it converges when g′(x) is small near the root. Newton's method uses the tangent: xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ), converging quickly when the initial guess is close to the root. Both can diverge or fail if conditions are poor.",
          formula: "Newton: xₙ₊₁ = xₙ − f(xₙ) ÷ f′(xₙ)",
        },
        {
          heading: "Error, precision and good practice",
          body: "Rounding errors arise from representing numbers with limited digits; truncation errors arise when infinite processes are stopped early. Comparing successive approximations and using tolerance stopping criteria help control error. Test algorithms on simple cases, check units and reasonableness, and document assumptions. In scientific computing, visualising results helps detect mistakes.",
        },
      ],
      vocabulary: [
        { term: "Algorithm", meaning: "A defined sequence of steps for solving a problem." },
        { term: "Iteration", meaning: "Repeating a procedure, often using the previous result to get a better approximation." },
        { term: "Bisection method", meaning: "A root-finding method that repeatedly halves an interval containing a sign change." },
        { term: "Convergence", meaning: "The tendency of a numerical method to approach the true solution." },
        { term: "Tolerance", meaning: "An acceptable limit of error used to stop an iterative method." },
        { term: "Rounding error", meaning: "Error caused by approximating numbers to limited precision." },
      ],
      workedExamples: [
        {
          title: "One step of bisection",
          problem:
            "Use the bisection method to approximate a root of f(x) = x² − 2 on the interval [1, 2]. Perform one iteration and state the new interval.",
          steps: [
            "Check signs: f(1) = 1 − 2 = −1 < 0; f(2) = 4 − 2 = 2 > 0, so a root lies in [1, 2].",
            "Midpoint m = (1 + 2) ÷ 2 = 1.5.",
            "f(1.5) = 2.25 − 2 = 0.25 > 0.",
            "The sign change is between 1 and 1.5, so the new interval is [1, 1.5].",
          ],
          answer: "After one step, root lies in [1, 1.5]; midpoint 1.5 (true √2 ≈ 1.4142).",
        },
        {
          title: "Newton's method step",
          problem:
            "Approximate a root of f(x) = x² − 2 using Newton's method starting at x₀ = 2.",
          steps: [
            "f′(x) = 2x.",
            "x₁ = x₀ − f(x₀)/f′(x₀) = 2 − (4 − 2)/(4).",
            "x₁ = 2 − 0.5 = 1.5.",
            "Next step: f(1.5) = 0.25, f′(1.5) = 3 → x₂ = 1.5 − 0.25/3 ≈ 1.4167.",
          ],
          answer: "x₁ = 1.5, x₂ ≈ 1.4167, rapidly approaching √2 ≈ 1.4142.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A function satisfies f(0) = −4 and f(2) = 6 and is continuous. After one bisection step, which half-interval contains a root?",
          hint: "Evaluate sign at midpoint x = 1 if f(1) is given, otherwise describe the procedure.",
          solution:
            "The sign change between 0 and 2 guarantees at least one root. Compute f(1). If f(1) < 0, the root lies in [1, 2]; if f(1) > 0, it lies in [0, 1]; if f(1) = 0, x = 1 is a root.",
        },
      ],
      quiz: [
        {
          id: "math-num-1",
          question: "What is an algorithm?",
          options: [
            "A computer brand",
            "A finite sequence of clear steps to solve a problem",
            "A type of graph only",
            "A programming language",
          ],
          answer: 1,
          explanation:
            "An algorithm is a defined, finite sequence of unambiguous instructions for solving a problem or performing a computation.",
        },
        {
          id: "math-num-2",
          question:
            "What condition is needed to start the bisection method on an interval [a, b]?",
          options: [
            "f(a) and f(b) must both be positive",
            "f(a) and f(b) must have opposite signs (or one is zero)",
            "The derivative must be zero at both ends",
            "The function must be linear",
          ],
          answer: 1,
          explanation:
            "By the intermediate value theorem, a continuous function with opposite signs at a and b must have at least one root in (a, b).",
        },
      ],
    },
    {
      id: "vectors-matrices",
      title: "Vectors and Matrices",
      level: "Advanced",
      stage: "S4–S6 & introductory university",
      duration: "40 min",
      simulationId: "vector-matrix",
      summary:
        "Represent quantities with magnitude and direction as vectors, describe transformations with matrices, and compute dot products, determinants and inverses accurately.",
      objectives: [
        "Represent 2D and 3D vectors in component form and compute magnitude and direction.",
        "Add vectors, multiply by scalars and calculate dot and cross products.",
        "Multiply matrices and interpret a matrix as a linear transformation.",
        "Compute 2×2 determinants and inverses and use them to solve linear systems.",
      ],
      sections: [
        {
          heading: "Vectors as magnitude and direction",
          body: "A scalar has magnitude only, such as mass or temperature. A vector has both magnitude and direction, such as displacement or force. In a coordinate system a vector is written as components: v = (x, y) in 2D or (x, y, z) in 3D. Its magnitude is the square root of the sum of squared components. Equality of vectors requires both magnitude and direction to match, so component form is ideal for algebra.",
          formula: "v = (x, y); |v| = √(x² + y²); unit vector = v ÷ |v|",
        },
        {
          heading: "Vector operations and the dot product",
          body: "Vector addition combines components separately and corresponds to placing arrows tip-to-tail. Scalar multiplication changes length and may reverse direction. The dot product of a = (a₁, a₂) and b = (b₁, b₂) is a₁b₁ + a₂b₂ = |a||b|cos θ. It measures how much one vector points along another and is zero for perpendicular vectors. In 3D the cross product produces a vector perpendicular to both inputs.",
          formula: "a · b = a₁b₁ + a₂b₂ = |a||b| cos θ",
        },
        {
          heading: "Matrices and linear transformations",
          body: "A matrix is a rectangular array of numbers. An m × n matrix has m rows and n columns; multiplication is defined only when the inner dimensions match. A 2 × 2 matrix can be viewed as a transformation that sends the unit basis vectors to its columns, scaling, rotating, reflecting or shearing the plane. The determinant gives the signed area scale factor: a negative determinant indicates a reflection and a zero determinant means the transformation collapses area and has no inverse.",
          formula: "For A = [[a, b], [c, d]], det(A) = ad − bc; A⁻¹ = (1/det A)[[d, −b], [−c, a]]",
        },
        {
          heading: "Solving systems and geometric applications",
          body: "A system of linear equations can be written as AX = B. When det(A) ≠ 0, the unique solution is X = A⁻¹B. Geometrically, two equations in two unknowns describe two lines: intersecting lines give one solution, parallel distinct lines give none and coincident lines give infinitely many. Vectors and matrices are used throughout physics, computer graphics, data science and optimisation.",
          formula: "AX = B  ⇒  X = A⁻¹B when det(A) ≠ 0",
        },
      ],
      vocabulary: [
        { term: "Vector", meaning: "A quantity with both magnitude and direction." },
        { term: "Component", meaning: "The projection of a vector along a coordinate axis." },
        { term: "Dot product", meaning: "A scalar product a·b = |a||b|cos θ, zero for perpendicular vectors." },
        { term: "Matrix", meaning: "A rectangular array of numbers arranged in rows and columns." },
        { term: "Determinant", meaning: "For a square matrix, a scalar encoding area/volume scaling and invertibility." },
        { term: "Inverse matrix", meaning: "The matrix A⁻¹ satisfying A⁻¹A = AA⁻¹ = I when det(A) ≠ 0." },
      ],
      workedExamples: [
        {
          title: "Magnitude and direction of a vector",
          problem: "Find the magnitude and direction of v = (3, 4) measured from the positive x-axis.",
          steps: [
            "Use |v| = √(x² + y²).",
            "|v| = √(3² + 4²) = √(9 + 16) = √25 = 5.",
            "The angle satisfies tan θ = y/x = 4/3, so θ = tan⁻¹(4/3) ≈ 53.1°.",
          ],
          answer: "Magnitude 5 units, direction approximately 53.1° above the positive x-axis.",
        },
        {
          title: "Dot product and perpendicularity",
          problem: "Given a = (2, −1) and b = (3, k), find k so that a and b are perpendicular.",
          steps: [
            "Perpendicular vectors have dot product zero.",
            "a · b = 2(3) + (−1)(k) = 6 − k.",
            "Set 6 − k = 0, giving k = 6.",
          ],
          answer: "k = 6, so b = (3, 6).",
        },
        {
          title: "Solving a 2×2 system with an inverse",
          problem: "Solve 2x + y = 5 and x − y = 1 using matrices.",
          steps: [
            "Write A = [[2, 1], [1, −1]] and B = [5, 1].",
            "det(A) = (2)(−1) − (1)(1) = −3, which is non-zero so the inverse exists.",
            "A⁻¹ = (1/−3)[[−1, −1], [−1, 2]] = [[1/3, 1/3], [1/3, −2/3]].",
            "X = A⁻¹B = [(5/3 + 1/3), (5/3 − 2/3)] = [2, 1].",
            "Check: 2(2) + 1 = 5 and 2 − 1 = 1.",
          ],
          answer: "x = 2, y = 1.",
        },
      ],
      guidedPractice: [
        {
          prompt: "Compute the dot product of u = (1, 2, −1) and w = (3, 0, 2) and state whether they are perpendicular.",
          hint: "Multiply matching components and add the three products.",
          solution: "u · w = (1)(3) + (2)(0) + (−1)(2) = 3 + 0 − 2 = 1. Since the dot product is not zero, the vectors are not perpendicular.",
        },
      ],
      quiz: [
        {
          id: "math-vec-1",
          question: "What is the magnitude of the vector (6, 8)?",
          options: ["10", "14", "48", "√14"],
          answer: 0,
          explanation: "|v| = √(6² + 8²) = √(36 + 64) = √100 = 10.",
        },
        {
          id: "math-vec-2",
          question: "A 2×2 matrix A has det(A) = 0. What does this imply about the linear transformation?",
          options: [
            "It has a unique inverse",
            "It collapses area and is not invertible",
            "It is always a rotation of 90°",
            "It doubles every area",
          ],
          answer: 1,
          explanation: "A zero determinant means the columns are linearly dependent, so area is collapsed and no inverse exists.",
        },
      ],
    },
    {
      id: "sequences-series",
      title: "Sequences and Series",
      level: "Intermediate",
      stage: "S4–S6",
      duration: "35 min",
      simulationId: "sequences",
      summary:
        "Recognise arithmetic and geometric patterns, use recurrence and closed forms, and sum finite and infinite series with clear convergence conditions.",
      objectives: [
        "Distinguish arithmetic and geometric sequences and find their nth terms.",
        "Use sigma notation and sum arithmetic and geometric series.",
        "Determine when an infinite geometric series converges and calculate its sum.",
        "Apply sequences and series to growth, finance and science models.",
      ],
      sections: [
        {
          heading: "Patterns, sequences and notation",
          body: "A sequence is an ordered list of numbers, often defined by a formula for the nth term uₙ or by a recurrence such as uₙ₊₁ = f(uₙ). A series is the sum of the terms of a sequence. Sigma notation compactly writes sums: Σ from k=1 to n of uₖ. Always state the starting index, because changing it changes the sum.",
          formula: "Σₖ₌₁ⁿ uₖ = u₁ + u₂ + … + uₙ",
        },
        {
          heading: "Arithmetic sequences and series",
          body: "An arithmetic sequence has a constant common difference d, so uₙ = a + (n − 1)d where a is the first term. Its graph is a straight line because terms change by a fixed amount each step. The sum of the first n terms is n/2 times the sum of the first and last terms, or n/2[2a + (n − 1)d].",
          formula: "uₙ = a + (n − 1)d; Sₙ = n/2 [2a + (n − 1)d]",
        },
        {
          heading: "Geometric sequences and series",
          body: "A geometric sequence has a constant ratio r, so uₙ = a·rⁿ⁻¹. Population growth, compound interest and radioactive decay are geometric models. The sum of the first n terms is Sₙ = a(1 − rⁿ)/(1 − r) for r ≠ 1. When |r| < 1, the infinite sum converges to S∞ = a/(1 − r); when |r| ≥ 1, the terms do not tend to zero and the infinite series diverges.",
          formula: "uₙ = a rⁿ⁻¹; S∞ = a/(1 − r) for |r| < 1",
        },
        {
          heading: "Modelling and checking",
          body: "Before applying a formula, identify whether the pattern is arithmetic, geometric or neither. Check the first few terms by hand and consider the domain: sequence indices are positive whole numbers. In applied problems, state what n represents and whether a discrete or continuous model is appropriate; for example, annual compound interest uses r = 1 + rate/100.",
        },
      ],
      vocabulary: [
        { term: "Sequence", meaning: "An ordered list of terms, often indexed by positive integers." },
        { term: "Series", meaning: "The sum of the terms of a sequence." },
        { term: "Common difference", meaning: "The constant difference between consecutive terms of an arithmetic sequence." },
        { term: "Common ratio", meaning: "The constant multiplier between consecutive terms of a geometric sequence." },
        { term: "Convergence", meaning: "A series converges when its partial sums approach a finite limit." },
        { term: "Sigma notation", meaning: "Compact notation Σ for summing terms over an index range." },
      ],
      workedExamples: [
        {
          title: "Sum of an arithmetic series",
          problem: "Find the 12th term and the sum of the first 12 terms of 7, 11, 15, …",
          steps: [
            "First term a = 7 and common difference d = 4.",
            "u₁₂ = a + 11d = 7 + 11(4) = 51.",
            "S₁₂ = 12/2 (7 + 51) = 6 × 58 = 348.",
          ],
          answer: "The 12th term is 51 and the sum of the first 12 terms is 348.",
        },
        {
          title: "Infinite geometric series",
          problem: "Find the sum to infinity of 18 + 6 + 2 + … and explain why it converges.",
          steps: [
            "The ratio r = 6/18 = 1/3, so |r| < 1 and the series converges.",
            "Use S∞ = a/(1 − r) with a = 18.",
            "S∞ = 18/(1 − 1/3) = 18/(2/3) = 27.",
          ],
          answer: "S∞ = 27.",
        },
        {
          title: "Compound growth as a geometric sequence",
          problem: "A town of 12,000 people grows by 3% each year. Find its population after 5 years.",
          steps: [
            "Each year multiplies by 1 + 3/100 = 1.03.",
            "This is a geometric sequence with a = 12,000 and r = 1.03.",
            "After 5 years: 12,000 × 1.03⁵.",
            "1.03⁵ ≈ 1.159274, so population ≈ 13,911.",
          ],
          answer: "Approximately 13,911 people after 5 years.",
        },
      ],
      guidedPractice: [
        {
          prompt: "A geometric series has first term 8 and common ratio −1/2. Does the infinite series converge, and if so what is its sum?",
          hint: "Check |r| < 1, then substitute into a/(1 − r).",
          solution: "Here |−1/2| = 1/2 < 1, so it converges. S∞ = 8/(1 − (−1/2)) = 8/(3/2) = 16/3 ≈ 5.33.",
        },
      ],
      quiz: [
        {
          id: "math-seq-1",
          question: "What is the 10th term of the arithmetic sequence 4, 9, 14, …?",
          options: ["49", "50", "54", "44"],
          answer: 0,
          explanation: "a = 4, d = 5, so u₁₀ = 4 + (10 − 1)5 = 4 + 45 = 49.",
        },
        {
          id: "math-seq-2",
          question: "For which common ratios does the infinite geometric series Σ a rⁿ converge?",
          options: ["|r| > 1", "|r| = 1 only", "|r| < 1", "Every real r"],
          answer: 2,
          explanation: "The terms a rⁿ must tend to zero, which happens for geometric sequences exactly when |r| < 1.",
        },
      ],
    },
    {
      id: "sets-counting",
      title: "Sets, Venn Diagrams and Counting Principles",
      level: "Foundation",
      stage: "S1–S3 (REB 2026)",
      duration: "40 min",
      summary: "Use set notation and Venn diagrams to describe relationships, then apply systematic counting, permutations and combinations to finite problems.",
      objectives: [
        "Represent sets using roster and set-builder notation.",
        "Use union, intersection, complement, subset and universal-set notation.",
        "Interpret and complete two-set and three-set Venn diagrams.",
        "Apply the addition and multiplication counting principles.",
        "Distinguish ordered arrangements from unordered selections.",
        "Calculate simple permutations and combinations and explain which is appropriate.",
        "Represent simple propositions using negation, conjunction, disjunction and implication.",
        "Construct and interpret truth tables for compound statements."
      ],
      sections: [
        { heading: "Sets and notation", body: "A set is a well-defined collection of distinct objects. A set can be described by listing its elements or by stating a rule that identifies them. The universal set U contains all objects being considered. The empty set ∅ has no elements. If every element of A belongs to B, A is a subset of B.", formula: "A ⊆ B;  ∅;  n(A) = number of elements in A" },
        { heading: "Union, intersection and complement", body: "The union A ∪ B contains elements in A or B or both. The intersection A ∩ B contains elements common to both sets. The complement A′ contains elements in the universal set that are not in A. A clear Venn diagram helps prevent double-counting.", formula: "n(A ∪ B) = n(A) + n(B) − n(A ∩ B)" },
        { heading: "Venn diagrams and counting elements", body: "In a two-set Venn diagram, place the intersection first, then the elements in only A and only B, and finally those outside both sets. For three sets, carefully account for the central three-way intersection before filling pair-only regions. The total in the universal set includes every region, including the outside region." },
        { heading: "Addition and multiplication principles", body: "If a task can be completed by one of several mutually exclusive alternatives, add the numbers of ways. If a task consists of successive independent choices, multiply the number of options at each stage. Check whether choices are restricted or repeated before multiplying.", formula: "Successive choices: n₁ × n₂ × … × nₖ" },
        { heading: "Permutations and combinations", body: "A permutation is an arrangement in which order matters. A combination is a selection in which order does not matter. For n distinct objects chosen r at a time, the number of permutations is n!/(n−r)! and the number of combinations is n!/[r!(n−r)!]. The factorial n! is the product of positive integers from 1 to n, with 0! = 1.", formula: "ⁿPᵣ = n!/(n−r)!;  ⁿCᵣ = n!/[r!(n−r)!]" },
        { heading: "Mathematical logic and truth tables", body: "A proposition is a statement that is either true or false. The negation ¬p reverses its truth value. The conjunction p ∧ q is true only when both statements are true; the inclusive disjunction p ∨ q is true when at least one is true. The implication p → q is false only when p is true and q is false. A truth table lists all possible truth-value combinations and helps test compound statements. The converse q → p is not generally equivalent to p → q.", formula: "¬p;  p ∧ q;  p ∨ q;  p → q" },
      ],
      vocabulary: [
        { term: "Universal set", meaning: "The complete collection of elements under consideration." },
        { term: "Subset", meaning: "A set whose every element is also in another set." },
        { term: "Union", meaning: "Set containing elements in either or both of two sets." },
        { term: "Intersection", meaning: "Set containing elements common to two or more sets." },
        { term: "Complement", meaning: "Elements in the universal set that are not in a specified set." },
        { term: "Permutation", meaning: "An ordered arrangement of selected objects." },
        { term: "Combination", meaning: "An unordered selection of objects." },
        { term: "Factorial", meaning: "Product of the positive integers up to a given whole number." },
        { term: "Proposition", meaning: "A statement that has a definite truth value, true or false." },
        { term: "Negation", meaning: "Logical operation that reverses the truth value of a proposition." },
        { term: "Conjunction", meaning: "Compound statement that is true only when both component propositions are true." },
        { term: "Disjunction", meaning: "Inclusive OR statement that is true when at least one component proposition is true." },
        { term: "Implication", meaning: "Conditional statement p → q, false only when p is true and q is false." }
      ],
      workedExamples: [
        { title: "Using a two-set Venn diagram", problem: "In a group of 40 learners, 22 study Biology, 18 study Chemistry and 7 study both. How many study at least one subject, and how many study neither?", steps: ["Use n(B ∪ C) = n(B) + n(C) − n(B ∩ C).", "n(B ∪ C) = 22 + 18 − 7 = 33.", "Neither = 40 − 33 = 7."], answer: "33 study at least one subject; 7 study neither." },
        {
          title: "Evaluating a logical implication",
          problem: "Let p mean 'a whole number is divisible by 4' and q mean 'the number is even'. Is p → q true for n = 12 and n = 10?",
          steps: [
            "For n = 12, p is true and q is true, so p → q is true.",
            "For n = 10, p is false and q is true.",
            "An implication with a false antecedent is true in a truth table."
          ],
          answer: "The implication is true for both 12 and 10; 10 does not satisfy p, so it does not disprove p → q."
        },
        { title: "Choosing a committee", problem: "How many different committees of 3 learners can be selected from 8 learners if order does not matter?", steps: ["Order does not matter, so use combinations.", "⁸C₃ = 8!/[3!5!].", "Simplify to (8 × 7 × 6)/(3 × 2 × 1) = 56."], answer: "There are 56 possible committees." }
      ],
      guidedPractice: [
        { prompt: "A code consists of one letter chosen from A, B, C, D followed by one digit from 0 to 9. Repetition is allowed. How many codes are possible?", hint: "There are two successive choices; multiply their numbers of options.", solution: "4 × 10 = 40 possible codes." }
      ],
      quiz: [
        { id: "math-sets-1", question: "What does A ∩ B represent?", options: ["Elements in A or B", "Elements common to A and B", "Elements outside A", "All elements in the universal set"], answer: 1, explanation: "The intersection contains elements that belong to both sets." },
        { id: "math-sets-2", question: "When should a combination be used?", options: ["When order matters", "When selecting without regard to order", "Only when repetition is allowed", "Only for two objects"], answer: 1, explanation: "A combination counts selections where changing the order does not create a new outcome." },
        { id: "math-sets-3", question: "If two successive choices have 3 and 5 options, how many outcomes are possible when every pairing is allowed?", options: ["8", "15", "2", "35"], answer: 1, explanation: "The multiplication principle gives 3 × 5 = 15 outcomes." },
        { id: "math-sets-4", question: "When is an implication p → q false?", options: ["When p and q are both true", "When p is false and q is true", "When p is true and q is false", "When both are false"], answer: 2, explanation: "A conditional p → q is false only when its antecedent p is true and its consequent q is false." }
      ]
    },
    {
      id: "complex-numbers",
      simulationId: "complex-plane",
      title: "Complex Numbers and the Argand Plane",
      level: "Advanced",
      stage: "S6 Core (REB 2026)",
      duration: "45 min",
      summary: "Represent complex numbers algebraically and geometrically, perform operations, calculate modulus and argument, and solve basic quadratic equations with non-real roots.",
      objectives: [
        "Define the imaginary unit and express a complex number in a + bi form.",
        "Add, subtract and multiply complex numbers.",
        "Divide complex numbers using the complex conjugate.",
        "Represent complex numbers on an Argand diagram.",
        "Calculate modulus and argument and interpret them geometrically.",
        "Solve quadratic equations that have complex roots."
      ],
      sections: [
        { heading: "The imaginary unit and complex-number form", body: "The imaginary unit i is defined by i² = −1. A complex number is written z = a + bi, where a is the real part and b is the imaginary part. Real numbers have b = 0, while purely imaginary numbers have a = 0. Powers of i repeat in a cycle of four.", formula: "i² = −1;  i³ = −i;  i⁴ = 1;  z = a + bi" },
        { heading: "Operations with complex numbers", body: "Add and subtract complex numbers by collecting real and imaginary parts separately. Multiply by expanding brackets and replacing i² with −1. For division, multiply numerator and denominator by the conjugate of the denominator so the denominator becomes real.", formula: "(a + bi)(c + di) = (ac − bd) + (ad + bc)i" },
        { heading: "Conjugate and modulus", body: "The complex conjugate of z = a + bi is z̄ = a − bi. The product z z̄ = a² + b² is real and non-negative. The modulus is the distance from the origin to the point representing z on the Argand plane.", formula: "z̄ = a − bi;  |z| = √(a² + b²)" },
        { heading: "The Argand plane and argument", body: "The Argand plane represents the real part on the horizontal axis and the imaginary part on the vertical axis. The complex number a + bi is plotted as the point (a, b). The argument is the angle measured from the positive real axis to the line joining the origin to the point; choose the correct quadrant rather than relying on the tangent ratio alone.", formula: "arg(z) = θ;  tan θ = b/a (with quadrant considered)" },
        { heading: "Complex roots of quadratic equations", body: "A quadratic with negative discriminant has no real roots but has a pair of complex conjugate roots when its coefficients are real. Use the quadratic formula and simplify square roots of negative numbers using i. Complex numbers extend the number system so polynomial equations can be solved consistently.", formula: "x = [−b ± √(b² − 4ac)]/(2a)" }
      ],
      vocabulary: [
        { term: "Imaginary unit", meaning: "The number i defined by i² = −1." },
        { term: "Complex number", meaning: "A number expressible as a + bi with real a and b." },
        { term: "Conjugate", meaning: "For a + bi, the conjugate is a − bi." },
        { term: "Modulus", meaning: "Distance of a complex number from the origin on the Argand plane." },
        { term: "Argument", meaning: "Angle from the positive real axis to the complex number's position vector." },
        { term: "Argand plane", meaning: "A coordinate plane used to represent real and imaginary parts." }
      ],
      workedExamples: [
        { title: "Multiplying complex numbers", problem: "Calculate (2 + 3i)(1 − 2i).", steps: ["Expand: 2 − 4i + 3i − 6i².", "Use i² = −1, so −6i² = +6.", "Collect real and imaginary parts: 8 − i."], answer: "8 − i." },
        { title: "Finding modulus and conjugate", problem: "For z = 3 − 4i, find its conjugate and modulus.", steps: ["Change the sign of the imaginary part to get the conjugate: 3 + 4i.", "Use |z| = √(a² + b²).", "|z| = √(3² + (−4)²) = √25 = 5."], answer: "Conjugate = 3 + 4i; modulus = 5." }
      ],
      guidedPractice: [
        { prompt: "Solve x² + 4x + 13 = 0, giving your answers in a + bi form.", hint: "Use the quadratic formula; the discriminant is negative.", solution: "x = [−4 ± √(16 − 52)]/2 = [−4 ± √(−36)]/2 = −2 ± 3i." }
      ],
      quiz: [
        { id: "math-complex-1", question: "What is i²?", options: ["1", "−1", "i", "−i"], answer: 1, explanation: "The imaginary unit is defined by i² = −1." },
        { id: "math-complex-2", question: "What is the conjugate of 5 + 2i?", options: ["−5 + 2i", "5 − 2i", "−5 − 2i", "2 + 5i"], answer: 1, explanation: "The conjugate keeps the real part and changes the sign of the imaginary part." },
        { id: "math-complex-3", question: "What is the modulus of 6 + 8i?", options: ["10", "14", "2", "100"], answer: 0, explanation: "|z| = √(6² + 8²) = √100 = 10." }
      ]
    },
    {
      id: "probability-distributions",
      title: "Conditional Probability and Random Variables",
      level: "Advanced",
      stage: "S5–S6 Core (REB 2026)",
      duration: "50 min",
      simulationId: "probability",
      summary: "Use conditional probability, discrete random variables, expectation and standard probability distributions to model uncertain outcomes.",
      objectives: [
        "Distinguish mutually exclusive and independent events.",
        "Calculate conditional probabilities from tables, tree diagrams and set relationships.",
        "Use the multiplication rule and recognise when events are dependent.",
        "Define a discrete random variable and construct its probability distribution.",
        "Calculate the expectation and variance of a discrete random variable.",
        "Identify suitable binomial and normal distribution models and state their assumptions."
      ],
      sections: [
        { heading: "Events, independence and conditional probability", body: "The probability of an event A given that B has occurred is written P(A|B). It is calculated by restricting attention to outcomes in B. Events A and B are independent when learning that B occurred does not change the probability of A. Mutually exclusive events cannot occur together; they are not generally independent unless one event has probability zero.", formula: "P(A|B) = P(A ∩ B)/P(B), for P(B) > 0" },
        { heading: "Multiplication rule and tree diagrams", body: "The multiplication rule connects joint and conditional probabilities. For a sequence of events, multiply along a branch of a probability tree, then add the probabilities of mutually exclusive branches that satisfy the required outcome. For independent events, the conditional probability equals the original probability. For sampling without replacement, probabilities usually change after each selection.", formula: "P(A ∩ B) = P(A)P(B|A)" },
        { heading: "Discrete random variables", body: "A random variable assigns a numerical value to each outcome of a random process. A discrete random variable takes a countable set of possible values. A probability distribution lists each value and its probability. All probabilities must be between zero and one and their total must equal one.", formula: "ΣP(X = x) = 1" },
        { heading: "Expectation and variance", body: "The expected value is the long-run average value over many repetitions, not a promise about the next result. For a discrete variable, multiply each possible value by its probability and add. Variance measures spread around the expected value; standard deviation is the square root of variance.", formula: "E(X) = ΣxP(X=x);  Var(X) = E(X²) − [E(X)]²" },
        { heading: "Binomial distribution", body: "A binomial model counts the number of successes in a fixed number n of independent trials, each with the same success probability p. Each trial has two outcomes for the model, and the trials must satisfy the independence and constant-probability assumptions. If these assumptions do not hold, a binomial model may be inappropriate.", formula: "P(X = r) = ⁿCᵣ pʳ(1−p)ⁿ⁻ʳ;  E(X)=np;  Var(X)=np(1−p)" },
        { heading: "Normal distribution and model choice", body: "The normal distribution is a continuous, symmetric, bell-shaped model described by its mean μ and standard deviation σ. Standardisation converts a value to a z-score, measuring how many standard deviations it lies from the mean. A model should be chosen because its assumptions fit the context, not simply because it makes a calculation convenient.", formula: "z = (x − μ)/σ" }
      ],
      vocabulary: [
        { term: "Conditional probability", meaning: "Probability of an event when another event is known to have occurred." },
        { term: "Independent events", meaning: "Events where the occurrence of one does not change the probability of the other." },
        { term: "Random variable", meaning: "A numerical value assigned to each outcome of a random process." },
        { term: "Probability distribution", meaning: "A listing or model of the possible values of a random variable and their probabilities." },
        { term: "Expectation", meaning: "The probability-weighted long-run average value of a random variable." },
        { term: "Variance", meaning: "A measure of the spread of a random variable around its expected value." },
        { term: "Binomial distribution", meaning: "Distribution for the number of successes in a fixed number of independent, identical-probability trials." },
        { term: "Normal distribution", meaning: "A continuous symmetric distribution described by its mean and standard deviation." }
      ],
      workedExamples: [
        { title: "Conditional probability without replacement", problem: "A bag contains 3 red and 2 blue counters. Two counters are selected without replacement. Given that the first is red, what is the probability that the second is red?", steps: ["After a red counter is selected, 2 red and 2 blue counters remain.", "There are 4 counters remaining, of which 2 are red.", "P(second red | first red) = 2/4 = 1/2."], answer: "The conditional probability is 1/2." },
        { title: "Expected value of a discrete variable", problem: "A random variable X takes values 0, 1 and 2 with probabilities 0.2, 0.5 and 0.3. Find E(X).", steps: ["Use E(X) = ΣxP(X=x).", "E(X) = 0(0.2) + 1(0.5) + 2(0.3).", "E(X) = 0 + 0.5 + 0.6 = 1.1."], answer: "E(X) = 1.1." }
      ],
      guidedPractice: [
        { prompt: "A fair coin is tossed 4 times. Let X be the number of heads. State n and p for a binomial model, then calculate the expected number of heads.", hint: "There are four independent trials, and the probability of a head on each trial is one half.", solution: "n = 4 and p = 0.5. E(X) = np = 4 × 0.5 = 2 heads." }
      ],
      quiz: [
        { id: "math-prob-dist-1", question: "What does P(A|B) mean?", options: ["Probability of A and B both not occurring", "Probability of A given that B has occurred", "Probability of A or B only", "Probability that A and B are mutually exclusive"], answer: 1, explanation: "The vertical bar means 'given'; the sample space is restricted to outcomes where B occurred." },
        { id: "math-prob-dist-2", question: "Which condition is required for a binomial model?", options: ["The success probability changes every trial", "Trials are independent with a constant success probability", "There must be three outcomes per trial", "The number of trials is unlimited"], answer: 1, explanation: "A binomial model requires a fixed number of independent trials with the same success probability and two model outcomes per trial." },
        { id: "math-prob-dist-3", question: "What does the expected value represent?", options: ["The guaranteed result of the next trial", "The most likely individual outcome in every distribution", "The long-run probability-weighted average", "The largest possible value"], answer: 2, explanation: "Expectation is the long-run average over repeated trials, not a guaranteed next outcome." }
      ]
    },
  ]),
};
