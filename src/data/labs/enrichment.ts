import type { Lesson, LessonDraft } from "./types";

export type LessonEnrichment = Pick<
  Lesson,
  "realWorldApplications" | "misconceptions"
>;

/**
 * Subject-specific applications and misconception corrections for every lesson.
 * Kept separate from the core prose so lesson files stay readable while every
 * lesson is guaranteed to carry both fields (enforced by `enrichLessons` and
 * data-integrity tests).
 */
export const LESSON_ENRICHMENT: Record<string, LessonEnrichment> = {
  /* ----------------------------- Biology ----------------------------- */
  "cell-biology": {
    realWorldApplications: [
      "Cancer diagnosis and treatment: understanding uncontrolled mitosis helps design therapies that target dividing cells.",
      "Dialysis and water purification rely on diffusion and osmosis across selectively permeable membranes.",
      "Tissue culture and regenerative medicine depend on controlled cell division.",
    ],
    misconceptions: [
      {
        claim: "All cells have a nucleus.",
        correction:
          "Prokaryotic cells such as bacteria lack a membrane-bound nucleus; their DNA sits in a nucleoid region, while eukaryotic cells have a true nucleus.",
      },
      {
        claim: "Mitosis produces gametes.",
        correction:
          "Mitosis produces two genetically identical diploid somatic cells for growth and repair; meiosis produces four genetically varied haploid gametes.",
      },
    ],
  },
  "human-biology": {
    realWorldApplications: [
      "Diagnosing and monitoring diabetes by tracking blood glucose and insulin regulation.",
      "Oral rehydration therapy restores water and salts after diarrhoea using knowledge of transport and homeostasis.",
      "Vaccination and public-health screening protect organ systems and whole populations.",
    ],
    misconceptions: [
      {
        claim: "Homeostasis keeps the body completely constant.",
        correction:
          "It maintains internal conditions within narrow dynamic ranges around set points that shift with activity and environment.",
      },
      {
        claim: "Arteries always carry oxygenated blood.",
        correction:
          "Arteries carry blood away from the heart; the pulmonary artery carries deoxygenated blood to the lungs.",
      },
    ],
  },
  "plant-biology": {
    realWorldApplications: [
      "Greenhouse irrigation and fertiliser management use the limiting factors of photosynthesis.",
      "Transpiration in crops and forests links water transport to local rainfall and the water cycle.",
      "Rwanda's tea and coffee production depends on healthy photosynthetic crops and soil nutrients.",
    ],
    misconceptions: [
      {
        claim: "Plants get their food from the soil.",
        correction:
          "Plants make glucose by photosynthesis from carbon dioxide and water; soil supplies water and mineral ions, not food.",
      },
      {
        claim: "Transpiration is always wasteful and harmful.",
        correction:
          "Transpiration pulls water and dissolved minerals up the xylem and cools leaves, although excessive water loss can cause wilting under drought.",
      },
    ],
  },
  genetics: {
    realWorldApplications: [
      "Genetic counselling and carrier testing for inherited conditions such as sickle-cell anaemia.",
      "Marker-assisted crop breeding and forensic DNA profiling use inheritance and DNA analysis.",
      "mRNA vaccines and gene-editing research build on understanding transcription and translation.",
    ],
    misconceptions: [
      {
        claim: "Dominant alleles are always more common in a population.",
        correction:
          "Dominance describes expression in heterozygotes, not frequency; some recessive alleles are common and some dominant alleles are rare.",
      },
      {
        claim: "Genes alone determine a trait.",
        correction:
          "Most traits result from interactions between genes and environment; phenotype is not fixed by genotype alone.",
      },
    ],
  },
  ecology: {
    realWorldApplications: [
      "Designing protected areas and restoring wetlands for biodiversity and water security.",
      "Sustainable fisheries and farming are guided by energy-flow and nutrient-cycling limits.",
      "Monitoring Lake Kivu and Rwanda's watersheds for nutrient pollution and invasive species.",
      "Comparing Nyungwe's montane rainforest, Akagera's savannah-wetland mosaic and Volcanoes' high-altitude habitats helps connect biodiversity concepts to Rwanda's protected areas.",
      "Wetland conservation supports habitat diversity, water storage and flood regulation in catchments.",
    ],
    misconceptions: [
      {
        claim: "All of Rwanda's protected areas contain the same habitats and species.",
        correction:
          "Rwanda contains distinct montane forests, savannahs, volcanic habitats, lakes and wetlands; each supports different communities and conservation needs.",
      },
      {
        claim: "Energy cycles through an ecosystem like matter.",
        correction:
          "Nutrients such as carbon and nitrogen cycle, but energy flows one way and is lost mainly as heat at each trophic level.",
      },
      {
        claim: "Every food chain begins directly with sunlight.",
        correction:
          "Most food chains begin with photosynthetic producers; deep-sea chemosynthetic communities begin with chemical energy, and decomposers recycle nutrients in all ecosystems.",
      },
    ],
  },
  evolution: {
    realWorldApplications: [
      "Tracking antibiotic resistance to manage drug-resistant tuberculosis and malaria.",
      "Conservation planning uses evolutionary relationships to protect genetic diversity.",
      "Vaccine and crop-breeding strategies respond to evolving pathogens and pests.",
    ],
    misconceptions: [
      {
        claim: "Organisms intentionally adapt during their lifetime to fit their environment.",
        correction:
          "Populations evolve across generations as heritable variation changes in frequency; individuals do not intentionally acquire useful traits.",
      },
      {
        claim: "Humans evolved from modern monkeys.",
        correction:
          "Humans and modern apes share a common ancestor; modern monkeys and apes are evolutionary cousins, not ancestors.",
      },
    ],
  },
  microbiology: {
    realWorldApplications: [
      "Hand hygiene, food preservation and water treatment reduce infectious disease.",
      "Vaccines train immunity against diseases such as measles and polio.",
      "Fermentation with yeast and bacteria produces bread, yogurt and traditional foods.",
    ],
    misconceptions: [
      {
        claim: "All bacteria are harmful.",
        correction:
          "Most bacteria are harmless or beneficial, including gut microbiota, decomposers and fermentation cultures; only some are pathogens.",
      },
      {
        claim: "Antibiotics cure viral infections such as the common cold.",
        correction:
          "Antibiotics target bacteria and have no effect on viruses; unnecessary use promotes antibiotic resistance.",
      },
    ],
  },
  reproduction: {
    realWorldApplications: [
      "HIV prevention and family-planning services depend on understanding sexual reproduction and transmission.",
      "Assisted reproduction and prenatal screening use knowledge of fertilisation and development.",
      "Improved seed selection and pollination management increase crop yields.",
    ],
    misconceptions: [
      {
        claim: "Identical twins come from two eggs.",
        correction:
          "Identical twins develop from one fertilised egg that splits; fraternal twins develop from two eggs and two sperm.",
      },
      {
        claim: "Contraception prevents sexually transmitted infections.",
        correction:
          "Hormonal and intrauterine contraception prevent pregnancy; only barrier methods such as condoms significantly reduce transmission of many STIs.",
      },
    ],
  },
  biotechnology: {
    realWorldApplications: [
      "Insulin and other medicines are produced using genetically engineered bacteria.",
      "PCR and DNA profiling diagnose infections and support forensic investigations.",
      "Marker-assisted breeding and tissue culture improve crop varieties in Rwanda's agriculture.",
    ],
    misconceptions: [
      {
        claim: "Genetically modified foods are automatically unsafe.",
        correction:
          "Safety depends on the specific trait and must be assessed case by case using evidence; regulatory testing evaluates risks and benefits.",
      },
      {
        claim: "PCR creates new genes.",
        correction:
          "PCR copies an existing target DNA sequence many times; it amplifies DNA rather than designing new genetic information.",
      },
    ],
  },
  research: {
    realWorldApplications: [
      "Clinical trials and public-health surveys test treatments and guide policy.",
      "Agricultural field trials compare crop varieties under fair, replicated conditions.",
      "Environmental monitoring uses standard sampling protocols to track water and soil quality.",
    ],
    misconceptions: [
      {
        claim: "A single experiment proves a hypothesis for all time.",
        correction:
          "One study provides evidence; conclusions are strengthened by replication, controls, larger samples and independent review.",
      },
      {
        claim: "Correlation shows that one variable causes the other.",
        correction:
          "Correlation can arise from chance, confounding variables or reverse causation; controlled experiments and careful design are needed to support causal claims.",
      },
    ],
  },

  /* ----------------------------- Chemistry ----------------------------- */
  "atomic-structure": {
    realWorldApplications: [
      "Radiocarbon dating uses radioactive isotopes such as carbon-14.",
      "Medical tracers and radiotherapy use isotopes such as technetium-99m and iodine-131.",
      "Molar calculations are used in laboratories to prepare solutions and measure yields.",
      "Mass spectrometry supports isotope identification, chemical analysis and quality control in research and industry.",
    ],
    misconceptions: [
      {
        claim: "All atoms of an element have the same mass number.",
        correction:
          "Isotopes of the same element share the atomic number but differ in neutron number and therefore mass number.",
      },
      {
        claim: "One mole of any substance has the same mass.",
        correction:
          "One mole always contains 6.02 × 10²³ particles, but its mass equals the molar mass, which differs from substance to substance.",
      },
      {
        claim: "The tallest peak in a mass spectrum always represents the heaviest isotope.",
        correction:
          "Peak position indicates mass-to-charge ratio; peak intensity represents relative abundance or signal strength. The most abundant isotope often gives the base peak, not necessarily the heaviest isotope.",
      },
    ],
  },
  "periodic-table": {
    realWorldApplications: [
      "Choosing metals and non-metals for wiring, construction and batteries.",
      "Flame tests and reactivity trends help identify elements in agriculture and water analysis.",
      "Group 1 and halogen reactivity explains safe storage and handling of laboratory chemicals.",
    ],
    misconceptions: [
      {
        claim: "Atomic radius increases across a period because atoms gain electrons.",
        correction:
          "Across a period, increasing nuclear charge pulls the same outer shell closer, so atomic radius decreases overall; a new shell starts only in the next period.",
      },
      {
        claim: "Noble gases never react under any circumstances.",
        correction:
          "They are very unreactive because their outer shells are full, but heavier noble gases such as xenon can form compounds under special conditions.",
      },
    ],
  },
  "chemical-bonding": {
    realWorldApplications: [
      "Water's polarity and hydrogen bonding explain its solvent power and high boiling point.",
      "Metallic bonding explains the conductivity and malleability of copper wiring and aluminium cookware.",
      "Ionic compounds such as table salt and fertilisers dissolve in water and conduct electricity.",
    ],
    misconceptions: [
      {
        claim: "Covalent bonds always share electrons equally.",
        correction:
          "Electrons are shared unequally in polar covalent bonds when atoms differ significantly in electronegativity, producing partial charges.",
      },
      {
        claim: "Metals are strong because their ions are covalently bonded.",
        correction:
          "Metals consist of positive ions in a sea of delocalised electrons; electrostatic attraction and sliding layers give their characteristic properties.",
      },
    ],
  },
  "equations-stoichiometry": {
    realWorldApplications: [
      "Chemical and pharmaceutical factories calculate reactant masses and yields to minimise waste.",
      "Environmental monitoring uses stoichiometry to convert pollutant concentrations between units.",
      "Fertiliser and cement production rely on balanced equations and limiting-reagent calculations.",
    ],
    misconceptions: [
      {
        claim: "You may change subscripts to balance an equation.",
        correction:
          "Subscripts define the substances; only coefficients may change. Altering subscripts creates different chemical species.",
      },
      {
        claim: "The limiting reagent is the reactant present in the smallest mass.",
        correction:
          "The limiting reagent depends on available moles and the stoichiometric coefficients, not on mass alone.",
      },
    ],
  },
  "acids-bases-ph": {
    realWorldApplications: [
      "Soil pH testing guides liming and crop selection in agriculture.",
      "Blood pH is buffered near 7.35–7.45, and significant changes are medical emergencies.",
      "Water treatment and food preservation rely on pH control and neutralisation.",
    ],
    misconceptions: [
      {
        claim: "All acids are dangerous and strong.",
        correction:
          "Acids range from weak acids such as ethanoic acid in vinegar to strong mineral acids; strength and concentration are different properties.",
      },
      {
        claim: "A neutral solution always has pH 7 at every temperature.",
        correction:
          "Neutral means [H⁺] = [OH⁻]. Kw changes with temperature, so neutral pH is about 7 at 25 °C but slightly lower at higher temperatures.",
      },
    ],
  },
  "rates-equilibrium": {
    realWorldApplications: [
      "The Haber process optimises temperature, pressure and catalyst for ammonia fertiliser production.",
      "Catalytic converters reduce vehicle pollutants by speeding up reactions.",
      "Refrigeration and food preservation slow reaction and spoilage rates.",
    ],
    misconceptions: [
      {
        claim: "A catalyst is used up during the reaction.",
        correction:
          "A catalyst provides an alternative pathway with lower activation energy and is regenerated; it does not change the equilibrium position.",
      },
      {
        claim: "At equilibrium, the forward and reverse reactions stop.",
        correction:
          "Both reactions continue at equal rates, so concentrations remain constant while molecules continually react.",
      },
    ],
  },
  "organic-chemistry": {
    realWorldApplications: [
      "Plastics, fibres and medicines are designed from organic functional groups.",
      "Fermentation and distillation produce ethanol and other fuels and beverages.",
      "Methane from livestock and rice paddies is both an energy source and a greenhouse gas.",
    ],
    misconceptions: [
      {
        claim: "All organic compounds are safe because they are natural.",
        correction:
          "Many natural and synthetic organic compounds are toxic, flammable or carcinogenic; hazard depends on structure, dose and exposure.",
      },
      {
        claim: "Isomers have identical physical and chemical properties.",
        correction:
          "Isomers share a molecular formula, but different arrangements can change boiling point, reactivity and biological activity.",
      },
    ],
  },
  "environmental-chemistry": {
    realWorldApplications: [
      "Monitoring air quality in Kigali and industrial zones guides emissions policy.",
      "Wastewater treatment removes nutrients and pathogens before release into rivers and lakes.",
      "Sustainable packaging and clean cookstoves reduce plastic pollution and indoor air pollution.",
    ],
    misconceptions: [
      {
        claim: "Carbon dioxide is the only greenhouse gas that matters.",
        correction:
          "Methane, nitrous oxide, water vapour and fluorinated gases also trap heat; methane has a much higher warming potential per molecule over short periods.",
      },
      {
        claim: "Biodegradable or natural materials have no environmental impact.",
        correction:
          "All materials require energy, water and land to produce; biodegradability addresses end-of-life waste but not total life-cycle impact.",
      },
    ],
  },

  /* ----------------------------- Physics ----------------------------- */
  "measurements-vectors": {
    realWorldApplications: [
      "Engineers resolve forces on bridges and cranes into components to check stability.",
      "Navigation and drone flight combine displacement and velocity vectors.",
      "Calibration, uncertainty and SI units underpin accurate medical and laboratory measurements.",
    ],
    misconceptions: [
      {
        claim: "A scalar can be negative but a vector cannot.",
        correction:
          "Vector components and directions can be negative in a chosen coordinate system; the magnitude of a vector is always non-negative.",
      },
      {
        claim: "Adding vector magnitudes always gives the resultant magnitude.",
        correction:
          "Vectors add by components or tip-to-tail; magnitudes combine directly only when they point in exactly the same direction.",
      },
    ],
  },
  kinematics: {
    realWorldApplications: [
      "Road-safety design uses braking distance, reaction time and acceleration calculations.",
      "Sports science analyses sprint acceleration and projectile motion in football and athletics.",
      "Flight and drone trajectory planning uses projectile equations and air-resistance corrections.",
    ],
    misconceptions: [
      {
        claim: "An object moving at constant speed in a circle has no acceleration.",
        correction:
          "Its direction changes continuously, so velocity changes and it has centripetal acceleration even at constant speed.",
      },
      {
        claim: "Heavier objects always fall faster in a vacuum.",
        correction:
          "Without air resistance, all objects fall with the same gravitational acceleration regardless of mass.",
      },
    ],
  },
  "forces-newton": {
    realWorldApplications: [
      "Seatbelts and crumple zones extend collision time to reduce force on passengers.",
      "Load limits on bridges and lifts are calculated using Newton's laws and friction.",
      "Friction and traction control affect vehicle safety on wet or steep roads.",
    ],
    misconceptions: [
      {
        claim: "A moving object must have a net force acting on it.",
        correction:
          "By Newton's first law, constant velocity requires zero net force; a net force causes acceleration, not motion itself.",
      },
      {
        claim: "Action and reaction forces cancel each other out.",
        correction:
          "Newton's third-law pairs act on different objects, so they do not cancel when analysing each object's motion.",
      },
    ],
  },
  "work-energy-power": {
    realWorldApplications: [
      "Renewable energy projects compare hydropower, solar and wind output and efficiency.",
      "Vehicle fuel economy and braking energy recovery use work and energy analysis.",
      "Occupational safety evaluates lifting and machine power to prevent injury.",
    ],
    misconceptions: [
      {
        claim: "Work is done whenever a force is applied.",
        correction:
          "Mechanical work requires a force and a displacement in the direction of the force; holding a heavy box still does no work on it.",
      },
      {
        claim: "Energy is used up and disappears.",
        correction:
          "Energy is conserved and transferred between stores or dissipated as thermal energy, sound and deformation; it is not destroyed.",
      },
    ],
  },
  "electricity-circuits": {
    realWorldApplications: [
      "Home wiring uses parallel circuits so appliances operate independently.",
      "Fuses, circuit breakers and earthing protect people and equipment from overcurrent.",
      "Solar home systems use series and parallel combinations to match voltage and capacity.",
    ],
    misconceptions: [
      {
        claim: "Current is used up as it flows through a series circuit.",
        correction:
          "Charge is conserved; current is the same at every point in a series loop, while electrical energy is transferred to components.",
      },
      {
        claim: "Adding more resistors in parallel increases total resistance.",
        correction:
          "Parallel paths provide extra routes for current, so total resistance decreases and total current increases at the same voltage.",
      },
    ],
  },
  "waves-sound": {
    realWorldApplications: [
      "Ultrasound imaging uses high-frequency sound reflections to view the body safely.",
      "Seismic monitoring and early warning use wave arrival times and propagation properties.",
      "Telecommunications and radio rely on wave frequency, modulation and propagation.",
      "Resonance is used in musical instruments, while damping is deliberately introduced in buildings and mechanical systems to control unwanted vibration.",
      "Sound intensity and its distance dependence matter in acoustic design, environmental noise assessment and public-space planning.",
    ],
    misconceptions: [
      {
        claim: "Sound can travel through space because it is a wave.",
        correction:
          "Sound is a mechanical wave and needs a medium; it cannot travel through a vacuum.",
      },
      {
        claim: "A wave transports matter along with its energy.",
        correction:
          "Waves transfer energy and momentum without net transport of the medium's particles, which oscillate about equilibrium positions.",
      },
      {
        claim: "Resonance always makes a structure fail.",
        correction:
          "Resonance can produce large responses, but the outcome depends on damping, forcing, design and operating conditions; it can be useful or require control.",
      },
    ],
  },
  "optics-light": {
    realWorldApplications: [
      "Corrective lenses and cameras use refraction and lens equations to focus images.",
      "Fibre-optic internet uses total internal reflection to guide light.",
      "Rear-view mirrors and headlamps use reflection and curved-mirror geometry.",
    ],
    misconceptions: [
      {
        claim: "Light bends when it enters a new medium only because its speed increases.",
        correction:
          "Refraction occurs because light's speed changes between media; entering an optically denser medium it slows down and bends toward the normal.",
      },
      {
        claim: "A virtual image cannot be seen.",
        correction:
          "Virtual images can be seen by an observer and photographed, but they cannot be projected onto a screen because the rays only appear to come from them.",
      },
    ],
  },
  "thermal-physics": {
    realWorldApplications: [
      "Building insulation and thermal mass improve energy efficiency in Rwanda's climate.",
      "Cold chains preserve vaccines and food by controlling heat transfer.",
      "Cookstoves and solar water heaters are designed around specific heat and latent heat.",
    ],
    misconceptions: [
      {
        claim: "Heat and temperature are the same thing.",
        correction:
          "Temperature measures average particle kinetic energy; heat is energy transferred because of a temperature difference.",
      },
      {
        claim: "Adding heat always raises temperature.",
        correction:
          "During a phase change such as melting or boiling, added energy increases potential energy and the temperature stays constant.",
      },
    ],
  },
  "magnetism-electromagnetism": {
    realWorldApplications: [
      "Electric motors and generators power appliances, vehicles and industry.",
      "Transformers enable efficient long-distance transmission and safe low-voltage distribution.",
      "MRI scanners use strong magnetic fields and radio waves for medical imaging.",
    ],
    misconceptions: [
      {
        claim: "A magnet can attract any metal.",
        correction:
          "Ferromagnetic metals such as iron, nickel and cobalt are strongly attracted; copper, aluminium and most non-metals are not.",
      },
      {
        claim: "A transformer increases the power output.",
        correction:
          "An ideal transformer conserves power; it changes voltage and current in inverse proportion, and real transformers have losses.",
      },
    ],
  },

  /* ----------------------------- Mathematics ----------------------------- */
  "algebra-equations": {
    realWorldApplications: [
      "Modelling cost, revenue and break-even points for small businesses.",
      "Solving mixture, motion and interest problems in science and finance.",
      "Quadratic models describe projectile paths and optimal areas.",
    ],
    misconceptions: [
      {
        claim: "An inequality is unchanged when multiplied or divided by a negative number.",
        correction:
          "Multiplying or dividing an inequality by a negative number reverses the inequality direction.",
      },
      {
        claim: "A quadratic with a negative discriminant has no roots of any kind.",
        correction:
          "It has no real roots, but it has two complex conjugate roots when working over complex numbers.",
      },
    ],
  },
  geometry: {
    realWorldApplications: [
      "Surveying and construction use similarity and angle facts to measure inaccessible distances.",
      "Architecture and packaging design optimise area, volume and surface area.",
      "Computer graphics use geometric transformations to render scenes and objects.",
    ],
    misconceptions: [
      {
        claim: "Similar shapes are always congruent.",
        correction:
          "Similar shapes have equal angles and proportional sides but may differ in size; congruent shapes are equal in both size and shape.",
      },
      {
        claim: "Doubling the radius of a circle doubles its area.",
        correction:
          "Area scales with the square of the linear dimension, so doubling the radius multiplies the area by four.",
      },
    ],
  },
  trigonometry: {
    realWorldApplications: [
      "Land surveying and construction calculate heights and distances from angles.",
      "Navigation and GPS resolve bearings and distances using sine and cosine rules.",
      "Sound, alternating current and seasonal cycles are modelled with sine and cosine functions.",
    ],
    misconceptions: [
      {
        claim: "The sine ratio can only be used with the largest angle in a right triangle.",
        correction:
          "The sine ratio applies to either acute angle; the opposite side is chosen relative to that angle while the hypotenuse remains opposite the right angle.",
      },
      {
        claim: "The sine rule always gives a unique triangle.",
        correction:
          "Given two sides and a non-included angle, the ambiguous case can produce zero, one or two valid triangles.",
      },
    ],
  },
  "functions-graphs": {
    realWorldApplications: [
      "Spreadsheet and programming functions map inputs to predictable outputs.",
      "Population growth, radioactive decay and cooling curves are modelled by exponential functions.",
      "Graphs help interpret sensor data and tune engineering systems.",
    ],
    misconceptions: [
      {
        claim: "A function must be given by a single formula.",
        correction:
          "A function is any rule assigning exactly one output to each input; it may be described by a table, graph, algorithm or formula.",
      },
      {
        claim: "Every equation involving x and y defines y as a function of x.",
        correction:
          "The vertical-line test decides: a circle fails because one x value can give two different y values.",
      },
    ],
  },
  statistics: {
    realWorldApplications: [
      "National surveys and census analysis guide public policy and budgeting.",
      "Quality control uses means, spread and control charts in manufacturing.",
      "Weather and agricultural data use regression and distributions to support decisions.",
    ],
    misconceptions: [
      {
        claim: "The mean is always the best measure of centre.",
        correction:
          "The median is better for skewed data or outliers, and the mode suits categorical data; the best measure depends on the distribution and purpose.",
      },
      {
        claim: "Correlation implies causation.",
        correction:
          "Correlation may be caused by confounding variables or chance; causation requires controlled experiments or strong causal designs.",
      },
    ],
  },
  probability: {
    realWorldApplications: [
      "Insurance and public-health planning estimate risk and reserve capacity.",
      "Weather forecasts express uncertainty as probabilities.",
      "Quality testing and clinical trials use probability to judge evidence.",
    ],
    misconceptions: [
      {
        claim: "Independent events must be mutually exclusive.",
        correction:
          "Independent events can overlap; for example two coin tosses can both be heads. Mutually exclusive events are not independent unless one has probability zero.",
      },
      {
        claim: "After several losses in a fair game, a win becomes more likely.",
        correction:
          "Independent trials have no memory; the gambler's fallacy wrongly treats past outcomes as changing future probabilities.",
      },
    ],
  },
  differentiation: {
    realWorldApplications: [
      "Optimising crop yield, packaging and cost uses maximum and minimum conditions.",
      "Speed and acceleration are derivatives of position and velocity.",
      "Machine-learning training uses gradients to reduce error.",
    ],
    misconceptions: [
      {
        claim: "A derivative is the slope of the whole curve.",
        correction:
          "The derivative gives the instantaneous slope at a point, equal to the gradient of the tangent there; the slope can vary along the curve.",
      },
      {
        claim: "If f′(c) = 0 then c is always a maximum or minimum.",
        correction:
          "A stationary point may be an inflection point such as x³ at x = 0; the second-derivative test or a sign change distinguishes extrema.",
      },
    ],
  },
  integration: {
    realWorldApplications: [
      "Engineering calculates areas, volumes and work using definite integrals.",
      "Physics derives displacement from velocity-time graphs through integration.",
      "Probability and continuous distributions use integration for cumulative probabilities.",
    ],
    misconceptions: [
      {
        claim: "An indefinite integral is a single function.",
        correction:
          "An indefinite integral represents a family of antiderivatives differing by a constant of integration.",
      },
      {
        claim: "A definite integral always gives geometric area.",
        correction:
          "A definite integral gives signed area; to find total distance or geometric area, split the interval at zeros or use absolute value where appropriate.",
      },
    ],
  },
  "numerical-methods": {
    realWorldApplications: [
      "Computers solve equations with no simple algebraic formula using iterative methods.",
      "Engineers simulate bridges, weather and circuits by numerical approximation.",
      "Root-finding and optimisation tune machine-learning models and control systems.",
    ],
    misconceptions: [
      {
        claim: "A more accurate numerical method always needs fewer steps.",
        correction:
          "Higher-order methods often do more work per step or need care near singularities; accuracy depends on the method, step size and function.",
      },
      {
        claim: "Rounding errors only happen with calculators.",
        correction:
          "Every finite-precision computation introduces rounding; iterative algorithms can amplify errors if unstable or ill-conditioned.",
      },
    ],
  },
  "vectors-matrices": {
    realWorldApplications: [
      "3D graphics and games use matrices to rotate, scale and translate scenes.",
      "GPS, robotics and physics use vectors for position, velocity and forces.",
      "Data science stores datasets and feature transformations as matrices.",
    ],
    misconceptions: [
      {
        claim: "Matrix multiplication is commutative.",
        correction:
          "AB generally differs from BA, and some products may not be defined; matrix multiplication is associative but not commutative.",
      },
      {
        claim: "A matrix with determinant zero still has an inverse.",
        correction:
          "A zero determinant means the matrix is singular and has no inverse because its transformation collapses area or volume.",
      },
    ],
  },
  "sequences-series": {
    realWorldApplications: [
      "Loan repayments and savings growth use geometric series.",
      "Population and resource models use recurrence sequences.",
      "Algorithms and numerical methods approximate quantities with partial sums.",
    ],
    misconceptions: [
      {
        claim: "Every infinite series converges.",
        correction:
          "An infinite series converges only if its partial sums approach a finite limit; for a geometric series this requires |r| < 1.",
      },
      {
        claim: "Arithmetic sequences always grow faster than geometric sequences.",
        correction:
          "For a common ratio greater than 1, geometric growth eventually overtakes any arithmetic progression; below 1 it may decay.",
      },
    ],
  },

  thermodynamics: {
    realWorldApplications: [
      "Engineers compare energy efficiency and heat losses when designing industrial chemical processes.",
      "Battery and fuel-cell research uses thermodynamic feasibility alongside kinetic and materials constraints.",
      "Environmental chemistry uses energy and entropy ideas to understand phase changes and chemical processes.",
    ],
    misconceptions: [
      {
        claim: "A negative Gibbs free-energy change means a reaction happens quickly.",
        correction:
          "ΔG predicts thermodynamic feasibility under stated conditions. Reaction rate depends on kinetics and the activation-energy barrier.",
      },
      {
        claim: "A catalyst makes an endothermic reaction exothermic.",
        correction:
          "A catalyst changes the reaction pathway and activation energy, not the enthalpy difference between reactants and products.",
      },
      {
        claim: "Entropy is simply disorder in every everyday sense.",
        correction:
          "Entropy is a thermodynamic state function related to energy dispersal and accessible microscopic arrangements; informal disorder analogies have limits.",
      },
    ],
  },
  "inorganic-salts": {
    realWorldApplications: [
      "Water treatment uses precipitation and ion analysis to monitor dissolved minerals and contaminants.",
      "Agriculture relies on understanding soil nutrients and soluble mineral salts.",
      "Food and materials testing uses qualitative and quantitative analysis to check composition and quality.",
    ],
    misconceptions: [
      {
        claim: "Every ionic compound dissolves completely in water.",
        correction:
          "Solubility varies with the ions and conditions; many ionic compounds are sparingly soluble or insoluble in water.",
      },
      {
        claim: "A white precipitate uniquely identifies one ion.",
        correction:
          "Different ions can form similar-looking precipitates. Identification depends on test conditions, controls and confirmatory evidence.",
      },
      {
        claim: "Spectator ions are absent from the reaction mixture.",
        correction:
          "Spectator ions remain in solution; they are omitted only from the net ionic equation because they do not undergo the chemical change.",
      },
    ],
  },
  "solutions-titration": {
    realWorldApplications: [
      "Water-quality laboratories use quantitative analysis to measure acidity and dissolved substances.",
      "Food and materials laboratories use standard solutions and titration to check product composition.",
      "Environmental monitoring compares measured concentrations with evidence-based quality limits.",
    ],
    misconceptions: [
      {
        claim: "The endpoint and equivalence point mean exactly the same thing.",
        correction:
          "The equivalence point is defined by the reaction's stoichiometric amounts; the endpoint is the observed indicator change and should be chosen to occur close to it.",
      },
      {
        claim: "Every acid-base titration uses a 1:1 mole ratio.",
        correction:
          "The mole ratio comes from the balanced chemical equation. Diprotic and other polyprotic acids may require different ratios.",
      },
      {
        claim: "A larger number of decimal places makes a titre more accurate.",
        correction:
          "Precision is limited by the measuring instrument and technique. Extra decimal places do not remove systematic error or justify unsupported significant figures.",
      },
    ],
  },

  /* ----------------------------- AI Science ----------------------------- */
  "ai-foundations": {
    realWorldApplications: [
      "Crop-disease detection apps help farmers identify problems from leaf photos.",
      "Language translation and voice assistants use learned patterns from large text and audio datasets.",
      "Recommendation systems personalise news, music and learning resources.",
    ],
    misconceptions: [
      {
        claim: "AI thinks and understands like a human.",
        correction:
          "Current AI systems learn statistical patterns from data and lack human understanding, intentions and common sense; outputs should be verified.",
      },
      {
        claim: "More data always guarantees a better model.",
        correction:
          "Data quality, relevance, labelling and representation matter; biased or noisy data can make larger datasets harmful.",
      },
    ],
  },
  "data-science": {
    realWorldApplications: [
      "Health services clean and analyse patient data to plan staffing and screening.",
      "Climate and satellite datasets monitor deforestation and crop health.",
      "Businesses use dashboards and exploratory analysis to detect trends and anomalies.",
    ],
    misconceptions: [
      {
        claim: "Cleaning data is a minor step compared with training models.",
        correction:
          "Data preparation and validation usually consume much of a project's effort and strongly determine model quality and fairness.",
      },
      {
        claim: "A random split is always representative.",
        correction:
          "Random splits can leak related records or miss subgroups; stratified, grouped or time-based splits may be required depending on the data.",
      },
    ],
  },
  "machine-learning": {
    realWorldApplications: [
      "Spam filters classify email as unwanted or genuine.",
      "Regression predicts house prices, crop yields and energy demand.",
      "Clustering groups customers or genes with similar patterns for exploration.",
    ],
    misconceptions: [
      {
        claim: "Unsupervised learning uses labelled answers.",
        correction:
          "Unsupervised learning finds structure without target labels; supervised learning uses labelled examples.",
      },
      {
        claim: "A model that scores 99% on training data must be excellent.",
        correction:
          "It may have overfitted the training set; performance must be checked on unseen validation and test data.",
      },
    ],
  },
  "neural-networks": {
    realWorldApplications: [
      "Speech recognition and translation use deep neural networks.",
      "Medical imaging models assist radiologists by detecting patterns in scans.",
      "Weather and materials models use deep networks to approximate complex relationships.",
    ],
    misconceptions: [
      {
        claim: "A neural network is literally a digital brain.",
        correction:
          "It is a mathematical model loosely inspired by neurons; it has no biological consciousness or human-like understanding.",
      },
      {
        claim: "Deeper networks always perform better.",
        correction:
          "Very deep networks can be harder to train and may overfit or need more data and careful architecture; depth is one design choice among many.",
      },
    ],
  },
  nlp: {
    realWorldApplications: [
      "Machine translation and spell-checking support communication across languages.",
      "Search engines and chatbots use language models to retrieve and generate text.",
      "Kinyarwanda and other low-resource languages need carefully collected datasets to reduce bias.",
    ],
    misconceptions: [
      {
        claim: "An NLP model understands the meaning of every sentence it processes.",
        correction:
          "Models represent statistical patterns and context in text; they can produce fluent but false or nonsensical statements and need verification.",
      },
      {
        claim: "Tokenisation is just splitting on spaces.",
        correction:
          "Tokenisers handle punctuation, subwords, rare words and languages without spaces; subword tokenisation lets models represent unseen words as pieces.",
      },
    ],
  },
  "generative-ai": {
    realWorldApplications: [
      "Writers and designers use generative tools for drafts, brainstorming and image mock-ups.",
      "Developers use code assistants to suggest functions and tests, with human review.",
      "Synthetic data augmentation can help train models where real data are scarce, if validated.",
    ],
    misconceptions: [
      {
        claim: "Generative AI retrieves exact stored answers from a database.",
        correction:
          "Models generate outputs by predicting patterns from training; they can hallucinate and cannot reliably cite sources unless connected to retrieval tools.",
      },
      {
        claim: "Changing the prompt is enough to guarantee factual accuracy.",
        correction:
          "Prompts steer style and task framing, but factual reliability needs verification, grounding or retrieval and human oversight.",
      },
    ],
  },
  "computer-vision": {
    realWorldApplications: [
      "Medical imaging triage helps detect diabetic retinopathy and tuberculosis patterns.",
      "Agricultural drones use vision to spot crop disease and estimate yields.",
      "Quality inspection in manufacturing detects defects on production lines.",
    ],
    misconceptions: [
      {
        claim: "A computer sees images as objects directly.",
        correction:
          "A computer receives pixel values or tensors; features such as edges and shapes are computed through filters and learned layers.",
      },
      {
        claim: "High accuracy on one image dataset guarantees the system works everywhere.",
        correction:
          "Performance can drop with different cameras, lighting, geography or populations; testing on representative data and monitoring drift are essential.",
      },
    ],
  },
  "responsible-ai": {
    realWorldApplications: [
      "Fairness audits check whether credit or hiring models disadvantage groups.",
      "Privacy-preserving methods such as anonymisation and federated learning protect personal data.",
      "Human-in-the-loop review is used in medical triage and content moderation.",
    ],
    misconceptions: [
      {
        claim: "Removing explicit sensitive attributes guarantees fairness.",
        correction:
          "Proxy variables such as postcode or school can encode protected characteristics; fairness must be measured on outcomes and validated across groups.",
      },
      {
        claim: "High overall accuracy means the model is safe to deploy.",
        correction:
          "Overall accuracy can hide poor performance for subgroups or rare cases; safety also requires testing for bias, robustness, privacy and misuse risks.",
      },
    ],
  },

  "transition-metals": {
    realWorldApplications: [
      "Iron-based catalysts support large-scale ammonia production for fertilisers.",
      "Nickel-containing alloys are used where strength and corrosion resistance are important.",
      "Copper compounds and complex ions are studied in analytical chemistry and materials science."
    ],
    misconceptions: [
      {
        claim: "Every d-block element is a transition element.",
        correction: "Under the common school definition, a transition element must form at least one stable ion with an incomplete d subshell; zinc is a standard borderline example."
      },
      {
        claim: "The colour of a transition-metal ion uniquely identifies it.",
        correction: "Colour depends on oxidation state, ligand, geometry and conditions; it is supporting evidence, not a unique identification."
      },
      {
        claim: "A catalyst changes the equilibrium position.",
        correction: "A catalyst speeds both forward and reverse reactions and helps equilibrium be reached sooner without changing the equilibrium constant at fixed temperature."
      }
    ]
  },
  "radioactivity": {
    realWorldApplications: [
      "Medical imaging and carefully planned radiotherapy use selected radioisotopes under clinical controls.",
      "Industrial gauges can monitor material thickness without direct contact.",
      "Radiometric methods help estimate the age of suitable geological and archaeological materials."
    ],
    misconceptions: [
      {
        claim: "Radioactive decay can be switched off by ordinary heating or cooling.",
        correction: "Ordinary physical and chemical conditions do not meaningfully change the nuclear decay rate of a given nuclide."
      },
      {
        claim: "Half-life means half of every individual atom decays at one exact moment.",
        correction: "Individual decay is random; half-life describes the expected statistical reduction in a large population."
      },
      {
        claim: "All radiation has the same penetrating ability and biological effect.",
        correction: "Alpha, beta and gamma radiation differ in charge, mass, interaction with matter and shielding requirements; risk also depends on exposure circumstances."
      }
    ]
  },

  "cosmology": {
    realWorldApplications: [
      "Astronomers use galaxy redshifts and distance estimates to study large-scale cosmic expansion.",
      "Satellite and ground-based observatories measure the cosmic microwave background and map its small temperature variations.",
      "Stellar-evolution models help interpret the ages and populations of stars in galaxies."
    ],
    misconceptions: [
      {
        claim: "The Big Bang was an explosion from one point into empty space.",
        correction: "The Big Bang model describes the expansion of space from an earlier hot, dense state; it is not an ordinary explosion into pre-existing space."
      },
      {
        claim: "Every galaxy is moving away from the Milky Way because the Milky Way is at the centre.",
        correction: "Large-scale expansion is seen throughout the universe; there is no special central location implied by Hubble's law."
      },
      {
        claim: "Hubble's law gives the exact velocity of every nearby galaxy.",
        correction: "Local gravitational and peculiar motions can be significant, so the simple relation is most useful for large-scale cosmic expansion."
      }
    ]
  },
  "metal-extraction": {
    realWorldApplications: [
      "Tin from cassiterite, tantalum-bearing minerals and tungsten ores are important examples in Rwanda's mineral-resource context.",
      "Metal recycling supports circular-material systems by reducing demand for newly mined resources.",
      "Environmental monitoring and rehabilitation are part of responsible mining and metal processing."
    ],
    misconceptions: [
      {
        claim: "Every metal can be extracted by heating its ore with carbon.",
        correction: "The suitable method depends on reactivity and ore chemistry. Highly reactive metals generally require electrolysis of suitable molten compounds."
      },
      {
        claim: "An ore is simply any rock that contains a metal.",
        correction: "An ore is a naturally occurring source from which a useful metal can be extracted economically under relevant technical, economic and environmental conditions."
      },
      {
        claim: "Recycling has no environmental cost.",
        correction: "Recycling can reduce primary extraction and energy demand, but collection, sorting, transport and processing still require resources and controls."
      }
    ]
  },

  "circular-motion-equilibrium": {
    realWorldApplications: [
      "Satellite and planetary orbits are analysed using circular-motion and gravitational models, with real orbits often being elliptical.",
      "Turning effects and equilibrium are used when analysing bridges, cranes, seesaws and other structures.",
      "Vehicle cornering illustrates how friction can provide the inward resultant force required for a turn."
    ],
    misconceptions: [
      { claim: "Centripetal force is an extra force that must be added to a free-body diagram.", correction: "Centripetal force is the name for the net inward resultant; it is provided by existing interactions such as tension, friction or gravity." },
      { claim: "An object moving at constant speed in a circle has zero acceleration.", correction: "Its velocity direction changes continuously, so it has centripetal acceleration even when its speed is constant." },
      { claim: "Any force acting on a beam produces a moment equal to force times the beam length.", correction: "Moment uses the perpendicular distance from the pivot to the force's line of action." }
    ]
  },
  "shm-wave-interference": {
    realWorldApplications: [
      "Musical instruments use resonances and standing waves to produce characteristic frequencies.",
      "Interference is used in optical measurement, noise-control systems and wave-based sensing.",
      "Diffraction limits the resolution of optical instruments and is used to understand wave behaviour."
    ],
    misconceptions: [
      { claim: "An oscillator in SHM has its greatest speed at the turning points.", correction: "Speed is zero at the turning points and greatest at equilibrium; acceleration magnitude is greatest at the turning points." },
      { claim: "Destructive interference destroys wave energy.", correction: "Interference redistributes energy in space; reduced amplitude at one location is balanced by the overall wave pattern." },
      { claim: "Diffraction occurs only for water waves.", correction: "All types of waves can diffract, including sound, light and water waves; the effect depends on wavelength relative to the opening or obstacle." }
    ]
  },


  "sets-counting": {
    realWorldApplications: [
      "Set theory is used to organise databases, classify survey responses and reason about overlapping groups.",
      "Counting principles support scheduling, code-space estimation, probability and the analysis of possible outcomes.",
      "Combinations are used when selecting teams or committees where order does not matter."
    ],
    misconceptions: [
      { claim: "The union A ∪ B contains only elements that are in both sets.", correction: "The union contains elements in A or B or both; the intersection contains elements common to both." },
      { claim: "A permutation and a combination count the same thing.", correction: "Permutations count ordered arrangements; combinations count selections where order does not matter." },
      { claim: "The intersection should be counted twice when adding set sizes.", correction: "The intersection is subtracted once in the union formula because it was included in both individual set totals." }
    ]
  },
  "complex-numbers": {
    realWorldApplications: [
      "Complex numbers provide a compact mathematical representation for alternating-current circuit analysis.",
      "Complex numbers are used in signal processing, control systems and the study of oscillations.",
      "The Argand plane gives a geometric way to interpret magnitude and phase."
    ],
    misconceptions: [
      { claim: "A complex number is not a valid number because it contains i.", correction: "Complex numbers form a consistent number system that extends the real numbers and supports algebraic operations." },
      { claim: "The modulus of a complex number can be negative.", correction: "The modulus is a distance from the origin and is therefore always non-negative." },
      { claim: "The argument can always be found from arctan(b/a) without checking the quadrant.", correction: "The signs of the real and imaginary parts determine the quadrant, so the angle must be adjusted accordingly." }
    ]
  },


  "classification-biodiversity": {
    realWorldApplications: [
      "Biodiversity surveys use identification keys and consistent scientific names to record species distributions.",
      "Protected areas, habitat restoration and seed banks contribute to conservation at different biological levels.",
      "Molecular evidence helps researchers refine classification and investigate evolutionary relationships."
    ],
    misconceptions: [
      { claim: "Classification groups organisms only by where they live.", correction: "Classification uses shared characteristics and evolutionary evidence; habitat alone does not establish close relationship." },
      { claim: "A dichotomous key should use vague descriptions such as looks unusual.", correction: "A reliable key uses observable, clearly contrasting features that different observers can assess consistently." },
      { claim: "A seed bank protects an organism in its natural habitat.", correction: "Seed banks are ex situ conservation; protecting organisms in their natural habitats is in situ conservation." }
    ]
  },


  "probability-distributions": {
    realWorldApplications: [
      "Conditional probability is used in medical screening, quality control and risk assessment, where new evidence changes estimated likelihoods.",
      "Expected values and probability distributions support insurance, logistics, forecasting and decision analysis.",
      "Binomial and normal models are used in suitable quality-control and sampling contexts when their assumptions are reasonable."
    ],
    misconceptions: [
      { claim: "Mutually exclusive events are always independent.", correction: "Mutually exclusive events with non-zero probabilities are dependent: if one occurs, the other cannot occur." },
      { claim: "The expected value is the result that must occur in the next trial.", correction: "Expectation is a probability-weighted long-run average; an individual outcome may be different." },
      { claim: "Every repeated experiment can be modelled by a binomial distribution.", correction: "A binomial model requires a fixed number of independent trials with the same success probability and two outcomes per trial." }
    ]
  },


  "wiring-electronics": {
    realWorldApplications: [
      "Parallel circuits allow lighting and appliances in buildings to operate independently.",
      "Fuses, circuit breakers and residual-current devices provide different forms of electrical fault protection.",
      "Diodes, LEDs, capacitors and transistors are building blocks in power supplies, sensors and digital electronics."
    ],
    misconceptions: [
      { claim: "A fuse makes any electrical circuit safe to touch after it operates.", correction: "A fuse interrupts overcurrent, but equipment may still be connected to a dangerous supply or contain stored energy; faults must be handled by qualified people." },
      { claim: "The protective earth conductor carries the normal operating current of an appliance.", correction: "In a correctly functioning conventional system, protective earth is a safety path for certain fault conditions, not the normal load return path." },
      { claim: "A circuit breaker and a residual-current device detect exactly the same fault.", correction: "An overcurrent breaker responds to specified current overloads or short circuits; an RCD detects an imbalance that may indicate current taking an unintended path." }
    ]
  },


  "chemistry-society-waste": {
    realWorldApplications: [
      "Community composting can return suitable organic matter to soils when managed to avoid contamination.",
      "Separate collection of batteries and electronic waste supports specialist material recovery and reduces inappropriate disposal.",
      "Material-life-cycle comparisons help schools and communities choose durable, reusable products."
    ],
    misconceptions: [
      { claim: "Everything labelled recyclable is recycled in every community.", correction: "Actual recycling depends on local collection, sorting, processing capacity and market demand; check local arrangements." },
      { claim: "Recycling is always the best first action.", correction: "Preventing unnecessary material use and reusing products can avoid more impacts than processing waste after it is created." },
      { claim: "All waste can safely be placed in one bin if it is later sorted.", correction: "Batteries, electronic waste, oils and healthcare waste may require separate collection to protect people, workers and the environment." }
    ]
  },
  "carbon-inorganic-compounds": {
    realWorldApplications: [
      "Graphite is used in electrodes and some battery technologies because its layers conduct electricity.",
      "Limestone and lime are important raw materials in construction, agriculture and water treatment.",
      "Carbon dioxide is monitored in climate science and is used in some controlled industrial and food processes."
    ],
    misconceptions: [
      { claim: "Carbon dioxide and carbon monoxide have the same hazard profile.", correction: "Carbon dioxide is a greenhouse gas and can be hazardous at high concentrations, while carbon monoxide is acutely toxic because it interferes with oxygen transport." },
      { claim: "Diamond and graphite have different chemical elements.", correction: "Both are allotropes made only of carbon; their different structures produce different physical properties." },
      { claim: "Every carbonate is insoluble in water.", correction: "Solubility depends on the cation and conditions; many carbonates are sparingly soluble, while alkali-metal and ammonium carbonates are generally soluble." }
    ]
  },


  "acid-base-equilibria": {
    realWorldApplications: [
      "Blood and other biological fluids use buffer systems to limit pH changes within narrow operating ranges.",
      "Industrial and environmental water treatment uses acid-base equilibria to control corrosion, precipitation and water quality.",
      "Buffer solutions are used in analytical chemistry and laboratory calibration."
    ],
    misconceptions: [
      { claim: "A buffer keeps pH perfectly constant no matter how much acid or base is added.", correction: "Buffer capacity is finite; sufficiently large additions overwhelm the conjugate acid-base pair and cause substantial pH change." },
      { claim: "Every salt dissolves to produce a neutral solution.", correction: "Ions from salts of weak acids or weak bases can react with water and make the solution acidic or alkaline." },
      { claim: "A lower pKa means a weaker acid.", correction: "A lower pKa corresponds to a larger Ka and a stronger acid under the same conditions." }
    ]
  },

};

export function enrichLessons(lessons: LessonDraft[]): Lesson[] {
  return lessons.map((lesson) => {
    const enrichment = LESSON_ENRICHMENT[lesson.id];
    if (!enrichment) {
      throw new Error(
        `Missing lesson enrichment (applications/misconceptions) for "${lesson.id}".`
      );
    }
    return { ...lesson, ...enrichment };
  });
}
