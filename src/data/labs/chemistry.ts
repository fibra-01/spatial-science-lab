import type { LabData } from "./types";
import { enrichLessons } from "./enrichment";

export const chemistryLab: LabData = {
  id: "chemistry",
  name: "Chemistry Laboratory",
  shortName: "Chemistry",
  code: "01",
  tagline: "Matter, bonds and transformations.",
  description:
    "Explore atoms, the periodic table, bonding, equations, acids and bases, equilibrium and environmental chemistry through 3D molecules and safe virtual experiments.",
  accent: "#9b8050",
  accentSoft: "#f7f1e6",
  accentDeep: "#6f5a35",
  stageInfo: "Rwanda S1–S6 · Advanced high-school & introductory university",
  lessons: enrichLessons([
    {
      id: "atomic-structure",
      title: "Atomic Structure and the Mole",
      level: "Foundation",
      stage: "S1–S4",
      duration: "35 min",
      simulationId: "atom-builder",
      summary:
        "Build a clear picture of subatomic particles, isotopes and the mole concept that connects atoms to measurable amounts.",
      objectives: [
        "Describe protons, neutrons and electrons and their locations in an atom.",
        "Use atomic number and mass number to determine particle numbers and isotopes.",
        "Write electron configurations for the first 20 elements.",
        "Calculate amounts in moles using mass and molar mass.",
        "Interpret a simple mass spectrum to identify isotopes and estimate relative atomic mass.",
      ],
      sections: [
        {
          heading: "Subatomic particles",
          body: "Atoms contain a small, dense nucleus of protons and neutrons surrounded by electrons in energy levels. A proton has charge +1 and relative mass 1; a neutron has charge 0 and relative mass 1; an electron has charge −1 and negligible relative mass. In a neutral atom, the number of protons equals the number of electrons.",
          formula: "Atomic number Z = protons; Mass number A = protons + neutrons",
        },
        {
          heading: "Isotopes and electron arrangement",
          body: "Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons. They have identical chemical properties because their electron arrangements are the same, but slightly different physical properties such as mass. Electrons fill shells in order: 2, 8, 8 for the first 20 elements (with subshell refinements later).",
          formula: "Relative atomic mass = Σ(isotope abundance × isotope mass) ÷ 100",
        },
        {
          heading: "The mole and Avogadro's constant",
          body: "One mole contains 6.02 × 10²³ particles. The molar mass of a substance is the mass of one mole in grams per mole. Amount in moles links mass to particle number and is central to stoichiometry and solution calculations.",
          formula: "n = m ÷ M; N = n × Nₐ",
        },
        {
          heading: "Ions and electronic stability",
          body: "Atoms tend to react to achieve stable outer electron arrangements, often resembling a noble gas. Metals lose electrons to form positive ions (cations), while non-metals gain or share electrons. For example, sodium loses one electron to form Na⁺ with a stable 2,8 arrangement.",
        },
        {
          heading: "Mass spectrometry and isotopic abundance",
          body: "A mass spectrometer can separate and detect positive ions according to their mass-to-charge ratio (m/z). In a simplified time-of-flight or magnetic-sector account, ions are formed, accelerated and separated according to m/z before detection. A mass spectrum plots relative signal intensity against m/z. Isotopes of the same element produce peaks at different mass values; for singly charged ions, m/z is approximately the isotope mass. Relative peak intensities can be used as relative isotopic abundances, and a weighted mean gives the relative atomic mass.",
          formula: "Relative atomic mass = Σ(isotope mass × fractional abundance)",
        },
      ],
      vocabulary: [
        { term: "Atomic number", meaning: "The number of protons in the nucleus of an atom." },
        { term: "Mass number", meaning: "The total number of protons and neutrons in an atom's nucleus." },
        { term: "Isotope", meaning: "Atoms of the same element with different numbers of neutrons." },
        { term: "Mole", meaning: "The amount of substance containing 6.02 × 10²³ particles." },
        { term: "Molar mass", meaning: "The mass of one mole of a substance, measured in g/mol." },
        { term: "Ion", meaning: "A charged particle formed when an atom gains or loses electrons." },
        { term: "Mass-to-charge ratio", meaning: "The ratio of an ion mass to its charge, commonly written m/z." },
        { term: "Mass spectrum", meaning: "A plot of detected relative ion intensity against mass-to-charge ratio." },
      ],
      workedExamples: [
        {
          title: "Counting particles in an isotope",
          problem:
            "An atom of chlorine-35 has atomic number 17. Determine its numbers of protons, neutrons and electrons.",
          steps: [
            "Atomic number = protons = 17.",
            "Mass number = protons + neutrons, so neutrons = 35 − 17 = 18.",
            "For a neutral atom, electrons = protons = 17.",
          ],
          answer: "17 protons, 18 neutrons and 17 electrons.",
        },
        {
          title: "Mole calculation",
          problem: "Calculate the amount in moles of 36 g of water, H₂O (M = 18 g/mol).",
          steps: [
            "Use n = m ÷ M.",
            "n = 36 g ÷ 18 g/mol.",
            "n = 2 mol.",
          ],
          answer: "2 mol of water, containing 2 × 6.02 × 10²³ = 1.204 × 10²⁴ molecules.",
        },
        {
          title: "Relative atomic mass",
          problem:
            "Chlorine is 75% ³⁵Cl and 25% ³⁷Cl. Calculate its relative atomic mass.",
          steps: [
            "Multiply each isotope mass by its fractional abundance.",
            "(0.75 × 35) + (0.25 × 37) = 26.25 + 9.25.",
            "Sum = 35.5.",
          ],
          answer: "Relative atomic mass = 35.5.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "An ion has 12 protons, 12 neutrons and 10 electrons. Identify the element, its mass number and its charge.",
          hint: "Atomic number 12 is magnesium. Compare electrons with protons for charge.",
          solution:
            "Magnesium (Z = 12), mass number = 12 + 12 = 24, and 10 electrons means 2 fewer than protons, so the ion is Mg²⁺.",
        },
      ],
      quiz: [
        {
          id: "chem-atom-1",
          question: "Which particles determine the atomic number of an element?",
          options: ["Neutrons", "Protons", "Electrons", "Photons"],
          answer: 1,
          explanation:
            "Atomic number is defined as the number of protons in the nucleus, which identifies the element.",
        },
        {
          id: "chem-atom-3",
          question: "What information is plotted on the horizontal axis of a mass spectrum?",
          options: ["Temperature", "Mass-to-charge ratio (m/z)", "Time only", "Atomic radius"],
          answer: 1,
          explanation: "A mass spectrum plots detected relative intensity against the ion mass-to-charge ratio, m/z."
        },
        {
          id: "chem-atom-2",
          question: "How many moles are in 44 g of carbon dioxide, CO₂ (M = 44 g/mol)?",
          options: ["0.5 mol", "1 mol", "2 mol", "44 mol"],
          answer: 1,
          explanation: "n = m ÷ M = 44 g ÷ 44 g/mol = 1 mol.",
        },
      ],
    },
    {
      id: "periodic-table",
      title: "Periodic Table and Periodicity",
      level: "Foundation",
      stage: "S1–S4",
      duration: "35 min",
      simulationId: "periodic-table",
      summary:
        "Learn how the periodic table is organised and how trends in atomic radius, ionisation energy and reactivity follow from electron structure.",
      objectives: [
        "Describe how elements are arranged by atomic number into groups and periods.",
        "Relate group number and period number to electron arrangement.",
        "Explain trends in reactivity of Group 1 and Group 7 elements.",
        "Describe periodic trends in atomic radius and ionisation energy.",
      ],
      sections: [
        {
          heading: "Organising the elements",
          body: "The modern periodic table arranges elements by increasing atomic number. Columns are groups; elements in the same group have the same number of valence electrons and similar chemical properties. Rows are periods; elements in a period have the same number of occupied electron shells. Metals lie mainly on the left and centre, non-metals on the right, and noble gases in Group 8 (0).",
        },
        {
          heading: "Groups and periods",
          body: "Group 1 alkali metals (except hydrogen) have one valence electron and are highly reactive, decreasing in reactivity down the group as the outer electron is farther from the nucleus and more shielded. Group 7 halogens have seven valence electrons and gain one electron; reactivity decreases down the group. Group 8 noble gases have full outer shells and are unreactive.",
          formula: "Group 1: Li, Na, K · Group 7: F, Cl, Br, I · Group 8: He, Ne, Ar",
        },
        {
          heading: "Periodic trends",
          body: "Across a period from left to right, nuclear charge increases while shielding stays roughly similar, so the nucleus pulls electrons more strongly. Atomic radius decreases, ionisation energy generally increases, and metallic character decreases. Down a group, additional shells increase shielding and distance, so atomic radius increases and ionisation energy decreases.",
        },
        {
          heading: "Using the table to predict",
          body: "The position of an element allows prediction of its formula and behaviour. For example, sodium (Group 1) forms Na⁺ ions and reacts with chlorine (Group 7) in a 1:1 ratio to form NaCl. Silicon (Group 4) forms covalent network structures, while sulfur (Group 6) tends to form two covalent bonds. Transition metals in the centre show variable oxidation states and form coloured compounds.",
        },
      ],
      vocabulary: [
        { term: "Group", meaning: "A vertical column in the periodic table; its elements have the same number of valence electrons." },
        { term: "Period", meaning: "A horizontal row in the periodic table; its elements have the same number of occupied shells." },
        { term: "Valence electrons", meaning: "Electrons in the outermost shell that are involved in bonding." },
        { term: "Ionisation energy", meaning: "Energy required to remove one mole of electrons from one mole of gaseous atoms." },
        { term: "Atomic radius", meaning: "A measure of the size of an atom, commonly half the distance between adjacent nuclei." },
        { term: "Alkali metal", meaning: "A very reactive Group 1 metal with one valence electron." },
      ],
      workedExamples: [
        {
          title: "Predicting electron arrangement from position",
          problem:
            "Element X is in Group 2 and Period 3 of the periodic table. Write its electron arrangement, name it and predict its ion.",
          steps: [
            "Period 3 means three occupied shells.",
            "Group 2 means two valence electrons.",
            "Shell filling: 2, 8, 2 = 12 electrons, so Z = 12, which is magnesium.",
            "Magnesium loses two valence electrons to form Mg²⁺.",
          ],
          answer: "Electron arrangement 2,8,2; element magnesium; it forms Mg²⁺ ions.",
        },
        {
          title: "Explaining a trend",
          problem:
            "Explain why the atomic radius of sodium is larger than that of chlorine.",
          steps: [
            "Both are in Period 3 and have three occupied shells.",
            "Chlorine has more protons (17) than sodium (11), so its nuclear charge is greater.",
            "The greater nuclear attraction pulls the electron cloud closer, while shielding is similar across the period.",
          ],
          answer:
            "Chlorine has a greater nuclear charge than sodium with similar shielding, so its atomic radius is smaller.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "Explain why potassium is more reactive than sodium with water.",
          hint: "Consider the distance and shielding of the outermost electron down Group 1.",
          solution:
            "Potassium has one more occupied shell than sodium, so its outer electron is farther from the nucleus and more shielded. It is lost more easily, making potassium more reactive.",
        },
      ],
      quiz: [
        {
          id: "chem-periodic-1",
          question: "Elements in the same group of the periodic table generally have the same number of:",
          options: ["Neutrons", "Occupied shells", "Valence electrons", "Protons"],
          answer: 2,
          explanation:
            "Main-group elements in the same group share the same number of valence electrons, giving them similar chemical properties.",
        },
        {
          id: "chem-periodic-2",
          question: "Which property generally increases across a period from left to right?",
          options: ["Atomic radius", "Ionisation energy", "Number of shells", "Metallic character"],
          answer: 1,
          explanation:
            "Increasing nuclear charge across a period pulls electrons closer, generally increasing ionisation energy.",
        },
      ],
    },
    {
      id: "chemical-bonding",
      title: "Chemical Bonding and Structure",
      level: "Intermediate",
      stage: "S2–S5",
      duration: "35 min",
      simulationId: "molecule-gallery",
      summary:
        "Discover how atoms bond ionically, covalently and metallically, and how structure explains melting points, conductivity and solubility.",
      objectives: [
        "Compare ionic, covalent and metallic bonding.",
        "Draw dot-and-cross diagrams for simple molecules and ions.",
        "Predict molecular shapes using electron-pair repulsion ideas.",
        "Relate structure and bonding to physical properties of substances.",
      ],
      sections: [
        {
          heading: "Ionic bonding",
          body: "Ionic bonding involves transfer of electrons from metal atoms to non-metal atoms, forming oppositely charged ions held by strong electrostatic attraction in a giant lattice. For example, sodium donates one electron to chlorine to form Na⁺ and Cl⁻. Ionic compounds have high melting points, often dissolve in water, and conduct electricity only when molten or aqueous because ions must be free to move.",
        },
        {
          heading: "Covalent bonding and molecules",
          body: "Covalent bonding involves sharing electron pairs between non-metal atoms. A single bond shares one pair; a double bond shares two pairs. Simple molecular substances have weak intermolecular forces between molecules, so they have low melting points, although the covalent bonds within molecules are strong. Giant covalent structures such as diamond and silicon dioxide have high melting points.",
          formula: "H₂O · CO₂ (O=C=O) · CH₄ · NH₃",
        },
        {
          heading: "Molecular shape",
          body: "Electron pairs repel each other and adopt arrangements that minimise repulsion. Two bonding regions give linear geometry (CO₂, 180°); three give trigonal planar (120°); four give tetrahedral (CH₄, 109.5°). Lone pairs repel more strongly than bonding pairs, reducing bond angles, as in water (about 104.5°) and ammonia (about 107°).",
        },
        {
          heading: "Polarity and metallic bonding",
          body: "A bond is polar when atoms differ in electronegativity. Molecular polarity also depends on shape: CO₂ is non-polar overall despite polar bonds because the dipoles cancel, while H₂O is polar and bent. Metals consist of positive ions in a sea of delocalised electrons, giving high conductivity, malleability and lustre. Intermolecular forces include London dispersion forces, permanent dipole–dipole attractions and hydrogen bonding.",
        },
      ],
      vocabulary: [
        { term: "Ionic bond", meaning: "Strong electrostatic attraction between oppositely charged ions." },
        { term: "Covalent bond", meaning: "A shared pair of electrons between two atoms." },
        { term: "Electronegativity", meaning: "The tendency of an atom to attract a shared pair of electrons in a bond." },
        { term: "Lattice", meaning: "A regular repeating arrangement of particles in a solid." },
        { term: "Intermolecular force", meaning: "An attraction between separate molecules, weaker than a covalent bond." },
        { term: "Delocalised electrons", meaning: "Electrons not associated with a single atom or bond, able to move through a structure." },
      ],
      workedExamples: [
        {
          title: "Explaining conductivity",
          problem:
            "Solid sodium chloride does not conduct electricity, but molten sodium chloride does. Explain why.",
          steps: [
            "In the solid lattice, Na⁺ and Cl⁻ ions are held in fixed positions and cannot move.",
            "Melting supplies energy to break the lattice arrangement.",
            "In the liquid, ions are free to move and carry charge.",
          ],
          answer:
            "Solid NaCl has fixed ions, while molten NaCl contains mobile ions that can carry electric current.",
        },
        {
          title: "Predicting molecular shape",
          problem:
            "Predict the shape and approximate bond angle of methane, CH₄, and ammonia, NH₃.",
          steps: [
            "Carbon in CH₄ has four bonding pairs and no lone pairs → tetrahedral, 109.5°.",
            "Nitrogen in NH₃ has three bonding pairs and one lone pair → trigonal pyramidal.",
            "The lone pair repels more strongly, reducing the H–N–H angle to about 107°.",
          ],
          answer: "CH₄ is tetrahedral (109.5°); NH₃ is trigonal pyramidal (about 107°).",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "Explain why carbon dioxide has a higher melting point than a simple molecular substance like neon? Compare CO₂ and neon intermolecular forces.",
          hint: "Consider the number of electrons and strength of London dispersion forces.",
          solution:
            "Both are simple molecular or atomic substances with weak intermolecular forces, but CO₂ molecules have more electrons and are larger than Ne atoms, so their London dispersion forces are stronger. More energy is needed to separate CO₂ molecules, giving it a higher melting point.",
        },
      ],
      quiz: [
        {
          id: "chem-bond-1",
          question: "Which type of bonding involves a sea of delocalised electrons?",
          options: ["Ionic", "Covalent", "Metallic", "Hydrogen bonding"],
          answer: 2,
          explanation:
            "Metals consist of positive ions surrounded by delocalised electrons that can move, explaining conductivity and malleability.",
        },
        {
          id: "chem-bond-2",
          question: "What is the approximate bond angle in a water molecule?",
          options: ["90°", "104.5°", "120°", "180°"],
          answer: 1,
          explanation:
            "Water has two bonding pairs and two lone pairs on oxygen. Lone-pair repulsion compresses the tetrahedral angle from 109.5° to about 104.5°.",
        },
      ],
    },
    {
      id: "equations-stoichiometry",
      title: "Chemical Equations and Stoichiometry",
      level: "Intermediate",
      stage: "S2–S6",
      duration: "40 min",
      simulationId: "equation-balancer",
      summary:
        "Balance chemical equations and use mole ratios to calculate reacting masses, limiting reagents and percentage yield.",
      objectives: [
        "Write and balance chemical equations using state symbols.",
        "Calculate reacting masses using mole ratios from balanced equations.",
        "Identify limiting reagents and calculate theoretical and percentage yield.",
        "Use concentration and volume relationships in solution calculations.",
      ],
      sections: [
        {
          heading: "Writing and balancing equations",
          body: "A chemical equation shows reactants on the left and products on the right. An arrow indicates the direction of reaction, and state symbols (s, l, g, aq) show physical states. Balancing ensures the number of atoms of each element is the same on both sides, reflecting conservation of mass. Coefficients multiply whole formulae and must not be changed mid-formula.",
          formula: "2H₂(g) + O₂(g) → 2H₂O(l)",
        },
        {
          heading: "Mole ratios and reacting masses",
          body: "Coefficients in a balanced equation give the mole ratio of reactants and products. To calculate reacting masses: write the balanced equation, convert given mass to moles, use the mole ratio, then convert back to mass using molar mass.",
          formula: "mass A → moles A → moles B → mass B",
        },
        {
          heading: "Limiting reagents and yield",
          body: "When reactants are not in exact stoichiometric amounts, the limiting reagent is completely consumed first and determines the maximum product. The theoretical yield is the calculated maximum mass; actual yield is what is measured. Percentage yield = (actual yield ÷ theoretical yield) × 100. Some reactions also have atom economy considerations.",
          formula: "Percentage yield = (actual ÷ theoretical) × 100%",
        },
        {
          heading: "Solutions and concentration",
          body: "Concentration in mol/dm³ (M) is amount of solute in moles divided by volume in dm³. To convert cm³ to dm³, divide by 1000. Titration calculations combine concentration and volume with equation mole ratios to find unknown concentrations.",
          formula: "c = n ÷ V; n = c × V (V in dm³)",
        },
      ],
      vocabulary: [
        { term: "Reactant", meaning: "A substance that is consumed in a chemical reaction." },
        { term: "Product", meaning: "A substance formed in a chemical reaction." },
        { term: "Coefficient", meaning: "A number placed before a formula in a balanced equation showing relative amounts." },
        { term: "Limiting reagent", meaning: "The reactant that is completely used up first and limits the amount of product." },
        { term: "Theoretical yield", meaning: "The maximum mass of product predicted from stoichiometry." },
        { term: "Concentration", meaning: "The amount of solute per unit volume of solution." },
      ],
      workedExamples: [
        {
          title: "Reacting mass calculation",
          problem:
            "Calculate the mass of water formed when 4 g of hydrogen reacts completely with oxygen. (H₂ = 2 g/mol, H₂O = 18 g/mol)",
          steps: [
            "Balanced equation: 2H₂ + O₂ → 2H₂O.",
            "Moles of H₂ = 4 g ÷ 2 g/mol = 2 mol.",
            "Mole ratio H₂ : H₂O = 2 : 2 = 1 : 1, so 2 mol H₂O forms.",
            "Mass of water = 2 mol × 18 g/mol = 36 g.",
          ],
          answer: "36 g of water is produced.",
        },
        {
          title: "Limiting reagent",
          problem:
            "In 2H₂ + O₂ → 2H₂O, 4 mol H₂ reacts with 1 mol O₂. Identify the limiting reagent and moles of water formed.",
          steps: [
            "Required ratio H₂ : O₂ = 2 : 1.",
            "4 mol H₂ would need 2 mol O₂, but only 1 mol O₂ is present.",
            "O₂ is limiting. 1 mol O₂ produces 2 mol H₂O.",
            "Only 2 mol H₂ is used; 2 mol H₂ remains in excess.",
          ],
          answer: "Oxygen is limiting; 2 mol of water forms and 2 mol of hydrogen remains excess.",
        },
        {
          title: "Percentage yield",
          problem:
            "A reaction should produce 25.0 g of product, but only 20.0 g is collected. Calculate the percentage yield.",
          steps: [
            "Percentage yield = (actual ÷ theoretical) × 100%.",
            "= (20.0 ÷ 25.0) × 100%.",
            "= 0.80 × 100% = 80%.",
          ],
          answer: "The percentage yield is 80%.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "Calcium carbonate decomposes: CaCO₃ → CaO + CO₂. Calculate the mass of CaO formed from 50 g CaCO₃ (CaCO₃ = 100 g/mol, CaO = 56 g/mol).",
          hint: "Find moles of CaCO₃, apply the 1:1 ratio, then convert to mass of CaO.",
          solution:
            "n(CaCO₃) = 50 ÷ 100 = 0.5 mol. Ratio 1:1 gives 0.5 mol CaO. Mass = 0.5 × 56 = 28 g CaO.",
        },
      ],
      quiz: [
        {
          id: "chem-eq-1",
          question: "Why must a chemical equation be balanced?",
          options: [
            "To make the reaction faster",
            "To conserve atoms of each element",
            "To change reactants into products",
            "To remove state symbols",
          ],
          answer: 1,
          explanation:
            "Atoms are neither created nor destroyed in ordinary chemical reactions, so each element must have equal numbers of atoms on both sides.",
        },
        {
          id: "chem-eq-2",
          question:
            "What volume of 0.5 mol/dm³ solution contains 0.25 mol of solute?",
          options: ["0.125 dm³", "0.5 dm³", "1.0 dm³", "2.0 dm³"],
          answer: 1,
          explanation: "V = n ÷ c = 0.25 mol ÷ 0.5 mol/dm³ = 0.5 dm³ (500 cm³).",
        },
      ],
    },
    {
      id: "acids-bases-ph",
      title: "Acids, Bases and pH",
      level: "Intermediate",
      stage: "S2–S5",
      duration: "35 min",
      simulationId: "ph-lab",
      summary:
        "Understand acids and bases using proton transfer, explore the pH scale, and model neutralisation and titration safely.",
      objectives: [
        "Define acids and bases using Brønsted–Lowry proton transfer.",
        "Relate pH to hydrogen ion concentration and describe indicators.",
        "Write equations for neutralisation and acid–metal reactions.",
        "Explain the principles of titration and buffer solutions.",
      ],
      sections: [
        {
          heading: "Acids, bases and conjugate pairs",
          body: "A Brønsted–Lowry acid donates a proton (H⁺), and a base accepts a proton. When an acid donates a proton it becomes its conjugate base; when a base accepts one it becomes its conjugate acid. Strong acids such as HCl dissociate almost completely in water, while weak acids such as ethanoic acid partially dissociate in a reversible equilibrium.",
          formula: "HCl(aq) → H⁺(aq) + Cl⁻(aq)",
        },
        {
          heading: "The pH scale",
          body: "pH is defined as −log₁₀[H⁺] for dilute aqueous solutions at a given temperature. At 25°C, pH 7 is neutral, below 7 acidic and above 7 alkaline. Each pH unit represents a tenfold change in hydrogen ion concentration. Universal indicator gives approximate colours, while phenolphthalein and methyl orange give sharper colour changes in titrations.",
          formula: "pH = −log₁₀[H⁺]; [H⁺] = 10^(−pH)",
        },
        {
          heading: "Neutralisation and reactions",
          body: "An acid reacts with a base to form a salt and water. Metal oxides and hydroxides are bases; alkalis are soluble bases. Acids also react with reactive metals to produce a salt and hydrogen gas, and with carbonates to produce salt, water and carbon dioxide. These reactions are widely used in treating acidic soils, indigestion remedies and water treatment.",
          formula: "HCl + NaOH → NaCl + H₂O",
        },
        {
          heading: "Titrations",
          body: "A titration determines the concentration of an acid or base by reacting it with a solution of known concentration. A measured volume from a burette is added to a known volume in a conical flask until the indicator changes colour at the end point. Calculation uses c₁V₁ ÷ mole ratio. Safety: virtual simulation only in this lab; real experiments require goggles, careful handling and teacher supervision.",
        },
      ],
      vocabulary: [
        { term: "Acid", meaning: "A proton donor in the Brønsted–Lowry model." },
        { term: "Base", meaning: "A proton acceptor in the Brønsted–Lowry model." },
        { term: "Alkali", meaning: "A base that is soluble in water and produces hydroxide ions." },
        { term: "Neutralisation", meaning: "Reaction of an acid and a base to form a salt and water." },
        { term: "pH", meaning: "A logarithmic measure of hydrogen ion concentration in a solution." },
        { term: "Titration", meaning: "A quantitative procedure to find concentration by measuring reacting volumes." },
      ],
      workedExamples: [
        {
          title: "Calculating pH",
          problem: "A solution has [H⁺] = 1 × 10⁻³ mol/dm³. Calculate its pH and state whether it is acidic or alkaline.",
          steps: [
            "Use pH = −log₁₀[H⁺].",
            "pH = −log₁₀(10⁻³) = 3.",
            "pH 3 is below 7 at 25°C, so the solution is acidic.",
          ],
          answer: "pH = 3, acidic.",
        },
        {
          title: "Neutralisation stoichiometry",
          problem:
            "25.0 cm³ of HCl is neutralised by 20.0 cm³ of 0.10 mol/dm³ NaOH. Calculate the concentration of the HCl.",
          steps: [
            "Equation: HCl + NaOH → NaCl + H₂O, ratio 1:1.",
            "Moles NaOH = c × V = 0.10 × (20.0 ÷ 1000) = 0.0020 mol.",
            "Moles HCl = 0.0020 mol.",
            "Concentration HCl = n ÷ V = 0.0020 ÷ 0.0250 = 0.080 mol/dm³.",
          ],
          answer: "[HCl] = 0.080 mol/dm³.",
        },
        {
          title: "Identifying a salt",
          problem: "Name the salt formed when sulfuric acid reacts with copper(II) oxide and write the equation.",
          steps: [
            "Sulfuric acid provides sulfate ions; copper(II) oxide provides Cu²⁺ ions.",
            "Salt is copper(II) sulfate, plus water.",
            "CuO(s) + H₂SO₄(aq) → CuSO₄(aq) + H₂O(l).",
          ],
          answer: "Copper(II) sulfate: CuO + H₂SO₄ → CuSO₄ + H₂O.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A solution has pH 5. Another has pH 2. How many times more concentrated in H⁺ is the pH 2 solution?",
          hint: "Each pH unit is a factor of 10.",
          solution:
            "pH 2 is 3 units lower than pH 5, so [H⁺] is 10³ = 1000 times greater in the pH 2 solution.",
        },
      ],
      quiz: [
        {
          id: "chem-acid-1",
          question: "At approximately 25°C, what is the pH of a neutral aqueous solution?",
          options: ["0", "3", "7", "14"],
          answer: 2,
          explanation:
            "At 25°C, pure water has [H⁺] = 10⁻⁷ mol/dm³ and pH = 7, which is neutral.",
        },
        {
          id: "chem-acid-2",
          question: "Which reaction produces a salt, water and carbon dioxide?",
          options: [
            "Acid + metal",
            "Acid + carbonate",
            "Acid + base",
            "Metal + oxygen",
          ],
          answer: 1,
          explanation:
            "Acids react with carbonates to form a salt, water and carbon dioxide gas.",
        },
      ],
    },
    {
      id: "rates-equilibrium",
      title: "Reaction Rates and Chemical Equilibrium",
      level: "Advanced",
      stage: "S4–S6",
      duration: "40 min",
      simulationId: "equilibrium",
      summary:
        "Investigate collision theory, factors that change reaction rate, reversible reactions and Le Chatelier's principle.",
      objectives: [
        "Explain reaction rate using collision theory and activation energy.",
        "Describe how concentration, temperature, surface area, pressure and catalysts affect rate.",
        "Distinguish complete reactions from reversible reactions at dynamic equilibrium.",
        "Apply Le Chatelier's principle to predict shifts in equilibrium position.",
      ],
      sections: [
        {
          heading: "Collision theory and rate",
          body: "Reactions occur when particles collide with sufficient energy, equal to or greater than the activation energy, and with the correct orientation. Increasing concentration or pressure brings particles closer so collisions are more frequent. Increasing temperature gives particles more kinetic energy, so more collisions exceed the activation energy. Increasing surface area exposes more particles to collisions. Catalysts provide an alternative pathway with lower activation energy without being consumed.",
          formula: "Rate = change in amount of reactant or product ÷ time",
        },
        {
          heading: "Measuring rate",
          body: "Rate can be measured by the change in mass as gas escapes, volume of gas collected over time, colour intensity or pH changes. On a concentration–time graph, the gradient gives the reaction rate; the curve becomes steeper with higher temperature or concentration, and flattens as reactants are used up.",
        },
        {
          heading: "Reversible reactions and equilibrium",
          body: "Some reactions are reversible: as products form, they can react to reform reactants. In a closed system, dynamic equilibrium is reached when the forward and reverse reaction rates are equal. Concentrations of reactants and products remain constant, although reaction continues in both directions. The position of equilibrium describes the relative amounts of products and reactants.",
          formula: "aA + bB ⇌ cC + dD",
        },
        {
          heading: "Le Chatelier's principle",
          body: "If a change is imposed on a system at equilibrium, the position of equilibrium shifts in the direction that opposes the change. Increasing concentration of a reactant shifts towards products; increasing pressure shifts towards the side with fewer gas molecules; increasing temperature shifts in the endothermic direction. A catalyst speeds both forward and reverse reactions equally and does not change the equilibrium position or yield, only how quickly equilibrium is reached. For the Haber process, N₂ + 3H₂ ⇌ 2NH₃, moderate temperature and high pressure balance yield, rate and energy costs.",
        },
      ],
      vocabulary: [
        { term: "Activation energy", meaning: "The minimum energy colliding particles need for a successful reaction." },
        { term: "Catalyst", meaning: "A substance that increases reaction rate by providing a lower-energy pathway without being used up." },
        { term: "Dynamic equilibrium", meaning: "A state in a closed system where forward and reverse rates are equal and concentrations stay constant." },
        { term: "Le Chatelier's principle", meaning: "A system at equilibrium shifts to oppose changes imposed on it." },
        { term: "Reversible reaction", meaning: "A reaction in which products can react to reform reactants." },
      ],
      workedExamples: [
        {
          title: "Predicting an equilibrium shift",
          problem:
            "For N₂(g) + 3H₂(g) ⇌ 2NH₃(g) (forward reaction exothermic), predict the effect of increasing pressure and increasing temperature on the amount of ammonia at equilibrium.",
          steps: [
            "Count gas moles: 4 mol on left, 2 mol on right. Increasing pressure shifts to the side with fewer gas molecules, so towards ammonia.",
            "The forward reaction is exothermic, so increasing temperature shifts equilibrium in the endothermic (reverse) direction.",
            "Therefore, higher pressure increases NH₃ yield; higher temperature decreases NH₃ yield but speeds reaching equilibrium.",
          ],
          answer:
            "Increasing pressure shifts equilibrium towards NH₃ (higher yield); increasing temperature shifts it away from NH₃ (lower yield).",
        },
        {
          title: "Explaining rate increase",
          problem:
            "Marble chips react with hydrochloric acid. Explain why powdered marble reacts faster than the same mass of large chips at the same temperature and acid concentration.",
          steps: [
            "Powder has a much larger surface area for the same mass.",
            "More acid particles can collide with exposed calcium carbonate particles per second.",
            "Collision frequency increases, so the rate increases.",
          ],
          answer:
            "Powdering increases surface area, increasing the frequency of successful collisions and therefore the reaction rate.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A catalyst is added to a reversible reaction at equilibrium. Explain what happens to the rate of the forward reaction, the position of equilibrium and the final yield.",
          hint: "A catalyst lowers activation energy for both directions equally.",
          solution:
            "The forward and reverse rates both increase and equilibrium is reached sooner. Because both rates increase equally, the equilibrium position and final yield are unchanged.",
        },
      ],
      quiz: [
        {
          id: "chem-rate-1",
          question: "What does a catalyst do to a chemical reaction?",
          options: [
            "Increases the equilibrium yield",
            "Lowers the activation energy",
            "Changes the enthalpy change",
            "Stops reverse reactions",
          ],
          answer: 1,
          explanation:
            "A catalyst provides an alternative reaction pathway with a lower activation energy, increasing the rate of both forward and reverse reactions without changing equilibrium position.",
        },
        {
          id: "chem-rate-2",
          question:
            "At dynamic equilibrium in a closed system, which statement is true?",
          options: [
            "Forward and reverse reactions have stopped",
            "Forward and reverse reaction rates are equal",
            "Reactants are completely used up",
            "Product concentration keeps increasing",
          ],
          answer: 1,
          explanation:
            "Dynamic equilibrium means both reactions continue at equal rates, so concentrations remain constant.",
        },
      ],
    },
    {
      id: "organic-chemistry",
      title: "Organic Chemistry and Functional Groups",
      level: "Advanced",
      stage: "S4–S6",
      duration: "35 min",
      simulationId: "molecule-gallery",
      summary:
        "Explore carbon's versatility, homologous series, functional groups, polymers and the chemistry of fuels and everyday materials.",
      objectives: [
        "Explain why carbon forms so many compounds and describe alkanes, alkenes and alcohols.",
        "Identify functional groups including hydroxyl, carboxyl, amino and carbonyl.",
        "Describe addition and condensation polymerisation with examples.",
        "Relate organic chemistry to fuels, medicines, plastics and sustainability.",
      ],
      sections: [
        {
          heading: "Carbon chemistry and homologous series",
          body: "Carbon forms four covalent bonds and can bond to other carbon atoms in chains and rings, creating millions of organic compounds. A homologous series is a family of organic compounds with the same general formula and functional group, where successive members differ by CH₂ and show gradual trends in physical properties. Alkanes (CₙH₂ₙ₊₂) are saturated hydrocarbons with single bonds; alkenes (CₙH₂ₙ) contain a C=C double bond and are more reactive.",
          formula: "Alkane: CₙH₂ₙ₊₂ · Alkene: CₙH₂ₙ · Alcohol: CₙH₂ₙ₊₁OH",
        },
        {
          heading: "Functional groups and reactions",
          body: "Functional groups give molecules characteristic reactions. Alcohols contain –OH; carboxylic acids contain –COOH; amines contain –NH₂; aldehydes and ketones contain C=O. Alkenes undergo addition reactions with hydrogen, halogens and water. Alcohols can be oxidised to carboxylic acids; esters form from alcohols and carboxylic acids with an acid catalyst. Ethene can be hydrated to ethanol or polymerised to poly(ethene).",
        },
        {
          heading: "Polymers and materials",
          body: "Addition polymers form when unsaturated monomers join without losing atoms, for example ethene → poly(ethene). Condensation polymers form when monomers join and eliminate small molecules such as water, as in nylon and PET. Polymers are useful in packaging, clothing and medicine, but their persistence in the environment creates waste problems, motivating recycling, biodegradable alternatives and responsible design.",
        },
        {
          heading: "Organic chemistry in daily life",
          body: "Combustion of hydrocarbons releases carbon dioxide and water; incomplete combustion produces carbon monoxide and soot, which are harmful. Bioethanol and biogas are renewable fuels. Soaps and detergents are designed using organic chemistry; medicines are synthesised through multi-step organic routes. Green chemistry aims to reduce waste, use safer solvents and design efficient syntheses.",
        },
      ],
      vocabulary: [
        { term: "Hydrocarbon", meaning: "A compound containing only hydrogen and carbon." },
        { term: "Homologous series", meaning: "A family of organic compounds with the same general formula and functional group." },
        { term: "Functional group", meaning: "An atom or group of atoms that gives an organic compound characteristic reactions." },
        { term: "Isomer", meaning: "Compounds with the same molecular formula but different structural arrangements." },
        { term: "Addition polymer", meaning: "A polymer formed when unsaturated monomers join without eliminating atoms." },
        { term: "Condensation polymer", meaning: "A polymer formed when monomers join with elimination of a small molecule such as water." },
      ],
      workedExamples: [
        {
          title: "Writing a combustion equation",
          problem: "Write the balanced equation for complete combustion of methane, CH₄.",
          steps: [
            "Reactants: CH₄ + O₂; products: CO₂ + H₂O.",
            "Carbon is balanced (1 each); hydrogen 4 on left needs 2 H₂O.",
            "Oxygen needed: 2 (CO₂) + 2 (H₂O) = 4 atoms = 2 O₂.",
            "CH₄ + 2O₂ → CO₂ + 2H₂O.",
          ],
          answer: "CH₄ + 2O₂ → CO₂ + 2H₂O.",
        },
        {
          title: "Identifying functional groups",
          problem:
            "Identify the functional group in ethanol (CH₃CH₂OH), ethanoic acid (CH₃COOH) and propanal (CH₃CH₂CHO).",
          steps: [
            "Ethanol contains –OH → alcohol (hydroxyl group).",
            "Ethanoic acid contains –COOH → carboxylic acid (carboxyl group).",
            "Propanal contains an aldehyde group –CHO (carbonyl at the end of the chain).",
          ],
          answer: "Ethanol: hydroxyl; ethanoic acid: carboxyl; propanal: aldehyde carbonyl.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "Explain why ethene can form an addition polymer but ethane cannot.",
          hint: "Compare the C=C double bond with single bonds in saturated alkanes.",
          solution:
            "Ethene has a C=C double bond that can open to form new bonds with neighbouring monomers without removing any atoms. Ethane is saturated with only single bonds, so it cannot undergo addition polymerisation.",
        },
      ],
      quiz: [
        {
          id: "chem-org-1",
          question: "Which functional group characterises alcohols?",
          options: ["Carboxyl –COOH", "Hydroxyl –OH", "Amino –NH₂", "Carbonyl C=O only"],
          answer: 1,
          explanation: "Alcohols contain a hydroxyl group, –OH, attached to a carbon chain.",
        },
        {
          id: "chem-org-2",
          question: "What is an addition polymer?",
          options: [
            "A polymer formed by removing water between monomers",
            "A polymer formed when unsaturated monomers join without losing atoms",
            "A small molecule with two functional groups",
            "A hydrocarbon with only single bonds",
          ],
          answer: 1,
          explanation:
            "In addition polymerisation, unsaturated monomers such as ethene join through their double bonds without eliminating any atoms.",
        },
      ],
    },
    {
      id: "environmental-chemistry",
      title: "Environmental Chemistry and Sustainability",
      level: "Advanced",
      stage: "S4–S6 & introductory university",
      duration: "35 min",
      simulationId: "carbon",
      summary:
        "Examine air and water chemistry, greenhouse gases, pollution, and how green chemistry and sustainable choices reduce environmental impact.",
      objectives: [
        "Identify major air pollutants and describe their sources and effects.",
        "Explain the greenhouse effect and how human activities intensify it.",
        "Describe water treatment and factors affecting water quality.",
        "Apply green-chemistry principles to evaluate sustainable choices.",
      ],
      sections: [
        {
          heading: "Air chemistry and pollution",
          body: "Clean dry air is mainly nitrogen (about 78%) and oxygen (about 21%), with small amounts of argon and carbon dioxide. Pollutants include carbon monoxide from incomplete combustion, sulfur dioxide from burning sulfur-containing fuels, nitrogen oxides from high-temperature engines, and particulates. Sulfur dioxide and nitrogen oxides dissolve in rain to form acid rain, which damages vegetation, soils, buildings and aquatic life.",
          formula: "SO₂ + H₂O → H₂SO₃ (acid rain pathway)",
        },
        {
          heading: "Greenhouse gases and climate",
          body: "Greenhouse gases such as carbon dioxide, methane, water vapour and nitrous oxide absorb infrared radiation emitted by Earth's surface and re-emit some back, warming the lower atmosphere. This natural greenhouse effect makes Earth habitable, but burning fossil fuels, deforestation and agriculture increase greenhouse gas concentrations and intensify warming. Chemistry helps develop renewable energy, carbon capture and more efficient materials.",
        },
        {
          heading: "Water quality and treatment",
          body: "Water for drinking must be treated to remove suspended solids, harmful microorganisms and dissolved contaminants. Treatment commonly includes screening, coagulation and settling, filtration, and disinfection with chlorine or ultraviolet light. pH and dissolved oxygen are important indicators of water quality. Eutrophication occurs when excess nitrates and phosphates from fertilisers enter water, causing algal blooms that deplete oxygen when they decay.",
          formula: "Eutrophication: excess nutrients → algae bloom → oxygen depletion",
        },
        {
          heading: "Green chemistry and sustainability",
          body: "Green chemistry designs processes that reduce or eliminate hazardous substances, use renewable feedstocks, improve atom economy, save energy and minimise waste. Life-cycle thinking considers extraction, manufacture, use and disposal. Examples include catalysts that reduce energy demand, biodegradable polymers, safer solvents and efficient water recycling.",
        },
      ],
      vocabulary: [
        { term: "Greenhouse gas", meaning: "A gas that absorbs and re-emits infrared radiation, contributing to atmospheric warming." },
        { term: "Acid rain", meaning: "Rain made acidic by dissolved sulfur and nitrogen oxides." },
        { term: "Eutrophication", meaning: "Nutrient enrichment of water that causes excessive plant or algal growth and oxygen depletion." },
        { term: "Atom economy", meaning: "The proportion of reactant atoms incorporated into the desired product." },
        { term: "Carbon footprint", meaning: "The total greenhouse gas emissions caused directly or indirectly by an activity." },
        { term: "Green chemistry", meaning: "The design of chemical products and processes that reduce hazardous substances and waste." },
      ],
      workedExamples: [
        {
          title: "Comparing atom economy",
          problem:
            "For a reaction with desired product mass 44 g and total reactant mass 80 g, calculate atom economy.",
          steps: [
            "Atom economy = (mass of desired product ÷ total mass of reactants) × 100%.",
            "= (44 ÷ 80) × 100%.",
            "= 55%.",
          ],
          answer: "Atom economy = 55%, meaning 45% of reactant mass becomes by-products.",
        },
        {
          title: "Explaining acid rain formation",
          problem:
            "Explain how burning coal containing sulfur can lead to acid rain and name one effect on a lake.",
          steps: [
            "Sulfur in coal burns in oxygen to form sulfur dioxide gas.",
            "SO₂ dissolves in atmospheric water and is oxidised to sulfurous/sulfuric acid.",
            "Acidic rain lowers lake pH, harming fish and other aquatic organisms and leaching aluminium from soil.",
          ],
          answer:
            "Sulfur dioxide forms acidic solutions in clouds, producing acid rain that acidifies lakes and damages aquatic ecosystems.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A factory can use either a process with 95% atom economy at 200°C or one with 60% atom economy at 60°C. Discuss factors a green chemist should weigh.",
          hint: "Consider waste, energy use, safety and overall life-cycle impact, not just one number.",
          solution:
            "High atom economy reduces by-product waste, but the higher temperature may require more energy and increase emissions. The lower-temperature process saves energy but produces more waste that must be treated. A green chemist would compare total energy, waste treatment, catalyst use, safety and life-cycle emissions before deciding.",
        },
      ],
      quiz: [
        {
          id: "chem-env-1",
          question: "Which gas is mainly responsible for acid rain when released from burning sulfur-containing fuels?",
          options: ["Carbon dioxide", "Sulfur dioxide", "Methane", "Nitrogen"],
          answer: 1,
          explanation:
            "Sulfur dioxide dissolves in atmospheric water and forms acidic solutions, contributing to acid rain.",
        },
        {
          id: "chem-env-2",
          question: "What is eutrophication?",
          options: [
            "An increase in atmospheric ozone",
            "Nutrient enrichment of water causing algal growth and oxygen depletion",
            "The removal of salt from seawater",
            "The reaction of acids with metals",
          ],
          answer: 1,
          explanation:
            "Excess nutrients such as nitrates and phosphates cause rapid algal growth; when algae decay, bacteria use up dissolved oxygen, harming aquatic life.",
        },
      ],
    },
    {
      id: "solutions-titration",
      title: "Solutions, Concentration and Acid–Base Titration",
      level: "Advanced",
      stage: "S5 (REB 2026)",
      duration: "40 min",
      simulationId: "ph-lab",
      summary:
        "Describe solution concentration, prepare and interpret standard solutions conceptually, and use titration data to determine an unknown concentration with balanced equations and mole ratios.",
      objectives: [
        "Define solute, solvent, solution, concentration and a standard solution.",
        "Calculate concentration in mol dm⁻³ from amount and volume, using consistent units.",
        "Explain the purpose of an indicator, endpoint and concordant titres in an acid–base titration.",
        "Use a balanced equation and titre data to calculate an unknown concentration.",
        "Identify common sources of measurement uncertainty and explain how repeated measurements improve reliability.",
      ],
      sections: [
        {
          heading: "Solutions and concentration",
          body: "A solution is a homogeneous mixture in which a solute is dispersed in a solvent. Amount concentration c is the amount of solute n divided by the solution volume V in dm³. A standard solution has a known concentration and is used as a reference in quantitative analysis. Convert cm³ to dm³ by dividing by 1000 before using c = n/V. For a solution made by dissolving a known mass m, first calculate n = m/M using molar mass M.",
          formula: "c = n ÷ V; n = m ÷ M; 1000 cm³ = 1 dm³",
        },
        {
          heading: "What a titration measures",
          body: "In an acid–base titration, a solution of known concentration is added in measured portions to a measured volume of another solution until the reaction reaches its stoichiometric endpoint. An indicator changes colour over a suitable pH range close to the equivalence point. The endpoint is the observed indicator change; the equivalence point is the theoretical point at which reactants have combined in the exact mole ratio from the balanced equation. They are related but are not identical definitions.",
        },
        {
          heading: "Calculating an unknown concentration",
          body: "Write and balance the reaction first. Calculate the amount of the known solution using n = cV, with V in dm³. Use the coefficients in the balanced equation to obtain the amount of the unknown reactant, then divide by its measured volume in dm³ to obtain its concentration. Do not assume a 1:1 mole ratio unless the balanced equation shows one. A virtual titration can let learners inspect burette readings and compare repeat titres without handling laboratory chemicals.",
          formula: "For aA + bB → products: n(A)/a = n(B)/b at the equivalence point",
        },
        {
          heading: "Reliability, uncertainty and reporting",
          body: "A rough trial helps locate the endpoint region; subsequent careful runs aim for concordant titres, which are close to one another within the tolerance specified by the teacher or examination. Read a burette at eye level, record initial and final readings with the instrument's precision, and calculate titre as final minus initial reading. Overshooting the endpoint, parallax, air bubbles and contaminated glassware can affect results. Report the mean of suitable concordant titres and retain sensible significant figures.",
        },
        {
          heading: "Laboratory safety and responsible practice",
          body: "Titration is a supervised laboratory technique, not a home experiment. Real practical work requires a qualified teacher, approved school procedures, suitable protective equipment, labelled materials and proper waste handling. This lesson's worked examples and any associated virtual investigation are mathematical models; they are not instructions to obtain or handle chemicals independently.",
        },
      ],
      vocabulary: [
        { term: "Solute", meaning: "The substance dissolved in a solvent to form a solution." },
        { term: "Concentration", meaning: "Amount of solute per unit volume of solution; commonly mol dm⁻³." },
        { term: "Standard solution", meaning: "A solution whose concentration is known accurately." },
        { term: "Titre", meaning: "The measured volume delivered from a burette during a titration." },
        { term: "Endpoint", meaning: "The observed indicator change used to signal completion of a titration." },
        { term: "Equivalence point", meaning: "The point at which reactants have combined in the exact stoichiometric ratio." },
        { term: "Concordant titres", meaning: "Repeat titre values that agree closely within an accepted tolerance." },
      ],
      workedExamples: [
        {
          title: "Calculating concentration from mass",
          problem: "A solution contains 0.0500 mol of solute in 250 cm³ of solution. Calculate its concentration in mol dm⁻³.",
          steps: [
            "Convert volume: 250 cm³ ÷ 1000 = 0.250 dm³.",
            "Use c = n/V.",
            "c = 0.0500 ÷ 0.250 = 0.200 mol dm⁻³.",
          ],
          answer: "The concentration is 0.200 mol dm⁻³.",
        },
        {
          title: "A 1:2 titration calculation",
          problem: "A 25.0 cm³ sample of an unknown acid reacts with 20.0 cm³ of 0.100 mol dm⁻³ sodium hydroxide. The balanced equation is H₂A + 2NaOH → Na₂A + 2H₂O. Calculate the acid concentration.",
          steps: [
            "Known amount of NaOH: n = cV = 0.100 × 0.0200 = 0.00200 mol.",
            "The equation shows 2 mol NaOH react with 1 mol H₂A, so n(H₂A) = 0.00200 ÷ 2 = 0.00100 mol.",
            "Acid volume = 25.0 cm³ = 0.0250 dm³.",
            "Acid concentration = 0.00100 ÷ 0.0250 = 0.0400 mol dm⁻³.",
          ],
          answer: "The acid concentration is 0.0400 mol dm⁻³.",
        },
      ],
      guidedPractice: [
        {
          prompt: "A 20.0 cm³ sample of monoprotic acid reacts exactly with 16.0 cm³ of 0.125 mol dm⁻³ alkali in a 1:1 reaction. Find the acid concentration.",
          hint: "Calculate the alkali amount in moles, use the 1:1 ratio, then divide by the acid volume in dm³.",
          solution: "n(alkali) = 0.125 × 0.0160 = 0.00200 mol. The acid amount is also 0.00200 mol. Its volume is 0.0200 dm³, so c = 0.00200 ÷ 0.0200 = 0.100 mol dm⁻³.",
        },
      ],
      quiz: [
        {
          id: "chem-titration-1",
          question: "Which volume unit must be used in c = n/V when concentration is expressed in mol dm⁻³?",
          options: ["cm³", "dm³", "mm³", "mL only"],
          answer: 1,
          explanation: "The volume must be in dm³ so that amount in moles divided by volume gives mol dm⁻³.",
        },
        {
          id: "chem-titration-2",
          question: "A balanced equation has 2 mol of base reacting with 1 mol of acid. If 0.0040 mol of base reacts completely, how much acid reacted?",
          options: ["0.0080 mol", "0.0040 mol", "0.0020 mol", "0.0010 mol"],
          answer: 2,
          explanation: "The mole ratio acid:base is 1:2, so the acid amount is half the base amount: 0.0040 ÷ 2 = 0.0020 mol.",
        },
        {
          id: "chem-titration-3",
          question: "What is the best reason for repeating a titration to obtain concordant titres?",
          options: [
            "To make the solution more concentrated",
            "To reduce the effect of random measurement variation",
            "To change the balanced equation",
            "To make the indicator unnecessary",
          ],
          answer: 1,
          explanation: "Close repeat values improve the reliability of the measured titre and help reduce the influence of random variation.",
        },
      ],
    },
    {
      id: "inorganic-salts",
      title: "Inorganic Salts, Solubility and Ion Identification",
      level: "Intermediate",
      stage: "S2–S3 (REB 2026)",
      duration: "40 min",
      summary:
        "Classify common inorganic salts, relate their properties to ionic structure and solubility, and interpret qualitative evidence used to identify ions in an unknown sample.",
      objectives: [
        "Define salts and distinguish normal, acidic and basic salts at the introductory level.",
        "Explain how ionic lattices, hydration and solubility affect the properties and uses of salts.",
        "Use solubility rules to predict whether a precipitate forms when ionic solutions are mixed.",
        "Interpret qualitative observations for common anions and cations without treating a single observation as conclusive proof.",
        "Write balanced formula, complete ionic and net ionic equations for precipitation reactions.",
        "Evaluate the limits of qualitative tests and the importance of controls, repeat observations and safe teacher supervision.",
      ],
      sections: [
        {
          heading: "What salts are and how they are classified",
          body: "A salt is an ionic compound made of cations and anions. Many salts form when the replaceable hydrogen ion(s) of an acid are replaced by metal or ammonium ions. A normal salt contains no replaceable hydrogen in its formula; an acid salt retains hydrogen from partial neutralisation of a polyprotic acid; a basic salt contains hydroxide alongside another anion. Names and formulae must balance total positive and negative charge.",
        },
        {
          heading: "Ionic structure, hydration and solubility",
          body: "Ions are held in a crystal lattice by electrostatic attraction. When a soluble ionic solid dissolves, polar water molecules surround and stabilise separated ions; this is hydration. Solubility depends on the balance between lattice enthalpy and hydration effects, not simply on whether a compound contains a metal. Common introductory patterns include most nitrates being soluble, while many carbonates and hydroxides are sparingly soluble except for important Group 1 and ammonium exceptions. Always apply the stated solubility table rather than relying on a memorised absolute rule.",
        },
        {
          heading: "Precipitation reactions and ionic equations",
          body: "A precipitation reaction occurs when dissolved ions combine to form a solid with low solubility. To predict the outcome, identify the ions present, exchange partners, write correct formulae using charge balance, and consult solubility rules. A complete ionic equation separates strong aqueous electrolytes into ions. Spectator ions appear unchanged on both sides and are cancelled to give the net ionic equation. Atom count and total charge must balance.",
          formula: "Ag⁺(aq) + Cl⁻(aq) → AgCl(s)",
        },
        {
          heading: "Qualitative ion analysis as evidence",
          body: "Qualitative analysis identifies possible ions from a pattern of observations such as a precipitate, colour change or gas test result. In the REB context, learners interpret the characteristic outcomes for common ions including carbonate, sulfate, chloride, nitrate and ammonium, and compare possible cations. A test result is evidence, not a complete identification by itself: sample contamination, concentration, interfering ions and ambiguous observations can produce false conclusions. Confirmatory tests and controls matter.",
        },
        {
          heading: "From observation to a defensible conclusion",
          body: "A good analysis records the sample label, the observation, the inference and any limitation separately. For example, 'a white precipitate formed' is an observation; naming a specific ion is an inference that requires the relevant test conditions and confirmatory evidence. In a virtual exercise, learners can select an unknown and compare simulated observation sets. Real practical tests must follow the school's approved risk assessment and be performed only under qualified teacher supervision; this lesson does not provide a procedure for independently handling chemicals.",
        },
      ],
      vocabulary: [
        { term: "Salt", meaning: "An ionic compound containing cations and anions, often formed by replacing acid hydrogen ions." },
        { term: "Solubility", meaning: "The amount of a substance that can dissolve in a specified solvent under stated conditions." },
        { term: "Hydration", meaning: "The surrounding and stabilisation of dissolved ions by water molecules." },
        { term: "Precipitate", meaning: "An insoluble or sparingly soluble solid formed from a solution during a reaction." },
        { term: "Spectator ion", meaning: "An ion that remains unchanged and appears on both sides of a complete ionic equation." },
        { term: "Net ionic equation", meaning: "An equation showing only the species that take part in the chemical change." },
        { term: "Qualitative analysis", meaning: "The identification of substances or ions from characteristic observations." },
      ],
      workedExamples: [
        {
          title: "Predicting a precipitate",
          problem: "Aqueous silver ions and chloride ions are mixed. Predict the solid formed and write the net ionic equation.",
          steps: [
            "The ions are Ag⁺ and Cl⁻.",
            "Their charges combine in a 1:1 ratio to form neutral AgCl.",
            "Silver chloride is sparingly soluble, so it forms a precipitate.",
            "The net ionic equation is Ag⁺(aq) + Cl⁻(aq) → AgCl(s).",
          ],
          answer: "A silver chloride precipitate forms: Ag⁺(aq) + Cl⁻(aq) → AgCl(s).",
        },
        {
          title: "Cancelling spectator ions",
          problem: "For AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq), identify the spectator ions and write the net ionic equation.",
          steps: [
            "Write the aqueous ions: Ag⁺ + NO₃⁻ + Na⁺ + Cl⁻ → AgCl(s) + Na⁺ + NO₃⁻.",
            "Na⁺ and NO₃⁻ are unchanged on both sides.",
            "Cancel the spectator ions.",
            "The remaining equation is Ag⁺ + Cl⁻ → AgCl(s).",
          ],
          answer: "The spectator ions are Na⁺ and NO₃⁻. Net ionic equation: Ag⁺(aq) + Cl⁻(aq) → AgCl(s).",
        },
      ],
      guidedPractice: [
        {
          prompt: "A learner reports only that an unknown solution produced a white precipitate. Explain why this observation alone is not enough to identify a particular ion.",
          hint: "Consider how several different ions can form white precipitates and why confirmatory evidence is needed.",
          solution: "Several different ions can produce white precipitates with suitable reagents. The observation must be interpreted with the test conditions, possible interfering ions, controls and a confirmatory test before identifying the unknown.",
        },
      ],
      quiz: [
        {
          id: "chem-salts-1",
          question: "What is a precipitate?",
          options: ["A gas dissolved in water", "A solid formed from a solution during a reaction", "An ion that never reacts", "A liquid solvent"],
          answer: 1,
          explanation: "A precipitate is a solid product that forms when dissolved ions combine to make a compound with low solubility.",
        },
        {
          id: "chem-salts-2",
          question: "Which ions are spectators in the complete ionic equation for AgNO₃(aq) + NaCl(aq) → AgCl(s) + NaNO₃(aq)?",
          options: ["Ag⁺ and Cl⁻", "Na⁺ and NO₃⁻", "Ag⁺ and NO₃⁻", "Na⁺ and Cl⁻"],
          answer: 1,
          explanation: "Na⁺ and NO₃⁻ remain dissolved and unchanged on both sides, so they are cancelled from the net ionic equation.",
        },
        {
          id: "chem-salts-3",
          question: "Why should a qualitative ion test be confirmed with additional evidence?",
          options: [
            "All precipitates have the same composition",
            "A single observation can be ambiguous or affected by interfering ions",
            "Observations are never useful",
            "The charge of an ion changes during every test",
          ],
          answer: 1,
          explanation: "A visible result may be shared by several ions or affected by sample conditions, so controls and confirmatory evidence are needed.",
        },
      ],
    },
    {
      id: "thermodynamics",
      title: "Chemical Energetics, Entropy and Free Energy",
      level: "Advanced",
      stage: "S4–S5 (REB 2026)",
      duration: "45 min",
      simulationId: "reaction-energy",
      summary:
        "Interpret exothermic and endothermic energy profiles, calculate enthalpy changes, distinguish enthalpy from entropy, and use Gibbs free energy to discuss thermodynamic feasibility.",
      objectives: [
        "Distinguish exothermic and endothermic reactions using the sign of enthalpy change.",
        "Interpret reaction energy profile diagrams, activation energy and catalyst effects.",
        "Use bond enthalpies and calorimetry data to estimate enthalpy changes with units and sign conventions.",
        "Explain entropy as a measure of energy dispersal and the number of accessible microscopic arrangements.",
        "Calculate Gibbs free-energy change using consistent units and interpret its sign at a stated temperature.",
        "Explain why thermodynamic feasibility does not determine reaction rate.",
      ],
      sections: [
        {
          heading: "Enthalpy changes and energy profiles",
          body: "Enthalpy change ΔH is the heat transferred at constant pressure. An exothermic reaction releases heat and has ΔH < 0; an endothermic reaction absorbs heat and has ΔH > 0. An energy profile shows reactant and product energy levels, the activation-energy barrier and the overall enthalpy change. A catalyst provides an alternative pathway with lower activation energy but does not change ΔH or the energies of reactants and products.",
          formula: "ΔH = H(products) − H(reactants)",
        },
        {
          heading: "Estimating enthalpy changes",
          body: "For a reaction estimated from average bond enthalpies, energy is absorbed to break bonds and released when new bonds form. The estimate is therefore the total energy of bonds broken minus the total energy of bonds formed. Average bond enthalpies are approximate gas-phase values, so this method gives an estimate rather than an exact experimental value. Calorimetry estimates heat transfer from q = mcΔT; the reaction enthalpy sign is opposite to the temperature change of the surroundings under the stated simple assumptions.",
          formula: "ΔH ≈ Σ(bond enthalpies broken) − Σ(bond enthalpies formed); q = mcΔT",
        },
        {
          heading: "Entropy and energy dispersal",
          body: "Entropy S is a thermodynamic state function associated with the dispersal of energy and the number of accessible microscopic arrangements. Entropy often increases when a solid becomes a liquid or gas, when a gas is produced, or when the number of independently moving particles increases. These are useful trends, not universal rules: compare the actual initial and final states and conditions. For a system and surroundings considered together, spontaneous change corresponds to an increase in total entropy.",
        },
        {
          heading: "Gibbs free energy and feasibility",
          body: "At constant temperature and pressure, Gibbs free-energy change combines enthalpy and entropy contributions. A negative ΔG indicates a thermodynamically feasible forward change under the stated conditions; a positive ΔG indicates the forward change is not feasible as written under those conditions; ΔG = 0 corresponds to equilibrium. Temperature can change the balance between ΔH and TΔS, so the sign may depend on temperature. Entropy must be expressed in energy units consistent with enthalpy before calculation.",
          formula: "ΔG = ΔH − TΔS  (T in K; use consistent energy units)",
        },
        {
          heading: "Feasibility is not reaction speed",
          body: "Thermodynamics predicts the direction of spontaneous change and the equilibrium condition, not how quickly a reaction occurs. A reaction can have ΔG < 0 and still be extremely slow because its activation-energy barrier is large. Kinetics, catalysts, concentration, temperature and mechanism affect rate. A catalyst can increase the rate without changing the equilibrium constant or the sign of ΔG for the same initial and final states.",
        },
      ],
      vocabulary: [
        { term: "Enthalpy change", meaning: "Heat transferred by a process at constant pressure, represented by ΔH." },
        { term: "Activation energy", meaning: "The energy barrier that reactants must overcome to reach the transition state." },
        { term: "Bond enthalpy", meaning: "The average enthalpy required to break one mole of a specified bond in gaseous molecules." },
        { term: "Entropy", meaning: "A thermodynamic state function related to energy dispersal and accessible microscopic arrangements." },
        { term: "Gibbs free energy", meaning: "A state function combining enthalpy and entropy contributions at constant temperature and pressure." },
        { term: "Thermodynamic feasibility", meaning: "Whether a change is spontaneous in the stated direction under specified conditions." },
      ],
      workedExamples: [
        {
          title: "Bond-enthalpy estimate",
          problem: "For H₂(g) + Cl₂(g) → 2HCl(g), use H–H = 436, Cl–Cl = 243 and H–Cl = 431 kJ mol⁻¹ to estimate ΔH.",
          steps: [
            "Energy absorbed to break bonds = 436 + 243 = 679 kJ mol⁻¹.",
            "Energy released forming two H–Cl bonds = 2 × 431 = 862 kJ mol⁻¹.",
            "ΔH ≈ bonds broken − bonds formed = 679 − 862.",
            "ΔH ≈ −183 kJ mol⁻¹.",
          ],
          answer: "Estimated ΔH = −183 kJ mol⁻¹, so the reaction is exothermic.",
        },
        {
          title: "Gibbs free-energy calculation",
          problem: "At 298 K, a process has ΔH = −40.0 kJ mol⁻¹ and ΔS = −100 J K⁻¹ mol⁻¹. Calculate ΔG and interpret its sign.",
          steps: [
            "Convert entropy to kJ: −100 J K⁻¹ mol⁻¹ = −0.100 kJ K⁻¹ mol⁻¹.",
            "ΔG = ΔH − TΔS.",
            "ΔG = −40.0 − [298 × (−0.100)] = −40.0 + 29.8.",
            "ΔG = −10.2 kJ mol⁻¹.",
          ],
          answer: "ΔG = −10.2 kJ mol⁻¹; the forward process is thermodynamically feasible at 298 K, but this does not say how fast it occurs.",
        },
      ],
      guidedPractice: [
        {
          prompt: "A reaction has ΔH = +25 kJ mol⁻¹ and ΔS = +100 J K⁻¹ mol⁻¹. Calculate ΔG at 400 K and state whether the forward process is thermodynamically feasible.",
          hint: "Convert ΔS to kJ K⁻¹ mol⁻¹ before using ΔG = ΔH − TΔS.",
          solution: "ΔS = +0.100 kJ K⁻¹ mol⁻¹. ΔG = 25 − (400 × 0.100) = −15 kJ mol⁻¹. The forward process is thermodynamically feasible at 400 K.",
        },
      ],
      quiz: [
        {
          id: "chem-thermo-1",
          question: "What is the sign of ΔH for an exothermic reaction?",
          options: ["Positive", "Negative", "Always zero", "It has no sign"],
          answer: 1,
          explanation: "An exothermic reaction releases heat to the surroundings, so products have lower enthalpy than reactants and ΔH is negative.",
        },
        {
          id: "chem-thermo-2",
          question: "What does a catalyst change on a reaction energy profile?",
          options: [
            "The overall enthalpy change",
            "The energy levels of reactants and products",
            "The activation-energy pathway",
            "The equilibrium constant",
          ],
          answer: 2,
          explanation: "A catalyst provides an alternative pathway with lower activation energy; it does not change ΔH or the equilibrium constant.",
        },
        {
          id: "chem-thermo-3",
          question: "A negative ΔG at constant temperature and pressure indicates what?",
          options: [
            "The reaction must be fast",
            "The forward change is thermodynamically feasible under those conditions",
            "The activation energy is zero",
            "The reaction is complete",
          ],
          answer: 1,
          explanation: "Negative ΔG indicates thermodynamic feasibility in the forward direction, but kinetics determines how quickly the change occurs.",
        },
      ],
    },

    {
      id: "transition-metals",
      title: "Transition Metals, Complex Ions and Catalysis",
      level: "Advanced",
      stage: "S6 (REB 2026)",
      duration: "45 min",
      summary: "Explain characteristic transition-metal behaviour through partially filled d subshells, variable oxidation states, coloured ions, complex formation and catalytic activity.",
      objectives: [
        "Locate the d-block and distinguish transition elements from the wider set of d-block elements.",
        "Explain variable oxidation states using the similar energies of the 3d and 4s electrons in transition-metal ions.",
        "Relate colour in many transition-metal compounds to electronic transitions in partially filled d subshells.",
        "Describe ligands, coordinate bonds and complex ions using appropriate formulae and charges.",
        "Explain ligand exchange and use standard naming rules for common complex ions.",
        "Interpret qualitative confirmatory evidence for selected transition-metal ions in a supervised school context.",
        "Describe common complex-ion shapes and recognise simple geometrical stereoisomerism.",
        "Relate unpaired d electrons to the magnetic behaviour of transition-metal ions.",
        "Explain how transition metals and their compounds can act as catalysts.",
        "Compare characteristic properties with those of typical s-block metals without treating every trend as universal."
      ],
      sections: [
        {
          heading: "Where transition metals are found",
          body: "Transition elements are found in the central d-block of the periodic table. In the usual school-level definition, a transition element forms at least one stable ion with an incomplete d subshell; this is why zinc, whose common Zn²⁺ ion has a full 3d¹⁰ subshell, is often excluded from the strict definition even though it is in the d-block. Transition metals commonly have high densities, high melting points, good electrical conductivity and form alloys, although there are exceptions."
        },
        {
          heading: "Electronic configuration and comparison with s-block metals",
          body: "The first transition series runs from scandium to zinc. Their electrons are added mainly to the 3d subshell, and the 4s electrons are generally removed first when common cations form. Compare their properties with a typical s-block metal such as calcium: transition metals often have higher densities and melting points, variable oxidation states, coloured compounds, complex formation, catalytic behaviour and magnetic properties. These are broad patterns with exceptions, not rules that apply identically to every element."
        },
        {
          heading: "Variable oxidation states",
          body: "The 3d and 4s electrons are close in energy, so transition elements can lose different numbers of electrons in reactions. Iron commonly forms Fe²⁺ and Fe³⁺; copper commonly forms Cu⁺ and Cu²⁺. Oxidation state is a formal accounting charge, not always the actual charge concentrated on one atom in a covalent complex. Balance total charge when writing formulae and equations.",
          formula: "Fe²⁺ / Fe³⁺; Cu⁺ / Cu²⁺"
        },
        {
          heading: "Colour and electronic transitions",
          body: "Many transition-metal ions form coloured solutions because visible light can promote electrons between split d-energy levels. The energy difference depends on the metal ion, oxidation state, ligand and geometry, so colour is not a unique identification test. Ions with d⁰ or d¹⁰ configurations often lack these d–d transitions and are commonly colourless, though other processes can produce colour in some compounds."
        },
        {
          heading: "Ligands and complex ions",
          body: "A ligand is an ion or molecule that donates a lone pair of electrons to a central metal ion, forming a coordinate bond (also called a dative covalent bond). A complex ion contains a central metal ion surrounded by ligands. Examples include [Cu(H₂O)₆]²⁺ and [Fe(CN)₆]⁴⁻. Coordination number counts the donor atoms bonded to the central metal; it is not necessarily the number of ligand molecules when a ligand has more than one donor atom.",
          formula: "[Cu(H₂O)₆]²⁺; [Fe(CN)₆]⁴⁻"
        },
        {
          heading: "Ligand exchange, complex names and shapes",
          body: "Ligand exchange occurs when one ligand is replaced by another around a central metal ion. For example, ammonia can replace some water ligands in a hexaaquacopper(II) complex. Complex names identify the ligands and central metal, with the oxidation state written in Roman numerals; [Cu(H₂O)₆]²⁺ is the hexaaquacopper(II) ion and [Cu(NH₃)₄]²⁺ is the tetraamminecopper(II) ion. Common coordination geometries include octahedral (six donor atoms), tetrahedral (four) and square planar (four). Some complexes show geometrical isomerism, such as cis/trans arrangements, because ligands can occupy different relative positions."
        },
        {
          heading: "Magnetic properties",
          body: "Many transition-metal ions have unpaired d electrons and are paramagnetic, meaning they are attracted to a magnetic field. Species with all electrons paired are diamagnetic and are weakly repelled by a magnetic field. The number of unpaired electrons depends on the metal, oxidation state, ligand field and geometry, so electronic configuration must be considered rather than assuming every transition-metal ion is magnetic."
        },
        {
          heading: "Reactions, uses and identifying evidence",
          body: "Transition metals take part in reactions with oxygen, halogens and selected acids, but their behaviour varies by metal and reaction conditions. Copper is widely used in electrical wiring because of its conductivity and ductility; iron is important in construction and steel; nickel-containing materials are used in alloys and catalysis. In qualitative analysis, characteristic precipitate or colour observations can support the identification of metal ions, but results depend on conditions and possible interfering ions. Interpret test records and confirmatory evidence rather than treating a colour alone as proof; real practical tests belong in approved, teacher-supervised laboratories."
        },
        {
          heading: "Catalysis and applications",
          body: "Some transition metals and their compounds catalyse reactions by providing an alternative pathway, often involving temporary adsorption or intermediate complexes. Iron is used as a catalyst in the Haber process, while nickel can catalyse hydrogenation and vanadium(V) oxide is used in the Contact process. A catalyst changes reaction rate by lowering the activation-energy barrier; it is regenerated overall and does not change the equilibrium position."
        }
      ],
      vocabulary: [
        { term: "Transition element", meaning: "An element that forms at least one stable ion with an incomplete d subshell, under the common school-level definition." },
        { term: "Oxidation state", meaning: "The formal charge assigned to an atom when bonding electrons are allocated by agreed rules." },
        { term: "Ligand", meaning: "An ion or molecule that donates a lone pair to a central metal ion." },
        { term: "Complex ion", meaning: "A charged species containing a central metal ion bonded to surrounding ligands." },
        { term: "Coordination number", meaning: "The number of ligand donor atoms directly bonded to the central metal." },
        { term: "Ligand exchange", meaning: "A reaction in which one or more ligands around a central metal ion are replaced by other ligands." },
        { term: "Geometrical isomerism", meaning: "Different spatial arrangements of the same ligands around a central metal ion, such as cis and trans forms." },
        { term: "Catalyst", meaning: "A substance that increases reaction rate by providing an alternative pathway and is regenerated overall." }
      ],
      workedExamples: [
        {
          title: "Oxidation state in a complex ion",
          problem: "Determine the oxidation state of iron in [Fe(CN)₆]⁴⁻, given that each cyanide ligand has charge −1.",
          steps: [
            "Let the oxidation state of iron be x.",
            "Six cyanide ligands contribute a total charge of 6 × (−1) = −6.",
            "The total complex charge is −4, so x − 6 = −4.",
            "Therefore x = +2."
          ],
          answer: "Iron has oxidation state +2."
        },
        {
          title: "Explaining catalytic action",
          problem: "Explain why a transition-metal catalyst can increase reaction rate without changing the equilibrium position.",
          steps: [
            "A catalyst provides an alternative reaction pathway with a lower activation-energy barrier.",
            "It increases the rates of both forward and reverse reactions.",
            "The equilibrium constant at a fixed temperature is unchanged, so the equilibrium position is not shifted."
          ],
          answer: "The catalyst helps equilibrium be reached faster but does not change the equilibrium composition."
        }
      ],
      guidedPractice: [
        {
          prompt: "Find the oxidation state of copper in [Cu(NH₃)₄]²⁺. Ammonia is a neutral ligand.",
          hint: "The total charge is +2 and the four ammonia ligands each contribute zero formal charge.",
          solution: "Let copper's oxidation state be x. Since ammonia is neutral, x + 4(0) = +2, so copper is +2."
        }
      ],
      quiz: [
        {
          id: "chem-transition-1",
          question: "Why can many transition elements form ions with different oxidation states?",
          options: ["They have no valence electrons", "The 3d and 4s electrons are close in energy", "They always gain six electrons", "Their nuclei change proton number"],
          answer: 1,
          explanation: "The 3d and 4s electrons are close in energy, allowing different numbers to participate in ion formation and bonding."
        },
        {
          id: "chem-transition-2",
          question: "What is a ligand?",
          options: ["A substance that always removes oxygen", "An electron-pair donor bonded to a central metal ion", "A type of isotope", "A spectator ion in every reaction"],
          answer: 1,
          explanation: "A ligand donates a lone pair to a central metal ion to form a coordinate bond."
        },
        {
          id: "chem-transition-3",
          question: "Which geometry has six ligand donor atoms around the central metal?",
          options: ["Linear", "Tetrahedral", "Octahedral", "Square planar"],
          answer: 2,
          explanation: "An octahedral complex has six donor atoms arranged around its central metal ion."
        },
        {
          id: "chem-transition-4",
          question: "What does a catalyst change?",
          options: ["The equilibrium constant at fixed temperature", "The overall enthalpy change", "The reaction pathway and activation energy", "The formula of the products"],
          answer: 2,
          explanation: "A catalyst provides an alternative pathway with a lower activation-energy barrier; it does not change the equilibrium constant."
        }
      ]
    },
    {
      id: "radioactivity",
      title: "Radioactivity, Nuclear Equations and Half-Life",
      level: "Advanced",
      stage: "S6 (REB 2026)",
      duration: "45 min",
      summary: "Understand nuclear stability, alpha, beta and gamma radiation, balance nuclear equations and calculate half-life while evaluating safe applications and limitations.",
      objectives: [
        "Distinguish nuclear changes from ordinary chemical reactions.",
        "Describe alpha, beta-minus and gamma emissions using changes in nucleon and proton numbers.",
        "Balance nuclear equations by conserving nucleon number and proton number.",
        "Calculate remaining activity or undecayed nuclei using half-life relationships.",
        "Interpret radioactive decay as a random process for individual nuclei but predictable for large populations.",
        "Explain radioactive decay series and distinguish nuclear fission from nuclear fusion at a conceptual level.",
        "Apply half-life calculations to suitable age-dating examples.",
        "Discuss beneficial applications, ionising-radiation risks and the principles of safe, professionally controlled use."
      ],
      sections: [
        {
          heading: "The nucleus and radioactive decay",
          body: "The nucleus contains protons and neutrons, collectively called nucleons. Some nuclei are unstable and may spontaneously emit radiation as they move towards a more stable arrangement. This is a nuclear change: the identity of the element can change, unlike an ordinary chemical reaction where nuclei remain unchanged. Decay of an individual nucleus is random, but the behaviour of a large sample is statistically predictable."
        },
        {
          heading: "Alpha, beta-minus and gamma emissions",
          body: "An alpha particle is a helium-4 nucleus, so alpha emission reduces the parent nucleon's number by 4 and proton number by 2. In beta-minus decay, a neutron changes into a proton and an electron is emitted; the nucleon number is unchanged and proton number increases by 1. Gamma radiation is high-energy electromagnetic radiation emitted by an excited nucleus; it changes neither nucleon number nor proton number. These descriptions are conceptual and do not provide instructions for obtaining or handling radioactive sources.",
          formula: "α: A → A − 4, Z → Z − 2; β⁻: A unchanged, Z → Z + 1; γ: A and Z unchanged"
        },
        {
          heading: "Comparing the properties of nuclear emissions",
          body: "Alpha particles are relatively massive, carry a +2 charge and are strongly ionising but have low penetrating power. Beta-minus particles are much lighter, carry a −1 charge and have intermediate ionising and penetrating behaviour. Gamma rays have no rest mass and no electric charge; they are weakly ionising compared with alpha particles but highly penetrating. Electric and magnetic fields deflect charged alpha and beta particles in opposite directions, while gamma radiation is not deflected. These are comparative properties; actual shielding and exposure controls are determined by radiation-protection professionals."
        },
        {
          heading: "Balancing nuclear equations",
          body: "A nuclear equation must conserve total nucleon number and total proton number on both sides. Write each nuclide with its mass number above and atomic number below the element symbol. For alpha emission, subtract 4 from the mass number and 2 from the atomic number; for beta-minus emission, keep the mass number and increase the atomic number by 1. Identify the resulting element from its atomic number."
        },
        {
          heading: "Half-life and activity",
          body: "Half-life is the time taken for the number of undecayed nuclei, or the activity of a sample, to fall to half its initial value. It is a property of a particular radioactive nuclide and is not changed by ordinary temperature, pressure or chemical conditions. After each half-life, the expected remaining amount is halved. Real measurements fluctuate because decay is random, especially when few nuclei remain.",
          formula: "N = N₀(1/2)ⁿ, where n = t / T₁/₂"
        },
        {
          heading: "Decay series, fission and fusion",
          body: "A radioactive decay series is a sequence of nuclear transformations in which an unstable parent nuclide changes through daughter nuclides until a stable nuclide is reached. Nuclear fission splits a heavy nucleus into smaller nuclei and can release energy and additional neutrons; controlled fission is used in some electricity-generation systems. Nuclear fusion joins light nuclei and releases energy when the products are more tightly bound. Both are nuclear processes, not chemical reactions, and their engineering and safety considerations are complex."
        },
        {
          heading: "Using half-life in age estimation",
          body: "If the initial activity or parent-to-daughter information is known or can be estimated, half-life calculations can help estimate the age of suitable materials. The method depends on assumptions such as a known starting condition, a closed system and reliable measurements. Carbon-14 dating is used for once-living material over an appropriate age range; other isotope systems are used for much older geological samples. The result is an estimate with uncertainty, not an exact calendar date."
        },
        {
          heading: "Applications, risks and responsible use",
          body: "Radioisotopes have carefully controlled uses in medical diagnosis and treatment, industrial thickness monitoring, scientific research and dating materials. Ionising radiation can damage living tissue and DNA; risk depends on radiation type, exposure, activity, time, distance and shielding. Radiation work is governed by trained professionals, regulation, monitoring and engineered controls. Students should study these principles through approved teaching materials and simulations, never by seeking or handling radioactive sources."
        }
      ],
      vocabulary: [
        { term: "Nuclide", meaning: "A species of atom defined by its proton number and nucleon number." },
        { term: "Radioactive decay", meaning: "The spontaneous transformation of an unstable nucleus with emission of radiation." },
        { term: "Alpha particle", meaning: "A helium-4 nucleus containing two protons and two neutrons." },
        { term: "Beta-minus particle", meaning: "An electron emitted when a neutron in a nucleus changes into a proton." },
        { term: "Gamma radiation", meaning: "High-energy electromagnetic radiation emitted by an excited nucleus." },
        { term: "Half-life", meaning: "The time required for the number of undecayed nuclei or activity to fall to half its value." },
        { term: "Activity", meaning: "The number of nuclear decays per second, measured in becquerels (Bq)." }
      ],
      workedExamples: [
        {
          title: "Alpha decay equation",
          problem: "A polonium-210 nucleus emits an alpha particle. Identify the daughter nuclide.",
          steps: [
            "An alpha particle has nucleon number 4 and proton number 2.",
            "The daughter nucleon number is 210 − 4 = 206.",
            "Polonium has proton number 84, so the daughter proton number is 84 − 2 = 82.",
            "Element 82 is lead."
          ],
          answer: "²¹⁰₈₄Po → ²⁰⁶₈₂Pb + ⁴₂He."
        },
        {
          title: "Half-life calculation",
          problem: "A sample has an initial activity of 800 Bq. What activity is expected after three half-lives?",
          steps: [
            "After one half-life: 800 ÷ 2 = 400 Bq.",
            "After two half-lives: 400 ÷ 2 = 200 Bq.",
            "After three half-lives: 200 ÷ 2 = 100 Bq."
          ],
          answer: "100 Bq remains after three half-lives."
        }
      ],
      guidedPractice: [
        {
          prompt: "A nuclide has a half-life of 6 hours. What fraction of its original undecayed nuclei is expected after 18 hours?",
          hint: "First calculate how many half-life intervals fit into 18 hours.",
          solution: "18 ÷ 6 = 3 half-lives. The remaining fraction is (1/2)³ = 1/8."
        }
      ],
      quiz: [
        {
          id: "chem-radio-1",
          question: "What happens to the proton number during beta-minus decay?",
          options: ["It decreases by 2", "It increases by 1", "It stays unchanged", "It increases by 4"],
          answer: 1,
          explanation: "A neutron changes into a proton and an electron is emitted, so proton number increases by one while nucleon number stays the same."
        },
        {
          id: "chem-radio-2",
          question: "A radioactive sample has a half-life of 5 days. What fraction remains after 10 days?",
          options: ["One half", "One quarter", "One eighth", "All of it"],
          answer: 1,
          explanation: "Ten days is two half-lives, so the remaining fraction is (1/2)² = 1/4."
        },
        {
          id: "chem-radio-3",
          question: "Which statement about an individual radioactive nucleus is correct?",
          options: ["Its exact decay time can be predicted", "It decays at a fixed daily schedule", "Its decay is random, while large samples show predictable statistics", "Chemical reactions determine its decay time"],
          answer: 2,
          explanation: "The decay of one nucleus is random; the statistical behaviour of a large population is described by the decay law."
        },
        {
          id: "chem-radio-4",
          question: "Which statement correctly compares alpha, beta-minus and gamma radiation?",
          options: ["Gamma is electrically charged", "Alpha has the greatest penetrating power", "Beta-minus is negatively charged and gamma is uncharged", "All three are deflected equally by electric fields"],
          answer: 2,
          explanation: "Beta-minus particles are electrons with negative charge; gamma rays are uncharged electromagnetic radiation, while alpha particles carry +2 charge."
        }
      ]
    },

    {
      id: "metal-extraction",
      title: "Metal Extraction, Resources and Environmental Impact",
      level: "Advanced",
      stage: "S6 (REB 2026)",
      duration: "45 min",
      summary: "Relate metal reactivity and ore chemistry to industrial extraction choices, uses, resource economics and environmental protection, with examples relevant to Rwanda.",
      objectives: [
        "Distinguish minerals, ores, gangue, native metals and metallurgy.",
        "Explain how the reactivity series helps predict whether reduction or electrolysis is used to obtain a metal.",
        "Compare the broad principles of extracting iron, aluminium, copper, sodium, zinc, tantalum and tungsten.",
        "Relate the physical and chemical properties of metals to their uses.",
        "Identify environmental and community impacts associated with mining and metal processing.",
        "Evaluate prevention, pollution-control, rehabilitation and recycling measures using evidence."
      ],
      sections: [
        {
          heading: "Minerals, ores and metallurgy",
          body: "A mineral is a naturally occurring substance with a characteristic composition and structure. An ore is a mineral or rock from which a metal or useful material can be extracted economically. Gangue is unwanted material associated with an ore, while a native metal occurs naturally in an uncombined metallic form. Metallurgy is the broad science and technology of obtaining and processing metals. Whether an ore is economically useful depends on concentration, extraction costs, energy, infrastructure, purity requirements and environmental responsibilities."
        },
        {
          heading: "Reactivity determines the extraction route",
          body: "Metal ions in ores must gain electrons to become neutral metal atoms; this is reduction. Metals below carbon in the reactivity series can often be obtained by reducing suitable compounds with carbon or carbon monoxide. Very reactive metals, such as aluminium and sodium, are too difficult to obtain by ordinary carbon reduction and are produced using electrolysis of suitable molten compounds in industrial systems. Some metals, including tungsten, can be obtained through specialised reduction routes. The chosen method depends on chemistry, energy demand, purity, cost and environmental impact.",
          formula: "Metal ion + electrons → metal atom (reduction)"
        },
        {
          heading: "Comparing industrial extraction examples",
          body: "Iron is produced from iron oxides through reduction in a large industrial furnace; carbon monoxide is an important reducing species. Aluminium is obtained by electrolysis because aluminium is highly reactive. Copper can be produced from oxide or sulfide ores through routes that include chemical reduction and electrochemical refining. Sodium is obtained by electrolysis rather than reduction with carbon. Zinc, tantalum and tungsten require routes matched to their ore chemistry and reactivity. These are process comparisons for learning, not instructions for carrying out extraction."
        },
        {
          heading: "Metal resources and uses in Rwanda",
          body: "Rwanda is associated with mineral resources that include cassiterite (a tin ore), tantalum-bearing coltan ores and wolframite (a tungsten ore). Tin is used in coatings and alloys; tantalum is valued in specialised electronic components; tungsten is used in hard, wear-resistant materials. Iron and steel support construction, while copper is widely used in electrical systems because of its conductivity. A resource becomes valuable through responsible exploration, processing, quality control, safe employment and transparent supply chains."
        },
        {
          heading: "Environmental and social impacts",
          body: "Mining and metal processing can disturb landscapes, generate dust and other air emissions, consume energy and water, and create waste that may contaminate soil or water if poorly managed. Processing some sulfide ores can release sulfur dioxide, which contributes to air pollution and acid deposition. Impacts depend on the ore, process, site and controls. Responsible operations plan for waste containment, emissions capture, water treatment, monitoring, worker protection, community engagement and rehabilitation of disturbed land."
        },
        {
          heading: "Prevention, recycling and sustainable decisions",
          body: "Prevention begins during project planning: choose suitable technology, minimise waste and energy use, control emissions, protect water systems and monitor impacts. Reuse and recycling reduce demand for newly mined ore, although collection, separation and recovery also require energy and good systems. Compare extraction methods using recovery, purity, cost, energy demand, emissions, waste, resource availability and long-term community and ecosystem effects. No single method is best for every metal or location."
        }
      ],
      vocabulary: [
        { term: "Mineral", meaning: "A naturally occurring substance with a characteristic chemical composition and structure." },
        { term: "Ore", meaning: "A mineral or rock from which a useful metal can be extracted economically." },
        { term: "Gangue", meaning: "Unwanted material associated with an ore." },
        { term: "Metallurgy", meaning: "The science and technology of extracting, refining and processing metals." },
        { term: "Reduction", meaning: "Gain of electrons; in metal extraction, metal ions are converted into metal atoms." },
        { term: "Electrolysis", meaning: "A process in which electrical energy drives a non-spontaneous chemical change." },
        { term: "Rehabilitation", meaning: "Actions to restore or stabilise land and ecosystems affected by mining or processing." }
      ],
      workedExamples: [
        {
          title: "Choosing an extraction principle",
          problem: "Metal A is less reactive than carbon, while Metal B is more reactive than carbon. Which broad extraction principles are suitable?",
          steps: [
            "Compare each metal's position with carbon in the reactivity series.",
            "Metal A can, in principle, be obtained by reduction of a suitable compound using carbon or carbon monoxide.",
            "Metal B is too reactive for ordinary carbon reduction and generally requires electrolysis of a suitable molten compound.",
            "The final industrial choice must also consider ore chemistry, energy, purity, cost and environmental controls."
          ],
          answer: "Metal A may be extracted by chemical reduction; Metal B generally requires electrolysis."
        },
        {
          title: "Understanding an environmental trade-off",
          problem: "A sulfide ore process recovers a useful metal but also produces sulfur dioxide. Explain one impact and two responsible controls.",
          steps: [
            "Sulfur dioxide is an air pollutant and can contribute to acid deposition.",
            "Industrial systems can capture and treat process gases rather than releasing them untreated.",
            "Continuous emissions monitoring and process optimisation help verify and reduce environmental impact."
          ],
          answer: "The gas can contribute to air pollution and acid deposition; capture/treatment and monitoring are two important controls."
        }
      ],
      guidedPractice: [
        {
          prompt: "Explain why recycling aluminium can reduce the environmental burden compared with obtaining all aluminium from newly mined ore.",
          hint: "Consider energy demand, mining, waste and the need to maintain material quality.",
          solution: "Recycling can reduce demand for new ore and often uses substantially less energy than primary aluminium production. It can also reduce mining waste and land disturbance, although collection, sorting and remelting still require energy and pollution controls."
        }
      ],
      quiz: [
        {
          id: "chem-extraction-1",
          question: "What is gangue?",
          options: ["The pure metal in an ore", "Unwanted material associated with an ore", "The electrical current used in electrolysis", "A naturally occurring alloy"],
          answer: 1,
          explanation: "Gangue is the unwanted material mixed with or associated with an ore."
        },
        {
          id: "chem-extraction-2",
          question: "Why is electrolysis used to obtain highly reactive metals such as aluminium?",
          options: ["They are less reactive than carbon", "Their compounds are always soluble in water", "They cannot usually be obtained by ordinary carbon reduction", "They do not form ions"],
          answer: 2,
          explanation: "Highly reactive metals are difficult to reduce with carbon, so industrial extraction uses electrolysis of suitable molten compounds."
        },
        {
          id: "chem-extraction-3",
          question: "Which is an important environmental concern when processing some sulfide ores?",
          options: ["Formation of pure oxygen", "Release of sulfur dioxide", "Creation of renewable ore", "Removal of all waste automatically"],
          answer: 1,
          explanation: "Some sulfide-ore processes can release sulfur dioxide, an air pollutant that can contribute to acid deposition."
        }
      ]
    },
    {
      id: "chemistry-society-waste",
      title: "Chemistry in Society, Materials and Waste Management",
      level: "Foundation",
      stage: "S1–S3 (REB 2026)",
      duration: "40 min",
      simulationId: "carbon",
      summary: "Connect chemistry to everyday materials, public health, resource use and responsible waste management through evidence-based examples.",
      objectives: [
        "Describe how chemistry supports health, agriculture, construction, energy and manufacturing.",
        "Classify common waste streams by material and potential environmental risk.",
        "Apply the waste hierarchy of prevention, reduction, reuse, recycling, recovery and responsible disposal.",
        "Explain why some waste streams require specialist collection and treatment.",
        "Compare the environmental trade-offs of materials using evidence about production, use and end of life.",
        "Suggest practical community-level approaches that reduce waste without transferring harm elsewhere."
      ],
      sections: [
        { heading: "Chemistry in everyday life and society", body: "Chemistry helps explain food preservation, medicines, fertilisers, clean water, construction materials, batteries, fuels and manufactured products. Chemical knowledge supports safer material selection, quality control and pollution prevention. Benefits must be considered alongside resource extraction, energy use, emissions and waste produced during manufacture and disposal." },
        { heading: "Materials and waste streams", body: "Waste can include biodegradable organic matter, paper and cardboard, glass, metals, plastics, textiles, electronic waste, batteries, oils and healthcare waste. These streams differ in composition, recoverability and potential hazard. A material's appearance alone does not establish whether it is safe or recyclable; local collection rules and specialist guidance matter. Batteries, electronic components, oils and healthcare waste should not be mixed with ordinary household waste." },
        { heading: "The waste hierarchy", body: "The preferred approach is to prevent unnecessary material use first, then reduce consumption, reuse products, recycle suitable materials and recover value where appropriate. Disposal is the last option when better alternatives are not feasible. Recycling is useful but still requires collection, sorting, transport and processing, so preventing waste and extending product life can provide additional benefits." },
        { heading: "Environmental and health considerations", body: "Poorly managed waste can contaminate water and soil, create smoke and harmful emissions when burned, block drainage and expose people and wildlife to hazardous substances. Plastic litter can persist and fragment into smaller particles. Safe waste management separates streams, uses appropriate collection systems and sends hazardous or specialist waste to approved treatment routes. Students should not handle unknown chemicals, damaged batteries or medical waste." },
        { heading: "Comparing materials and making responsible choices", body: "A fair comparison considers raw materials, manufacturing energy, durability, transport, reuse potential, recyclability and end-of-life impacts. A reusable item may have a higher production footprint but lower impact over many uses if it is actually reused. No material is automatically sustainable in every context; evidence and local infrastructure determine the better choice." },
        { heading: "Community action and circular materials", body: "Community approaches can include reducing single-use items, repairing products, separating recyclable materials, composting suitable organic waste and supporting responsible collection of electronic waste and batteries. A circular-material approach keeps resources in use for longer through repair, reuse and recovery, while protecting workers, communities and ecosystems." }
      ],
      vocabulary: [
        { term: "Biodegradable", meaning: "Able to be broken down by biological processes under suitable conditions." },
        { term: "Waste hierarchy", meaning: "A preferred order of waste actions from prevention and reuse through recycling to recovery and disposal." },
        { term: "Recycling", meaning: "Processing suitable discarded materials into materials that can be used again." },
        { term: "Resource recovery", meaning: "Recovering useful materials or energy from waste through controlled processes." },
        { term: "Hazardous waste", meaning: "Waste that can pose risks to health or the environment and requires appropriate handling and treatment." },
        { term: "Circular economy", meaning: "An approach that keeps products and materials in use and reduces waste and resource demand." }
      ],
      workedExamples: [
        { title: "Applying the waste hierarchy", problem: "A school regularly discards single-use drink containers. Give two actions higher in the waste hierarchy than disposal and explain why they are preferred.", steps: ["Prevent waste by providing access to refill stations and reducing unnecessary single-use packaging.", "Support durable reusable containers where they can be cleaned and reused safely.", "Separate suitable recyclable materials as a further option, while recognising that recycling still requires resources."], answer: "Waste prevention and reuse are preferred because they avoid or delay the need to process and replace materials." },
        { title: "Evaluating a material choice", problem: "A reusable container has a larger manufacturing impact than a disposable one. Explain why it may still have a lower impact over its useful life.", steps: ["The initial production impact is spread over multiple uses.", "Each reuse can avoid demand for another disposable container.", "The comparison depends on how many times it is reused, cleaning, transport and end-of-life recovery."], answer: "If reused sufficiently often and managed well, the reusable container can reduce total material and production demand over its life." }
      ],
      guidedPractice: [
        { prompt: "A community has organic food scraps, clean cardboard, used batteries and broken electronic devices. Explain why these should not all be placed in one mixed waste stream.", hint: "Consider biological decomposition, material recovery and specialist hazards.", solution: "Organic scraps may be suitable for controlled composting; clean cardboard can be recovered for recycling; batteries and electronic devices may contain hazardous or valuable materials and need specialist collection. Mixing them can contaminate recoverable material and increase risk." }
      ],
      quiz: [
        { id: "chem-society-1", question: "Which action is highest in the waste hierarchy?", options: ["Preventing waste before it is created", "Landfill disposal", "Burning mixed waste", "Sorting waste after contamination"], answer: 0, explanation: "Prevention avoids the material and environmental costs of producing waste in the first place." },
        { id: "chem-society-2", question: "Why should batteries be collected separately from ordinary household waste?", options: ["They are always biodegradable", "They may contain materials that require specialist recovery or treatment", "They can be safely burned", "They improve compost quality"], answer: 1, explanation: "Batteries can contain reactive or hazardous materials and should follow appropriate collection and treatment routes." },
        { id: "chem-society-3", question: "Which statement about recycling is most accurate?", options: ["It has no energy or resource cost", "It is always better than preventing waste", "It can recover materials but still requires collection and processing", "It makes all materials infinitely recyclable"], answer: 2, explanation: "Recycling conserves resources but still requires infrastructure, energy and processing; prevention and reuse can avoid more impacts." }
      ]
    },
    {
      id: "carbon-inorganic-compounds",
      title: "Carbon, Oxides, Carbonates and Inorganic Carbon Chemistry",
      level: "Intermediate",
      stage: "S3–S4 (REB 2026)",
      duration: "45 min",
      simulationId: "reaction-library",
      summary: "Compare carbon allotropes and explain the properties, reactions and environmental roles of carbon oxides, carbonates and hydrogencarbonates.",
      objectives: [
        "Relate the structures of diamond, graphite and graphene to their properties and uses.",
        "Compare the formation and properties of carbon dioxide and carbon monoxide.",
        "Explain why carbon monoxide is hazardous and why incomplete combustion should be prevented.",
        "Describe carbon dioxide as an acidic oxide and write representative reactions.",
        "Write balanced equations for carbonate reactions with acids and thermal decomposition.",
        "Explain the role of carbonates in limestone, construction materials and the carbon cycle."
      ],
      sections: [
        { heading: "Carbon allotropes and structure-property relationships", body: "Diamond has a three-dimensional network in which each carbon atom forms four covalent bonds; this makes it very hard and prevents it from conducting electricity. Graphite has layers of carbon atoms, each bonded to three neighbours, with delocalised electrons that allow electrical conduction and layers that can slide. Graphene is a single layer of graphite with exceptional strength and electrical properties. Different structures of the same element are allotropes." },
        { heading: "Carbon dioxide and carbon monoxide", body: "Complete combustion of carbon in sufficient oxygen produces carbon dioxide. Incomplete combustion when oxygen is limited can produce carbon monoxide. Carbon dioxide is a colourless gas involved in photosynthesis and the carbon cycle; increased atmospheric concentration contributes to the enhanced greenhouse effect. Carbon monoxide is highly toxic because it interferes with oxygen transport in the blood. It is colourless and odourless, so prevention, ventilation and functioning safety systems matter; never create or test for it yourself.", formula: "C + O₂ → CO₂;  2C + O₂ → 2CO" },
        { heading: "Carbon dioxide as an acidic oxide", body: "Carbon dioxide dissolves in water to form a weakly acidic solution containing carbonic acid species. It reacts with alkalis such as calcium hydroxide to form carbonates. In a standard qualitative test described in school chemistry, carbon dioxide turns limewater cloudy because insoluble calcium carbonate forms. The test is a classroom concept and should only be performed under teacher supervision using approved procedures.", formula: "CO₂ + H₂O ⇌ H₂CO₃;  CO₂ + Ca(OH)₂ → CaCO₃ + H₂O" },
        { heading: "Carbonates and hydrogencarbonates", body: "Many metal carbonates react with acids to form a salt, water and carbon dioxide. Some carbonates decompose on heating to form a metal oxide and carbon dioxide. Hydrogencarbonates contain the HCO₃⁻ ion and can also release carbon dioxide when treated with acids. These reactions are important in mineral chemistry, construction and natural carbon cycling.", formula: "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂;  CaCO₃ → CaO + CO₂" },
        { heading: "Limestone, construction and the carbon cycle", body: "Limestone is mainly calcium carbonate and is used as a building material and as a raw material in cement and lime production. Heating limestone to form calcium oxide releases carbon dioxide, while calcium oxide reacts with water to form calcium hydroxide. Carbon dioxide moves between the atmosphere, oceans, living organisms and rocks through natural processes. Human activities such as fossil-fuel combustion and cement manufacture add carbon dioxide to the atmosphere.", formula: "CaO + H₂O → Ca(OH)₂" },
        { heading: "Environmental decisions and responsible chemistry", body: "Carbon compounds are essential to life and industry, but their effects depend on chemical form and context. Carbon dioxide is a greenhouse gas, carbon monoxide is acutely toxic, and carbonate minerals help buffer natural waters and store carbon. Evaluate claims using balanced equations, measured evidence and an understanding of scale; do not confuse the hazards of carbon monoxide with the climate role of carbon dioxide." }
      ],
      vocabulary: [
        { term: "Allotrope", meaning: "A different structural form of the same element in the same physical state." },
        { term: "Complete combustion", meaning: "Combustion in sufficient oxygen to produce the most oxidised products, such as carbon dioxide from carbon." },
        { term: "Incomplete combustion", meaning: "Combustion with insufficient oxygen, which can produce carbon monoxide or soot." },
        { term: "Acidic oxide", meaning: "An oxide that reacts with water to form an acidic solution or reacts with bases to form salts." },
        { term: "Carbonate", meaning: "A compound containing the CO₃²⁻ ion." },
        { term: "Hydrogencarbonate", meaning: "A compound containing the HCO₃⁻ ion." },
        { term: "Limestone", meaning: "A sedimentary rock composed mainly of calcium carbonate." }
      ],
      workedExamples: [
        { title: "Carbonate and acid reaction", problem: "Write a balanced equation for calcium carbonate reacting with hydrochloric acid.", steps: ["The products are calcium chloride, water and carbon dioxide.", "Write the skeleton equation: CaCO₃ + HCl → CaCl₂ + H₂O + CO₂.", "Balance chlorine and hydrogen by placing 2 before HCl.", "Check atoms on both sides: Ca 1, C 1, O 3, H 2, Cl 2."], answer: "CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂." },
        { title: "Thermal decomposition of limestone", problem: "A sample contains 100 g of pure calcium carbonate. Using M(CaCO₃) = 100 g/mol, calculate the amount of CO₂ formed if the decomposition is complete.", steps: ["Use CaCO₃ → CaO + CO₂; the mole ratio is 1:1.", "n(CaCO₃) = m/M = 100/100 = 1 mol.", "Therefore 1 mol of CO₂ is formed.", "Using M(CO₂) = 44 g/mol, the mass of CO₂ is 44 g."], answer: "1 mol of CO₂, equivalent to 44 g." }
      ],
      guidedPractice: [
        { prompt: "Explain why graphite conducts electricity but diamond does not, even though both are forms of carbon.", hint: "Compare the number of covalent bonds made by each carbon atom and the availability of delocalised electrons.", solution: "In graphite each carbon forms three covalent bonds, leaving one electron delocalised within the layers and able to carry charge. In diamond each carbon forms four covalent bonds, so there are no delocalised electrons available for electrical conduction." }
      ],
      quiz: [
        { id: "chem-carbon-1", question: "Which carbon allotrope has layers with delocalised electrons that allow electrical conduction?", options: ["Diamond", "Graphite", "Calcium carbonate", "Carbon monoxide"], answer: 1, explanation: "Graphite has layered sheets with delocalised electrons that can move and carry charge." },
        { id: "chem-carbon-2", question: "Which gas can form during incomplete combustion and is highly toxic?", options: ["Carbon dioxide", "Oxygen", "Carbon monoxide", "Nitrogen"], answer: 2, explanation: "Carbon monoxide can form when combustion is incomplete and is dangerous because it interferes with oxygen transport in the body." },
        { id: "chem-carbon-3", question: "What are the products when calcium carbonate reacts with hydrochloric acid?", options: ["Calcium chloride, water and carbon dioxide", "Calcium oxide and hydrogen", "Calcium metal and chlorine", "Calcium hydroxide and oxygen"], answer: 0, explanation: "A carbonate reacting with an acid forms a salt, water and carbon dioxide." }
      ]
    },
    {
      id: "acid-base-equilibria",
      title: "Acid–Base Equilibria, Buffers and Salt Hydrolysis",
      level: "Advanced",
      stage: "S6 (REB 2026)",
      duration: "50 min",
      simulationId: "ph-lab",
      summary: "Extend acid-base theory to weak-acid equilibria, conjugate pairs, buffer action, salt hydrolysis and quantitative pH models.",
      objectives: [
        "Compare Brønsted–Lowry and Lewis definitions of acids and bases.",
        "Explain weak-acid and weak-base dissociation using equilibrium constants.",
        "Relate Ka, Kb, pKa and conjugate acid-base pairs.",
        "Explain how buffer solutions resist pH changes when small amounts of acid or base are added.",
        "Use the Henderson–Hasselbalch relationship for suitable buffer calculations.",
        "Predict whether salts of weak acids or weak bases produce acidic or alkaline solutions through hydrolysis."
      ],
      sections: [
        { heading: "Brønsted–Lowry and Lewis acid-base theories", body: "The Brønsted–Lowry model defines an acid as a proton donor and a base as a proton acceptor. Conjugate acid-base pairs differ by one proton. The Lewis model is broader: a Lewis acid accepts an electron pair and a Lewis base donates an electron pair to form a coordinate bond. These models describe different but related ways to understand acid-base reactions." },
        { heading: "Weak-acid and weak-base equilibria", body: "Weak acids and bases ionise only partially in water and establish dynamic equilibria. The acid dissociation constant Ka measures the extent of acid ionisation; a larger Ka means a stronger weak acid. pKa = −log₁₀Ka, so a smaller pKa corresponds to a stronger acid. Similar ideas apply to Kb for weak bases. For a conjugate acid-base pair at a fixed temperature, Ka × Kb = Kw.", formula: "HA ⇌ H⁺ + A⁻;  Ka = [H⁺][A⁻]/[HA];  pKa = −log₁₀Ka" },
        { heading: "Buffer solutions and buffer action", body: "A buffer resists large changes in pH when small amounts of acid or base are added. An acidic buffer commonly contains a weak acid and its conjugate base, such as ethanoic acid and ethanoate ions. Added H⁺ is consumed by the conjugate base; added OH⁻ is neutralised by the weak acid. Buffer capacity is finite and depends on concentrations and the ratio of the pair.", formula: "pH = pKa + log₁₀([A⁻]/[HA])" },
        { heading: "Using the Henderson–Hasselbalch relationship", body: "For a suitable buffer, the Henderson–Hasselbalch equation relates pH to pKa and the ratio of conjugate base to weak acid concentrations. It is most useful when both components are present in appreciable amounts and the equilibrium assumptions are appropriate. When the ratio is one, pH equals pKa. Always use consistent concentration units and state the assumptions of the model." },
        { heading: "Salt hydrolysis and solution pH", body: "Some ions from dissolved salts react with water and alter pH. A salt formed from a strong acid and strong base is approximately neutral at 25°C. A salt containing the conjugate acid of a weak base can produce an acidic solution; a salt containing the conjugate base of a weak acid can produce an alkaline solution. Salts from a weak acid and weak base depend on the relative Ka and Kb values. These are equilibrium effects, not simply the presence of the word acid or base in a salt's name." },
        { heading: "Titration curves and indicator choice", body: "A titration curve plots pH against the volume of titrant added. Its shape depends on the strengths of the acid and base and their concentrations. Strong acid–strong base titrations have a steep pH change around the equivalence point; weak-acid/strong-base curves have a buffer region and an equivalence pH above 7 at 25°C. An indicator is suitable when its colour-change interval lies within the steep region. The linked virtual pH bench includes strong-acid/strong-base titration, a simplified acidic-buffer capacity model and simplified salt-hydrolysis models; weak-acid/weak-base titration curves, activity corrections and every salt system are not yet represented." }
      ],
      vocabulary: [
        { term: "Lewis acid", meaning: "An electron-pair acceptor." },
        { term: "Lewis base", meaning: "An electron-pair donor." },
        { term: "Acid dissociation constant (Ka)", meaning: "Equilibrium constant describing the ionisation of a weak acid in water." },
        { term: "pKa", meaning: "Negative base-ten logarithm of Ka; lower pKa indicates a stronger acid." },
        { term: "Buffer", meaning: "Solution that resists large pH changes when small amounts of acid or base are added." },
        { term: "Conjugate pair", meaning: "Acid and base species that differ by one proton." },
        { term: "Hydrolysis", meaning: "Reaction of an ion with water that can alter solution pH." },
        { term: "Equivalence point", meaning: "Point in a titration where reacting amounts are in the stoichiometric ratio." }
      ],
      workedExamples: [
        { title: "Buffer pH from a conjugate-pair ratio", problem: "An acidic buffer has pKa = 4.76 and equal concentrations of ethanoate and ethanoic acid. Estimate its pH.", steps: ["Use pH = pKa + log₁₀([A⁻]/[HA]).", "The concentration ratio is 1, and log₁₀(1) = 0.", "Therefore pH = 4.76 + 0."], answer: "The estimated buffer pH is 4.76." },
        { title: "Classifying salt hydrolysis", problem: "Predict whether an aqueous solution of ammonium chloride is acidic, neutral or alkaline. Explain.", steps: ["Ammonium chloride is formed from the weak base ammonia and the strong acid hydrochloric acid.", "The ammonium ion is the conjugate acid of a weak base and can donate a proton to water.", "This produces hydronium ions, so the solution is acidic."], answer: "The solution is acidic because NH₄⁺ hydrolyses water to produce H₃O⁺." }
      ],
      guidedPractice: [
        { prompt: "A buffer has pKa = 5.00 and [A⁻]/[HA] = 10. Estimate its pH.", hint: "Use pH = pKa + log₁₀([A⁻]/[HA]).", solution: "pH = 5.00 + log₁₀(10) = 6.00." }
      ],
      quiz: [
        { id: "chem-buffer-1", question: "What is a Lewis acid?", options: ["A proton donor only", "An electron-pair acceptor", "An electron-pair donor", "A substance with pH exactly 7"], answer: 1, explanation: "A Lewis acid accepts an electron pair to form a coordinate bond." },
        { id: "chem-buffer-2", question: "What happens to pH when [A⁻] and [HA] are equal in a suitable buffer?", options: ["pH = 0", "pH = pKa", "pH = 14", "pH is undefined"], answer: 1, explanation: "The ratio is one, so log₁₀(1) = 0 and the Henderson–Hasselbalch equation gives pH = pKa." },
        { id: "chem-buffer-3", question: "Why is an ammonium chloride solution acidic?", options: ["Cl⁻ is a strong base", "NH₄⁺ can donate a proton to water", "The salt contains no ions", "All salts are acidic"], answer: 1, explanation: "NH₄⁺ is the conjugate acid of the weak base ammonia and hydrolyses water, increasing hydronium concentration." }
      ]
    },
  ]),
};
