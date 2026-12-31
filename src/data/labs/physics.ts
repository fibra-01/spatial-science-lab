import type { LabData } from "./types";
import { enrichLessons } from "./enrichment";

export const physicsLab: LabData = {
  id: "physics",
  name: "Physics Laboratory",
  shortName: "Physics",
  code: "03",
  tagline: "Explore the rules of the physical world.",
  description:
    "Investigate motion, forces, energy, electricity, waves, optics, thermal physics and magnetism with interactive simulations and guided problem-solving.",
  accent: "#5b6f8f",
  accentSoft: "#eef1f6",
  accentDeep: "#40516c",
  stageInfo: "Rwanda S1–S6 · Advanced high-school & introductory university",
  lessons: enrichLessons([
    {
      id: "measurements-vectors",
      title: "Measurements, Units and Vectors",
      level: "Foundation",
      stage: "S1–S3",
      duration: "30 min",
      simulationId: "units",
      summary:
        "Master SI units, precision and uncertainty, and learn to resolve vectors into components and add them graphically.",
      objectives: [
        "Use SI units and convert between common prefixes and units.",
        "Distinguish scalars from vectors with examples.",
        "Resolve a vector into perpendicular components using trigonometry.",
        "Add perpendicular vectors to find a resultant magnitude and direction.",
        "Estimate instrument resolution and distinguish random from systematic errors.",
        "Combine absolute or percentage uncertainties appropriately in calculated quantities.",
        "Use graph gradients and intercepts to interpret experimental relationships with units.",
      ],
      sections: [
        {
          heading: "SI units and measurement",
          body: "Physics depends on reliable measurement. The International System (SI) has seven base units, including metre (m), kilogram (kg), second (s), ampere (A), kelvin (K) and mole (mol). Derived units combine base units, for example newton = kg·m/s². Prefixes such as kilo (10³), centi (10⁻²) and milli (10⁻³) scale units conveniently. Every measurement has uncertainty; repeating readings and using appropriate instruments improves reliability.",
          formula: "1 km = 1000 m · 1 mA = 10⁻³ A · 1 kN = 1000 N",
        },
        {
          heading: "Scalars and vectors",
          body: "A scalar has magnitude only, such as mass, time, temperature, speed and energy. A vector has both magnitude and direction, such as displacement, velocity, acceleration, force and momentum. Vector arrows are drawn to scale; the length represents magnitude and the arrowhead shows direction. Two vectors are equal only if both magnitude and direction match.",
        },
        {
          heading: "Resolving and combining vectors",
          body: "A vector at angle θ to the horizontal has horizontal component x = F cos θ and vertical component y = F sin θ. For perpendicular components, the resultant magnitude is found using Pythagoras and its direction using tan θ = opposite ÷ adjacent. Vector addition can also be done tip-to-tail.",
          formula: "Fₓ = F cos θ, F_y = F sin θ, R = √(Fₓ² + F_y²), tan θ = F_y ÷ Fₓ",
        },
        {
          heading: "Uncertainty and significant figures",
          body: "When reading instruments, estimate uncertainty from the smallest scale division; for example a ruler marked in millimetres may have ±0.05 cm uncertainty. In calculations, keep appropriate significant figures and quote uncertainties sensibly. Percentage uncertainty = (uncertainty ÷ reading) × 100%.",
          formula: "% uncertainty = (absolute uncertainty ÷ measured value) × 100%",
        },
        {
          heading: "Instrument resolution and sources of error",
          body: "The resolution of an instrument is the smallest change it can display or reliably distinguish. For an analogue scale, a reading uncertainty is often estimated as half the smallest division; for a digital display, a common starting estimate is one unit in the last displayed digit, unless the instrument specification states otherwise. Random errors cause readings to vary and can be reduced by repeats; systematic errors shift results consistently and are not removed by averaging. Record the instrument, units and uncertainty with the measurement.",
        },
        {
          heading: "Combining uncertainties",
          body: "For a sum or difference, add the absolute uncertainties as a conservative estimate. For a product or quotient, add the percentage uncertainties. Convert a percentage uncertainty back to an absolute uncertainty using the calculated result. These rules provide an estimate of the uncertainty range and should be applied consistently with the measurement model and significant figures.",
          formula: "For addition/subtraction: ΔQ ≈ ΔA + ΔB; for multiplication/division: %ΔQ ≈ %ΔA + %ΔB",
        },
        {
          heading: "Graph-based experimental analysis",
          body: "Plot the dependent variable against the independent variable, with labelled axes, units and an appropriate scale. Use a line or curve of best fit rather than joining every point mechanically. The gradient is the change in vertical quantity divided by the change in horizontal quantity, so its units follow from the axes. The intercept may have a physical meaning, such as an initial value or offset. Compare the pattern with the model and consider scatter and uncertainty before drawing a conclusion.",
        },
      ],
      vocabulary: [
        { term: "Scalar", meaning: "A quantity with magnitude only." },
        { term: "Vector", meaning: "A quantity with both magnitude and direction." },
        { term: "Resultant", meaning: "A single vector that has the same effect as two or more vectors combined." },
        { term: "Component", meaning: "The part of a vector along a chosen axis." },
        { term: "SI unit", meaning: "A standard internationally agreed unit of measurement." },
        { term: "Uncertainty", meaning: "The range within which a measured value is likely to lie." },
        { term: "Resolution", meaning: "The smallest change in a quantity that an instrument can distinguish or display." },
        { term: "Random error", meaning: "Unpredictable variation between repeated measurements." },
        { term: "Systematic error", meaning: "A consistent bias that shifts measurements in the same direction." },
      ],
      workedExamples: [
        {
          title: "Resolving a force",
          problem:
            "A rope pulls a sled with force 50 N at 30° above the horizontal. Find the horizontal and vertical components.",
          steps: [
            "Horizontal component Fₓ = F cos θ = 50 × cos 30°.",
            "cos 30° ≈ 0.866, so Fₓ ≈ 43.3 N.",
            "Vertical component F_y = F sin θ = 50 × sin 30° = 50 × 0.5 = 25 N.",
          ],
          answer: "Horizontal ≈ 43.3 N; vertical = 25 N.",
        },
        {
          title: "Combining measurement uncertainties",
          problem: "A rectangle has measured length 10.0 ± 0.1 cm and width 5.0 ± 0.1 cm. Estimate its area and percentage uncertainty.",
          steps: [
            "Area A = length × width = 10.0 × 5.0 = 50.0 cm².",
            "Percentage uncertainty in length = (0.1/10.0) × 100% = 1%.",
            "Percentage uncertainty in width = (0.1/5.0) × 100% = 2%.",
            "For a product, add percentage uncertainties: 1% + 2% = 3%.",
            "Absolute uncertainty in area = 3% of 50.0 = 1.5 cm²."
          ],
          answer: "Area ≈ 50.0 ± 1.5 cm² (about 3% uncertainty)."
        },
        {
          title: "Adding perpendicular vectors",
          problem:
            "A student walks 3.0 m east, then 4.0 m north. Find the magnitude and direction of the displacement.",
          steps: [
            "The components are perpendicular: east 3.0 m, north 4.0 m.",
            "Magnitude R = √(3.0² + 4.0²) = √(9 + 16) = √25 = 5.0 m.",
            "Direction θ = tan⁻¹(4.0 ÷ 3.0) ≈ 53° north of east.",
          ],
          answer: "Displacement 5.0 m at about 53° north of east.",
        },
      ],
      guidedPractice: [
        {
          prompt: "A time measurement is 2.50 ± 0.01 s. Calculate its percentage uncertainty.",
          hint: "Percentage uncertainty = (absolute uncertainty ÷ measured value) × 100%.",
          solution: "(0.01 ÷ 2.50) × 100% = 0.4%."
        },
        {
          prompt:
            "A force of 80 N acts at 60° to the horizontal. Calculate its vertical component.",
          hint: "Vertical component uses sin θ.",
          solution: "F_y = 80 sin 60° = 80 × 0.866 ≈ 69.3 N.",
        },
      ],
      quiz: [
        {
          id: "phys-meas-1",
          question: "Which of the following is a vector quantity?",
          options: ["Mass", "Temperature", "Displacement", "Energy"],
          answer: 2,
          explanation:
            "Displacement has both magnitude (how far) and direction, so it is a vector. The others are scalars.",
        },
        {
          id: "phys-meas-3",
          question: "When estimating uncertainty for a product of two measured quantities, which approach is commonly used?",
          options: ["Add the absolute uncertainties only", "Add the percentage uncertainties", "Subtract the percentage uncertainties", "Ignore the uncertainty of the smaller value"],
          answer: 1,
          explanation: "For a product or quotient, percentage uncertainties are added as a conservative estimate."
        },
        {
          id: "phys-meas-2",
          question:
            "A force of 100 N acts at 37° above the horizontal. Taking sin 37° ≈ 0.60 and cos 37° ≈ 0.80, the horizontal component is:",
          options: ["60 N", "80 N", "100 N", "120 N"],
          answer: 1,
          explanation: "Fₓ = F cos θ = 100 × 0.80 = 80 N.",
        },
      ],
    },
    {
      id: "kinematics",
      title: "Kinematics: Describing Motion",
      level: "Foundation",
      stage: "S1–S4",
      duration: "35 min",
      simulationId: "projectile",
      summary:
        "Describe motion with displacement, velocity and acceleration, interpret motion graphs and solve constant-acceleration problems.",
      objectives: [
        "Distinguish distance from displacement and speed from velocity.",
        "Interpret displacement–time and velocity–time graphs.",
        "Apply the equations of uniformly accelerated motion.",
        "Solve projectile motion problems by separating horizontal and vertical motion.",
      ],
      sections: [
        {
          heading: "Position, displacement and velocity",
          body: "Distance is a scalar total path length; displacement is a vector change in position. Speed is distance per unit time; velocity is displacement per unit time. Average velocity = total displacement ÷ total time. Acceleration is the rate of change of velocity, measured in m/s².",
          formula: "v = Δs ÷ t; a = (v − u) ÷ t",
        },
        {
          heading: "Motion graphs",
          body: "On a displacement–time graph, the gradient gives velocity; a straight line means constant velocity. On a velocity–time graph, the gradient gives acceleration and the area between the graph and time axis gives displacement. Curved graphs indicate changing acceleration.",
        },
        {
          heading: "Equations of constant acceleration",
          body: "When acceleration is constant, the SUVAT equations relate initial velocity u, final velocity v, acceleration a, displacement s and time t. Choose the equation containing the known and unknown quantities. For free fall near Earth's surface, ignore air resistance and use a = g ≈ 9.8 m/s² downward.",
          formula: "v = u + at · s = ut + ½at² · v² = u² + 2as · s = ½(u + v)t",
        },
        {
          heading: "Projectile motion",
          body: "A projectile moves under gravity alone after launch. Horizontal and vertical motions are independent: horizontal velocity stays constant (ignoring air resistance), while vertical motion accelerates downward at g. At maximum height, vertical velocity is zero while horizontal velocity continues. Range depends on launch speed and angle, with 45° giving maximum range over level ground.",
          formula: "Range = u² sin(2θ) ÷ g; Max height = u² sin²θ ÷ (2g)",
        },
      ],
      vocabulary: [
        { term: "Displacement", meaning: "Change in position in a particular direction." },
        { term: "Velocity", meaning: "Rate of change of displacement with time." },
        { term: "Acceleration", meaning: "Rate of change of velocity with time." },
        { term: "Projectile", meaning: "An object moving under gravity after being launched, with no propulsion." },
        { term: "Free fall", meaning: "Motion under gravity alone, with negligible air resistance." },
      ],
      workedExamples: [
        {
          title: "Using SUVAT",
          problem:
            "A car accelerates uniformly from rest to 20 m/s in 8.0 s. Find its acceleration and distance travelled.",
          steps: [
            "u = 0, v = 20 m/s, t = 8.0 s.",
            "a = (v − u) ÷ t = (20 − 0) ÷ 8.0 = 2.5 m/s².",
            "s = ut + ½at² = 0 + ½ × 2.5 × 8.0² = 1.25 × 64 = 80 m.",
          ],
          answer: "Acceleration 2.5 m/s²; distance 80 m.",
        },
        {
          title: "Projectile components",
          problem:
            "A ball is launched at 20 m/s at 30° above the horizontal. Find its initial horizontal and vertical velocity components (g = 9.8 m/s²).",
          steps: [
            "uₓ = u cos 30° = 20 × 0.866 ≈ 17.3 m/s.",
            "u_y = u sin 30° = 20 × 0.5 = 10 m/s.",
            "Time to maximum height: t = u_y ÷ g = 10 ÷ 9.8 ≈ 1.02 s.",
            "Maximum height: h = u_y² ÷ (2g) = 100 ÷ 19.6 ≈ 5.1 m.",
          ],
          answer: "Horizontal 17.3 m/s, vertical 10 m/s; max height ≈ 5.1 m at ≈ 1.02 s.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "On a velocity–time graph, a line runs from (0 s, 0 m/s) to (5 s, 15 m/s). Find the acceleration and displacement over 5 s.",
          hint: "Acceleration is gradient; displacement is area under the graph.",
          solution:
            "a = (15 − 0) ÷ (5 − 0) = 3 m/s². Area = ½ × base × height = ½ × 5 × 15 = 37.5 m.",
        },
      ],
      quiz: [
        {
          id: "phys-kin-1",
          question:
            "An object changes velocity from 4 m/s to 16 m/s in 6 s. What is its average acceleration?",
          options: ["2 m/s²", "3 m/s²", "4 m/s²", "12 m/s²"],
          answer: 0,
          explanation: "a = (16 − 4) ÷ 6 = 12 ÷ 6 = 2 m/s².",
        },
        {
          id: "phys-kin-2",
          question:
            "For a projectile launched over level ground (ignoring air resistance), what happens to the horizontal velocity component during flight?",
          options: [
            "It increases steadily",
            "It decreases steadily",
            "It remains constant",
            "It becomes zero at maximum height",
          ],
          answer: 2,
          explanation:
            "Gravity acts only vertically, so there is no horizontal acceleration (ignoring air resistance); horizontal velocity stays constant.",
        },
      ],
    },
    {
      id: "forces-newton",
      title: "Forces and Newton's Laws",
      level: "Intermediate",
      stage: "S2–S5",
      duration: "35 min",
      simulationId: "forces",
      summary:
        "Understand force as an interaction, apply Newton's laws to free-body diagrams and solve problems involving friction and inclined planes.",
      objectives: [
        "Identify forces acting on an object and draw free-body diagrams.",
        "Apply Newton's first, second and third laws of motion.",
        "Use F = ma to solve problems with resultant forces.",
        "Explain friction, normal contact force and terminal velocity.",
      ],
      sections: [
        {
          heading: "Forces and interactions",
          body: "A force is a push or pull that can change an object's motion or shape, measured in newtons (N). Forces are interactions between objects. Common forces include weight (W = mg downward), normal contact force perpendicular to a surface, tension in strings, friction opposing relative motion, and applied pushes or pulls. Forces are vectors and must be combined correctly.",
          formula: "W = mg (g ≈ 9.8 N/kg)",
        },
        {
          heading: "Newton's laws",
          body: "Newton's first law: an object stays at rest or moves at constant velocity unless a resultant force acts on it (inertia). Newton's second law: resultant force = mass × acceleration (F_net = ma). Newton's third law: when object A exerts a force on B, B exerts an equal and opposite force on A; these act on different objects and never cancel on the same body.",
          formula: "F_net = ma",
        },
        {
          heading: "Friction and terminal velocity",
          body: "Friction opposes relative motion and converts kinetic energy to thermal energy. Static friction prevents motion up to a maximum; kinetic friction acts while sliding. For a falling object, air resistance increases with speed until it equals weight, giving zero resultant force and constant terminal velocity. Skydivers reduce terminal velocity by opening a parachute, increasing drag.",
        },
        {
          heading: "Inclined planes and connected objects",
          body: "On a frictionless incline at angle θ, the component of weight along the slope is mg sin θ, while the normal force is mg cos θ. For connected objects, treat the system to find acceleration using total mass, then isolate one object to find tension. Always draw a free-body diagram first.",
          formula: "Down slope: F = mg sin θ · Normal: N = mg cos θ",
        },
      ],
      vocabulary: [
        { term: "Resultant force", meaning: "The single force that has the same effect as all forces acting on an object combined." },
        { term: "Inertia", meaning: "The tendency of an object to resist changes in its state of motion." },
        { term: "Newton's second law", meaning: "Resultant force equals mass times acceleration." },
        { term: "Friction", meaning: "A force that opposes relative motion between surfaces in contact." },
        { term: "Terminal velocity", meaning: "The constant velocity reached when drag forces balance weight." },
        { term: "Normal force", meaning: "The perpendicular contact force exerted by a surface on an object." },
      ],
      workedExamples: [
        {
          title: "Applying F = ma",
          problem:
            "A 1200 kg car experiences a driving force of 5000 N and total resistive forces of 1400 N. Calculate its acceleration.",
          steps: [
            "Resultant force F_net = 5000 − 1400 = 3600 N.",
            "Use a = F_net ÷ m.",
            "a = 3600 ÷ 1200 = 3.0 m/s².",
          ],
          answer: "Acceleration = 3.0 m/s² in the direction of motion.",
        },
        {
          title: "Inclined plane component",
          problem:
            "A 5.0 kg block rests on a frictionless incline of 30°. Calculate the component of weight down the slope and the normal force.",
          steps: [
            "Weight W = mg = 5.0 × 9.8 = 49 N.",
            "Down slope = W sin 30° = 49 × 0.5 = 24.5 N.",
            "Normal force = W cos 30° = 49 × 0.866 ≈ 42.4 N.",
          ],
          answer: "Down-slope component 24.5 N; normal force ≈ 42.4 N.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A book lies at rest on a table. Identify the reaction pair to the book's weight and explain why the forces on the book balance.",
          hint: "Reaction to weight is gravitational pull of book on Earth, not the table's push.",
          solution:
            "The reaction to the book's weight (Earth pulls book down) is the book pulls Earth up with equal force. The forces on the book balance because the normal force from the table upward equals the book's weight downward, giving zero resultant force.",
        },
      ],
      quiz: [
        {
          id: "phys-force-1",
          question: "What is the resultant force on a 4 kg object accelerating at 3 m/s²?",
          options: ["1.3 N", "7 N", "12 N", "36 N"],
          answer: 2,
          explanation: "F = ma = 4 kg × 3 m/s² = 12 N.",
        },
        {
          id: "phys-force-2",
          question: "Which statement describes Newton's third law?",
          options: [
            "An object at rest stays at rest unless acted on by a force",
            "Force equals mass times acceleration",
            "For every action force there is an equal and opposite reaction force on another object",
            "Energy cannot be created or destroyed",
          ],
          answer: 2,
          explanation:
            "Newton's third law states that forces occur in equal and opposite pairs acting on different objects.",
        },
      ],
    },
    {
      id: "work-energy-power",
      title: "Work, Energy and Power",
      level: "Intermediate",
      stage: "S3–S5",
      duration: "35 min",
      simulationId: "energy",
      summary:
        "Track energy transfers between kinetic, gravitational and thermal stores, and use work and power equations to solve real-world problems.",
      objectives: [
        "Calculate work done by a force and power from energy transfer.",
        "Apply kinetic and gravitational potential energy equations.",
        "Use conservation of energy and efficiency to solve problems.",
        "Explain energy dissipation and apply ideas to everyday devices.",
      ],
      sections: [
        {
          heading: "Work and energy stores",
          body: "Work is done when a force moves an object through a displacement in the direction of the force. Energy is the capacity to do work and is measured in joules (J). Energy can be stored kinetically, gravitationally, chemically, elastically, thermally or as nuclear energy. Work done = force × distance moved in the direction of the force.",
          formula: "W = Fs cos θ; 1 J = 1 N·m",
        },
        {
          heading: "Kinetic and potential energy",
          body: "Kinetic energy is energy due to motion and depends on the square of speed. Gravitational potential energy near Earth's surface depends on mass, height and g. When an object falls freely, potential energy transfers to kinetic energy while total mechanical energy remains constant (ignoring air resistance).",
          formula: "E_k = ½mv²; ΔE_p = mgh",
        },
        {
          heading: "Power and efficiency",
          body: "Power is the rate of transferring energy, measured in watts (W = J/s). Useful devices transfer energy from one store to useful output stores, but some energy is always dissipated to surroundings, often as heat and sound. Efficiency compares useful output energy to total input energy, expressed as a percentage.",
          formula: "P = E ÷ t = W ÷ t; Efficiency = (useful output ÷ total input) × 100%",
        },
        {
          heading: "Conservation and dissipation",
          body: "Energy cannot be created or destroyed, only transferred between stores. In real systems, friction and air resistance transfer energy to thermal stores, reducing useful energy. Reducing unwanted transfers, for example through lubrication or insulation, improves efficiency.",
        },
      ],
      vocabulary: [
        { term: "Work", meaning: "Energy transferred when a force moves an object through a distance." },
        { term: "Kinetic energy", meaning: "Energy stored in a moving object, equal to ½mv²." },
        { term: "Gravitational potential energy", meaning: "Energy stored due to an object's height in a gravitational field." },
        { term: "Power", meaning: "The rate of energy transfer, measured in watts." },
        { term: "Efficiency", meaning: "The fraction of input energy transferred usefully, expressed as a percentage." },
        { term: "Dissipated", meaning: "Energy spread out into surroundings, often as thermal energy, so it is no longer useful." },
      ],
      workedExamples: [
        {
          title: "Kinetic energy calculation",
          problem: "Calculate the kinetic energy of a 0.50 kg ball moving at 8.0 m/s.",
          steps: [
            "Use E_k = ½mv².",
            "E_k = 0.5 × 0.50 × 8.0².",
            "8.0² = 64; 0.25 × 64 = 16 J.",
          ],
          answer: "Kinetic energy = 16 J.",
        },
        {
          title: "Energy and power",
          problem:
            "A motor lifts a 20 kg crate through 5.0 m in 4.0 s. Calculate the useful work done and the useful power output (g = 9.8 N/kg).",
          steps: [
            "Work done = weight × height = mgh = 20 × 9.8 × 5.0 = 980 J.",
            "Power = work ÷ time = 980 ÷ 4.0 = 245 W.",
          ],
          answer: "Work = 980 J; useful power = 245 W.",
        },
        {
          title: "Efficiency",
          problem:
            "An electric motor receives 500 J of energy and produces 350 J of useful mechanical energy. Calculate its efficiency and energy dissipated.",
          steps: [
            "Efficiency = (350 ÷ 500) × 100% = 70%.",
            "Dissipated energy = 500 − 350 = 150 J.",
          ],
          answer: "Efficiency 70%; 150 J dissipated (mainly as heat and sound).",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A 2 kg object is dropped from 5 m. Ignoring air resistance, find its speed just before landing (g = 9.8 m/s²).",
          hint: "Set gravitational potential energy equal to kinetic energy.",
          solution:
            "mgh = ½mv² → v = √(2gh) = √(2 × 9.8 × 5) = √98 ≈ 9.9 m/s.",
        },
      ],
      quiz: [
        {
          id: "phys-energy-1",
          question:
            "What happens to the kinetic energy of an object if its speed doubles while its mass stays constant?",
          options: ["It halves", "It doubles", "It quadruples", "It stays constant"],
          answer: 2,
          explanation:
            "Kinetic energy is proportional to v², so doubling speed multiplies kinetic energy by 2² = 4.",
        },
        {
          id: "phys-energy-2",
          question:
            "A machine transfers 600 J of energy in 20 s. What is its power output?",
          options: ["0.03 W", "30 W", "120 W", "12000 W"],
          answer: 1,
          explanation: "P = E ÷ t = 600 J ÷ 20 s = 30 W.",
        },
      ],
    },
    {
      id: "electricity-circuits",
      title: "Electricity and Circuits",
      level: "Advanced",
      stage: "S3–S6",
      duration: "40 min",
      simulationId: "circuit",
      summary:
        "Understand charge, current, voltage and resistance, then analyse series and parallel circuits and electrical power.",
      objectives: [
        "Define current, potential difference and resistance with their SI units.",
        "Apply Ohm's law to ohmic conductors and interpret I–V graphs.",
        "Analyse series and parallel circuits using equivalent resistance.",
        "Calculate electrical power and energy consumption using P = VI and E = Pt.",
      ],
      sections: [
        {
          heading: "Charge, current and potential difference",
          body: "Electric current is the rate of flow of electric charge: I = Q ÷ t, measured in amperes (A). One ampere is one coulomb per second. Potential difference (voltage) is the energy transferred per unit charge between two points, measured in volts (V). In a circuit, a cell or power supply provides electromotive force that transfers energy to charges.",
          formula: "I = Q ÷ t; V = W ÷ Q",
        },
        {
          heading: "Resistance and Ohm's law",
          body: "Resistance measures how strongly a component opposes current, measured in ohms (Ω). For an ohmic conductor at constant temperature, current is directly proportional to potential difference: V = IR. On an I–V graph, the gradient is 1/R. Filament lamps and diodes have non-ohmic characteristics because resistance changes with temperature or direction.",
          formula: "V = IR; R = V ÷ I",
        },
        {
          heading: "Series and parallel circuits",
          body: "In series, current is the same through each component and potential differences add; total resistance R_total = R₁ + R₂ + ... In parallel, potential difference is the same across each branch and currents add; 1/R_total = 1/R₁ + 1/R₂ + ... Adding parallel branches reduces total resistance. Voltmeters are connected in parallel and ammeters in series.",
          formula: "Series: R = R₁ + R₂ · Parallel: 1/R = 1/R₁ + 1/R₂",
        },
        {
          heading: "Power and energy",
          body: "Electrical power is the rate of energy transfer: P = VI. Using Ohm's law gives P = I²R = V² ÷ R. Electrical energy used is E = Pt, often measured in kilowatt-hours (kWh) for household bills. Fuses, circuit breakers and earthing protect circuits from excessive current; safety devices must never be bypassed.",
          formula: "P = VI = I²R = V² ÷ R; 1 kWh = 3.6 × 10⁶ J",
        },
      ],
      vocabulary: [
        { term: "Current", meaning: "Rate of flow of electric charge, measured in amperes." },
        { term: "Potential difference", meaning: "Energy transferred per unit charge between two points, measured in volts." },
        { term: "Resistance", meaning: "Opposition to current flow, measured in ohms." },
        { term: "Ohm's law", meaning: "For an ohmic conductor at constant temperature, V = IR." },
        { term: "Series circuit", meaning: "A circuit in which components are connected along a single path." },
        { term: "Parallel circuit", meaning: "A circuit in which components are connected in separate branches across the same potential difference." },
      ],
      workedExamples: [
        {
          title: "Ohm's law and power",
          problem:
            "A 12 V supply is connected across a 4 Ω resistor. Calculate the current and electrical power dissipated.",
          steps: [
            "I = V ÷ R = 12 ÷ 4 = 3 A.",
            "P = VI = 12 × 3 = 36 W (or I²R = 9 × 4 = 36 W).",
          ],
          answer: "Current 3 A; power dissipated 36 W.",
        },
        {
          title: "Series and parallel resistance",
          problem:
            "Two 6 Ω resistors are connected first in series and then in parallel. Find the total resistance in each case.",
          steps: [
            "Series: R = 6 + 6 = 12 Ω.",
            "Parallel: 1/R = 1/6 + 1/6 = 2/6 = 1/3, so R = 3 Ω.",
          ],
          answer: "Series 12 Ω; parallel 3 Ω.",
        },
        {
          title: "Energy cost",
          problem:
            "A 2 kW heater runs for 3 hours. Calculate the electrical energy used in kWh and in joules.",
          steps: [
            "Energy in kWh = power in kW × time in h = 2 × 3 = 6 kWh.",
            "Convert: 6 × 3.6 × 10⁶ J = 2.16 × 10⁷ J.",
          ],
          answer: "6 kWh = 2.16 × 10⁷ J.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A 6 Ω resistor and a 3 Ω resistor are in parallel across a 12 V supply. Find the current in each branch and total current.",
          hint: "Each branch has the full 12 V across it.",
          solution:
            "I₁ = 12 ÷ 6 = 2 A; I₂ = 12 ÷ 3 = 4 A. Total current = 2 + 4 = 6 A. Equivalent resistance = 12 ÷ 6 = 2 Ω (check: 1/6 + 1/3 = 1/2).",
        },
      ],
      quiz: [
        {
          id: "phys-elec-1",
          question: "What current flows through a 4 Ω resistor connected to a 12 V supply?",
          options: ["0.33 A", "3 A", "8 A", "48 A"],
          answer: 1,
          explanation: "I = V ÷ R = 12 ÷ 4 = 3 A.",
        },
        {
          id: "phys-elec-2",
          question: "Two 4 Ω resistors are connected in parallel. What is the total resistance?",
          options: ["8 Ω", "4 Ω", "2 Ω", "16 Ω"],
          answer: 2,
          explanation:
            "1/R = 1/4 + 1/4 = 1/2, so R = 2 Ω. Parallel combinations always have less resistance than the smallest resistor.",
        },
      ],
    },
    {
      id: "waves-sound",
      title: "Waves and Sound",
      level: "Intermediate",
      stage: "S3–S5",
      duration: "35 min",
      simulationId: "wave",
      summary:
        "Explore wave properties, the wave equation, transverse and longitudinal waves, sound, reflection, refraction and diffraction.",
      objectives: [
        "Describe wave properties including wavelength, frequency, amplitude and speed.",
        "Use the wave equation v = fλ to solve problems.",
        "Compare transverse and longitudinal waves and explain sound as a longitudinal wave.",
        "Explain reflection, refraction, diffraction and the Doppler effect qualitatively.",
        "Explain resonance, damping and how sound intensity changes with distance.",
      ],
      sections: [
        {
          heading: "Wave properties",
          body: "A wave transfers energy without overall transfer of matter. Wavelength λ is the distance between corresponding points on successive waves; frequency f is the number of complete waves per second (Hz); amplitude is the maximum displacement from equilibrium; period T = 1/f. Wave speed is the distance travelled by a wave crest per second.",
          formula: "v = fλ; T = 1 ÷ f",
        },
        {
          heading: "Transverse and longitudinal waves",
          body: "In transverse waves, particles oscillate perpendicular to the direction of energy transfer, as in water waves and electromagnetic waves. In longitudinal waves, particles oscillate parallel to energy transfer, forming compressions and rarefactions, as in sound. Sound needs a medium, while electromagnetic waves travel through a vacuum at 3.0 × 10⁸ m/s.",
        },
        {
          heading: "Sound and wave behaviour",
          body: "Sound is produced by vibrating sources and travels through solids, liquids and gases; it cannot travel through a vacuum. Higher frequency corresponds to higher pitch, and larger amplitude to louder sound. All waves reflect at boundaries (angle of incidence equals angle of reflection), refract when speed changes between media, and diffract when passing an opening comparable to or smaller than their wavelength.",
          formula: "Angle of incidence i = angle of reflection r",
        },
        {
          heading: "Doppler effect and applications",
          body: "The Doppler effect is the change in observed frequency when a wave source or observer moves relative to the other. Approaching sources have higher observed frequency; receding sources have lower observed frequency. Applications include ultrasound imaging, radar speed measurement and detecting motion of stars. Ultrasound uses high-frequency sound above human hearing for medical imaging and cleaning.",
        },
        {
          heading: "Resonance and sound intensity",
          body: "Resonance occurs when a system is driven near one of its natural frequencies, producing a larger oscillation when energy is transferred efficiently. Damping removes energy from an oscillation and reduces its amplitude. Sound intensity is power transmitted per unit area; for an ideal point source radiating uniformly, intensity decreases with the square of distance. Amplitude and intensity are related, but perceived loudness also depends on frequency and human hearing.",
          formula: "I = P ÷ A;  for an ideal point source, I ∝ 1/r²",
        },
      ],
      vocabulary: [
        { term: "Wavelength", meaning: "The distance between two successive corresponding points on a wave." },
        { term: "Frequency", meaning: "The number of complete oscillations per second, measured in hertz." },
        { term: "Amplitude", meaning: "The maximum displacement of a wave from its equilibrium position." },
        { term: "Transverse wave", meaning: "A wave whose oscillations are perpendicular to the direction of energy transfer." },
        { term: "Longitudinal wave", meaning: "A wave whose oscillations are parallel to the direction of energy transfer." },
        { term: "Diffraction", meaning: "The spreading of waves as they pass through a gap or around an obstacle." },
        { term: "Resonance", meaning: "Large response when a system is driven at or near a natural frequency." },
        { term: "Damping", meaning: "Reduction in oscillation amplitude as energy is transferred away from the oscillating system." },
        { term: "Sound intensity", meaning: "Sound power transmitted per unit area, measured in W/m²." },
      ],
      workedExamples: [
        {
          title: "Wave equation",
          problem:
            "A wave has frequency 8 Hz and wavelength 1.5 m. Calculate its speed and period.",
          steps: [
            "v = fλ = 8 × 1.5 = 12 m/s.",
            "T = 1 ÷ f = 1 ÷ 8 = 0.125 s.",
          ],
          answer: "Speed 12 m/s; period 0.125 s.",
        },
        {
          title: "Sound echo",
          problem:
            "A ship sends an ultrasound pulse to the seabed and receives the echo 0.60 s later. If sound travels at 1500 m/s in seawater, how deep is the seabed?",
          steps: [
            "The pulse travels down and back, so total distance = 2d.",
            "Distance = speed × time = 1500 × 0.60 = 900 m.",
            "Depth d = 900 ÷ 2 = 450 m.",
          ],
          answer: "The seabed is about 450 m deep.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A wave passes through a narrow gap about equal to its wavelength, then through a much wider gap. Compare the diffraction observed in each case.",
          hint: "Diffraction is most noticeable when gap width is similar to or smaller than wavelength.",
          solution:
            "With the narrow gap (≈ wavelength), the wave spreads out strongly in semicircular patterns. With the much wider gap, diffraction is small and the wave continues mostly straight with little spreading.",
        },
      ],
      quiz: [
        {
          id: "phys-wave-1",
          question: "A wave has frequency 5 Hz and wavelength 2 m. What is its speed?",
          options: ["2.5 m/s", "7 m/s", "10 m/s", "20 m/s"],
          answer: 2,
          explanation: "v = fλ = 5 × 2 = 10 m/s.",
        },
        {
          id: "phys-wave-3",
          question: "What happens at resonance?",
          options: ["The system stops oscillating", "The driving frequency is near a natural frequency and the response can become large", "The wave speed becomes zero", "Damping disappears in every real system"],
          answer: 1,
          explanation: "Resonance occurs when the driving frequency is near a natural frequency, allowing efficient energy transfer and a larger response."
        },
        {
          id: "phys-wave-4",
          question: "For an ideal point source radiating uniformly, what happens to intensity when distance doubles?",
          options: ["It doubles", "It halves", "It becomes one quarter", "It becomes four times larger"],
          answer: 2,
          explanation: "Intensity follows the inverse-square relationship, so doubling distance reduces intensity to one quarter."
        },
        {
          id: "phys-wave-2",
          question: "Which statement about sound is correct?",
          options: [
            "Sound is a transverse electromagnetic wave",
            "Sound travels fastest in a vacuum",
            "Sound is a longitudinal wave and needs a medium",
            "Sound frequency determines its speed in air",
          ],
          answer: 2,
          explanation:
            "Sound is a longitudinal wave of compressions and rarefactions in a medium. It cannot travel through a vacuum.",
        },
      ],
    },
    {
      id: "optics-light",
      title: "Optics and Light",
      level: "Intermediate",
      stage: "S3–S5",
      duration: "35 min",
      simulationId: "lens-mirror",
      summary:
        "Study reflection, refraction and lenses, and use ray diagrams and Snell's law to solve optics problems.",
      objectives: [
        "Explain reflection and refraction using wave ideas.",
        "Apply Snell's law and calculate refractive index.",
        "Describe how converging and diverging lenses form images.",
        "Compare image formation by concave and convex spherical mirrors.",
        "Use the lens equation to calculate image position and magnification.",
      ],
      sections: [
        {
          heading: "Reflection and refraction",
          body: "Light travels in straight lines in a uniform medium. At a plane mirror, the angle of incidence equals the angle of reflection, both measured from the normal. When light passes from one transparent medium to another, its speed changes and it bends. Refraction towards the normal occurs when entering a denser medium (higher refractive index); it bends away when entering a less dense medium.",
          formula: "n = c ÷ v; n₁ sin θ₁ = n₂ sin θ₂",
        },
        {
          heading: "Total internal reflection",
          body: "When light travels from a denser to a less dense medium, increasing the angle of incidence eventually reaches the critical angle, where the refracted ray runs along the boundary. Beyond the critical angle, total internal reflection occurs. This principle is used in optical fibres, periscopes and bicycle reflectors.",
          formula: "sin θ_c = n₂ ÷ n₁ (n₁ > n₂)",
        },
        {
          heading: "Lenses and ray diagrams",
          body: "A converging (convex) lens brings parallel rays to a focal point; a diverging (concave) lens spreads them. Ray diagrams use three principal rays to locate an image. Real images form on the opposite side of a converging lens when the object is beyond the focal length; virtual, magnified images form when the object is within the focal length (as in a magnifying glass).",
          formula: "1/f = 1/u + 1/v; magnification m = v ÷ u",
        },
        {
          heading: "The eye and colour",
          body: "The eye focuses light using the cornea and a flexible lens, forming a real inverted image on the retina. Short-sightness (myopia) is corrected with diverging lenses; long-sightness (hyperopia) with converging lenses. White light can be dispersed into colours because different wavelengths refract by different amounts. Colour depends on wavelength; objects appear coloured because they reflect certain wavelengths and absorb others.",
        },
        {
          heading: "Curved mirrors and image formation",
          body: "A concave mirror curves inward and can converge parallel rays towards a principal focus. Depending on object distance, it can form real inverted images or virtual upright magnified images. A convex mirror curves outward and diverges reflected rays; it forms virtual, upright and diminished images over ordinary object positions, giving a wide field of view in applications such as vehicle mirrors. Ray diagrams use the principal axis, centre of curvature and focal point to predict image position and nature. The sign convention must be stated before using a mirror equation.",
        },
      ],
      vocabulary: [
        { term: "Refraction", meaning: "The change in direction of a wave when its speed changes on entering a different medium." },
        { term: "Refractive index", meaning: "The ratio of the speed of light in a vacuum to its speed in a medium." },
        { term: "Critical angle", meaning: "The angle of incidence for which the refracted ray travels along the boundary." },
        { term: "Focal point", meaning: "The point where parallel rays converge after passing through a converging lens." },
        { term: "Real image", meaning: "An image formed where light rays actually meet, which can be projected on a screen." },
        { term: "Dispersion", meaning: "The separation of white light into its component colours due to different refractive indices." },
        { term: "Concave mirror", meaning: "A spherical mirror with an inward-curving reflecting surface that can converge parallel rays." },
        { term: "Convex mirror", meaning: "A spherical mirror with an outward-curving reflecting surface that diverges reflected rays." },
      ],
      workedExamples: [
        {
          title: "Refraction calculation",
          problem:
            "Light travels from air (n₁ = 1.0) into glass (n₂ = 1.5) at an angle of incidence of 30°. Calculate the angle of refraction.",
          steps: [
            "Snell's law: n₁ sin θ₁ = n₂ sin θ₂.",
            "1.0 × sin 30° = 1.5 × sin θ₂.",
            "0.5 = 1.5 sin θ₂ → sin θ₂ = 0.333.",
            "θ₂ = sin⁻¹(0.333) ≈ 19.5°.",
          ],
          answer: "Angle of refraction ≈ 19.5° (bends towards the normal).",
        },
        {
          title: "Lens equation",
          problem:
            "An object is placed 30 cm from a converging lens of focal length 10 cm. Find the image distance and magnification.",
          steps: [
            "1/f = 1/u + 1/v → 1/10 = 1/30 + 1/v.",
            "1/v = 1/10 − 1/30 = 3/30 − 1/30 = 2/30 = 1/15.",
            "v = 15 cm (real image on opposite side).",
            "Magnification m = v ÷ u = 15 ÷ 30 = 0.5 (inverted, half size).",
          ],
          answer: "Image 15 cm from lens, m = 0.5, real and inverted.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "Light in water (n = 1.33) approaches a water–air boundary. Use sin θ_c = n_air ÷ n_water to find the critical angle.",
          hint: "n_air = 1.0.",
          solution: "sin θ_c = 1.0 ÷ 1.33 ≈ 0.752 → θ_c = sin⁻¹(0.752) ≈ 48.8°.",
        },
      ],
      quiz: [
        {
          id: "phys-optics-1",
          question:
            "Light passes from air into glass, which has a higher refractive index. How does the light bend?",
          options: [
            "Away from the normal, speeding up",
            "Towards the normal, slowing down",
            "It does not change direction",
            "It reflects completely",
          ],
          answer: 1,
          explanation:
            "Glass is optically denser, so light slows down and bends towards the normal.",
        },
        {
          id: "phys-optics-3",
          question: "What type of image does a convex mirror form for an ordinary real object?",
          options: ["Real, inverted and enlarged", "Virtual, upright and diminished", "Real, upright and enlarged", "Virtual, inverted and diminished"],
          answer: 1,
          explanation: "A convex mirror diverges reflected rays and forms a virtual, upright and diminished image."
        },
        {
          id: "phys-optics-2",
          question:
            "An object is 20 cm from a converging lens with focal length 10 cm. Where is the real image formed?",
          options: ["5 cm", "10 cm", "20 cm", "40 cm"],
          answer: 2,
          explanation:
            "1/v = 1/f − 1/u = 1/10 − 1/20 = 1/20, so v = 20 cm. For u = 2f, the image forms at 2f.",
        },
      ],
    },
    {
      id: "thermal-physics",
      title: "Thermal Physics",
      level: "Intermediate",
      stage: "S3–S5",
      duration: "35 min",
      simulationId: "thermal",
      summary:
        "Distinguish temperature from heat, calculate specific heat capacity and latent heat, and explain conduction, convection and radiation.",
      objectives: [
        "Distinguish temperature, internal energy and heat transfer.",
        "Use Q = mcΔT and Q = mL to solve thermal problems.",
        "Compare conduction, convection and radiation with examples.",
        "Explain thermal equilibrium and the behaviour of gases qualitatively.",
      ],
      sections: [
        {
          heading: "Temperature and internal energy",
          body: "Temperature measures the average kinetic energy of particles, while internal energy is the total kinetic and potential energy of all particles in a substance. Heat is energy transferred because of a temperature difference, always from higher to lower temperature. At thermal equilibrium, objects in contact have the same temperature and no net heat transfer occurs.",
        },
        {
          heading: "Specific heat capacity",
          body: "Specific heat capacity c is the energy needed to raise the temperature of 1 kg of a substance by 1°C (or 1 K). Materials with high specific heat capacity, such as water (about 4200 J/kg°C), warm up and cool down slowly, making water useful for cooling systems and climate moderation.",
          formula: "Q = mcΔT",
        },
        {
          heading: "Latent heat",
          body: "During a change of state, temperature stays constant even though energy is being transferred. The energy is used to break or form bonds between particles, changing potential energy. Specific latent heat L is the energy needed to change 1 kg of substance at constant temperature. Specific latent heat of fusion is for solid–liquid; vaporisation is for liquid–gas.",
          formula: "Q = mL",
        },
        {
          heading: "Heat transfer",
          body: "Conduction transfers thermal energy through collisions between particles, mainly in solids; metals conduct well due to free electrons. Convection transfers energy through bulk movement of fluids: warmer, less dense fluid rises and cooler, denser fluid sinks. Radiation transfers energy by infrared electromagnetic waves and needs no medium; dark, matt surfaces absorb and emit radiation well, while shiny surfaces reflect it.",
        },
      ],
      vocabulary: [
        { term: "Internal energy", meaning: "The total kinetic and potential energy stored in a system's particles." },
        { term: "Specific heat capacity", meaning: "Energy needed to raise the temperature of 1 kg of a substance by 1°C." },
        { term: "Specific latent heat", meaning: "Energy needed to change the state of 1 kg of a substance without changing temperature." },
        { term: "Conduction", meaning: "Heat transfer through particle collisions without bulk movement." },
        { term: "Convection", meaning: "Heat transfer by the bulk movement of a fluid due to density differences." },
        { term: "Thermal radiation", meaning: "Energy transfer by infrared electromagnetic waves." },
      ],
      workedExamples: [
        {
          title: "Heating water",
          problem:
            "Calculate the energy needed to heat 2.0 kg of water from 20°C to 70°C. (c = 4200 J/kg°C)",
          steps: [
            "Temperature change ΔT = 70 − 20 = 50°C.",
            "Q = mcΔT = 2.0 × 4200 × 50.",
            "Q = 420,000 J = 4.2 × 10⁵ J = 420 kJ.",
          ],
          answer: "420 kJ of energy is required.",
        },
        {
          title: "Melting ice",
          problem:
            "How much energy is needed to melt 0.50 kg of ice at 0°C? (Specific latent heat of fusion of water = 3.34 × 10⁵ J/kg)",
          steps: [
            "Temperature stays at 0°C during melting.",
            "Q = mL = 0.50 × 3.34 × 10⁵ J.",
            "Q = 1.67 × 10⁵ J = 167 kJ.",
          ],
          answer: "About 1.67 × 10⁵ J (167 kJ).",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "Explain why coastal regions often have smaller temperature changes between day and night than inland deserts.",
          hint: "Water has a much higher specific heat capacity than sand/rock; also consider convection.",
          solution:
            "Water has a high specific heat capacity, so it absorbs and releases large amounts of energy with small temperature changes. Inland sand has low specific heat capacity and heats/cools quickly. Coastal air is also moderated by convection and water vapour, reducing day–night temperature swings.",
        },
      ],
      quiz: [
        {
          id: "phys-therm-1",
          question:
            "Which quantity is the energy needed to raise the temperature of 1 kg of a substance by 1°C?",
          options: ["Density", "Specific heat capacity", "Specific latent heat", "Thermal conductivity"],
          answer: 1,
          explanation:
            "Specific heat capacity is defined as energy per unit mass per unit temperature change (Q = mcΔT).",
        },
        {
          id: "phys-therm-2",
          question:
            "While a pure solid is melting at its melting point, what happens to its temperature?",
          options: [
            "It rises steadily",
            "It falls steadily",
            "It stays constant while latent heat is absorbed",
            "It doubles",
          ],
          answer: 2,
          explanation:
            "During a phase change, absorbed energy increases particle potential energy rather than kinetic energy, so temperature remains constant.",
        },
      ],
    },
    {
      id: "magnetism-electromagnetism",
      title: "Magnetism and Electromagnetism",
      level: "Advanced",
      stage: "S4–S6",
      duration: "35 min",
      simulationId: "magnet",
      summary:
        "Explore magnetic fields, the motor effect, electromagnetic induction and transformers, and how electromagnetism powers technology.",
      objectives: [
        "Describe magnetic fields and the forces between poles and currents.",
        "Explain the motor effect and apply F = BIL when current is perpendicular to the field.",
        "Describe electromagnetic induction and how generators produce alternating current.",
        "Explain how transformers change voltage and why AC is used in transmission.",
      ],
      sections: [
        {
          heading: "Magnetic fields and electromagnets",
          body: "Magnets have north and south poles; like poles repel and unlike poles attract. Magnetic field lines run from north to south outside a magnet, and their density indicates field strength. A current-carrying wire produces a circular magnetic field around it (right-hand grip rule); a solenoid produces a field similar to a bar magnet. Increasing current or turns strengthens an electromagnet.",
          formula: "B near long straight wire: B = μ₀I ÷ (2πr)",
        },
        {
          heading: "The motor effect",
          body: "A current-carrying conductor in a magnetic field experiences a force when the current is not parallel to the field. The force direction is given by Fleming's left-hand rule. Its magnitude is F = BIL when the current is perpendicular to the field. This effect drives electric motors and loudspeakers. A split-ring commutator reverses current every half-turn so a DC motor keeps rotating in one direction.",
          formula: "F = BIL (θ = 90°) · B in tesla, I in ampere, L in metre",
        },
        {
          heading: "Electromagnetic induction",
          body: "When a conductor experiences a changing magnetic field, an emf is induced across it (Faraday's law). The induced current creates a field that opposes the change (Lenz's law). Moving a magnet in a coil or rotating a coil in a magnetic field generates current. This is the principle of generators, microphones and wireless charging. Increasing turns, magnetic field strength or rate of change increases induced emf.",
        },
        {
          heading: "Transformers and power transmission",
          body: "A transformer uses electromagnetic induction to change the voltage of alternating current. An iron core links primary and secondary coils. For an ideal transformer, V_p/V_s = N_p/N_s and input power equals output power (V_p I_p = V_s I_s). Step-up transformers increase voltage for transmission, reducing current and I²R heating losses in cables; step-down transformers reduce voltage for safe use in homes.",
          formula: "V_p ÷ V_s = N_p ÷ N_s; V_p I_p = V_s I_s (ideal)",
        },
      ],
      vocabulary: [
        { term: "Magnetic field", meaning: "A region where a magnetic force acts on magnetic materials or moving charges." },
        { term: "Solenoid", meaning: "A coil of wire that produces a magnetic field when current flows through it." },
        { term: "Motor effect", meaning: "The force experienced by a current-carrying conductor in a magnetic field." },
        { term: "Electromagnetic induction", meaning: "Production of an emf when magnetic flux through a conductor changes." },
        { term: "Transformer", meaning: "A device that changes alternating voltage using electromagnetic induction between coils." },
        { term: "Faraday's law", meaning: "The induced emf is proportional to the rate of change of magnetic flux linkage." },
      ],
      workedExamples: [
        {
          title: "Force on a conductor",
          problem:
            "A 0.40 m wire carries a current of 5.0 A perpendicular to a magnetic field of flux density 0.20 T. Calculate the force on the wire.",
          steps: [
            "Use F = BIL.",
            "F = 0.20 × 5.0 × 0.40.",
            "F = 0.40 N.",
          ],
          answer: "Force = 0.40 N perpendicular to both current and field.",
        },
        {
          title: "Transformer turns",
          problem:
            "An ideal transformer has 200 turns on the primary and 40 turns on the secondary. If the primary voltage is 240 V, find the secondary voltage.",
          steps: [
            "V_s ÷ V_p = N_s ÷ N_p.",
            "V_s = V_p × (N_s ÷ N_p) = 240 × (40 ÷ 200).",
            "V_s = 240 × 0.2 = 48 V.",
          ],
          answer: "Secondary voltage = 48 V (step-down transformer).",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "Explain why electrical power is transmitted at high voltage over long distances.",
          hint: "For a given power, higher voltage means lower current; use P = VI and energy loss = I²R.",
          solution:
            "For a required power P = VI, raising voltage reduces current. Since heating loss in cables is I²R, a smaller current greatly reduces energy lost as heat, making transmission more efficient.",
        },
      ],
      quiz: [
        {
          id: "phys-mag-1",
          question:
            "What is the force on a 0.50 m wire carrying 4.0 A perpendicular to a 0.30 T magnetic field?",
          options: ["0.06 N", "0.60 N", "1.20 N", "6.0 N"],
          answer: 1,
          explanation: "F = BIL = 0.30 × 4.0 × 0.50 = 0.60 N.",
        },
        {
          id: "phys-mag-2",
          question: "Which principle explains how a generator produces electricity?",
          options: [
            "The heating effect of current",
            "Electromagnetic induction from changing magnetic flux",
            "Electrostatic repulsion between charges",
            "Total internal reflection",
          ],
          answer: 1,
          explanation:
            "A generator rotates a coil in a magnetic field, continually changing the flux linkage and inducing an alternating emf.",
        },
      ],
    },

    {
      id: "cosmology",
      title: "Galaxies, Cosmology and the Expanding Universe",
      level: "Advanced",
      stage: "S6 (REB 2026)",
      duration: "45 min",
      summary: "Explore galaxy structure, the Milky Way, planetary motion, cosmological redshift, Hubble's law and evidence for the expanding universe.",
      objectives: [
        "Classify spiral, elliptical and irregular galaxies and describe galaxy clusters.",
        "Describe the Milky Way and locate the Solar System within one of its spiral arms.",
        "Apply Kepler's laws qualitatively to explain planetary motion.",
        "Explain cosmological redshift as an observed stretching of light associated with the expansion of space.",
        "State and apply Hubble's law using consistent units.",
        "Explain the Big Bang model and connect it to observational evidence for cosmic expansion.",
        "Describe the broad stages of stellar evolution and recognise that a star's path depends strongly on its initial mass."
      ],
      sections: [
        {
          heading: "Galaxies and galaxy clusters",
          body: "A galaxy is a gravitationally bound system containing stars, gas, dust, stellar remnants and dark matter. The main visual classes are spiral, elliptical and irregular. Galaxies are not isolated: gravity groups them into clusters and larger structures. Their appearance depends on shape, stellar populations, gas content and history; a classification describes observed structure rather than a simple age sequence."
        },
        {
          heading: "The Milky Way and our place in it",
          body: "The Milky Way is a barred spiral galaxy containing a central bulge, a flattened disk with spiral structure and an extended halo. The Sun and Solar System lie in the disk, in a smaller spiral feature commonly called the Orion Arm or Orion Spur, well away from the galactic centre. The night sky shows the disk edge-on as a broad band because we observe many distant stars along the plane of our own galaxy."
        },
        {
          heading: "Planetary motion and Kepler's laws",
          body: "Planets orbit the Sun under gravity. Kepler's first law states that planetary orbits are ellipses with the Sun at one focus. The second law states that a line joining a planet to the Sun sweeps out equal areas in equal times, so a planet moves faster when closer to the Sun. The third law relates orbital period and average orbital distance: for objects orbiting the same central mass, the square of the period is proportional to the cube of the orbit's semi-major axis.",
          formula: "T² ∝ a³  (for bodies orbiting the same central mass)"
        },
        {
          heading: "Cosmological redshift",
          body: "Light from many distant galaxies is observed at wavelengths longer than the corresponding wavelengths measured in the laboratory. This redshift is associated with the expansion of space: as light travels through expanding space, its wavelength is stretched. For small redshifts, a simplified Doppler approximation can be used to estimate recession speed, but cosmological redshift is more accurately understood in the context of an expanding universe.",
          formula: "z = (λobserved − λrest) / λrest"
        },
        {
          heading: "Hubble's law and cosmic expansion",
          body: "On sufficiently large scales, more distant galaxies generally show greater recession speeds. Hubble's law expresses this approximate relationship as recession speed v = H₀d, where d is distance and H₀ is the Hubble constant. Use the value and units supplied in a problem. Individual galaxies also have local or peculiar motions, so the simple relationship is most useful for large-scale cosmic expansion rather than every nearby object.",
          formula: "v = H₀d"
        },
        {
          heading: "The Big Bang model and evidence",
          body: "The Big Bang model describes the universe evolving from an earlier hot, dense state. It is not an explosion from one location into pre-existing empty space; it describes the expansion of space itself. Important evidence includes the observed expansion of distant galaxies, the cosmic microwave background radiation and the observed abundance of light elements. The model explains a broad set of observations and continues to be tested and refined as measurements improve."
        },
        {
          heading: "A brief view of stellar evolution",
          body: "Stars form when regions of gas and dust collapse under gravity. During the long main-sequence phase, energy is produced by nuclear fusion in the core. Later evolution depends strongly on initial mass: lower- and intermediate-mass stars expand into giant phases and leave compact remnants such as white dwarfs, while sufficiently massive stars can undergo more dramatic late stages and leave neutron stars or black holes. These are broad pathways, not a single identical sequence for every star."
        }
      ],
      vocabulary: [
        { term: "Galaxy", meaning: "A gravitationally bound system of stars, gas, dust, stellar remnants and dark matter." },
        { term: "Galaxy cluster", meaning: "A large group of galaxies held together by gravity." },
        { term: "Spiral arm", meaning: "A curved region of enhanced stars, gas and dust within a spiral galaxy's disk." },
        { term: "Redshift", meaning: "An increase in the observed wavelength of light compared with its rest wavelength." },
        { term: "Hubble constant", meaning: "The proportionality constant relating large-scale galaxy recession speed to distance in Hubble's law." },
        { term: "Cosmic microwave background", meaning: "Relic radiation from the early hot universe, now observed as microwave radiation." },
        { term: "Stellar evolution", meaning: "The changes a star undergoes during its life, governed mainly by its initial mass and internal processes." }
      ],
      workedExamples: [
        {
          title: "Applying Hubble's law",
          problem: "A galaxy is 100 Mpc away. Using H₀ = 70 km s⁻¹ Mpc⁻¹, estimate its recession speed with Hubble's law.",
          steps: [
            "Write Hubble's law: v = H₀d.",
            "Substitute the supplied values: v = 70 km s⁻¹ Mpc⁻¹ × 100 Mpc.",
            "The Mpc units cancel, leaving km s⁻¹.",
            "Calculate v = 7000 km s⁻¹."
          ],
          answer: "The estimated recession speed is 7000 km/s using the stated illustrative Hubble constant."
        },
        {
          title: "Calculating a small redshift",
          problem: "A spectral line has a rest wavelength of 500 nm and is observed at 505 nm. Calculate its redshift.",
          steps: [
            "Use z = (λobserved − λrest) / λrest.",
            "Substitute: z = (505 − 500) / 500.",
            "Calculate z = 5 / 500 = 0.010."
          ],
          answer: "The redshift is z = 0.010 (1.0%)."
        }
      ],
      guidedPractice: [
        {
          prompt: "Using H₀ = 70 km s⁻¹ Mpc⁻¹, estimate the recession speed of a galaxy at 50 Mpc. State one reason the simple estimate may not describe every galaxy exactly.",
          hint: "Use v = H₀d, then consider local gravitational motions.",
          solution: "v = 70 × 50 = 3500 km/s. A galaxy's local or peculiar velocity can add to or subtract from the large-scale expansion velocity."
        }
      ],
      quiz: [
        {
          id: "physics-cosmology-1",
          question: "Where is the Solar System located?",
          options: ["At the centre of the Milky Way", "In the disk of the Milky Way, in the Orion feature", "Outside every galaxy", "Inside an elliptical galaxy"],
          answer: 1,
          explanation: "The Solar System lies in the Milky Way's disk, in a smaller spiral feature known as the Orion Arm or Orion Spur."
        },
        {
          id: "physics-cosmology-2",
          question: "What does Hubble's law express?",
          options: ["Orbital period is proportional to planet mass", "Distant galaxies generally have greater recession speeds on large scales", "All stars have the same brightness", "The universe is static"],
          answer: 1,
          explanation: "Hubble's law relates large-scale recession speed to distance through v = H₀d."
        },
        {
          id: "physics-cosmology-3",
          question: "Which is an important observation supporting the Big Bang model?",
          options: ["The cosmic microwave background", "The phases of Earth's Moon", "The daily motion of the Sun across the sky", "The seasons on Earth"],
          answer: 0,
          explanation: "The cosmic microwave background is relic radiation from the early hot universe and is a major line of evidence for the Big Bang model."
        },
        {
          id: "physics-cosmology-4",
          question: "What does a positive cosmological redshift indicate?",
          options: ["The observed wavelength is shorter than the rest wavelength", "The observed wavelength is longer than the rest wavelength", "The galaxy emits no light", "The galaxy must be inside the Solar System"],
          answer: 1,
          explanation: "Redshift means the observed wavelength is longer than the corresponding rest wavelength."
        }
      ]
    },
    {
      id: "circular-motion-equilibrium",
      simulationId: "circular-motion",
      title: "Circular Motion, Moments and Equilibrium",
      level: "Advanced",
      stage: "S5–S6 (REB 2026)",
      duration: "45 min",
      summary: "Explain uniform circular motion, centripetal acceleration, turning effects of forces, centre of gravity and static equilibrium.",
      objectives: [
        "Distinguish angular displacement, angular speed, period and frequency.",
        "Calculate centripetal acceleration and centripetal force for uniform circular motion.",
        "Explain that centripetal force is the resultant inward force, not a new type of force.",
        "Calculate moments using perpendicular distance from a pivot.",
        "Apply the conditions for translational and rotational equilibrium.",
        "Explain centre of gravity and evaluate simple stability situations."
      ],
      sections: [
        { heading: "Describing circular motion", body: "An object moving around a circular path continually changes direction, even when its speed is constant. Angular displacement is measured in radians. One complete revolution is 2π radians. The period T is the time for one revolution and frequency f is the number of revolutions per second. Tangential speed is related to angular speed and radius.", formula: "f = 1/T; ω = 2πf = 2π/T; v = ωr" },
        { heading: "Centripetal acceleration and force", body: "In uniform circular motion, acceleration points towards the centre of the circular path. Its magnitude is v²/r or ω²r. The resultant inward force is called the centripetal force and has magnitude mv²/r. It is not an additional interaction: tension, friction, gravity or a normal force may provide the required inward resultant, depending on the situation.", formula: "a_c = v²/r = ω²r; F_c = mv²/r" },
        { heading: "Moments and the turning effect of a force", body: "A force can cause rotation about a pivot. The moment of a force is the product of the force and the perpendicular distance from the pivot to the force's line of action. A larger force or larger perpendicular distance produces a larger turning effect. Use the perpendicular distance, not automatically the length of the object.", formula: "Moment = F × d_perpendicular" },
        { heading: "Centre of gravity and stability", body: "The centre of gravity is the point through which the resultant gravitational force on a body acts. For a uniform, symmetrical object it is often at the geometric centre, but this is not universal. An object is more stable when its centre of gravity is lower and its base of support is wider. A body topples when the line of action of its weight falls outside its base of support." },
        { heading: "Conditions for equilibrium", body: "For an object to remain in static equilibrium, the resultant force must be zero and the resultant moment about any chosen point must also be zero. In a simple beam problem, the sum of clockwise moments equals the sum of anticlockwise moments about the pivot. Always draw a clear force diagram and state the pivot and perpendicular distances.", formula: "ΣF = 0; Στ = 0" }
      ],
      vocabulary: [
        { term: "Angular speed", meaning: "Rate of change of angular displacement, measured in radians per second." },
        { term: "Period", meaning: "Time taken for one complete cycle or revolution." },
        { term: "Frequency", meaning: "Number of complete cycles or revolutions per second." },
        { term: "Centripetal acceleration", meaning: "Acceleration directed towards the centre of a circular path." },
        { term: "Moment", meaning: "Turning effect of a force about a pivot or axis." },
        { term: "Centre of gravity", meaning: "Point through which the resultant weight of a body acts." },
        { term: "Equilibrium", meaning: "State in which the resultant force and resultant moment are zero." }
      ],
      workedExamples: [
        { title: "Centripetal acceleration", problem: "A vehicle travels at 12 m/s around a level circular path of radius 24 m. Calculate its centripetal acceleration.", steps: ["Use a_c = v²/r.", "Substitute a_c = 12²/24.", "Calculate a_c = 144/24 = 6.0 m/s²."], answer: "The centripetal acceleration is 6.0 m/s² towards the centre." },
        { title: "Balancing moments", problem: "A 200 N load acts 0.40 m from a pivot. What perpendicular distance from the pivot must a 100 N force act on the opposite side to balance the moments?", steps: ["Clockwise moment = 200 × 0.40 = 80 N m.", "For equilibrium, the opposing moment must also be 80 N m.", "Set 100 × d = 80, so d = 0.80 m."], answer: "The 100 N force must act 0.80 m from the pivot, measured perpendicularly." }
      ],
      guidedPractice: [
        { prompt: "A 0.50 kg object moves at 4.0 m/s in a circle of radius 2.0 m. Calculate the required centripetal force.", hint: "First calculate a_c = v²/r, then use F_c = ma_c.", solution: "a_c = 4.0²/2.0 = 8.0 m/s². F_c = 0.50 × 8.0 = 4.0 N towards the centre." }
      ],
      quiz: [
        { id: "phys-circular-1", question: "What is the direction of centripetal acceleration?", options: ["Tangential to the path", "Away from the centre", "Towards the centre", "Always vertically down"], answer: 2, explanation: "The velocity direction changes towards the centre, so the acceleration is inward." },
        { id: "phys-circular-2", question: "Which expression gives the moment of a force?", options: ["Force × perpendicular distance from pivot", "Mass × velocity", "Force ÷ time", "Power × time"], answer: 0, explanation: "Moment equals force multiplied by the perpendicular distance from the pivot to the line of action." },
        { id: "phys-circular-3", question: "Which conditions are required for static equilibrium?", options: ["Zero resultant force only", "Zero resultant moment only", "Zero resultant force and zero resultant moment", "Constant speed only"], answer: 2, explanation: "Both translational and rotational equilibrium are required." }
      ]
    },
    {
      id: "shm-wave-interference",
      simulationId: "shm-interference",
      title: "Simple Harmonic Motion, Superposition and Interference",
      level: "Advanced",
      stage: "S5–S6 (REB 2026)",
      duration: "50 min",
      summary: "Model simple harmonic motion, interpret displacement and velocity relationships, and explain superposition, standing waves, interference and diffraction.",
      objectives: [
        "Define simple harmonic motion and identify its restoring-acceleration condition.",
        "Interpret displacement, velocity and acceleration in SHM.",
        "Use angular frequency and period relationships in basic SHM calculations.",
        "Explain superposition and distinguish constructive from destructive interference.",
        "Describe how standing waves form and identify nodes and antinodes.",
        "Explain diffraction and the factors that affect its prominence."
      ],
      sections: [
        { heading: "What is simple harmonic motion?", body: "Simple harmonic motion (SHM) is oscillation in which acceleration is directly proportional to displacement from equilibrium and directed towards equilibrium. The negative sign in the defining equation indicates this opposite direction. The ideal model assumes a restoring influence proportional to displacement and negligible energy loss.", formula: "a = −ω²x" },
        { heading: "Displacement, velocity and acceleration", body: "For ideal SHM, displacement varies sinusoidally with time. Velocity is greatest as the object passes through equilibrium and zero at the turning points. Acceleration is zero at equilibrium and has greatest magnitude at the turning points. Acceleration always points back towards equilibrium.", formula: "x = A cos(ωt); v = −Aω sin(ωt); a = −ω²x" },
        { heading: "Period and angular frequency", body: "Amplitude A is the maximum displacement from equilibrium. Period T is the time for one complete oscillation, frequency f is the number of oscillations per second, and angular frequency ω is measured in radians per second. For an ideal mass-spring system, the period depends on mass and spring stiffness. For a simple pendulum at small angles, the period depends on length and gravitational field strength.", formula: "f = 1/T; ω = 2πf; T_spring = 2π√(m/k); T_pendulum ≈ 2π√(L/g)" },
        { heading: "Superposition and interference", body: "When waves overlap, the resultant displacement is the algebraic sum of their individual displacements. This is the principle of superposition. For coherent waves, constructive interference occurs when they arrive in phase and reinforce one another; destructive interference occurs when they arrive in antiphase and reduce the resultant amplitude. Interference redistributes energy rather than making energy disappear.", formula: "Path difference: constructive = nλ; destructive = (n + ½)λ" },
        { heading: "Standing waves, nodes and antinodes", body: "A standing wave can form when two waves of the same frequency and similar amplitude travel in opposite directions and superpose. Nodes are points of permanent zero displacement; antinodes are points of maximum oscillation. Adjacent nodes are separated by half a wavelength. Standing waves occur in strings, air columns and other resonant systems." },
        { heading: "Diffraction and wave behaviour", body: "Diffraction is the spreading of waves as they pass through an opening or around an obstacle. It is most noticeable when the opening or obstacle size is comparable to the wavelength. Longer wavelengths generally diffract more strongly for the same opening. Diffraction and interference together explain patterns observed with water, sound and light waves." }
      ],
      vocabulary: [
        { term: "Simple harmonic motion", meaning: "Oscillation where acceleration is proportional to displacement and directed towards equilibrium." },
        { term: "Amplitude", meaning: "Maximum displacement from the equilibrium position." },
        { term: "Angular frequency", meaning: "Rate of change of phase, measured in radians per second." },
        { term: "Superposition", meaning: "The principle that overlapping wave displacements add algebraically." },
        { term: "Interference", meaning: "Result of superposition that produces reinforcement or reduction in amplitude." },
        { term: "Node", meaning: "Point on a standing wave with zero displacement at all times." },
        { term: "Antinode", meaning: "Point on a standing wave with maximum displacement amplitude." },
        { term: "Diffraction", meaning: "Spreading of waves as they pass an opening or obstacle." }
      ],
      workedExamples: [
        { title: "Period of a mass-spring oscillator", problem: "A 0.50 kg mass is attached to a spring of stiffness 200 N/m. Estimate the ideal oscillation period.", steps: ["Use T = 2π√(m/k).", "Substitute T = 2π√(0.50/200).", "The ratio is 0.0025 and its square root is 0.050.", "T = 2π × 0.050 ≈ 0.314 s."], answer: "The ideal period is approximately 0.31 s." },
        { title: "Interference from path difference", problem: "Two coherent waves of wavelength 0.40 m arrive with a path difference of 0.20 m. What type of interference is expected?", steps: ["Compare the path difference with the wavelength.", "0.20 m = 0.5 × 0.40 m = λ/2.", "A half-wavelength path difference corresponds to antiphase arrival."], answer: "Destructive interference is expected for ideal coherent waves." }
      ],
      guidedPractice: [
        { prompt: "An oscillator has a period of 0.25 s. Calculate its frequency and angular frequency.", hint: "Use f = 1/T and ω = 2πf.", solution: "f = 1/0.25 = 4.0 Hz. ω = 2π × 4.0 ≈ 25.1 rad/s." }
      ],
      quiz: [
        { id: "phys-shm-1", question: "In SHM, where is the speed greatest?", options: ["At maximum positive displacement", "At equilibrium", "At maximum negative displacement", "It is constant"], answer: 1, explanation: "The oscillator passes equilibrium at maximum speed; its speed is zero at the turning points." },
        { id: "phys-shm-2", question: "What is a node on a standing wave?", options: ["A point of maximum displacement", "A point of permanent zero displacement", "A point where wave speed is zero everywhere", "A source of energy"], answer: 1, explanation: "A node remains at zero displacement because the overlapping waves cancel there." },
        { id: "phys-shm-3", question: "When is diffraction most noticeable?", options: ["When an opening is much larger than the wavelength", "When the opening is comparable to the wavelength", "Only in a vacuum", "Only for sound"], answer: 1, explanation: "Diffraction is strongest when the aperture or obstacle dimension is comparable to the wavelength." },
        { id: "phys-shm-4", question: "What is the path difference for ideal destructive interference?", options: ["An integer multiple of wavelength", "A half-integer multiple of wavelength", "Always zero", "One quarter of a wavelength only"], answer: 1, explanation: "For coherent waves, destructive interference occurs at path differences of (n + 1/2)λ." }
      ]
    },
    {
      id: "wiring-electronics",
      title: "Electrical Safety, Wiring Concepts and Basic Electronics",
      level: "Intermediate",
      stage: "S3–S4 (REB 2026)",
      duration: "40 min",
      simulationId: "circuit",
      summary: "Understand household circuit principles, protective devices and common electronic components through safe conceptual models rather than practical mains-wiring instructions.",
      objectives: [
        "Explain why household appliances are connected in parallel.",
        "Distinguish the conceptual roles of live, neutral and protective earth conductors.",
        "Explain how fuses, circuit breakers and residual-current devices reduce electrical hazards.",
        "Relate current, potential difference, resistance and electrical power in appliance ratings.",
        "Identify the basic functions of resistors, capacitors, diodes, LEDs and transistors.",
        "Apply safe decision-making by recognising when electrical work requires a qualified professional."
      ],
      sections: [
        { heading: "Household circuits and parallel connections", body: "Household appliances are generally connected in parallel so that each receives the supply potential difference and can operate independently. Switching one appliance off does not normally interrupt the others. A series connection would divide the supply voltage between loads and one open component could interrupt the entire path. Circuit diagrams use standard symbols to communicate connections; a diagram is a model, not permission to work on real wiring." },
        { heading: "Live, neutral and protective earth concepts", body: "In a conventional AC supply, the live conductor provides the alternating potential difference, the neutral provides the normal return path, and the protective earth connects exposed conductive parts to an earth reference as part of a fault-protection system. Exact wiring colours and supply arrangements vary by country and standard. These are conceptual roles only: never open, modify or attempt to wire a mains circuit. Real electrical installation and repair must be performed by qualified professionals under applicable standards." },
        { heading: "Protective devices", body: "A fuse contains a calibrated element that melts when excessive current flows, breaking the circuit. A circuit breaker opens a circuit when it detects an overcurrent and may be reset after the fault is safely addressed. A residual-current device compares current in the live and neutral conductors and disconnects rapidly when an imbalance suggests current may be flowing through an unintended path. These devices reduce risk but do not make unsafe contact or damaged equipment safe." },
        { heading: "Power ratings and energy use", body: "An appliance power rating describes the rate at which it transfers electrical energy under specified operating conditions. For a resistive load, P = VI and, using Ohm's law, P = I²R = V²/R. Electrical energy used over time is E = Pt. Ratings help compare energy use and understand why circuits and protective systems must be designed for expected loads.", formula: "P = VI = I²R = V²/R;  E = Pt" },
        { heading: "Basic electronic components", body: "A resistor limits current and can divide potential difference. A capacitor stores energy in an electric field and can smooth or time changing signals. A diode allows current mainly in one direction; a light-emitting diode produces light when forward biased within its rated conditions. A transistor can act as an electronic switch or amplifier. Circuit symbols and datasheets describe component behaviour and limits." },
        { heading: "Safety and responsible practice", body: "Electricity can cause serious injury, fire and equipment damage. Never experiment with household mains supplies, exposed conductors, damaged plugs or improvised protective devices. Do not assume a circuit is safe because a switch is off. For real electrical faults or installation work, keep away and report the issue to a responsible adult or qualified electrician. Virtual circuit models are for learning circuit concepts, not for validating real installations." }
      ],
      vocabulary: [
        { term: "Parallel circuit", meaning: "A circuit with multiple branches connected across the same two nodes." },
        { term: "Live conductor", meaning: "Conductor that provides the alternating supply potential difference in a conventional AC system." },
        { term: "Neutral conductor", meaning: "Normal return conductor in a conventional AC supply system." },
        { term: "Protective earth", meaning: "Safety conductor that helps keep exposed conductive parts at a safer potential during certain faults." },
        { term: "Fuse", meaning: "Overcurrent protective device that interrupts a circuit by melting a calibrated element." },
        { term: "Circuit breaker", meaning: "Protective switch that automatically opens a circuit under specified fault conditions." },
        { term: "Residual-current device", meaning: "Device that disconnects supply when it detects an imbalance between outgoing and returning current." },
        { term: "Diode", meaning: "Semiconductor component that conducts mainly in one direction." },
        { term: "Transistor", meaning: "Semiconductor device used for switching or amplification." }
      ],
      workedExamples: [
        { title: "Appliance current from its rating", problem: "A resistive appliance is rated 1 200 W at 240 V. Estimate its operating current using the rated values.", steps: ["Use P = VI.", "Rearrange to I = P/V.", "I = 1200/240 = 5.0 A."], answer: "The rated current is 5.0 A. This calculation is for understanding ratings, not selecting or changing protective devices." },
        { title: "Electrical energy used", problem: "A 100 W lamp operates for 5 hours. Calculate the electrical energy transferred in kWh.", steps: ["Convert power to kilowatts: 100 W = 0.1 kW.", "Use E = Pt.", "E = 0.1 kW × 5 h = 0.5 kWh."], answer: "The lamp transfers 0.5 kWh of electrical energy over 5 hours." }
      ],
      guidedPractice: [
        { prompt: "Explain two reasons why household appliances are connected in parallel rather than in series.", hint: "Think about potential difference across each appliance and independent operation.", solution: "Each appliance receives the supply potential difference, and appliances can be switched independently. A fault or open switch in one branch does not normally interrupt the other branches." }
      ],
      quiz: [
        { id: "phys-wiring-1", question: "Why are household appliances generally connected in parallel?", options: ["Each appliance receives the supply potential difference and operates independently", "The current must be identical through every appliance", "One failed appliance switches off all others", "Parallel circuits remove the need for protection"], answer: 0, explanation: "Parallel branches receive the same potential difference and allow independent operation." },
        { id: "phys-wiring-2", question: "What is the main role of a fuse?", options: ["Increase the supply voltage", "Interrupt a circuit when excessive current flows", "Store charge", "Convert AC into light directly"], answer: 1, explanation: "A fuse melts and opens the circuit when current exceeds its specified rating for long enough." },
        { id: "phys-wiring-3", question: "Which component allows current mainly in one direction?", options: ["Resistor", "Capacitor", "Diode", "Switch only"], answer: 2, explanation: "A diode is designed to conduct mainly in one direction." }
      ]
    },
  ]),
};
