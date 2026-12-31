import type { LabData } from "./types";
import { enrichLessons } from "./enrichment";

export const biologyLab: LabData = {
  id: "biology",
  name: "Biology Laboratory",
  shortName: "Biology",
  code: "02",
  tagline: "Discover the science of life.",
  description:
    "Explore living organisms from cells and molecules to ecosystems and biotechnology. Study structured lessons, inspect a 3D animal cell, run safe virtual investigations and test your understanding.",
  accent: "#5f7c5d",
  accentSoft: "#eef3ec",
  accentDeep: "#42583e",
  stageInfo: "Rwanda S1–S6 · Advanced high-school & introductory university",
  lessons: enrichLessons([
    {
      id: "cell-biology",
      title: "Cell Biology and Cell Division",
      level: "Foundation",
      stage: "S1–S4",
      duration: "35 min",
      simulationId: "cell-division",
      summary:
        "Cells are the basic structural and functional units of life. Learn how cell structure supports transport, energy release and controlled division.",
      objectives: [
        "State the principles of cell theory and compare prokaryotic and eukaryotic cells.",
        "Relate the structures of major organelles to their functions.",
        "Explain diffusion, osmosis and active transport across the cell membrane.",
        "Describe the main events of mitosis and meiosis and contrast their outcomes.",
      ],
      sections: [
        {
          heading: "Cell theory and cell types",
          body: "All living organisms are made of one or more cells, the cell is the basic unit of life, and new cells arise from pre-existing cells. Prokaryotic cells, such as bacteria, lack a membrane-bound nucleus and membrane-bound organelles. Eukaryotic cells, found in animals, plants, fungi and protists, have a membrane-bound nucleus and compartmentalised organelles that allow different reactions to occur efficiently at the same time.",
        },
        {
          heading: "Organelles and specialised functions",
          body: "The nucleus stores most of the cell's DNA and controls gene expression. Mitochondria are the main sites of aerobic respiration and ATP production. Ribosomes assemble proteins, rough endoplasmic reticulum processes proteins, smooth endoplasmic reticulum makes lipids, and the Golgi apparatus modifies, sorts and packages molecules. Lysosomes digest waste, while chloroplasts in plant cells capture light energy for photosynthesis.",
        },
        {
          heading: "Movement across membranes",
          body: "The phospholipid bilayer is selectively permeable. Diffusion and osmosis are passive processes driven by concentration or water-potential gradients. Facilitated diffusion uses channel or carrier proteins without ATP. Active transport moves substances against a gradient using energy, commonly from ATP. Plant and animal cells respond differently to osmosis because plant cells have a rigid cellulose cell wall.",
          formula: "Net water movement: high water potential → low water potential",
        },
        {
          heading: "Cell division",
          body: "The cell cycle includes interphase, where the cell grows and replicates its DNA, followed by nuclear division and cytokinesis. Mitosis produces two genetically similar diploid daughter cells for growth and repair. Meiosis involves two successive divisions and produces four haploid cells, generating genetic variation through crossing over and independent assortment.",
        },
      ],
      vocabulary: [
        { term: "Cell", meaning: "The smallest unit that can carry out all essential processes of life." },
        { term: "Organelle", meaning: "A specialised structure inside a cell that performs a particular job." },
        { term: "Selectively permeable", meaning: "Allowing some substances to cross a membrane more easily than others." },
        { term: "Osmosis", meaning: "Net movement of water across a selectively permeable membrane from higher to lower water potential." },
        { term: "Mitosis", meaning: "Nuclear division that produces two daughter nuclei with the same chromosome number." },
        { term: "Meiosis", meaning: "Two-step nuclear division that produces four haploid cells with genetic variation." },
      ],
      workedExamples: [
        {
          title: "Identifying the transport process",
          problem:
            "A plant cell is placed in a concentrated salt solution. After 10 minutes, the cell membrane has pulled away from the cell wall. Name and explain the process.",
          steps: [
            "Compare water potential: the salt solution has lower water potential than the cell contents.",
            "Water leaves the cell by osmosis through the selectively permeable membrane.",
            "The vacuole and cytoplasm shrink, while the rigid cell wall keeps its shape, so the membrane pulls away from the wall.",
          ],
          answer:
            "The cell has undergone plasmolysis. Water moved out of the cell by osmosis from higher water potential inside the cell to lower water potential in the salt solution.",
        },
        {
          title: "Chromosome numbers after division",
          problem:
            "A human germline cell has 46 chromosomes. How many chromosomes are in a daughter cell after mitosis and in a gamete after meiosis?",
          steps: [
            "Mitosis keeps the chromosome number constant: 46 → 46.",
            "Meiosis halves the chromosome number to produce haploid gametes.",
            "46 ÷ 2 = 23 chromosomes per gamete.",
          ],
          answer: "A mitotic daughter cell has 46 chromosomes; a gamete has 23 chromosomes.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A white blood cell must take in a large bacterium. Which transport process is involved, and does it require energy?",
          hint: "Think about bulk transport using vesicles rather than passing through the bilayer directly.",
          solution:
            "Endocytosis (phagocytosis). The membrane wraps around the bacterium to form a vesicle. Bulk transport requires energy from ATP and cytoskeleton rearrangement.",
        },
      ],
      quiz: [
        {
          id: "bio-cell-1",
          question: "Which organelle is the main site of aerobic respiration in eukaryotic cells?",
          options: ["Ribosome", "Mitochondrion", "Golgi apparatus", "Lysosome"],
          answer: 1,
          explanation:
            "Mitochondria contain the enzymes and membranes needed for aerobic respiration, producing most of the cell's ATP.",
        },
        {
          id: "bio-cell-2",
          question: "What is produced at the end of meiosis in humans?",
          options: [
            "Two diploid cells with 46 chromosomes",
            "Four diploid cells with 46 chromosomes",
            "Four haploid cells with 23 chromosomes",
            "One haploid cell with 23 chromosomes",
          ],
          answer: 2,
          explanation:
            "Meiosis consists of two divisions and normally produces four haploid gametes, each with 23 chromosomes in humans.",
        },
      ],
    },
    {
      id: "human-biology",
      title: "Human Biology and Homeostasis",
      level: "Intermediate",
      stage: "S1–S4",
      duration: "35 min",
      simulationId: "body-explorer",
      summary:
        "Examine how organ systems work together to obtain nutrients, exchange gases, transport materials and keep the internal environment stable.",
      objectives: [
        "Describe the structure and function of major human organ systems.",
        "Explain how enzymes digest carbohydrates, proteins and lipids.",
        "Relate gas exchange and circulation to cellular respiration.",
        "Explain how negative feedback helps maintain homeostasis.",
      ],
      sections: [
        {
          heading: "Organisation and organ systems",
          body: "Cells with similar functions form tissues, tissues form organs, and organs work together as systems. The digestive system breaks down and absorbs nutrients; the respiratory system exchanges oxygen and carbon dioxide; the circulatory system transports materials; the nervous and endocrine systems coordinate responses; and the excretory system removes metabolic wastes.",
        },
        {
          heading: "Nutrition and digestion",
          body: "Digestion converts large insoluble molecules into small soluble ones that can be absorbed. Carbohydrates are broken down by amylases and disaccharidases, proteins by proteases, and lipids by lipases. Bile emulsifies fats into smaller droplets, increasing the surface area for enzyme action. Villi in the small intestine provide a large, thin, richly supplied surface for absorption.",
          formula: "Starch → maltose → glucose",
        },
        {
          heading: "Respiration, circulation and gas exchange",
          body: "Alveoli provide a large, thin, moist surface for diffusion of oxygen into the blood and carbon dioxide out. Haemoglobin in red blood cells carries oxygen from the lungs to respiring tissues. The heart pumps blood through pulmonary and systemic circuits; arteries carry blood away from the heart, veins return blood, and capillaries allow exchange with tissues.",
          formula: "C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy",
        },
        {
          heading: "Homeostasis and feedback",
          body: "Homeostasis maintains conditions such as body temperature, blood glucose and water balance within narrow limits. Negative feedback detects a change, triggers a response that opposes the change, and switches off once the set point is restored. For example, when body temperature rises, sweating and vasodilation increase heat loss.",
        },
      ],
      vocabulary: [
        { term: "Homeostasis", meaning: "Maintenance of a stable internal environment despite external changes." },
        { term: "Enzyme", meaning: "A biological catalyst that lowers activation energy and remains unchanged after the reaction." },
        { term: "Alveolus", meaning: "A tiny air sac in the lung where gas exchange occurs." },
        { term: "Haemoglobin", meaning: "The iron-containing protein in red blood cells that binds oxygen." },
        { term: "Negative feedback", meaning: "A control mechanism in which a response reduces the original change." },
      ],
      workedExamples: [
        {
          title: "Explaining enzyme specificity",
          problem:
            "Salivary amylase does not digest egg-white protein in the mouth. Explain why, using the lock-and-key idea.",
          steps: [
            "An enzyme has an active site with a specific shape and chemical properties.",
            "Only a substrate that fits the active site can form an enzyme–substrate complex.",
            "Amylase's active site is complementary to starch, not to protein.",
          ],
          answer:
            "Amylase is specific to starch because its active site is not complementary to protein molecules, so no enzyme–substrate complex forms.",
        },
        {
          title: "Calculating breathing rate",
          problem:
            "A student counts 18 breaths in 60 seconds. Express this breathing rate in breaths per minute and estimate breaths in 10 minutes of steady exercise if the rate increases to 30 breaths per minute.",
          steps: [
            "Resting rate = 18 breaths / 1 minute = 18 breaths per minute.",
            "Exercise rate = 30 breaths per minute.",
            "In 10 minutes: 30 × 10 = 300 breaths.",
          ],
          answer: "Resting rate 18 breaths/min; about 300 breaths in 10 minutes at 30 breaths/min.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "After a sugary meal, blood glucose rises. Describe the negative feedback response involving insulin.",
          hint: "Which organ detects the change, which hormone is released, and what happens to glucose?",
          solution:
            "The pancreas detects rising blood glucose and releases insulin. Insulin stimulates body cells, especially liver and muscle cells, to take up glucose and store it as glycogen. Blood glucose falls back towards the set point, reducing insulin release.",
        },
      ],
      quiz: [
        {
          id: "bio-human-1",
          question: "Which feature of alveoli makes gas exchange more efficient?",
          options: [
            "Thick walls to slow diffusion",
            "A large surface area and thin walls",
            "Many cartilage rings",
            "A dry lining",
          ],
          answer: 1,
          explanation:
            "Millions of alveoli create a huge surface area, and their walls are one cell thick so gases diffuse quickly. A moist film also helps gases dissolve.",
        },
        {
          id: "bio-human-2",
          question: "What role does bile play in digestion?",
          options: [
            "It digests protein into amino acids",
            "It emulsifies fats to increase surface area for lipase",
            "It absorbs water in the large intestine",
            "It carries oxygen in the blood",
          ],
          answer: 1,
          explanation:
            "Bile is not an enzyme; it breaks large fat droplets into smaller ones, increasing the surface area for lipase to act on.",
        },
      ],
    },
    {
      id: "plant-biology",
      title: "Plant Biology, Transport and Photosynthesis",
      level: "Intermediate",
      stage: "S1–S4",
      duration: "35 min",
      simulationId: "photosynthesis",
      summary:
        "Investigate how plants make food from light, move water and sugars through specialised tissues, and regulate water loss through stomata.",
      objectives: [
        "Describe the structure and function of plant tissues and organs.",
        "Explain the light-dependent and light-independent ideas behind photosynthesis.",
        "Identify limiting factors that affect the rate of photosynthesis.",
        "Compare xylem and phloem transport and explain transpiration.",
      ],
      sections: [
        {
          heading: "Plant organisation",
          body: "Flowering plants have roots for anchorage and absorption, stems for support and transport, and leaves for photosynthesis. Leaf tissues include an upper epidermis, palisade mesophyll packed with chloroplasts, spongy mesophyll with air spaces for gas diffusion, and lower epidermis with stomata regulated by guard cells.",
        },
        {
          heading: "Photosynthesis",
          body: "Photosynthesis converts light energy into chemical energy stored in glucose. It occurs mainly in chloroplasts, which contain chlorophyll. The overall process uses carbon dioxide and water and releases oxygen. Light intensity, carbon dioxide concentration and temperature can limit the rate; once one factor is limiting, increasing another factor has little effect.",
          formula: "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂ (light + chlorophyll)",
        },
        {
          heading: "Transport in plants",
          body: "Xylem vessels transport water and dissolved mineral ions upward from roots, driven mainly by transpiration pull. Phloem sieve tubes transport sucrose and amino acids from sources such as leaves to sinks such as roots, fruits and growing shoots. This movement of organic solutes is called translocation.",
        },
        {
          heading: "Transpiration and water balance",
          body: "Water evaporates from mesophyll cells and diffuses out through stomata. Transpiration pull helps draw water up the plant and cools leaves. Stomata open when guard cells become turgid and close when they lose water, reducing water loss in hot, dry conditions. Waxy cuticles also reduce evaporation.",
        },
      ],
      vocabulary: [
        { term: "Chlorophyll", meaning: "The green pigment in chloroplasts that absorbs light energy for photosynthesis." },
        { term: "Limiting factor", meaning: "The factor in shortest supply that restricts the rate of a process." },
        { term: "Xylem", meaning: "Vascular tissue that transports water and mineral ions from roots to shoots." },
        { term: "Phloem", meaning: "Vascular tissue that transports organic nutrients such as sucrose around the plant." },
        { term: "Transpiration", meaning: "Loss of water vapour from a plant, mainly through stomata." },
        { term: "Stoma", meaning: "A pore in the leaf epidermis, controlled by guard cells, that allows gas exchange." },
      ],
      workedExamples: [
        {
          title: "Interpreting a limiting-factor graph",
          problem:
            "On a graph of photosynthesis rate against light intensity, the curve rises then becomes flat at high light intensity. Explain what limits the rate on the flat section.",
          steps: [
            "The rate rises because more light energy is available for the light-dependent reactions.",
            "The plateau means light is no longer the limiting factor.",
            "Some other factor, such as carbon dioxide concentration or temperature, is now in shortest supply.",
            "Increasing temperature could denature enzymes if it exceeds the optimum.",
          ],
          answer:
            "On the plateau, light is no longer limiting; carbon dioxide concentration or temperature is limiting the rate.",
        },
        {
          title: "Comparing xylem and phloem",
          problem:
            "A leaf is supplied with carbon dioxide labelled with a radioactive isotope. Which transport tissue carries the labelled sugar away, and in which direction?",
          steps: [
            "Carbon dioxide is used in photosynthesis to make sugars in the leaf.",
            "Phloem transports sucrose from source (leaf) to sinks.",
            "Movement can be upward to growing tips or downward to roots.",
          ],
          answer: "Phloem transports the labelled sugars from the leaf to sinks such as roots, fruits and growing shoots (translocation).",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A farmer grows tomatoes in a greenhouse. Explain one change that could increase the rate of photosynthesis on a cloudy morning and one risk of raising temperature too high.",
          hint: "Consider limiting factors and enzyme activity.",
          solution:
            "Adding artificial light or enriching carbon dioxide could increase the rate because light or CO₂ may be limiting. Raising temperature too high (above about 35–40°C) can denature enzymes and increase transpiration, causing wilting.",
        },
      ],
      quiz: [
        {
          id: "bio-plant-1",
          question: "Which tissue transports sucrose from leaves to roots?",
          options: ["Xylem", "Phloem", "Epidermis", "Mesophyll"],
          answer: 1,
          explanation:
            "Phloem transports organic solutes such as sucrose by translocation from sources to sinks.",
        },
        {
          id: "bio-plant-2",
          question:
            "A plant is placed in bright light with plenty of carbon dioxide and a warm temperature. Which gas is released as photosynthesis proceeds?",
          options: ["Carbon dioxide", "Nitrogen", "Oxygen", "Hydrogen"],
          answer: 2,
          explanation:
            "Oxygen is released as a by-product when water is split during the light-dependent stage of photosynthesis.",
        },
      ],
    },
    {
      id: "genetics",
      title: "Genetics, DNA and Inheritance",
      level: "Advanced",
      stage: "S4–S6",
      duration: "40 min",
      simulationId: "dna",
      summary:
        "From DNA structure to Punnett squares, learn how hereditary information is stored, expressed and passed to offspring.",
      objectives: [
        "Describe the structure of DNA and the relationship between genes, alleles and chromosomes.",
        "Outline transcription and translation in protein synthesis.",
        "Use Punnett squares to predict genotype and phenotype ratios.",
        "Explain mutation, sex-linked inheritance and sources of genetic variation.",
      ],
      sections: [
        {
          heading: "DNA and genes",
          body: "DNA is a double helix of two antiparallel strands held together by hydrogen bonds between complementary bases: adenine pairs with thymine, and cytosine pairs with guanine. A gene is a length of DNA that codes for a polypeptide or functional RNA. Alleles are alternative versions of a gene at the same locus on homologous chromosomes.",
          formula: "A–T and C–G complementary base pairing",
        },
        {
          heading: "Protein synthesis",
          body: "During transcription, RNA polymerase makes a messenger RNA copy of a gene in the nucleus. The mRNA leaves through a nuclear pore and binds to a ribosome. During translation, transfer RNAs bring amino acids matching mRNA codons, and peptide bonds form between them. The sequence of bases determines the sequence of amino acids and therefore the protein's shape and function.",
        },
        {
          heading: "Mendelian inheritance",
          body: "For a single gene with two alleles, a monohybrid cross can be predicted with a 2 × 2 Punnett square. A dominant allele is expressed when at least one copy is present; a recessive phenotype appears only in homozygotes. The expected phenotype ratio for a heterozygous cross (Aa × Aa) is 3 dominant : 1 recessive.",
          formula: "Aa × Aa → 1 AA : 2 Aa : 1 aa (3:1 phenotype)",
        },
        {
          heading: "Variation and mutation",
          body: "Genetic variation arises from meiosis (crossing over, independent assortment and random fertilisation) and mutation. Mutations are changes in the DNA base sequence; they may be neutral, harmful or occasionally beneficial. Most mutations occur during DNA replication and can be caused by radiation or certain chemicals, which is why safety precautions matter in laboratories.",
        },
      ],
      vocabulary: [
        { term: "Allele", meaning: "One of two or more alternative forms of a gene." },
        { term: "Genotype", meaning: "The combination of alleles an organism carries for a gene." },
        { term: "Phenotype", meaning: "The observable characteristics resulting from genotype and environment." },
        { term: "Transcription", meaning: "Synthesis of mRNA from a DNA template in the nucleus." },
        { term: "Translation", meaning: "Assembly of a polypeptide at a ribosome using mRNA codons." },
        { term: "Homozygous", meaning: "Having two identical alleles for a particular gene." },
      ],
      workedExamples: [
        {
          title: "Monohybrid cross",
          problem:
            "In pea plants, tall (T) is dominant to short (t). Two heterozygous tall plants are crossed. Predict the genotype and phenotype ratios of the offspring.",
          steps: [
            "Parent genotypes: Tt × Tt. Each parent can produce T or t gametes.",
            "Punnett square: TT, Tt, Tt, tt.",
            "Genotype ratio = 1 TT : 2 Tt : 1 tt.",
            "Three of four offspring carry T and are tall; one is short.",
          ],
          answer: "Genotype ratio 1 TT : 2 Tt : 1 tt; phenotype ratio 3 tall : 1 short (75% tall).",
        },
        {
          title: "Transcription and translation",
          problem:
            "A DNA template strand reads TAC GGA. Write the complementary mRNA codons and state how many amino acids are coded.",
          steps: [
            "Complementary bases: A pairs with U in RNA, T with A, G with C, C with G.",
            "TAC → AUG; GGA → CCU.",
            "Each three-base codon codes for one amino acid, so two amino acids are specified.",
          ],
          answer: "mRNA: AUG CCU, coding for two amino acids (assuming the first AUG starts translation).",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A colour-blind man (XᵇY) marries a woman who is homozygous normal (XᴮXᴮ). Predict the probability that their sons will be colour-blind.",
          hint: "Sons inherit the Y chromosome from their father and one X from their mother.",
          solution:
            "All sons inherit Xᴮ from their mother and Y from their father, so genotype XᴮY: none (0%) are colour-blind. All daughters are carriers (XᴮXᵇ).",
        },
      ],
      quiz: [
        {
          id: "bio-genetics-1",
          question: "In a cross between two heterozygous parents (Aa × Aa), what proportion of offspring is expected to show the recessive phenotype?",
          options: ["0%", "25%", "50%", "75%"],
          answer: 1,
          explanation:
            "The Punnett square gives AA, Aa, Aa, aa. Only aa (1 of 4, or 25%) shows the recessive phenotype.",
        },
        {
          id: "bio-genetics-2",
          question: "Which base pairs with adenine in RNA?",
          options: ["Thymine", "Cytosine", "Guanine", "Uracil"],
          answer: 3,
          explanation:
            "In RNA, uracil replaces thymine and pairs with adenine during transcription and translation.",
        },
      ],
    },
    {
      id: "ecology",
      title: "Ecology, Ecosystems and Conservation",
      level: "Intermediate",
      stage: "S2–S5",
      duration: "35 min",
      simulationId: "ecosystem",
      summary:
        "Study how organisms interact with each other and their environment, how energy flows through ecosystems, and how biodiversity can be conserved.",
      objectives: [
        "Describe biotic and abiotic factors and levels of ecological organisation.",
        "Construct and interpret food chains, food webs and trophic pyramids.",
        "Explain carbon and nitrogen cycling and factors affecting population size.",
        "Discuss conservation challenges and opportunities in Rwanda and beyond.",
        "Compare Rwanda's montane rainforest, savannah, volcanic and wetland ecosystems using habitat and conservation evidence.",
        "Use quadrat sampling and transects to estimate abundance and describe distribution while reducing sampling bias.",
      ],
      sections: [
        {
          heading: "Ecosystems and factors",
          body: "An ecosystem includes a community of organisms interacting with abiotic factors such as light, temperature, water, soil and pH. Biotic factors include predation, competition, disease and mutualism. Organisms occupy a habitat and perform a role called a niche. Rwanda's diverse ecosystems include Nyungwe forest, Akagera savannah, Volcanoes National Park and wetlands such as those around Lake Kivu and the Rugezi marsh.",
        },
        {
          heading: "Energy flow and food webs",
          body: "Producers capture light energy and convert it to chemical energy. Consumers gain energy by eating other organisms. In food chains, energy is lost at each trophic level as heat, movement and waste, so only about 10% is transferred to the next level. This explains why food chains are short and why top predators are relatively few. Decomposers recycle nutrients from dead matter.",
          formula: "Energy available at next level ≈ 10% of previous level",
        },
        {
          heading: "Nutrient cycles and populations",
          body: "The carbon cycle involves photosynthesis, respiration, combustion and decomposition. Nitrogen is fixed by lightning and nitrogen-fixing bacteria, converted to nitrates, assimilated by plants, and returned to the atmosphere by denitrifying bacteria. Population size is affected by births, deaths, immigration, emigration and limiting factors such as food, space and disease.",
        },
        {
          heading: "Rwanda ecosystem case studies",
          body: "Nyungwe National Park is a montane rainforest in the Albertine Rift with rich plant, bird and primate diversity; its forest and wetland habitats also contribute to important water catchments. Akagera National Park contains a mosaic of savannah, lakes and wetlands that supports savannah-adapted mammals and diverse birdlife. Volcanoes National Park protects high-altitude volcanic habitats, including forest and bamboo zones that support mountain gorillas and other wildlife. Wetlands such as Rugezi and those around lakes provide habitat, store water and help regulate floods. These examples show why conservation must protect different habitats rather than treating Rwanda as one uniform ecosystem."
        },
        {
          heading: "Field sampling and biodiversity measurement",
          body: "A quadrat is a square frame used to sample plants or other organisms that do not move far. Place quadrats at random locations to reduce selection bias, repeat the sample and calculate a mean abundance or percentage cover. A line or belt transect records organisms along a defined path and is useful for studying changes across an environmental gradient, such as from a river edge to drier ground. Species richness is the number of different species recorded; it does not by itself describe how evenly individuals are distributed. Sampling effort, season, habitat and detection limits affect comparisons. Field investigations require teacher guidance and appropriate permissions; observe without damaging habitats or disturbing wildlife.",
        },
        {
          heading: "Biodiversity and conservation",
          body: "Biodiversity includes genetic, species and ecosystem diversity. Conservation protects habitats, maintains genetic variation and supports ecosystem services such as clean water, pollination and climate regulation. Threats include habitat loss, pollution, invasive species, overexploitation and climate change. Sustainable practices balance human needs with long-term ecosystem health.",
        },
      ],
      vocabulary: [
        { term: "Ecosystem", meaning: "A community of organisms interacting with each other and their abiotic environment." },
        { term: "Trophic level", meaning: "A feeding position in a food chain, such as producer or primary consumer." },
        { term: "Biodiversity", meaning: "The variety of genes, species and ecosystems in an area." },
        { term: "Biomass", meaning: "The total mass of living material in organisms at a trophic level." },
        { term: "Nitrogen fixation", meaning: "Conversion of atmospheric nitrogen into compounds that plants can use." },
        { term: "Montane rainforest", meaning: "A high-elevation forest ecosystem with cool, often humid conditions and distinctive species communities." },
        { term: "Wetland", meaning: "An ecosystem where water covers or saturates the soil for part or all of the year." },
        { term: "Quadrat", meaning: "A frame of known area used to sample the abundance or cover of organisms in a habitat." },
        { term: "Transect", meaning: "A line or strip along which organisms and environmental conditions are recorded." },
        { term: "Species richness", meaning: "The number of different species recorded in a sample or area." },
        { term: "Sampling bias", meaning: "A systematic tendency for a sampling method or location to over-represent some parts of a population." },
      ],
      workedExamples: [
        {
          title: "Energy transfer calculation",
          problem:
            "If producers contain 50,000 kJ of energy and 10% of energy passes to each trophic level, calculate the energy reaching secondary consumers (third trophic level).",
          steps: [
            "Primary consumers receive 10% of producer energy: 0.10 × 50,000 = 5,000 kJ.",
            "Secondary consumers receive 10% of that: 0.10 × 5,000 = 500 kJ.",
            "Only 1% of producer energy reaches secondary consumers overall.",
          ],
          answer: "About 500 kJ reaches secondary consumers.",
        },
        {
          title: "Estimating plant abundance from quadrats",
          problem: "Five 1 m² quadrats contain 4, 6, 5, 3 and 7 plants of a species. Estimate the mean density and the number expected in a 100 m² habitat if the sample is representative.",
          steps: [
            "Add the counts: 4 + 6 + 5 + 3 + 7 = 25 plants.",
            "Divide by five quadrats: mean = 25 ÷ 5 = 5 plants per 1 m².",
            "Estimate the 100 m² habitat total: 5 × 100 = 500 plants.",
            "State the assumption: the sampled quadrats represent the wider habitat."
          ],
          answer: "The estimated mean density is 5 plants/m² and the estimated total is 500 plants, subject to sampling uncertainty and representativeness."
        },
        {
          title: "Predicting population change",
          problem:
            "A wetland loses half of its fish-eating birds to habitat drainage. Predict one effect on the fish population and one effect on insect larvae.",
          steps: [
            "Fish-eating birds are predators of fish, so fewer birds may allow fish numbers to rise initially.",
            "More fish consume more insect larvae or other prey, reducing their numbers.",
            "Changes may also affect aquatic plants and water quality through cascading effects.",
          ],
          answer:
            "Fish numbers may initially increase due to reduced predation, which may then reduce larvae or other prey, showing top-down food-web effects.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "Explain why a food chain rarely has more than five trophic levels.",
          hint: "Use the 10% energy transfer idea and energy lost as heat and waste.",
          solution:
            "At each level about 90% of energy is lost to the environment as heat and used for movement and metabolism. After several transfers too little energy remains to support a viable population of top predators, so chains are short.",
        },
      ],
      quiz: [
        {
          id: "bio-ecology-1",
          question: "What is the main reason energy decreases at higher trophic levels?",
          options: [
            "Energy is created by consumers",
            "Energy is lost as heat and used in metabolism and waste",
            "Producers store no energy",
            "Decomposers convert energy to matter",
          ],
          answer: 1,
          explanation:
            "At each trophic level most energy is lost as heat, used for movement and maintenance, or excreted, so only around 10% is available to the next level.",
        },
        {
          id: "bio-ecology-3",
          question: "Which pairing correctly matches a Rwandan protected area with a broad ecosystem type?",
          options: ["Nyungwe — montane rainforest", "Akagera — alpine glacier", "Volcanoes — open ocean reef", "Rugezi — desert dune system"],
          answer: 0,
          explanation: "Nyungwe protects a major montane rainforest; Akagera includes savannah and wetlands, while Volcanoes protects high-altitude volcanic habitats."
        },
        {
          id: "bio-ecology-4",
          question: "Why are quadrats often placed at random locations when estimating plant abundance?",
          options: ["To guarantee the highest plant count", "To reduce selection bias and make the sample more representative", "To avoid recording the sample area", "To ensure every quadrat has the same species"],
          answer: 1,
          explanation: "Random placement reduces the risk of choosing only unusually dense or sparse patches, although adequate repeats are still needed."
        },
        {
          id: "bio-ecology-2",
          question: "Which process returns nitrogen from nitrates in soil to atmospheric nitrogen gas?",
          options: ["Nitrogen fixation", "Nitrification", "Denitrification", "Photosynthesis"],
          answer: 2,
          explanation:
            "Denitrifying bacteria convert nitrates to nitrogen gas, completing the nitrogen cycle and returning it to the atmosphere.",
        },
      ],
    },
    {
      id: "evolution",
      title: "Evolution, Adaptation and Classification",
      level: "Advanced",
      stage: "S3–S6",
      duration: "35 min",
      simulationId: "selection",
      summary:
        "Understand how inherited variation and natural selection lead to adaptation and evolution, and how scientists classify the diversity of life.",
      objectives: [
        "Distinguish acquired characteristics from heritable variation.",
        "Explain natural selection using variation, selection pressure and differential reproduction.",
        "Describe evidence for evolution from fossils, anatomy, embryos and molecular data.",
        "Use binomial nomenclature and hierarchical classification.",
      ],
      sections: [
        {
          heading: "Variation and natural selection",
          body: "Individuals in a population vary in inherited traits. Mutations and sexual reproduction generate this variation. Environmental selection pressures, such as predators, disease or drought, mean some variants are more likely to survive and reproduce. Those beneficial alleles become more common over generations. This is natural selection; it acts on phenotypes but changes allele frequencies in populations.",
        },
        {
          heading: "Evidence for evolution",
          body: "Fossil records show gradual changes and transitional forms. Comparative anatomy reveals homologous structures with shared ancestry, such as the forelimbs of mammals. Vestigial structures, such as the human appendix, are remnants of functional ancestral features. Embryology and molecular evidence, including DNA and protein sequence comparisons, support common descent.",
        },
        {
          heading: "Speciation and classification",
          body: "Speciation occurs when populations become reproductively isolated, for example by geographical barriers, so allele frequencies diverge over time. Classification groups organisms by shared characteristics and evolutionary relationships. Linnaeus introduced binomial nomenclature: each species has a two-part Latin name, genus and species, written in italics.",
          formula: "Genus species · e.g. Homo sapiens",
        },
        {
          heading: "Antibiotic resistance: a modern example",
          body: "When bacteria are exposed to an antibiotic, susceptible cells die while cells with resistance mutations survive and multiply. Overuse and incomplete courses increase selection for resistant strains. This is a safe, well-documented example of observable evolution by natural selection. Good stewardship means using antibiotics only when prescribed and completing the course.",
        },
      ],
      vocabulary: [
        { term: "Natural selection", meaning: "Differential survival and reproduction of individuals with favourable inherited traits." },
        { term: "Adaptation", meaning: "An inherited characteristic that improves an organism's chance of survival and reproduction in its environment." },
        { term: "Homologous structure", meaning: "A body part with similar underlying anatomy in different organisms due to shared ancestry." },
        { term: "Speciation", meaning: "Formation of new species when populations become reproductively isolated and diverge." },
        { term: "Binomial nomenclature", meaning: "The two-part scientific naming system using genus and species." },
      ],
      workedExamples: [
        {
          title: "Explaining an adaptation",
          problem:
            "Cacti in dry regions have spines instead of broad leaves. Explain how natural selection could have produced this adaptation.",
          steps: [
            "Ancestral cacti showed variation in leaf size and shape.",
            "In dry environments, plants with smaller leaves lost less water and survived more often.",
            "Survivors reproduced and passed their alleles to offspring.",
            "Over many generations, spines (modified leaves) became common and reduce herbivory and water loss.",
          ],
          answer:
            "Natural selection favoured variants with reduced leaves because they lost less water; these survived and reproduced, so the trait spread through the population.",
        },
        {
          title: "Using binomial names",
          problem: "Correct the scientific name of the African elephant written as 'loxodonta africana' and explain the rules used.",
          steps: [
            "Genus name comes first and begins with a capital letter: Loxodonta.",
            "Species name follows in lower case: africana.",
            "Both words are italicised or underlined when typed or handwritten.",
          ],
          answer: "Loxodonta africana.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A population of insects includes green and brown individuals living on green leaves. Birds eat the most visible insects. Predict how the allele frequencies will change over many generations.",
          hint: "Which colour has a survival advantage on green leaves?",
          solution:
            "Green insects are better camouflaged and survive more often, so they reproduce more and pass on green-colour alleles. Brown alleles become less common in the population over generations, assuming leaves remain green.",
        },
      ],
      quiz: [
        {
          id: "bio-evolution-1",
          question: "Which statement best describes natural selection?",
          options: [
            "Organisms change their bodies during their lifetime to fit the environment",
            "Individuals with inherited traits that improve reproduction leave more offspring",
            "All mutations are beneficial",
            "Environment directly designs useful genes",
          ],
          answer: 1,
          explanation:
            "Natural selection is differential survival and reproduction of individuals with inherited variations that suit their environment. Acquired changes are not inherited.",
        },
        {
          id: "bio-evolution-2",
          question: "Which pair shows homologous structures?",
          options: [
            "A human arm and a bat wing",
            "A butterfly wing and a bird wing",
            "A fish gill and a human lung",
            "A shark fin and a dolphin flipper",
          ],
          answer: 0,
          explanation:
            "Human arms and bat wings share the same underlying bone pattern inherited from a common ancestor, so they are homologous.",
        },
      ],
    },
    {
      id: "microbiology",
      title: "Microbiology, Immunity and Disease",
      level: "Advanced",
      stage: "S3–S6",
      duration: "35 min",
      simulationId: "osmosis",
      summary:
        "Explore the diversity of microorganisms, how pathogens cause disease, and how the immune system and public health measures protect us.",
      objectives: [
        "Compare bacteria, viruses, fungi and protozoa.",
        "Describe safe aseptic technique and conditions for microbial growth.",
        "Explain how the immune system responds to infection and how vaccines work.",
        "Discuss antibiotic resistance, hygiene and disease prevention.",
      ],
      sections: [
        {
          heading: "Groups of microorganisms",
          body: "Bacteria are single-celled prokaryotes with a cell wall, circular DNA and ribosomes; many are harmless or useful. Viruses are non-cellular particles containing genetic material in a protein coat; they replicate only inside host cells. Fungi are eukaryotic organisms with cell walls made of chitin, and some cause infections. Protozoa are single-celled eukaryotes, some of which cause diseases such as malaria.",
        },
        {
          heading: "Culturing microorganisms safely",
          body: "Microorganisms need warmth, moisture, nutrients and suitable pH. In school laboratories, microbes are cultured on nutrient agar in Petri dishes that are taped shut and not fully opened to reduce contamination and risk. Equipment is sterilised, hands are washed, and cultures are incubated at controlled temperatures. Real experiments with unknown pathogens are never done at home or in an unscreened setting; virtual simulations are provided here for safe exploration.",
        },
        {
          heading: "The immune response",
          body: "Physical barriers such as skin and mucus are the first line of defence. Phagocytes engulf pathogens, while lymphocytes produce antibodies and memory cells. Antibodies are specific to antigens on pathogens. Vaccination introduces harmless antigens, often weakened or inactivated forms, so memory cells form without illness; a later exposure triggers a faster, stronger response.",
        },
        {
          heading: "Disease, treatment and prevention",
          body: "Antibiotics treat bacterial infections by targeting bacterial structures such as cell walls or ribosomes; they do not affect viruses. Misuse selects for resistant bacteria. Antiviral medicines target specific viral processes. Clean water, sanitation, handwashing, vaccination and mosquito nets reduce transmission. In Rwanda, vaccination campaigns and community health workers have strengthened prevention of diseases such as malaria and measles.",
        },
      ],
      vocabulary: [
        { term: "Pathogen", meaning: "A microorganism that causes disease." },
        { term: "Antigen", meaning: "A molecule on a pathogen that is recognised by the immune system and triggers antibody production." },
        { term: "Antibody", meaning: "A protein produced by lymphocytes that binds specifically to an antigen." },
        { term: "Aseptic technique", meaning: "Steps taken to prevent contamination by unwanted microorganisms." },
        { term: "Vaccine", meaning: "A preparation of antigens that stimulates immunity without causing serious disease." },
        { term: "Antibiotic resistance", meaning: "The ability of bacteria to survive and grow in the presence of antibiotics that would normally kill them." },
      ],
      workedExamples: [
        {
          title: "Why antibiotics do not cure influenza",
          problem:
            "A patient with a viral infection asks for antibiotics. Explain why antibiotics will not help and what advice is appropriate.",
          steps: [
            "Influenza is caused by a virus, which is non-cellular and reproduces inside host cells.",
            "Antibiotics target bacterial structures such as peptidoglycan cell walls or bacterial ribosomes.",
            "Viruses lack these targets, so antibiotics cannot kill them; misuse increases resistance risk.",
            "Rest, fluids and appropriate antiviral or medical advice may be needed for severe cases.",
          ],
          answer:
            "Antibiotics do not affect viruses. The patient should follow medical advice, rest and use antibiotics only if a bacterial infection is diagnosed.",
        },
        {
          title: "Interpreting a zone of inhibition",
          problem:
            "In a virtual agar plate, antibiotic A produces a 20 mm clear zone and antibiotic B produces an 8 mm clear zone around discs. Which is more effective against the tested bacterium?",
          steps: [
            "A clear zone means bacterial growth was inhibited around the disc.",
            "A larger zone indicates greater inhibition under the same test conditions.",
            "20 mm > 8 mm, so A is more effective in this simulation.",
          ],
          answer: "Antibiotic A is more effective against this bacterium under the simulated conditions.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "Explain how a vaccine produces immunity without causing the disease.",
          hint: "Use the words antigen, lymphocyte, antibody and memory cell.",
          solution:
            "A vaccine contains antigens from a weakened or inactivated pathogen. Phagocytes present antigens to lymphocytes, which divide and produce specific antibodies and memory cells. If the real pathogen infects later, memory cells respond quickly and destroy it before illness develops.",
        },
      ],
      quiz: [
        {
          id: "bio-micro-1",
          question: "Which statement about viruses is correct?",
          options: [
            "They are cells with a nucleus",
            "They can reproduce independently outside a host",
            "They contain genetic material and replicate only inside host cells",
            "They are killed by antibiotics",
          ],
          answer: 2,
          explanation:
            "Viruses are non-cellular particles containing DNA or RNA in a protein coat. They use host-cell machinery to replicate, so antibiotics do not affect them.",
        },
        {
          id: "bio-micro-2",
          question: "What is the role of memory cells in immunity?",
          options: [
            "They digest pathogens in the stomach",
            "They give a faster, stronger response on later exposure to the same antigen",
            "They produce antibiotics",
            "They carry oxygen to tissues",
          ],
          answer: 1,
          explanation:
            "Memory lymphocytes remain after an infection or vaccination and enable a rapid, specific secondary immune response.",
        },
      ],
    },
    {
      id: "reproduction",
      title: "Reproduction and Development",
      level: "Intermediate",
      stage: "S1–S5",
      duration: "30 min",
      simulationId: "cell-division",
      summary:
        "Compare asexual and sexual reproduction, explore flowering plant reproduction, and understand human fertilisation, gestation and development.",
      objectives: [
        "Compare advantages and disadvantages of asexual and sexual reproduction.",
        "Describe the parts of a flower and the process of pollination and fertilisation.",
        "Outline the human reproductive systems, menstrual cycle and fertilisation.",
        "Describe stages of embryonic development and the role of the placenta.",
      ],
      sections: [
        {
          heading: "Asexual vs sexual reproduction",
          body: "Asexual reproduction produces offspring from one parent using mitosis, so offspring are genetically identical clones. It is fast and needs no mate, but offers little variation. Sexual reproduction combines haploid gametes from two parents through meiosis and fertilisation, producing genetically varied offspring that may adapt better to changing environments. Examples include binary fission in bacteria, budding in yeast and runners in plants.",
        },
        {
          heading: "Reproduction in flowering plants",
          body: "The flower contains male parts (anthers and filaments, together the stamen) and female parts (stigma, style and ovary, together the carpel). Pollination transfers pollen from an anther to a stigma, by wind, insects, birds or other animals. A pollen tube grows down the style so male gametes can fertilise the egg cell in an ovule, forming a seed; the ovary develops into a fruit.",
        },
        {
          heading: "Human reproduction",
          body: "The male reproductive system produces sperm in the testes and delivers them through the sperm duct and urethra. The female system produces eggs in the ovaries; the oviduct carries the egg to the uterus. During the menstrual cycle, hormones control ovulation and thickening of the uterine lining. Fertilisation normally occurs in the oviduct, and the resulting zygote divides repeatedly as it travels to the uterus.",
        },
        {
          heading: "Pregnancy and development",
          body: "The embryo implants in the uterine wall and develops into a fetus. The placenta exchanges oxygen, nutrients and waste between maternal and fetal blood without mixing the two blood supplies; the umbilical cord connects the fetus to the placenta. Amniotic fluid cushions and protects the fetus. Development involves cell division, differentiation and growth, carefully timed by genes and signals.",
        },
      ],
      vocabulary: [
        { term: "Gamete", meaning: "A haploid reproductive cell, such as sperm or egg." },
        { term: "Fertilisation", meaning: "Fusion of a male and female gamete to form a diploid zygote." },
        { term: "Pollination", meaning: "Transfer of pollen from an anther to a stigma." },
        { term: "Implantation", meaning: "Attachment of the early embryo into the lining of the uterus." },
        { term: "Placenta", meaning: "An organ that exchanges substances between maternal and fetal blood during pregnancy." },
        { term: "Differentiation", meaning: "The process by which cells become specialised for particular functions." },
      ],
      workedExamples: [
        {
          title: "Comparing reproductive strategies",
          problem:
            "A farmer wants to grow many identical banana plants with desirable fruit. Should the farmer use sexual or asexual reproduction? Explain.",
          steps: [
            "Identical offspring require copying the parent's genotype.",
            "Asexual reproduction, such as suckers or tissue culture, uses mitosis and produces clones.",
            "Sexual reproduction introduces genetic variation through meiosis and fertilisation, so offspring may differ.",
          ],
          answer:
            "Asexual reproduction (for example tissue culture or suckers) is better for producing many identical plants with the desired traits.",
        },
        {
          title: "Timeline of early development",
          problem:
            "Fertilisation occurs on day 0. The embryo implants around day 7 and the heart begins to beat around week 5. Describe what happens between day 0 and implantation.",
          steps: [
            "The zygote divides by mitosis (cleavage) to form a ball of cells.",
            "It travels along the oviduct towards the uterus.",
            "It forms a blastocyst with an inner cell mass and outer trophoblast.",
            "Around day 7 it embeds in the thickened uterine lining (implantation).",
          ],
          answer:
            "The zygote undergoes repeated mitotic divisions while travelling to the uterus, forming a blastocyst that implants in the uterine wall around day 7.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "Explain why sexual reproduction is advantageous in a changing environment even though it is slower than asexual reproduction.",
          hint: "Think about genetic variation and natural selection.",
          solution:
            "Meiosis and random fertilisation produce genetically varied offspring. If the environment changes, for example due to a new disease or drought, some offspring may carry combinations of alleles that help them survive and reproduce, so the population is more likely to adapt.",
        },
      ],
      quiz: [
        {
          id: "bio-repro-1",
          question: "Where does fertilisation normally occur in humans?",
          options: ["Ovary", "Oviduct", "Uterus", "Cervix"],
          answer: 1,
          explanation:
            "Sperm meet and fertilise the egg in the oviduct (fallopian tube) before the zygote travels to the uterus.",
        },
        {
          id: "bio-repro-2",
          question: "What is the main function of the placenta?",
          options: [
            "To produce sperm",
            "To exchange nutrients, oxygen and waste between mother and fetus",
            "To store amniotic fluid only",
            "To begin meiosis in the fetus",
          ],
          answer: 1,
          explanation:
            "The placenta allows exchange of nutrients, oxygen and waste between maternal and fetal blood without the two blood supplies mixing.",
        },
      ],
    },
    {
      id: "biotechnology",
      title: "Biotechnology, Genetic Engineering and Bioethics",
      level: "Advanced",
      stage: "S5–S6 & introductory university",
      duration: "40 min",
      simulationId: "dna",
      summary:
        "Discover how biological systems are used to make useful products and solve problems, from fermentation and tissue culture to modern gene editing, and consider the ethical questions they raise.",
      objectives: [
        "Describe traditional and modern applications of biotechnology.",
        "Explain the principles of genetic engineering, PCR and gene editing.",
        "Discuss benefits and risks of biotechnology in medicine, agriculture and industry.",
        "Evaluate bioethical issues using evidence and respect for diverse perspectives.",
      ],
      sections: [
        {
          heading: "Traditional and industrial biotechnology",
          body: "Humans have long used microorganisms in fermentation to make foods such as yogurt, injera and fermented drinks, and to produce ethanol and biogas. Industrial biotechnology uses controlled bioreactors with optimal temperature, pH, oxygen and nutrients to produce enzymes, antibiotics and vaccines. Enzymes such as pectinase and lactase are used in food processing and lactose-free milk.",
        },
        {
          heading: "Genetic engineering and molecular tools",
          body: "Genetic engineering transfers a gene from one organism to another. Restriction enzymes cut DNA at specific sequences, DNA ligase joins fragments, and vectors such as plasmids carry genes into host cells. The polymerase chain reaction (PCR) amplifies DNA using primers, DNA polymerase and thermal cycling. CRISPR-based tools can target and edit specific DNA sequences, with ongoing discussion about safety and regulation.",
          formula: "PCR cycle: denature → anneal primers → extend",
        },
        {
          heading: "Tissue culture and agriculture",
          body: "Tissue culture grows plant cells or tissues on sterile nutrient media to produce many genetically identical plantlets. It is used for disease-free planting material, conservation of endangered plants and rapid propagation of crops. Genetically modified crops may resist pests or improve nutrition, but concerns include effects on biodiversity, gene flow and access for smallholder farmers.",
        },
        {
          heading: "Bioethics and responsible innovation",
          body: "Biotechnology raises questions about safety, consent, equity, privacy and environmental impact. Responsible practice requires risk assessment, transparent evidence, regulation, informed consent and consideration of who benefits. In Rwanda and across Africa, research and innovation should be developed with local communities, respect cultural values and strengthen scientific capacity.",
        },
      ],
      vocabulary: [
        { term: "Biotechnology", meaning: "The use of living organisms or biological systems to make useful products or processes." },
        { term: "Plasmid", meaning: "A small circular DNA molecule used as a vector to carry genes into bacteria." },
        { term: "PCR", meaning: "Polymerase chain reaction: a technique that copies a target DNA sequence many times." },
        { term: "Tissue culture", meaning: "Growing cells or tissues outside the organism under sterile conditions." },
        { term: "Bioethics", meaning: "The study of ethical questions arising from biology and medicine." },
        { term: "Gene editing", meaning: "Techniques that make targeted changes to DNA sequences." },
      ],
      workedExamples: [
        {
          title: "Designing a microbial product",
          problem:
            "A company wants to produce human insulin using bacteria. Outline the main steps using genetic engineering.",
          steps: [
            "Identify the insulin gene and cut it out using restriction enzymes.",
            "Cut a bacterial plasmid with the same enzyme to create complementary sticky ends.",
            "Join the insulin gene to the plasmid using DNA ligase to form a recombinant plasmid.",
            "Transfer the plasmid into bacteria and select transformed cells.",
            "Culture the bacteria in a bioreactor so they express and secrete insulin, which is purified.",
          ],
          answer:
            "The insulin gene is cut, inserted into a plasmid vector, transferred into bacteria, and the bacteria are cultured to produce insulin.",
        },
        {
          title: "Analysing a bioethical decision",
          problem:
            "A community is offered a new genetically modified crop that resists a local pest. List two potential benefits and two concerns to evaluate.",
          steps: [
            "Benefits: reduced crop loss, less pesticide needed, possible higher income and food security.",
            "Concerns: seeds may be costly, gene flow to wild relatives, effects on non-target insects, dependence on suppliers.",
            "Fair decision-making needs local trials, transparent evidence and consultation with farmers.",
          ],
          answer:
            "Benefits include pest resistance and potentially lower pesticide use; concerns include cost, gene flow and biodiversity effects. Decisions should involve evidence and community consultation.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "Explain why sterile technique is essential in tissue culture and in fermenters using pure cultures.",
          hint: "What happens if unwanted microbes enter the culture?",
          solution:
            "Unwanted bacteria or fungi compete for nutrients, spoil the product and can kill plant tissues. Sterile media, sterilised equipment and aseptic handling keep the desired organism growing pure and healthy.",
        },
      ],
      quiz: [
        {
          id: "bio-biotech-1",
          question: "Which enzyme joins DNA fragments together during genetic engineering?",
          options: ["Restriction enzyme", "DNA ligase", "Amylase", "RNA polymerase"],
          answer: 1,
          explanation:
            "DNA ligase forms phosphodiester bonds between the sugar-phosphate backbones of DNA fragments, joining them into a continuous molecule.",
        },
        {
          id: "bio-biotech-2",
          question: "What is the main purpose of PCR?",
          options: [
            "To cut DNA into fragments",
            "To amplify a target DNA sequence using repeated thermal cycles",
            "To translate mRNA into protein",
            "To ferment milk into yogurt",
          ],
          answer: 1,
          explanation:
            "PCR copies a target DNA sequence exponentially through repeated cycles of denaturation, primer annealing and extension.",
        },
      ],
    },
    {
      id: "research",
      title: "Scientific Investigation and Biological Research",
      level: "Foundation",
      stage: "S1–S6 & advanced",
      duration: "30 min",
      summary:
        "Learn how biologists ask testable questions, design fair experiments, use microscopes and measurements safely, record reliable data and communicate evidence-based conclusions.",
      objectives: [
        "Formulate testable hypotheses and identify independent, dependent and controlled variables.",
        "Select appropriate biological measurement and microscopy techniques while following safety rules.",
        "Record and analyse data using tables, means, anomalies and simple graphs.",
        "Evaluate reliability, validity and bias, then communicate conclusions supported by evidence.",
        "Apply a structured practical-investigation rubric covering planning, safe method, data handling, analysis and evaluation.",
      ],
      sections: [
        {
          heading: "The scientific method in biology",
          body: "Scientific investigation begins with careful observation and a question that can be tested with evidence. A hypothesis is a proposed explanation that makes a prediction. In a controlled experiment, the independent variable is deliberately changed, the dependent variable is measured, and other variables are kept constant so the comparison is fair. A control group provides a baseline. Conclusions should only describe what the evidence supports, and findings are strengthened by repeating measurements and inviting peer review.",
          formula: "Fair test: change one independent variable, control the others, replicate measurements",
        },
        {
          heading: "Microscopy and measurement",
          body: "Light microscopes magnify specimens using an eyepiece lens and an objective lens. Total magnification is the product of the two magnifications. To estimate actual size, divide the measured image size by the total magnification and convert units consistently. Specimens are prepared as thin sections so light can pass through them. Work safely and responsibly in the laboratory under a teacher's supervision: keep hands and faces away from chemical containers, never taste materials, and follow local safety rules. Virtual microscopes and simulations let you practise these ideas without risk.",
          formula: "Total magnification = eyepiece magnification × objective magnification",
        },
        {
          heading: "Recording and analysing data",
          body: "Record measurements in a neat table with a clear title, column headings, units and the correct number of significant figures. Repeat measurements to reduce the effect of random error and calculate a mean. If one result is very different from the others, check for a recording or procedural mistake before deciding whether it is an anomaly. Graphs should have a title, labelled axes with units and an appropriate scale. A line of best fit can reveal a trend, but correlation does not by itself prove a causal relationship.",
          formula: "Mean = sum of values ÷ number of measurements",
        },
        {
          heading: "Evaluating evidence and communicating findings",
          body: "Reliability describes how consistent repeated measurements are; validity describes whether the experiment actually measures what it claims to measure. Accuracy is closeness to the true value, while precision is how closely repeated values agree. Scientists evaluate sample size, bias, control of variables and uncertainty before trusting a conclusion. A scientific report includes the aim, hypothesis, method, results, analysis, conclusion and evaluation. Responsible research also considers ethics, safety, consent and who benefits from the knowledge produced.",
        },
        {
          heading: "Practical investigation skills and assessment rubric",
          body: "A strong practical investigation can be assessed against six linked criteria: (1) question and hypothesis are clear and testable; (2) variables, controls, sample choice and repeats are justified; (3) the method and equipment are appropriate and safety risks are considered with teacher guidance; (4) observations and measurements are recorded in labelled tables with units and suitable precision; (5) calculations, graphs and patterns are analysed using evidence and uncertainty; and (6) conclusions answer the question while evaluation identifies limitations and realistic improvements. A report should allow another learner to understand what was done and how the evidence supports the conclusion. The rubric assesses the quality of scientific reasoning, not whether the result matches a predicted outcome.",
        },
      ],
      vocabulary: [
        { term: "Hypothesis", meaning: "A testable proposed explanation that leads to a prediction." },
        { term: "Independent variable", meaning: "The variable that the investigator deliberately changes." },
        { term: "Dependent variable", meaning: "The variable that is measured in response to the independent variable." },
        { term: "Control variable", meaning: "A variable kept constant so that it does not affect the comparison." },
        { term: "Reliability", meaning: "How consistent a measurement is when the procedure is repeated." },
        { term: "Validity", meaning: "Whether an experiment or measurement truly tests what it is intended to test." },
        { term: "Magnification", meaning: "How many times larger an image appears compared with the actual object." },
        { term: "Anomaly", meaning: "A result that differs noticeably from the pattern of other measurements and needs investigation." },
        { term: "Systematic error", meaning: "A consistent bias that shifts measurements in the same direction." },
      ],
      workedExamples: [
        {
          title: "Calculating actual size from a micrograph",
          problem:
            "A cell appears 2 000 µm long in an image taken with a ×10 eyepiece and a ×40 objective. Calculate the total magnification and estimate the actual length of the cell.",
          steps: [
            "Total magnification = eyepiece magnification × objective magnification.",
            "×10 × ×40 = ×400.",
            "Actual size = image size ÷ total magnification = 2 000 µm ÷ 400.",
            "2 000 ÷ 400 = 5 µm.",
          ],
          answer: "The total magnification is ×400, so the actual cell length is approximately 5 µm.",
        },
        {
          title: "Designing a fair test",
          problem:
            "A student wants to investigate how light intensity affects the rate of photosynthesis in pondweed. Identify the variables and explain how the experiment should be made reliable.",
          steps: [
            "Independent variable: light intensity (for example, distance from the lamp).",
            "Dependent variable: rate of photosynthesis, measured by counting oxygen bubbles per minute.",
            "Control variables: temperature, carbon dioxide concentration, pondweed species and size, and time allowed to adjust.",
            "Repeat each light intensity at least three times and calculate a mean to improve reliability; keep distance measured consistently because light intensity changes with distance.",
          ],
          answer:
            "Change light intensity, measure oxygen bubbles per minute, keep temperature, CO₂ and plant material constant, and repeat trials before averaging.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A learner measures the volume of gas produced by yeast at 20 °C, 30 °C and 40 °C. They test 50 g of yeast at 20 °C but 20 g at 30 °C and 40 °C. Explain how this affects the validity of the investigation and how to improve it.",
          hint: "Which variable was accidentally changed along with temperature?",
          solution:
            "The mass of yeast is a confounding variable: differences in gas volume could be due to different amounts of yeast rather than temperature. The test is not a fair comparison, so validity is reduced. Use the same mass of yeast, same substrate concentration and equal time at each temperature, and repeat each trial.",
        },
      ],
      quiz: [
        {
          id: "bio-research-1",
          question:
            "In an experiment testing how light intensity affects the rate of photosynthesis, what is the independent variable?",
          options: [
            "Light intensity",
            "Rate of oxygen production",
            "Temperature of the water",
            "Number of leaves used",
          ],
          answer: 0,
          explanation:
            "The independent variable is the factor the investigator deliberately changes—here, light intensity. Oxygen production is the dependent variable and temperature is a controlled variable.",
        },
        {
          id: "bio-research-3",
          question: "Which feature makes a practical report most useful to another learner?",
          options: ["A conclusion without recorded data", "A method, labelled results, analysis and evaluation that can be followed", "Changing results to match a prediction", "Removing all unexpected measurements"],
          answer: 1,
          explanation: "A clear method and traceable data, analysis and evaluation allow others to understand and assess the investigation."
        },
        {
          id: "bio-research-2",
          question:
            "A specimen is viewed with a ×10 eyepiece and a ×10 objective lens. What is the total magnification?",
          options: ["×20", "×100", "×10", "×1 000"],
          answer: 1,
          explanation:
            "Total magnification is the eyepiece magnification multiplied by the objective magnification: 10 × 10 = ×100.",
        },
      ],
    },
    {
      id: "classification-biodiversity",
      simulationId: "classification-key",
      title: "Classification, Biodiversity and Identification",
      level: "Foundation",
      stage: "S1–S3 (REB 2026)",
      duration: "40 min",
      summary: "Classify living organisms using shared characteristics, interpret taxonomic ranks and identification keys, and explain the value of biodiversity and conservation.",
      objectives: [
        "Explain why biologists classify organisms and how classification systems support communication.",
        "Distinguish the major taxonomic ranks and use binomial naming conventions.",
        "Compare broad characteristics of prokaryotes, protists, fungi, plants and animals.",
        "Use a simple dichotomous key to identify an unfamiliar organism from observable features.",
        "Explain biodiversity at genetic, species and ecosystem levels.",
        "Identify threats to biodiversity and compare conservation approaches."
      ],
      sections: [
        { heading: "Why classify living organisms?", body: "Classification organises the diversity of life into groups based on shared characteristics and evolutionary relationships. A useful system helps scientists identify organisms, communicate consistently and investigate patterns of relatedness. Classification systems can change when new evidence from cell biology, anatomy, fossils and molecular comparisons becomes available." },
        { heading: "Taxonomic ranks and scientific names", body: "A common hierarchy is domain, kingdom, phylum, class, order, family, genus and species. Each lower rank generally groups organisms with more shared characteristics. Binomial nomenclature gives each species a two-part scientific name: the genus begins with a capital letter and the specific epithet begins with a lowercase letter; both are conventionally italicised when typed." },
        { heading: "Broad groups of organisms", body: "Bacteria and Archaea are prokaryotes whose cells lack a membrane-bound nucleus. Eukaryotes include diverse groups such as protists, fungi, plants and animals. Fungi absorb nutrients and have cell walls containing chitin; plants generally photosynthesise and have cellulose cell walls; animals ingest food and lack cell walls. These broad characteristics are useful for introductory comparison, while modern classification is more detailed." },
        { heading: "Identification keys", body: "A dichotomous key identifies an organism through a sequence of paired, contrasting statements. At each step, choose the statement that best matches an observable feature and follow its direction. Good keys use clear, observable features and avoid assumptions based on habitat or common names. If the specimen does not fit either statement, reconsider the observation rather than forcing a choice." },
        { heading: "Biodiversity and conservation", body: "Biodiversity exists at genetic, species and ecosystem levels. It supports ecosystem processes, food systems, livelihoods and resilience. Threats include habitat loss and fragmentation, pollution, overexploitation, invasive species and climate change. Conservation can be in situ, protecting organisms in their natural habitats, or ex situ, such as seed banks and carefully managed breeding programmes. Effective decisions use evidence and consider local communities and long-term ecosystem health." }
      ],
      vocabulary: [
        { term: "Classification", meaning: "Organising organisms into groups based on shared characteristics and relationships." },
        { term: "Taxonomy", meaning: "The science of naming, describing and classifying organisms." },
        { term: "Binomial nomenclature", meaning: "A two-part scientific naming system using genus and specific epithet." },
        { term: "Dichotomous key", meaning: "An identification tool that uses successive pairs of contrasting statements." },
        { term: "Biodiversity", meaning: "Variety of life at genetic, species and ecosystem levels." },
        { term: "In situ conservation", meaning: "Protecting organisms within their natural habitats." },
        { term: "Ex situ conservation", meaning: "Conserving organisms outside their natural habitats, such as in seed banks." }
      ],
      workedExamples: [
        { title: "Reading a scientific name", problem: "A species is written as Panthera leo. Identify its genus and explain how the name should be formatted.", steps: ["The first word is the genus: Panthera.", "The second word is the specific epithet: leo.", "When typed, both words are italicised; the genus starts with a capital letter and the epithet with a lowercase letter."], answer: "Genus: Panthera; specific epithet: leo; formatted as *Panthera leo*." },
        { title: "Choosing a conservation strategy", problem: "A threatened plant survives in a small natural habitat and seeds are also stored in a seed bank. Identify the two conservation approaches.", steps: ["Protection in the natural habitat is in situ conservation.", "Storing seeds outside the habitat is ex situ conservation.", "The approaches can complement each other but do not replace habitat protection."], answer: "Natural habitat protection is in situ; seed storage is ex situ." }
      ],
      guidedPractice: [
        { prompt: "A simple key separates organisms first by whether they have a backbone, then by whether they have feathers. Explain why each step should use an observable, clearly defined feature.", hint: "Think about repeatability and whether different observers can make the same decision.", solution: "Observable, clearly defined features reduce subjective judgement and make identification repeatable. A good key uses contrasting statements that can be checked directly on the specimen." }
      ],
      quiz: [
        { id: "bio-classification-1", question: "Which taxonomic rank is immediately below genus?", options: ["Family", "Species", "Order", "Class"], answer: 1, explanation: "Species is the next rank below genus in the standard hierarchy." },
        { id: "bio-classification-2", question: "What is the main purpose of a dichotomous key?", options: ["To measure population size", "To identify organisms using paired choices", "To determine an organism's age", "To measure photosynthesis"], answer: 1, explanation: "A dichotomous key guides identification through successive pairs of contrasting statements." },
        { id: "bio-classification-3", question: "Which is an example of ex situ conservation?", options: ["Protecting a forest reserve", "Restoring a wetland", "Storing seeds in a seed bank", "Protecting a natural breeding site"], answer: 2, explanation: "A seed bank conserves plant genetic material outside its natural habitat." }
      ]
    },
  ]),
};
