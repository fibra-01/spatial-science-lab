export type CurriculumUnit = {
  id: string;
  lab: string;
  title: string;
  level: string;
  overview: string;
  concepts: string;
  example: string;
  question: string;
  options: string[];
  answer: number;
  explanation: string;
};

export const curriculum: CurriculumUnit[] = [
  {
    "id": "biology-cell-theory",
    "lab": "Biology",
    "title": "Cell Theory",
    "level": "Foundation",
    "overview": "Cell theory explains the fundamental role of cells in living organisms. All living organisms are made of one or more cells, the cell is the basic unit of life, and new cells arise from existing cells.",
    "concepts": "Cell; organism; unicellular; multicellular; cell theory",
    "example": "A bacterium is unicellular because one cell performs all its life functions.",
    "question": "Which statement is part of modern cell theory?",
    "options": [
      "All cells arise spontaneously",
      "All cells come from pre-existing cells",
      "Only animals contain cells",
      "Cells are not living units"
    ],
    "answer": 1,
    "explanation": "Modern cell theory states that new cells arise through division of existing cells."
  },
  {
    "id": "biology-cell-structure-and-organelles",
    "lab": "Biology",
    "title": "Cell Structure and Organelles",
    "level": "Foundation",
    "overview": "Cells contain specialized structures called organelles. Each organelle performs functions that help the cell survive, grow and reproduce.",
    "concepts": "Nucleus; cytoplasm; mitochondrion; ribosome; membrane",
    "example": "The nucleus stores genetic information, while mitochondria release usable energy through cellular respiration.",
    "question": "Which organelle contains most of a eukaryotic cell's DNA?",
    "options": [
      "Ribosome",
      "Nucleus",
      "Golgi apparatus",
      "Lysosome"
    ],
    "answer": 1,
    "explanation": "The nucleus contains most of the DNA in eukaryotic cells."
  },
  {
    "id": "biology-cell-membrane-and-transport",
    "lab": "Biology",
    "title": "Cell Membrane and Transport",
    "level": "Advanced",
    "overview": "The cell membrane is a selectively permeable boundary. Substances move across it through diffusion, osmosis and active transport.",
    "concepts": "Diffusion; osmosis; active transport; concentration gradient",
    "example": "Water moves across a partially permeable membrane by osmosis from higher water potential to lower water potential.",
    "question": "Which process requires cellular energy to move substances against a concentration gradient?",
    "options": [
      "Diffusion",
      "Osmosis",
      "Active transport",
      "Facilitated diffusion"
    ],
    "answer": 2,
    "explanation": "Active transport uses energy, commonly ATP, to move substances against their concentration gradient."
  },
  {
    "id": "biology-mitosis-and-meiosis",
    "lab": "Biology",
    "title": "Mitosis and Meiosis",
    "level": "Advanced",
    "overview": "Cell division supports growth, repair and reproduction. Mitosis generally produces two genetically similar daughter cells; meiosis produces cells with half the chromosome number.",
    "concepts": "Chromosome; chromatid; mitosis; meiosis; gamete",
    "example": "A human body cell has 46 chromosomes. Mitosis normally produces daughter cells with 46 chromosomes each.",
    "question": "Which process produces haploid gametes?",
    "options": [
      "Mitosis",
      "Meiosis",
      "Binary fission",
      "Diffusion"
    ],
    "answer": 1,
    "explanation": "Meiosis reduces chromosome number by half and contributes to genetic variation."
  },
  {
    "id": "biology-human-biology-and-organ-systems",
    "lab": "Biology",
    "title": "Human Biology and Organ Systems",
    "level": "Intermediate",
    "overview": "Human organ systems work together to maintain stable internal conditions. Major systems include digestive, respiratory, circulatory, nervous and excretory systems.",
    "concepts": "Organ; tissue; homeostasis; circulation; respiration",
    "example": "The respiratory and circulatory systems cooperate to deliver oxygen to body tissues.",
    "question": "What is the main function of the circulatory system?",
    "options": [
      "Digest food",
      "Transport substances around the body",
      "Produce light",
      "Make hormones only"
    ],
    "answer": 1,
    "explanation": "Blood transports oxygen, nutrients, hormones and waste products around the body."
  },
  {
    "id": "biology-nutrition-and-digestion",
    "lab": "Biology",
    "title": "Nutrition and Digestion",
    "level": "Foundation",
    "overview": "Nutrition provides organisms with materials and energy. Digestion breaks large food molecules into smaller molecules that can be absorbed.",
    "concepts": "Enzyme; nutrient; absorption; assimilation; peristalsis",
    "example": "Amylase catalyses the breakdown of starch into smaller carbohydrate molecules.",
    "question": "Which nutrient is primarily broken down by amylase?",
    "options": [
      "Protein",
      "Starch",
      "Fat",
      "Vitamin C"
    ],
    "answer": 1,
    "explanation": "Amylase is a carbohydrate-digesting enzyme that acts on starch."
  },
  {
    "id": "biology-plant-biology-and-transport",
    "lab": "Biology",
    "title": "Plant Biology and Transport",
    "level": "Intermediate",
    "overview": "Plants transport water, mineral ions and sugars through specialized tissues. Xylem mainly transports water and minerals; phloem transports organic nutrients.",
    "concepts": "Xylem; phloem; transpiration; stomata; translocation",
    "example": "Water absorbed by roots travels through xylem towards leaves, where some is lost through transpiration.",
    "question": "Which tissue transports water from roots towards leaves?",
    "options": [
      "Phloem",
      "Xylem",
      "Epidermis",
      "Palisade mesophyll"
    ],
    "answer": 1,
    "explanation": "Xylem vessels conduct water and dissolved mineral ions through the plant."
  },
  {
    "id": "biology-photosynthesis-and-plant-nutrition",
    "lab": "Biology",
    "title": "Photosynthesis and Plant Nutrition",
    "level": "Intermediate",
    "overview": "Photosynthesis converts light energy into chemical energy stored in organic molecules. It uses carbon dioxide and water and releases oxygen.",
    "concepts": "Chlorophyll; chloroplast; glucose; light energy; carbon dioxide",
    "example": "The simplified equation is carbon dioxide + water → glucose + oxygen, in the presence of light and chlorophyll.",
    "question": "Where does most photosynthesis occur in plant cells?",
    "options": [
      "Mitochondria",
      "Chloroplasts",
      "Nucleus",
      "Ribosomes"
    ],
    "answer": 1,
    "explanation": "Chloroplasts contain chlorophyll and are the main sites of photosynthesis."
  },
  {
    "id": "biology-genetics-and-molecular-biology",
    "lab": "Biology",
    "title": "Genetics and Molecular Biology",
    "level": "Advanced",
    "overview": "Genetics studies inheritance and variation. DNA stores hereditary information, genes influence characteristics, and protein synthesis involves transcription and translation.",
    "concepts": "DNA; gene; allele; chromosome; transcription; translation",
    "example": "A gene can contain instructions for a protein, which may influence an observable characteristic.",
    "question": "What is the usual role of messenger RNA in protein synthesis?",
    "options": [
      "Store energy",
      "Carry genetic instructions to ribosomes",
      "Digest proteins",
      "Build cell membranes directly"
    ],
    "answer": 1,
    "explanation": "Messenger RNA carries a copied genetic message from DNA to ribosomes."
  },
  {
    "id": "biology-ecology-evolution-and-biodiversity",
    "lab": "Biology",
    "title": "Ecology, Evolution and Biodiversity",
    "level": "Advanced",
    "overview": "Ecology studies interactions among organisms and their environments. Evolution explains changes in inherited characteristics across generations.",
    "concepts": "Ecosystem; population; food web; adaptation; natural selection",
    "example": "In a population, an inherited trait that improves reproductive success may become more common over generations.",
    "question": "Natural selection acts directly on differences in which characteristics?",
    "options": [
      "Acquired memories",
      "Heritable traits",
      "Daily weather",
      "Individual intentions"
    ],
    "answer": 1,
    "explanation": "Natural selection changes the frequency of inherited traits through differences in survival and reproduction."
  },
  {
    "id": "biology-microbiology-and-biotechnology",
    "lab": "Biology",
    "title": "Microbiology and Biotechnology",
    "level": "Advanced",
    "overview": "Microbiology studies microscopic organisms. Biotechnology uses biological systems or organisms to create useful products and processes.",
    "concepts": "Bacteria; virus; fermentation; culture; biotechnology",
    "example": "Microorganisms can be used in controlled industrial processes to produce useful enzymes and foods.",
    "question": "Which statement about viruses is correct?",
    "options": [
      "All viruses are independent cells",
      "Viruses require host cells to replicate",
      "Viruses contain no genetic material",
      "Viruses photosynthesise"
    ],
    "answer": 1,
    "explanation": "Viruses use host-cell machinery to replicate and are not independently reproducing cells."
  },
  {
    "id": "chemistry-atomic-structure",
    "lab": "Chemistry",
    "title": "Atomic Structure",
    "level": "Foundation",
    "overview": "Atoms contain a positively charged nucleus with protons and neutrons, surrounded by electrons in quantized energy levels.",
    "concepts": "Proton; neutron; electron; atomic number; mass number",
    "example": "An atom with 11 protons has atomic number 11, identifying it as sodium.",
    "question": "Which particle determines an element's atomic number?",
    "options": [
      "Neutron",
      "Proton",
      "Electron",
      "Photon"
    ],
    "answer": 1,
    "explanation": "Atomic number equals the number of protons in the nucleus."
  },
  {
    "id": "chemistry-periodic-table-and-periodicity",
    "lab": "Chemistry",
    "title": "Periodic Table and Periodicity",
    "level": "Foundation",
    "overview": "The periodic table arranges elements by increasing atomic number. Repeating patterns in electron configuration explain periodic trends.",
    "concepts": "Group; period; atomic radius; ionisation energy; valence electron",
    "example": "Elements in the same group often have similar chemical properties because they have related outer-shell electron configurations.",
    "question": "Elements in the same group generally share similar numbers of what?",
    "options": [
      "Neutrons",
      "Occupied shells",
      "Valence electrons",
      "Isotopes"
    ],
    "answer": 2,
    "explanation": "For main-group elements, members of a group generally have the same number of valence electrons."
  },
  {
    "id": "chemistry-chemical-bonding-and-structure",
    "lab": "Chemistry",
    "title": "Chemical Bonding and Structure",
    "level": "Intermediate",
    "overview": "Atoms form ionic, covalent and metallic bonds. Bonding and structure help explain melting points, conductivity and other material properties.",
    "concepts": "Ionic bond; covalent bond; metallic bond; lattice; molecule",
    "example": "Sodium chloride forms an ionic lattice from oppositely charged sodium and chloride ions.",
    "question": "What happens in a typical covalent bond?",
    "options": [
      "Electrons are shared",
      "Protons are shared",
      "Neutrons are transferred",
      "Nuclei combine"
    ],
    "answer": 0,
    "explanation": "A covalent bond involves a shared pair of electrons between atoms."
  },
  {
    "id": "chemistry-chemical-formulae-and-equations",
    "lab": "Chemistry",
    "title": "Chemical Formulae and Equations",
    "level": "Foundation",
    "overview": "Chemical equations represent reactions using formulae. A balanced equation conserves the number of atoms of each element.",
    "concepts": "Reactant; product; coefficient; conservation of mass",
    "example": "2H₂ + O₂ → 2H₂O has four hydrogen atoms and two oxygen atoms on each side.",
    "question": "Why must a chemical equation be balanced?",
    "options": [
      "To change the products",
      "To conserve atoms",
      "To increase reaction speed",
      "To remove coefficients"
    ],
    "answer": 1,
    "explanation": "Atoms are rearranged during ordinary chemical reactions; they are not created or destroyed."
  },
  {
    "id": "chemistry-moles-and-stoichiometry",
    "lab": "Chemistry",
    "title": "Moles and Stoichiometry",
    "level": "Advanced",
    "overview": "The mole connects the number of particles to measurable quantities. Stoichiometry uses balanced equations to calculate reacting amounts.",
    "concepts": "Mole; molar mass; Avogadro constant; limiting reagent",
    "example": "For a pure substance, amount in moles = mass in grams ÷ molar mass in grams per mole.",
    "question": "A sample has mass 18 g and molar mass 18 g mol⁻¹. How many moles is it?",
    "options": [
      "0.5 mol",
      "1 mol",
      "18 mol",
      "324 mol"
    ],
    "answer": 1,
    "explanation": "18 ÷ 18 = 1 mole."
  },
  {
    "id": "chemistry-acids-bases-and-ph",
    "lab": "Chemistry",
    "title": "Acids, Bases and pH",
    "level": "Intermediate",
    "overview": "Acids donate protons in the Brønsted–Lowry model, while bases accept protons. The pH scale describes hydrogen-ion activity in aqueous solutions.",
    "concepts": "Acid; base; conjugate pair; neutralisation; pH",
    "example": "A strong acid solution has a lower pH than a neutral solution at the same temperature.",
    "question": "At approximately 25°C, a neutral aqueous solution has pH:",
    "options": [
      "0",
      "3",
      "7",
      "14"
    ],
    "answer": 2,
    "explanation": "At approximately 25°C, neutral water has pH 7."
  },
  {
    "id": "chemistry-reaction-rates-and-equilibrium",
    "lab": "Chemistry",
    "title": "Reaction Rates and Equilibrium",
    "level": "Advanced",
    "overview": "Reaction rate depends on factors such as temperature, concentration, surface area and catalysts. Dynamic equilibrium occurs when forward and reverse reaction rates are equal.",
    "concepts": "Activation energy; catalyst; equilibrium; reversible reaction",
    "example": "A catalyst provides an alternative pathway with lower activation energy.",
    "question": "What does a catalyst do?",
    "options": [
      "Changes the equilibrium constant",
      "Lowers activation energy",
      "Always increases product mass",
      "Stops all reverse reactions"
    ],
    "answer": 1,
    "explanation": "A catalyst increases reaction rate by providing a pathway with lower activation energy."
  },
  {
    "id": "chemistry-organic-and-environmental-chemistry",
    "lab": "Chemistry",
    "title": "Organic and Environmental Chemistry",
    "level": "Advanced",
    "overview": "Organic chemistry studies carbon-containing compounds. Environmental chemistry examines chemical processes in air, water and soil.",
    "concepts": "Hydrocarbon; functional group; polymer; pollutant; sustainability",
    "example": "Ethanol contains a hydroxyl functional group, which influences its chemical properties.",
    "question": "Which functional group characterises alcohols?",
    "options": [
      "Carboxyl",
      "Hydroxyl",
      "Amino",
      "Carbonyl only"
    ],
    "answer": 1,
    "explanation": "Alcohols contain a hydroxyl group, written –OH."
  },
  {
    "id": "physics-measurements-units-and-vectors",
    "lab": "Physics",
    "title": "Measurements, Units and Vectors",
    "level": "Foundation",
    "overview": "Physics uses measurements and mathematical models. SI units provide a consistent system, while vectors have magnitude and direction.",
    "concepts": "SI unit; scalar; vector; uncertainty; resultant",
    "example": "Displacement is a vector because it describes both distance and direction.",
    "question": "Which quantity is a vector?",
    "options": [
      "Mass",
      "Temperature",
      "Displacement",
      "Time"
    ],
    "answer": 2,
    "explanation": "Displacement has magnitude and direction."
  },
  {
    "id": "physics-motion-and-kinematics",
    "lab": "Physics",
    "title": "Motion and Kinematics",
    "level": "Foundation",
    "overview": "Kinematics describes motion using displacement, velocity and acceleration. Motion graphs reveal how these quantities change over time.",
    "concepts": "Distance; displacement; velocity; acceleration; gradient",
    "example": "For constant acceleration, final velocity = initial velocity + acceleration × time.",
    "question": "An object changes velocity from 2 m/s to 10 m/s in 4 s. What is its average acceleration?",
    "options": [
      "2 m/s²",
      "3 m/s²",
      "4 m/s²",
      "8 m/s²"
    ],
    "answer": 0,
    "explanation": "Average acceleration = (10 − 2) ÷ 4 = 2 m/s²."
  },
  {
    "id": "physics-forces-and-newton-s-laws",
    "lab": "Physics",
    "title": "Forces and Newton's Laws",
    "level": "Intermediate",
    "overview": "Newton's laws connect forces to motion. The resultant force determines acceleration, and forces occur in interaction pairs.",
    "concepts": "Resultant force; inertia; mass; acceleration; action-reaction",
    "example": "Newton's second law is F = ma. A 2 kg object accelerating at 3 m/s² has resultant force 6 N.",
    "question": "What is the resultant force on a 2 kg object accelerating at 3 m/s²?",
    "options": [
      "1.5 N",
      "5 N",
      "6 N",
      "9 N"
    ],
    "answer": 2,
    "explanation": "F = ma = 2 × 3 = 6 newtons."
  },
  {
    "id": "physics-work-energy-and-power",
    "lab": "Physics",
    "title": "Work, Energy and Power",
    "level": "Intermediate",
    "overview": "Energy is transferred between stores. Work describes energy transfer by a force through a displacement, while power is the rate of energy transfer.",
    "concepts": "Work; kinetic energy; potential energy; power; efficiency",
    "example": "Kinetic energy is calculated using Ek = ½mv².",
    "question": "What happens to kinetic energy if speed doubles while mass stays constant?",
    "options": [
      "It halves",
      "It doubles",
      "It quadruples",
      "It stays constant"
    ],
    "answer": 2,
    "explanation": "Kinetic energy depends on the square of speed, so doubling speed gives four times the kinetic energy."
  },
  {
    "id": "physics-electricity-and-circuits",
    "lab": "Physics",
    "title": "Electricity and Circuits",
    "level": "Advanced",
    "overview": "Electric circuits involve charge flow, potential difference and resistance. Ohm's law relates voltage, current and resistance for an ohmic conductor under constant physical conditions.",
    "concepts": "Current; voltage; resistance; series; parallel",
    "example": "Ohm's law is V = IR. A 6 V potential difference across 3 Ω gives 2 A.",
    "question": "What current flows through a 3 Ω resistor at 6 V?",
    "options": [
      "0.5 A",
      "2 A",
      "3 A",
      "18 A"
    ],
    "answer": 1,
    "explanation": "I = V ÷ R = 6 ÷ 3 = 2 amperes."
  },
  {
    "id": "physics-waves-sound-and-optics",
    "lab": "Physics",
    "title": "Waves, Sound and Optics",
    "level": "Intermediate",
    "overview": "Waves transfer energy without overall transfer of matter. Reflection, refraction, diffraction and interference describe wave behaviour.",
    "concepts": "Wavelength; frequency; amplitude; refraction; diffraction",
    "example": "Wave speed = frequency × wavelength.",
    "question": "A wave has frequency 5 Hz and wavelength 2 m. What is its speed?",
    "options": [
      "2.5 m/s",
      "7 m/s",
      "10 m/s",
      "20 m/s"
    ],
    "answer": 2,
    "explanation": "v = fλ = 5 × 2 = 10 m/s."
  },
  {
    "id": "physics-thermal-magnetic-and-modern-physics",
    "lab": "Physics",
    "title": "Thermal, Magnetic and Modern Physics",
    "level": "Advanced",
    "overview": "Thermal physics examines energy and temperature. Magnetism describes magnetic fields, while modern physics includes atomic and nuclear models.",
    "concepts": "Specific heat capacity; field; induction; photon; radioactivity",
    "example": "Energy transferred during heating can be modelled by Q = mcΔT.",
    "question": "Which quantity measures energy needed to raise 1 kg of a substance by 1°C?",
    "options": [
      "Density",
      "Specific heat capacity",
      "Pressure",
      "Power"
    ],
    "answer": 1,
    "explanation": "Specific heat capacity is energy per unit mass per unit temperature change."
  },
  {
    "id": "mathematics-algebra-and-equations",
    "lab": "Mathematics",
    "title": "Algebra and Equations",
    "level": "Foundation",
    "overview": "Algebra uses symbols to represent numbers and relationships. Equations are solved by applying equivalent operations to both sides.",
    "concepts": "Variable; coefficient; expression; equation; identity",
    "example": "For 3x + 4 = 19, subtract 4 and divide by 3 to obtain x = 5.",
    "question": "Solve 3x + 4 = 19.",
    "options": [
      "x = 3",
      "x = 4",
      "x = 5",
      "x = 6"
    ],
    "answer": 2,
    "explanation": "3x = 15, so x = 5."
  },
  {
    "id": "mathematics-geometry-and-trigonometry",
    "lab": "Mathematics",
    "title": "Geometry and Trigonometry",
    "level": "Intermediate",
    "overview": "Geometry studies shapes, angles and spatial relationships. Trigonometry connects angles and side ratios in triangles.",
    "concepts": "Sine; cosine; tangent; congruence; similarity",
    "example": "In a right triangle, sin θ = opposite ÷ hypotenuse.",
    "question": "Which ratio defines cosine in a right-angled triangle?",
    "options": [
      "Opposite/hypotenuse",
      "Adjacent/hypotenuse",
      "Opposite/adjacent",
      "Hypotenuse/adjacent"
    ],
    "answer": 1,
    "explanation": "Cosine equals adjacent side divided by hypotenuse."
  },
  {
    "id": "mathematics-functions-graphs-and-coordinate-geometry",
    "lab": "Mathematics",
    "title": "Functions, Graphs and Coordinate Geometry",
    "level": "Intermediate",
    "overview": "Functions map inputs to outputs. Graphs represent relationships and help identify intercepts, gradients and transformations.",
    "concepts": "Function; domain; range; gradient; intercept",
    "example": "For y = 2x + 1, the gradient is 2 and the vertical intercept is 1.",
    "question": "What is the gradient of y = 2x + 1?",
    "options": [
      "1",
      "2",
      "−1",
      "−2"
    ],
    "answer": 1,
    "explanation": "The coefficient of x is the gradient, which is 2."
  },
  {
    "id": "mathematics-sequences-and-series",
    "lab": "Mathematics",
    "title": "Sequences and Series",
    "level": "Intermediate",
    "overview": "Sequences are ordered lists following a rule. Arithmetic sequences have a constant difference; geometric sequences have a constant ratio.",
    "concepts": "Term; common difference; common ratio; series; sigma notation",
    "example": "The sequence 3, 7, 11, 15 has common difference 4.",
    "question": "What is the next term in 3, 7, 11, 15?",
    "options": [
      "17",
      "18",
      "19",
      "20"
    ],
    "answer": 2,
    "explanation": "The common difference is 4, so the next term is 19."
  },
  {
    "id": "mathematics-statistics-and-probability",
    "lab": "Mathematics",
    "title": "Statistics and Probability",
    "level": "Intermediate",
    "overview": "Statistics describes and analyses data. Probability measures uncertainty on a scale from zero to one.",
    "concepts": "Mean; median; variance; sample; probability",
    "example": "For equally likely outcomes, probability = favourable outcomes ÷ total outcomes.",
    "question": "A fair six-sided die is rolled. What is the probability of rolling an even number?",
    "options": [
      "1/6",
      "1/3",
      "1/2",
      "2/3"
    ],
    "answer": 2,
    "explanation": "Three of the six outcomes are even, so the probability is 3/6 = 1/2."
  },
  {
    "id": "mathematics-calculus-differentiation-and-integration",
    "lab": "Mathematics",
    "title": "Calculus: Differentiation and Integration",
    "level": "Advanced",
    "overview": "Differentiation measures instantaneous rate of change. Integration can determine accumulated quantities and areas under curves.",
    "concepts": "Derivative; integral; limit; gradient; antiderivative",
    "example": "The derivative of x² is 2x; an antiderivative of 2x is x² + C.",
    "question": "What is the derivative of f(x) = x³?",
    "options": [
      "x²",
      "2x",
      "3x²",
      "3x"
    ],
    "answer": 2,
    "explanation": "Using the power rule, d(xⁿ)/dx = nxⁿ⁻¹, giving 3x²."
  },
  {
    "id": "mathematics-computational-and-numerical-methods",
    "lab": "Mathematics",
    "title": "Computational and Numerical Methods",
    "level": "Advanced",
    "overview": "Computational mathematics uses algorithms to solve problems, approximate numerical results and analyse scientific data.",
    "concepts": "Algorithm; iteration; precision; numerical error; variable",
    "example": "A loop can repeatedly update an estimate until the difference between successive values is sufficiently small.",
    "question": "What is an algorithm?",
    "options": [
      "A computer brand",
      "A finite sequence of steps to solve a problem",
      "A type of graph only",
      "A programming language"
    ],
    "answer": 1,
    "explanation": "An algorithm is a defined sequence of instructions for solving a problem."
  },
  {
    "id": "ai-science-artificial-intelligence-foundations",
    "lab": "AI Science",
    "title": "Artificial Intelligence Foundations",
    "level": "Foundation",
    "overview": "Artificial intelligence studies systems that perform tasks associated with intelligent behaviour, including perception, language and decision support.",
    "concepts": "Model; data; inference; training; evaluation",
    "example": "A classifier can use input features to assign an example to a predicted category.",
    "question": "What is a model in machine learning?",
    "options": [
      "A physical classroom",
      "A learned mathematical or computational representation",
      "A database password",
      "A monitor"
    ],
    "answer": 1,
    "explanation": "A machine-learning model represents patterns learned from data and produces predictions or outputs."
  },
  {
    "id": "ai-science-data-science-and-data-preparation",
    "lab": "AI Science",
    "title": "Data Science and Data Preparation",
    "level": "Intermediate",
    "overview": "Data science combines statistics, computing and domain knowledge. Reliable machine learning depends on relevant, representative and appropriately prepared data.",
    "concepts": "Dataset; feature; label; missing value; data leakage",
    "example": "Separating training and test data helps evaluate whether a model generalises to unseen examples.",
    "question": "Why keep a separate test dataset?",
    "options": [
      "To increase file size",
      "To evaluate performance on unseen data",
      "To remove all labels",
      "To guarantee perfect accuracy"
    ],
    "answer": 1,
    "explanation": "A separate test set provides an evaluation on examples not used to fit the model."
  },
  {
    "id": "ai-science-supervised-and-unsupervised-learning",
    "lab": "AI Science",
    "title": "Supervised and Unsupervised Learning",
    "level": "Intermediate",
    "overview": "Supervised learning uses labelled examples. Unsupervised learning searches for structure in data without target labels.",
    "concepts": "Classification; regression; clustering; label; prediction",
    "example": "Predicting tomorrow's temperature is a regression task; sorting customer records into groups can be clustering.",
    "question": "Which task normally uses labelled training examples?",
    "options": [
      "Supervised learning",
      "Unsupervised clustering",
      "Random shuffling",
      "File compression"
    ],
    "answer": 0,
    "explanation": "Supervised learning trains on examples with known target labels or values."
  },
  {
    "id": "ai-science-neural-networks-and-deep-learning",
    "lab": "AI Science",
    "title": "Neural Networks and Deep Learning",
    "level": "Advanced",
    "overview": "Neural networks contain connected computational units arranged in layers. Training adjusts parameters to reduce a defined loss function.",
    "concepts": "Neuron; weight; bias; activation; backpropagation",
    "example": "A simple neuron combines weighted inputs, adds a bias and applies an activation function.",
    "question": "What is the purpose of a loss function during model training?",
    "options": [
      "Measure prediction error",
      "Store photographs",
      "Increase screen brightness",
      "Replace training data"
    ],
    "answer": 0,
    "explanation": "A loss function quantifies model error and guides parameter updates during training."
  },
  {
    "id": "ai-science-natural-language-processing-and-generative-ai",
    "lab": "AI Science",
    "title": "Natural Language Processing and Generative AI",
    "level": "Advanced",
    "overview": "Natural language processing enables computers to work with human language. Generative models produce new text or other outputs based on learned patterns.",
    "concepts": "Token; embedding; transformer; prompt; context",
    "example": "A language model predicts likely next tokens based on its context and learned parameters.",
    "question": "What is tokenisation in language processing?",
    "options": [
      "Breaking text into model-processing units",
      "Encrypting a hard drive",
      "Cooling a processor",
      "Drawing a graph"
    ],
    "answer": 0,
    "explanation": "Tokenisation divides text into units such as words, subwords or characters."
  },
  {
    "id": "ai-science-computer-vision-and-scientific-ai",
    "lab": "AI Science",
    "title": "Computer Vision and Scientific AI",
    "level": "Advanced",
    "overview": "Computer vision extracts information from images and video. Scientific AI can assist with classification, simulation, pattern recognition and analysis.",
    "concepts": "Pixel; convolution; segmentation; detection; inference",
    "example": "Image classification assigns an image to a category, while segmentation labels regions or pixels.",
    "question": "What does image segmentation produce?",
    "options": [
      "A label for every image region or pixel",
      "Only a filename",
      "A sound recording",
      "A spreadsheet formula"
    ],
    "answer": 0,
    "explanation": "Segmentation identifies and labels meaningful regions or pixels in an image."
  },
  {
    "id": "ai-science-responsible-ai-evaluation-and-research",
    "lab": "AI Science",
    "title": "Responsible AI, Evaluation and Research",
    "level": "Advanced",
    "overview": "Responsible AI considers fairness, privacy, transparency, reliability and human oversight. Model evaluation uses appropriate metrics and realistic testing.",
    "concepts": "Bias; privacy; robustness; precision; recall",
    "example": "A high accuracy score may hide poor performance on a smaller but important group.",
    "question": "Why should AI systems be evaluated across different groups?",
    "options": [
      "To identify unequal performance and potential bias",
      "To make every output identical",
      "To avoid testing",
      "To remove human oversight"
    ],
    "answer": 0,
    "explanation": "Group-level evaluation can reveal performance gaps that an overall score hides."
  }
];
