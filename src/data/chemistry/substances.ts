export type SubstanceCategory =
  | "element"
  | "inorganic-gas"
  | "oxide"
  | "acid"
  | "base"
  | "salt"
  | "hydrocarbon"
  | "alcohol"
  | "carbonyl"
  | "carboxylic-acid"
  | "ester"
  | "organic"
  | "carbohydrate"
  | "amino-acid"
  | "biomolecule";

export type Substance = {
  id: string;
  name: string;
  formula: string;
  category: SubstanceCategory;
  state: "gas" | "liquid" | "solid" | "aqueous";
  description: string;
  uses: string;
  structureId?: string;
  safety?: string;
};

export const SUBSTANCE_CATEGORY_META: Record<SubstanceCategory, { label: string; color: string }> = {
  element: { label: "Element / simple substance", color: "#38bdf8" },
  "inorganic-gas": { label: "Inorganic gas", color: "#22d3ee" },
  oxide: { label: "Oxide", color: "#60a5fa" },
  acid: { label: "Acid", color: "#fb7185" },
  base: { label: "Base / alkali", color: "#a78bfa" },
  salt: { label: "Salt", color: "#34d399" },
  hydrocarbon: { label: "Hydrocarbon", color: "#fbbf24" },
  alcohol: { label: "Alcohol", color: "#f472b6" },
  carbonyl: { label: "Aldehyde / ketone", color: "#fb923c" },
  "carboxylic-acid": { label: "Carboxylic acid", color: "#f87171" },
  ester: { label: "Ester", color: "#c084fc" },
  organic: { label: "Organic compound", color: "#a3e635" },
  carbohydrate: { label: "Carbohydrate", color: "#2dd4bf" },
  "amino-acid": { label: "Amino acid", color: "#4ade80" },
  biomolecule: { label: "Biomolecule / drug", color: "#e879f9" },
};

export const SUBSTANCES: Substance[] = [
  // Simple substances and elements
  { id: "hydrogen", name: "Hydrogen", formula: "H2", category: "element", state: "gas", description: "The lightest element; diatomic molecules of two hydrogen atoms sharing a single covalent bond.", uses: "Clean fuel, ammonia manufacture, hydrogenation", structureId: "hydrogen" },
  { id: "oxygen", name: "Oxygen", formula: "O2", category: "element", state: "gas", description: "A diatomic gas making up about 21% of Earth's atmosphere; essential for aerobic respiration.", uses: "Respiration, combustion, medical oxygen", structureId: "oxygen" },
  { id: "nitrogen", name: "Nitrogen", formula: "N2", category: "element", state: "gas", description: "A diatomic gas with a very strong triple bond; about 78% of dry air.", uses: "Inert atmosphere, fertiliser manufacture", structureId: "nitrogen" },
  { id: "chlorine", name: "Chlorine", formula: "Cl2", category: "element", state: "gas", description: "A pale yellow-green halogen gas; a powerful oxidising agent and disinfectant.", uses: "Water treatment, bleach and PVC manufacture", structureId: "chlorine", safety: "Toxic gas — only handled in fume cupboards by trained staff." },
  { id: "fluorine", name: "Fluorine", formula: "F2", category: "element", state: "gas", description: "The most electronegative and most reactive halogen.", uses: "Fluoride compounds and fluoropolymers", structureId: "fluorine", safety: "Extremely reactive and hazardous; not a student-handling substance." },
  { id: "bromine", name: "Bromine", formula: "Br2", category: "element", state: "liquid", description: "A dense red-brown liquid halogen that readily evaporates into a corrosive vapour.", uses: "Flame retardants, photographic chemicals", safety: "Corrosive and toxic; teacher demonstration only." },
  { id: "iodine", name: "Iodine", formula: "I2", category: "element", state: "solid", description: "A dark grey-violet halogen solid that sublimes to a violet vapour.", uses: "Antiseptics, catalysts, iodised salt", safety: "Stains and irritates; handle with care." },
  { id: "helium", name: "Helium", formula: "He", category: "element", state: "gas", description: "A colourless noble gas with a full first electron shell and very low boiling point.", uses: "Cryogenics, balloons, leak detection" },
  { id: "neon", name: "Neon", formula: "Ne", category: "element", state: "gas", description: "A noble gas that glows orange-red in electrical discharge.", uses: "Signage and lasers" },
  { id: "argon", name: "Argon", formula: "Ar", category: "element", state: "gas", description: "The most abundant noble gas in air, chemically very unreactive.", uses: "Welding shields, incandescent lamps" },
  { id: "carbon-graphite", name: "Carbon (graphite)", formula: "C", category: "element", state: "solid", description: "A giant covalent allotrope of carbon with layers of hexagonal rings that slide over each other.", uses: "Electrodes, lubricants, pencil 'lead'" },
  { id: "sulfur", name: "Sulfur", formula: "S8", category: "element", state: "solid", description: "A yellow non-metal that exists as crown-shaped S8 rings at room temperature.", uses: "Sulfuric acid manufacture, vulcanising rubber" },

  // Inorganic gases and small molecules
  { id: "ozone", name: "Ozone", formula: "O3", category: "inorganic-gas", state: "gas", description: "A bent allotrope of oxygen that absorbs harmful ultraviolet radiation in the stratosphere.", uses: "Water disinfection, atmospheric UV shield", structureId: "ozone", safety: "Irritating and toxic at ground level." },
  { id: "ammonia", name: "Ammonia", formula: "NH3", category: "inorganic-gas", state: "gas", description: "A pungent alkaline gas with a trigonal pyramidal shape and one lone pair on nitrogen.", uses: "Fertilisers, cleaning products, nitric acid", structureId: "ammonia", safety: "Irritating gas; use dilute solutions only in school labs." },
  { id: "water", name: "Water", formula: "H2O", category: "oxide", state: "liquid", description: "A bent polar molecule with strong hydrogen bonding between molecules.", uses: "Solvent, coolant, essential for life", structureId: "water" },
  { id: "hydrogen-chloride", name: "Hydrogen chloride", formula: "HCl", category: "inorganic-gas", state: "gas", description: "A polar diatomic gas that dissolves readily in water to form hydrochloric acid.", uses: "Hydrochloric acid production, organic synthesis", structureId: "hydrogen-chloride", safety: "Corrosive and irritating gas." },
  { id: "hydrogen-fluoride", name: "Hydrogen fluoride", formula: "HF", category: "inorganic-gas", state: "gas", description: "A polar gas with strong hydrogen bonding; its aqueous solution is hydrofluoric acid.", uses: "Fluorochemicals, glass etching (industrial)", safety: "Highly corrosive; teacher-only substance." },
  { id: "hydrogen-sulfide", name: "Hydrogen sulfide", formula: "H2S", category: "inorganic-gas", state: "gas", description: "A bent gas with a rotten-egg smell, formed in anaerobic decay.", uses: "Analytical chemistry, sulfur production", structureId: "hydrogen-sulfide", safety: "Very toxic gas; never generated by students." },
  { id: "hydrogen-cyanide", name: "Hydrogen cyanide", formula: "HCN", category: "inorganic-gas", state: "gas", description: "A linear, highly toxic molecule with a carbon–nitrogen triple bond.", uses: "Industrial chemical synthesis", structureId: "hydrogen-cyanide", safety: "Extremely toxic; not for school practical work." },
  { id: "hydrogen-peroxide", name: "Hydrogen peroxide", formula: "H2O2", category: "oxide", state: "liquid", description: "A pale blue liquid oxidising agent that decomposes to water and oxygen.", uses: "Dilute antiseptic, bleaching, rocket propellant", structureId: "hydrogen-peroxide", safety: "Concentrated solutions are corrosive and strongly oxidising; use only dilute solutions." },
  { id: "carbon-monoxide", name: "Carbon monoxide", formula: "CO", category: "oxide", state: "gas", description: "A colourless, odourless toxic gas with a strong carbon–oxygen triple bond.", uses: "Industrial reducing agent, synthesis gas", structureId: "carbon-monoxide", safety: "Highly toxic; never produced in student experiments." },
  { id: "carbon-dioxide", name: "Carbon dioxide", formula: "CO2", category: "oxide", state: "gas", description: "A linear non-polar molecule produced by combustion and respiration; a greenhouse gas.", uses: "Carbonated drinks, fire extinguishers, photosynthesis", structureId: "carbon-dioxide" },
  { id: "sulfur-dioxide", name: "Sulfur dioxide", formula: "SO2", category: "oxide", state: "gas", description: "A bent polar gas released by burning sulfur-containing fuels; a cause of acid rain.", uses: "Sulfuric acid manufacture, food preservative", structureId: "sulfur-dioxide", safety: "Irritant gas; use fume cupboard for any reaction producing it." },
  { id: "sulfur-trioxide", name: "Sulfur trioxide", formula: "SO3", category: "oxide", state: "gas", description: "A planar trigonal molecule that reacts vigorously with water to form sulfuric acid.", uses: "Contact process for sulfuric acid", structureId: "sulfur-trioxide", safety: "Strongly corrosive; teacher-only." },
  { id: "nitrogen-dioxide", name: "Nitrogen dioxide", formula: "NO2", category: "oxide", state: "gas", description: "A reddish-brown bent gas and air pollutant formed in vehicle engines.", uses: "Nitric acid manufacture", structureId: "nitrogen-dioxide", safety: "Toxic and irritant; teacher demonstration only." },
  { id: "nitrous-oxide", name: "Dinitrogen monoxide (nitrous oxide)", formula: "N2O", category: "oxide", state: "gas", description: "A linear gas with a slight sweet odour, used as an anaesthetic and propellant.", uses: "Medical anaesthesia, whipped-cream propellant", structureId: "nitrous-oxide" },
  { id: "nitric-oxide", name: "Nitric oxide", formula: "NO", category: "oxide", state: "gas", description: "A colourless radical gas that oxidises rapidly in air to nitrogen dioxide.", uses: "Biological signalling, industrial synthesis", safety: "Reactive and toxic gas." },
  { id: "phosphorus-pentoxide", name: "Phosphorus pentoxide", formula: "P4O10", category: "oxide", state: "solid", description: "A white solid with a cage-like P4O10 molecule; a powerful drying agent.", uses: "Desiccant, phosphoric acid production", structureId: "phosphorus-pentoxide" },
  { id: "boron-trifluoride", name: "Boron trifluoride", formula: "BF3", category: "inorganic-gas", state: "gas", description: "A trigonal planar molecule with an electron-deficient boron atom.", uses: "Lewis acid catalyst in organic chemistry", structureId: "boron-trifluoride", safety: "Toxic and corrosive gas." },
  { id: "sulfur-hexafluoride", name: "Sulfur hexafluoride", formula: "SF6", category: "inorganic-gas", state: "gas", description: "A very dense, inert octahedral gas with six sulfur–fluorine bonds.", uses: "Electrical insulation, tracer gas", structureId: "sulfur-hexafluoride" },
  { id: "carbon-tetrachloride", name: "Tetrachloromethane", formula: "CCl4", category: "organic", state: "liquid", description: "A tetrahedral non-polar solvent once used in dry cleaning.", uses: "Historical solvent, refrigerant precursor", structureId: "carbon-tetrachloride", safety: "Harmful to the liver and ozone layer; not for school use." },
  { id: "chloroform", name: "Trichloromethane (chloroform)", formula: "CHCl3", category: "organic", state: "liquid", description: "A tetrahedral chlorinated hydrocarbon once used as an anaesthetic.", uses: "Historical solvent", structureId: "chloroform", safety: "Harmful if inhaled; teacher-only." },
  { id: "dichloromethane", name: "Dichloromethane", formula: "CH2Cl2", category: "organic", state: "liquid", description: "A volatile tetrahedral chlorinated solvent.", uses: "Industrial extraction solvent", structureId: "dichloromethane", safety: "Volatile and harmful; use in fume cupboard." },
  { id: "phosphine", name: "Phosphine", formula: "PH3", category: "inorganic-gas", state: "gas", description: "A trigonal pyramidal gas analogous to ammonia, with P–H bonds of 1.42 Å.", uses: "Semiconductor doping, fumigant", structureId: "phosphine", safety: "Highly toxic gas." },
  { id: "silicon-dioxide", name: "Silicon dioxide (silica)", formula: "SiO2", category: "oxide", state: "solid", description: "A giant covalent network solid found in quartz and sand.", uses: "Glass, ceramics, optical fibres" },
  { id: "titanium-dioxide", name: "Titanium dioxide", formula: "TiO2", category: "oxide", state: "solid", description: "A white pigment and photocatalyst with a wide band gap.", uses: "Paints, sunscreens, photocatalysis" },
  { id: "manganese-dioxide", name: "Manganese dioxide", formula: "MnO2", category: "oxide", state: "solid", description: "A black solid and catalyst for the decomposition of hydrogen peroxide.", uses: "Catalyst, dry cell batteries" },
  { id: "sodium-peroxide", name: "Sodium peroxide", formula: "Na2O2", category: "oxide", state: "solid", description: "A pale yellow peroxide that reacts with water and carbon dioxide releasing oxygen.", uses: "Oxygen generation in submarines", safety: "Strong oxidiser and corrosive." },

  // Hydrocarbons
  { id: "methane", name: "Methane", formula: "CH4", category: "hydrocarbon", state: "gas", description: "The simplest alkane: one carbon with four hydrogen atoms in a tetrahedral arrangement.", uses: "Natural gas fuel, hydrogen production", structureId: "methane" },
  { id: "ethane", name: "Ethane", formula: "C2H6", category: "hydrocarbon", state: "gas", description: "A two-carbon alkane with a single C–C bond and staggered conformation.", uses: "Fuel, ethene manufacture", structureId: "ethane" },
  { id: "propane", name: "Propane", formula: "C3H8", category: "hydrocarbon", state: "gas", description: "A three-carbon alkane used as liquefied petroleum gas (LPG).", uses: "Heating, cooking, fuel", structureId: "propane" },
  { id: "butane", name: "Butane", formula: "C4H10", category: "hydrocarbon", state: "gas", description: "A four-carbon alkane with structural isomers; straight-chain n-butane is shown.", uses: "Lighter fuel, LPG blending", structureId: "butane" },
  { id: "ethene", name: "Ethene", formula: "C2H4", category: "hydrocarbon", state: "gas", description: "The simplest alkene, with a planar C=C double bond.", uses: "Poly(ethene) manufacture, fruit ripening", structureId: "ethene" },
  { id: "ethyne", name: "Ethyne (acetylene)", formula: "C2H2", category: "hydrocarbon", state: "gas", description: "The simplest alkyne, a linear molecule with a C≡C triple bond.", uses: "Oxy-acetylene welding", structureId: "ethyne", safety: "Extremely flammable; teacher demonstration only." },
  { id: "benzene", name: "Benzene", formula: "C6H6", category: "hydrocarbon", state: "liquid", description: "A planar aromatic ring with delocalised π electrons and equal C–C bond lengths.", uses: "Precursor to plastics, resins and drugs", structureId: "benzene", safety: "Carcinogenic; teacher-only substance." },
  { id: "toluene", name: "Toluene (methylbenzene)", formula: "C7H8", category: "hydrocarbon", state: "liquid", description: "A benzene ring with one methyl group; a common organic solvent.", uses: "Solvent, TNT precursor", structureId: "toluene", safety: "Harmful if inhaled; use in fume cupboard." },
  { id: "styrene", name: "Styrene", formula: "C8H8", category: "hydrocarbon", state: "liquid", description: "An aromatic alkene used to make polystyrene.", uses: "Polystyrene plastics", safety: "Irritant and flammable." },
  { id: "naphthalene", name: "Naphthalene", formula: "C10H8", category: "hydrocarbon", state: "solid", description: "A fused bicyclic aromatic solid with a characteristic mothball odour.", uses: "Moth repellent, dye synthesis" },

  // Alcohols, ethers, carbonyls, esters
  { id: "methanol", name: "Methanol", formula: "CH3OH", category: "alcohol", state: "liquid", description: "The simplest alcohol, with a polar O–H group and a bent C–O–H angle.", uses: "Solvent, feedstock, fuel", structureId: "methanol", safety: "Toxic if swallowed; not for consumption." },
  { id: "ethanol", name: "Ethanol", formula: "C2H5OH", category: "alcohol", state: "liquid", description: "A two-carbon primary alcohol produced by fermentation of sugars.", uses: "Disinfectant, solvent, biofuel", structureId: "ethanol" },
  { id: "propan-1-ol", name: "Propan-1-ol", formula: "C3H7OH", category: "alcohol", state: "liquid", description: "A three-carbon primary alcohol used as a solvent.", uses: "Solvent, antiseptic", structureId: "propan-1-ol" },
  { id: "propan-2-ol", name: "Propan-2-ol (isopropanol)", formula: "CH3CHOHCH3", category: "alcohol", state: "liquid", description: "A secondary alcohol widely used as rubbing alcohol.", uses: "Disinfectant, solvent", structureId: "propan-2-ol" },
  { id: "butan-1-ol", name: "Butan-1-ol", formula: "C4H9OH", category: "alcohol", state: "liquid", description: "A four-carbon primary alcohol with a characteristic odour.", uses: "Solvent, plasticiser" },
  { id: "glycerol", name: "Glycerol (propane-1,2,3-triol)", formula: "C3H8O3", category: "alcohol", state: "liquid", description: "A triol with three hydroxyl groups; very viscous and hygroscopic.", uses: "Moisturisers, sweeteners, nitroglycerin" },
  { id: "ethylene-glycol", name: "Ethane-1,2-diol", formula: "C2H6O2", category: "alcohol", state: "liquid", description: "A diol used as antifreeze and in polyester manufacture.", uses: "Antifreeze, PET plastic", safety: "Toxic if swallowed." },
  { id: "phenol", name: "Phenol", formula: "C6H5OH", category: "alcohol", state: "solid", description: "A hydroxyl group attached directly to a benzene ring; weakly acidic.", uses: "Resins, antiseptics", structureId: "phenol", safety: "Corrosive and toxic; teacher-only." },
  { id: "formaldehyde", name: "Methanal (formaldehyde)", formula: "CH2O", category: "carbonyl", state: "gas", description: "The simplest aldehyde: a planar trigonal molecule with a C=O double bond.", uses: "Resin manufacture, tissue preservation", structureId: "formaldehyde", safety: "Carcinogenic gas; use fume cupboard." },
  { id: "acetaldehyde", name: "Ethanal (acetaldehyde)", formula: "CH3CHO", category: "carbonyl", state: "liquid", description: "A volatile aldehyde formed when ethanol is oxidised.", uses: "Chemical synthesis", structureId: "acetaldehyde", safety: "Irritant and flammable." },
  { id: "acetone", name: "Propanone (acetone)", formula: "CH3COCH3", category: "carbonyl", state: "liquid", description: "The simplest ketone, a polar aprotic solvent with a carbonyl group.", uses: "Nail polish remover, solvent", structureId: "acetone" },
  { id: "ethyl-acetate", name: "Ethyl ethanoate", formula: "CH3COOC2H5", category: "ester", state: "liquid", description: "An ester with a sweet fruity smell formed from ethanol and ethanoic acid.", uses: "Solvent, flavourings" },
  { id: "methyl-salicylate", name: "Methyl salicylate", formula: "C8H8O3", category: "ester", state: "liquid", description: "An ester responsible for the wintergreen aroma, used in topical rubs.", uses: "Fragrance, topical analgesic" },

  // Carboxylic acids
  { id: "formic-acid", name: "Methanoic acid (formic acid)", formula: "HCOOH", category: "carboxylic-acid", state: "liquid", description: "The simplest carboxylic acid; a weak acid found in ant stings.", uses: "Leather tanning, preservative", structureId: "formic-acid", safety: "Corrosive; dilute solutions only." },
  { id: "acetic-acid", name: "Ethanoic acid (acetic acid)", formula: "CH3COOH", category: "carboxylic-acid", state: "liquid", description: "The acid in vinegar; a weak carboxylic acid with Ka ≈ 1.8 × 10⁻⁵.", uses: "Vinegar, acetate plastics", structureId: "acetic-acid" },
  { id: "propanoic-acid", name: "Propanoic acid", formula: "C2H5COOH", category: "carboxylic-acid", state: "liquid", description: "A three-carbon carboxylic acid with a sharp, rancid odour.", uses: "Preservative, herbicide synthesis" },
  { id: "butanoic-acid", name: "Butanoic acid", formula: "C3H7COOH", category: "carboxylic-acid", state: "liquid", description: "A four-carbon carboxylic acid responsible for the smell of rancid butter.", uses: "Flavourings, plasticisers" },
  { id: "oxalic-acid", name: "Oxalic acid", formula: "C2H2O4", category: "carboxylic-acid", state: "solid", description: "A dicarboxylic acid found in rhubarb and spinach.", uses: "Rust removal, standard in titrations", safety: "Harmful if swallowed." },
  { id: "lactic-acid", name: "Lactic acid", formula: "C3H6O3", category: "carboxylic-acid", state: "liquid", description: "A hydroxy carboxylic acid produced by anaerobic respiration in muscles.", uses: "Food preservative, skincare" },
  { id: "citric-acid", name: "Citric acid", formula: "C6H8O7", category: "carboxylic-acid", state: "solid", description: "A tricarboxylic acid found in citrus fruits and a key intermediate of respiration.", uses: "Food acidulant, cleaning", structureId: "citric-acid" },
  { id: "benzoic-acid", name: "Benzoic acid", formula: "C6H5COOH", category: "carboxylic-acid", state: "solid", description: "An aromatic carboxylic acid used as a food preservative.", uses: "Preservative, sodium benzoate production" },
  { id: "salicylic-acid", name: "Salicylic acid", formula: "C7H6O3", category: "carboxylic-acid", state: "solid", description: "A hydroxybenzoic acid used to make aspirin.", uses: "Acne treatments, aspirin synthesis" },
  { id: "aspirin", name: "Acetylsalicylic acid (aspirin)", formula: "C9H8O4", category: "biomolecule", state: "solid", description: "An ester of salicylic acid used as a pain reliever and anti-inflammatory drug.", uses: "Medicine", safety: "Take only as directed by a healthcare professional." },
  { id: "ascorbic-acid", name: "Ascorbic acid (vitamin C)", formula: "C6H8O6", category: "biomolecule", state: "solid", description: "A water-soluble antioxidant vitamin found in fruit and vegetables.", uses: "Nutrition, antioxidant" },
  { id: "boric-acid", name: "Boric acid", formula: "H3BO3", category: "acid", state: "solid", description: "A very weak monobasic Lewis acid used as an antiseptic and buffer.", uses: "Buffer solutions, eyewash", safety: "Harmful if swallowed; keep away from infants." },
  { id: "perchloric-acid", name: "Perchloric acid", formula: "HClO4", category: "acid", state: "aqueous", description: "A very strong acid; concentrated solutions are powerful oxidisers.", uses: "Analytical chemistry (specialist)", safety: "Dangerously corrosive and oxidising; teacher-only." },

  // Inorganic acids
  { id: "hydrochloric-acid", name: "Hydrochloric acid", formula: "HCl", category: "acid", state: "aqueous", description: "A strong monoprotic acid; fully ionised in dilute aqueous solution. The linked 3D model shows hydrogen chloride (HCl) before dissolving in water.", uses: "Laboratory reagent, stomach acid, cleaning", structureId: "hydrogen-chloride", safety: "Corrosive; use dilute solutions with goggles." },
  { id: "hydrobromic-acid", name: "Hydrobromic acid", formula: "HBr", category: "acid", state: "aqueous", description: "A strong monoprotic acid formed when hydrogen bromide dissolves in water.", uses: "Specialist synthesis", safety: "Corrosive." },
  { id: "hydroiodic-acid", name: "Hydroiodic acid", formula: "HI", category: "acid", state: "aqueous", description: "A strong acid and reducing agent.", uses: "Specialist synthesis", safety: "Corrosive." },
  { id: "sulfuric-acid", name: "Sulfuric acid", formula: "H2SO4", category: "acid", state: "liquid", description: "A strong diprotic acid and major industrial chemical.", uses: "Fertilisers, batteries, car batteries", structureId: "sulfuric-acid", safety: "Highly corrosive; dilute by adding acid to water, teacher demonstration." },
  { id: "sulfurous-acid", name: "Sulfurous acid", formula: "H2SO3", category: "acid", state: "aqueous", description: "A weak diprotic acid formed when sulfur dioxide dissolves in water.", uses: "Bleaching, preservative (as sulfites)" , structureId: "sulfurous-acid" },
  { id: "nitric-acid", name: "Nitric acid", formula: "HNO3", category: "acid", state: "aqueous", description: "A strong monoprotic acid and oxidising agent.", uses: "Fertilisers, explosives, etching", structureId: "nitric-acid", safety: "Corrosive and oxidising; use dilute solutions carefully." },
  { id: "nitrous-acid", name: "Nitrous acid", formula: "HNO2", category: "acid", state: "aqueous", description: "A weak acid that decomposes to nitric oxide and nitrogen dioxide.", uses: "Diazonium chemistry (specialist)" , structureId: "nitrous-acid" },
  { id: "phosphoric-acid", name: "Phosphoric acid", formula: "H3PO4", category: "acid", state: "aqueous", description: "A triprotic weak acid used in colas and fertilisers.", uses: "Fertilisers, food acidulant, rust remover", structureId: "phosphoric-acid" },
  { id: "carbonic-acid", name: "Carbonic acid", formula: "H2CO3", category: "acid", state: "aqueous", description: "A weak diprotic acid formed when carbon dioxide dissolves in water.", uses: "Carbonated drinks, blood buffering" , structureId: "carbonic-acid" },

  // Bases and basic oxides
  { id: "sodium-hydroxide", name: "Sodium hydroxide", formula: "NaOH", category: "base", state: "solid", description: "A strong alkali that fully dissociates in water; also called caustic soda.", uses: "Soap making, drain cleaner, lab reagent", safety: "Corrosive; avoid skin and eye contact." },
  { id: "potassium-hydroxide", name: "Potassium hydroxide", formula: "KOH", category: "base", state: "solid", description: "A strong alkali used in alkaline cells and soap manufacture.", uses: "Soaps, alkaline batteries", safety: "Corrosive." },
  { id: "lithium-hydroxide", name: "Lithium hydroxide", formula: "LiOH", category: "base", state: "solid", description: "A strong base used to absorb carbon dioxide in closed environments.", uses: "CO2 scrubbing, batteries", safety: "Corrosive." },
  { id: "calcium-hydroxide", name: "Calcium hydroxide", formula: "Ca(OH)2", category: "base", state: "solid", description: "A sparingly soluble strong base; its saturated solution is limewater.", uses: "Neutralising acidic soils, testing CO2", safety: "Irritant; limewater is used diluted." },
  { id: "magnesium-hydroxide", name: "Magnesium hydroxide", formula: "Mg(OH)2", category: "base", state: "solid", description: "A sparingly soluble base used as an antacid and water treatment agent.", uses: "Antacid, water treatment" },
  { id: "aluminium-hydroxide", name: "Aluminium hydroxide", formula: "Al(OH)3", category: "base", state: "solid", description: "An amphoteric hydroxide that dissolves in both acids and strong alkalis.", uses: "Antacid, flame retardant" },
  { id: "barium-hydroxide", name: "Barium hydroxide", formula: "Ba(OH)2", category: "base", state: "solid", description: "A strong base used in titrations and tests for carbon dioxide.", uses: "Analytical chemistry", safety: "Toxic and corrosive; teacher-only." },
  { id: "aqueous-ammonia", name: "Aqueous ammonia", formula: "NH3·H2O", category: "base", state: "aqueous", description: "A weak base formed when ammonia dissolves in water.", uses: "Cleaning, fertilisers, buffer solutions", safety: "Irritant; work in a ventilated area." },
  { id: "sodium-oxide", name: "Sodium oxide", formula: "Na2O", category: "oxide", state: "solid", description: "A basic oxide that reacts with water to form sodium hydroxide.", uses: "Glass and ceramic manufacture" },
  { id: "calcium-oxide", name: "Calcium oxide (quicklime)", formula: "CaO", category: "oxide", state: "solid", description: "A basic oxide that reacts exothermically with water to form calcium hydroxide.", uses: "Mortar, steelmaking, soil treatment", safety: "Reacts exothermically with water; corrosive." },
  { id: "magnesium-oxide", name: "Magnesium oxide", formula: "MgO", category: "oxide", state: "solid", description: "A basic oxide with a high melting point and giant ionic lattice.", uses: "Refractory linings, antacid" },
  { id: "aluminium-oxide", name: "Aluminium oxide", formula: "Al2O3", category: "oxide", state: "solid", description: "An amphoteric oxide forming a protective layer on aluminium.", uses: "Abrasives, sapphire, electrolysis feedstock" },
  { id: "zinc-oxide", name: "Zinc oxide", formula: "ZnO", category: "oxide", state: "solid", description: "An amphoteric white oxide used in sunscreens and ointments.", uses: "Sunscreen, ointments, vulcanisation" },
  { id: "copper-oxide", name: "Copper(II) oxide", formula: "CuO", category: "oxide", state: "solid", description: "A black basic oxide formed when copper is heated in air.", uses: "Catalyst, pigments" },
  { id: "copper-i-oxide", name: "Copper(I) oxide", formula: "Cu2O", category: "oxide", state: "solid", description: "A red-brown oxide used in antifouling paints and pigments.", uses: "Pigments, photovoltaics" },
  { id: "iron-ii-oxide", name: "Iron(II) oxide", formula: "FeO", category: "oxide", state: "solid", description: "A black basic oxide; non-stoichiometric in practice.", uses: "Ceramics, catalysts" },
  { id: "iron-iii-oxide", name: "Iron(III) oxide", formula: "Fe2O3", category: "oxide", state: "solid", description: "The red-brown compound responsible for rust and haematite ore.", uses: "Pigments, iron extraction" },

  // Salts
  { id: "sodium-chloride", name: "Sodium chloride", formula: "NaCl", category: "salt", state: "solid", description: "An ionic solid with a face-centred cubic lattice of Na⁺ and Cl⁻ ions.", uses: "Food seasoning, chlor-alkali industry" },
  { id: "potassium-chloride", name: "Potassium chloride", formula: "KCl", category: "salt", state: "solid", description: "An ionic salt used as a fertiliser and in salt substitutes.", uses: "Fertiliser, medicine" },
  { id: "calcium-chloride", name: "Calcium chloride", formula: "CaCl2", category: "salt", state: "solid", description: "A hygroscopic ionic salt that dissolves exothermically in water.", uses: "De-icing, desiccants" },
  { id: "magnesium-chloride", name: "Magnesium chloride", formula: "MgCl2", category: "salt", state: "solid", description: "An ionic salt found in seawater and used to produce magnesium.", uses: "Magnesium production, de-icing" },
  { id: "aluminium-chloride", name: "Aluminium chloride", formula: "AlCl3", category: "salt", state: "solid", description: "A covalent character chloride that sublimes as Al2Cl6 dimers.", uses: "Friedel–Crafts catalyst", safety: "Reacts vigorously with water; teacher-only." },
  { id: "ammonium-chloride", name: "Ammonium chloride", formula: "NH4Cl", category: "salt", state: "solid", description: "An ionic salt containing ammonium and chloride ions; sublimes on heating.", uses: "Dry cells, fluxes, medicine" },
  { id: "iron-ii-chloride", name: "Iron(II) chloride", formula: "FeCl2", category: "salt", state: "solid", description: "A pale green salt formed when iron dissolves in dilute hydrochloric acid.", uses: "Reducing agent, synthesis" },
  { id: "iron-iii-chloride", name: "Iron(III) chloride", formula: "FeCl3", category: "salt", state: "solid", description: "A yellow-brown salt used as an oxidising agent and in etching.", uses: "PCB etching, water treatment", safety: "Corrosive; stains skin." },
  { id: "copper-chloride", name: "Copper(II) chloride", formula: "CuCl2", category: "salt", state: "solid", description: "A blue-green salt that forms yellow-green complexes in concentrated solution.", uses: "Catalyst, pigments, flame tests" },
  { id: "zinc-chloride", name: "Zinc chloride", formula: "ZnCl2", category: "salt", state: "solid", description: "A hygroscopic salt used as a flux in soldering.", uses: "Soldering flux, wood preservative" },
  { id: "silver-chloride", name: "Silver chloride", formula: "AgCl", category: "salt", state: "solid", description: "A white precipitate that darkens in light; insoluble in dilute acid.", uses: "Photography, reference electrodes" },
  { id: "sodium-bromide", name: "Sodium bromide", formula: "NaBr", category: "salt", state: "solid", description: "An ionic bromide salt used in photography and medicines.", uses: "Photographic film, sedatives (historical)" },
  { id: "potassium-iodide", name: "Potassium iodide", formula: "KI", category: "salt", state: "solid", description: "A white ionic salt used as a source of iodide ions.", uses: "Iodised salt, starch test reagent" },
  { id: "sodium-carbonate", name: "Sodium carbonate", formula: "Na2CO3", category: "salt", state: "solid", description: "A basic salt known as washing soda; forms an alkaline solution.", uses: "Glass making, water softening, titrations" },
  { id: "sodium-bicarbonate", name: "Sodium hydrogencarbonate", formula: "NaHCO3", category: "salt", state: "solid", description: "An amphoteric hydrogencarbonate salt; baking soda.", uses: "Baking, antacid, fire extinguishers" },
  { id: "potassium-carbonate", name: "Potassium carbonate", formula: "K2CO3", category: "salt", state: "solid", description: "A highly soluble basic salt historically called potash.", uses: "Soap making, glass manufacture" },
  { id: "calcium-carbonate", name: "Calcium carbonate", formula: "CaCO3", category: "salt", state: "solid", description: "The main component of limestone, chalk and marble; decomposes on heating.", uses: "Cement, antacid, building stone" },
  { id: "copper-carbonate", name: "Copper(II) carbonate", formula: "CuCO3", category: "salt", state: "solid", description: "A green basic carbonate mineral (malachite) that decomposes on heating.", uses: "Pigments, fungicides" },
  { id: "sodium-sulfate", name: "Sodium sulfate", formula: "Na2SO4", category: "salt", state: "solid", description: "A soluble ionic salt used in detergents and glass making.", uses: "Detergents, paper making" },
  { id: "sodium-sulfate-decahydrate", name: "Sodium sulfate decahydrate", formula: "Na2SO4·10H2O", category: "salt", state: "solid", description: "Glauber's salt: a hydrated ionic solid that effloresces in dry air.", uses: "Thermal storage, dyes" },
  { id: "potassium-sulfate", name: "Potassium sulfate", formula: "K2SO4", category: "salt", state: "solid", description: "A soluble potassium salt used as a fertiliser.", uses: "Fertiliser" },
  { id: "magnesium-sulfate", name: "Magnesium sulfate", formula: "MgSO4", category: "salt", state: "solid", description: "A soluble salt that forms a heptahydrate known as Epsom salt.", uses: "Medicine, bath salts" },
  { id: "magnesium-sulfate-heptahydrate", name: "Magnesium sulfate heptahydrate", formula: "MgSO4·7H2O", category: "salt", state: "solid", description: "Epsom salt: colourless crystals containing seven waters of crystallisation.", uses: "Medicine, agriculture" },
  { id: "calcium-sulfate", name: "Calcium sulfate", formula: "CaSO4", category: "salt", state: "solid", description: "A sparingly soluble salt forming gypsum dihydrate.", uses: "Plaster, cement" },
  { id: "calcium-sulfate-dihydrate", name: "Calcium sulfate dihydrate (gypsum)", formula: "CaSO4·2H2O", category: "salt", state: "solid", description: "Gypsum: the dihydrate of calcium sulfate used to make plaster of Paris.", uses: "Plasterboard, cement, fertiliser" },
  { id: "copper-sulfate", name: "Copper(II) sulfate", formula: "CuSO4", category: "salt", state: "solid", description: "A white anhydrous salt that turns blue when it absorbs water.", uses: "Test for water, fungicides" },
  { id: "copper-sulfate-pentahydrate", name: "Copper(II) sulfate pentahydrate", formula: "CuSO4·5H2O", category: "salt", state: "solid", description: "Blue vitriol: blue crystals used in crystal-growing and qualitative analysis.", uses: "Electroplating, fungicide, crystals", safety: "Harmful if swallowed; avoid skin contact." },
  { id: "iron-ii-sulfate", name: "Iron(II) sulfate", formula: "FeSO4", category: "salt", state: "solid", description: "A pale green salt; the heptahydrate is green vitriol.", uses: "Iron supplements, ink, reducing agent" },
  { id: "iron-iii-sulfate", name: "Iron(III) sulfate", formula: "Fe2(SO4)3", category: "salt", state: "solid", description: "A yellow salt that hydrolyses to acidic solutions.", uses: "Water treatment, pigments" },
  { id: "aluminium-sulfate", name: "Aluminium sulfate", formula: "Al2(SO4)3", category: "salt", state: "solid", description: "A soluble salt used as a flocculant in water treatment.", uses: "Water purification, paper sizing" },
  { id: "zinc-sulfate", name: "Zinc sulfate", formula: "ZnSO4", category: "salt", state: "solid", description: "A colourless salt used in electroplating and medicine.", uses: "Electroplating, supplements" },
  { id: "barium-sulfate", name: "Barium sulfate", formula: "BaSO4", category: "salt", state: "solid", description: "A very insoluble white solid used as a radiological contrast agent.", uses: "Medical imaging, paints" },
  { id: "sodium-nitrate", name: "Sodium nitrate", formula: "NaNO3", category: "salt", state: "solid", description: "A soluble nitrate salt used as a fertiliser and food preservative.", uses: "Fertiliser, food preservation" },
  { id: "potassium-nitrate", name: "Potassium nitrate", formula: "KNO3", category: "salt", state: "solid", description: "Saltpetre: a soluble nitrate used in fertilisers and fireworks.", uses: "Fertiliser, gunpowder (historical)", safety: "Oxidiser; keep away from fuels." },
  { id: "silver-nitrate", name: "Silver nitrate", formula: "AgNO3", category: "salt", state: "solid", description: "A soluble silver salt used in halide tests and photography.", uses: "Halide testing, antiseptic", safety: "Corrosive and stains skin." },
  { id: "ammonium-nitrate", name: "Ammonium nitrate", formula: "NH4NO3", category: "salt", state: "solid", description: "A soluble ammonium salt used as a high-nitrogen fertiliser.", uses: "Fertiliser", safety: "Strong oxidiser; not for student experiments." },
  { id: "sodium-nitrite", name: "Sodium nitrite", formula: "NaNO2", category: "salt", state: "solid", description: "A white crystalline salt used as a food preservative.", uses: "Cured meats, dye synthesis", safety: "Harmful if swallowed." },
  { id: "sodium-sulfide", name: "Sodium sulfide", formula: "Na2S", category: "salt", state: "solid", description: "A strongly alkaline sulfide salt that releases hydrogen sulfide with acids.", uses: "Leather processing, analytical chemistry", safety: "Releases toxic H2S with acids; teacher-only." },
  { id: "potassium-permanganate", name: "Potassium manganate(VII)", formula: "KMnO4", category: "salt", state: "solid", description: "A deep purple oxidising salt used as a volumetric standard.", uses: "Redox titrations, disinfectant", safety: "Strong oxidiser; stains; teacher-prepared dilute solutions." },
  { id: "sodium-thiosulfate", name: "Sodium thiosulfate", formula: "Na2S2O3", category: "salt", state: "solid", description: "A reducing salt used in iodine titrations and clock reactions.", uses: "Iodometry, photographic fixing" },
  { id: "sodium-hypochlorite", name: "Sodium hypochlorite", formula: "NaClO", category: "salt", state: "aqueous", description: "The active oxidising compound in household bleach.", uses: "Disinfection, bleaching", safety: "Dilute solutions only; never mix with acids or ammonia." },
  { id: "calcium-phosphate", name: "Calcium phosphate", formula: "Ca3(PO4)2", category: "salt", state: "solid", description: "A major mineral component of bones and teeth.", uses: "Fertilisers, calcium supplements" },
  { id: "hydroxyapatite", name: "Hydroxyapatite", formula: "Ca5(PO4)3(OH)", category: "salt", state: "solid", description: "The calcium phosphate mineral that forms tooth enamel and bone.", uses: "Bone grafts, enamel repair" },
  { id: "ammonium-sulfate", name: "Ammonium sulfate", formula: "(NH4)2SO4", category: "salt", state: "solid", description: "A soluble salt used as an acidic nitrogen fertiliser.", uses: "Fertiliser, protein purification" },
  { id: "sodium-ethanoate", name: "Sodium ethanoate", formula: "CH3COONa", category: "salt", state: "solid", description: "A basic salt formed from ethanoic acid and sodium hydroxide.", uses: "Buffer solutions, food additive" },
  { id: "sodium-benzoate", name: "Sodium benzoate", formula: "C6H5COONa", category: "salt", state: "solid", description: "A widely used food preservative that inhibits microbial growth in acidic foods.", uses: "Food preservative" },

  // Carbohydrates, amino acids and biomolecules
  { id: "glucose", name: "Glucose", formula: "C6H12O6", category: "carbohydrate", state: "solid", description: "A six-carbon monosaccharide and the primary fuel for cellular respiration.", uses: "Energy source, metabolism studies" },
  { id: "fructose", name: "Fructose", formula: "C6H12O6", category: "carbohydrate", state: "solid", description: "A ketohexose sugar found in fruit and honey, an isomer of glucose.", uses: "Sweetener, metabolism" },
  { id: "sucrose", name: "Sucrose", formula: "C12H22O11", category: "carbohydrate", state: "solid", description: "A disaccharide of glucose and fructose; common table sugar.", uses: "Food, fermentation" },
  { id: "lactose", name: "Lactose", formula: "C12H22O11", category: "carbohydrate", state: "solid", description: "A disaccharide of glucose and galactose found in milk.", uses: "Dairy, microbiology" },
  { id: "maltose", name: "Maltose", formula: "C12H22O11", category: "carbohydrate", state: "solid", description: "A disaccharide of two glucose units formed during starch digestion.", uses: "Food, brewing" },
  { id: "glycine", name: "Glycine", formula: "C2H5NO2", category: "amino-acid", state: "solid", description: "The simplest amino acid, with a hydrogen atom as its side chain.", uses: "Protein building block, buffers" },
  { id: "alanine", name: "Alanine", formula: "C3H7NO2", category: "amino-acid", state: "solid", description: "A non-polar amino acid with a methyl side chain.", uses: "Protein building block" },
  { id: "valine", name: "Valine", formula: "C5H11NO2", category: "amino-acid", state: "solid", description: "An essential branched-chain amino acid with a non-polar side chain.", uses: "Protein building block, nutrition" },
  { id: "leucine", name: "Leucine", formula: "C6H13NO2", category: "amino-acid", state: "solid", description: "An essential branched-chain amino acid important in protein synthesis.", uses: "Protein building block, nutrition" },
  { id: "glutamic-acid", name: "Glutamic acid", formula: "C5H9NO4", category: "amino-acid", state: "solid", description: "An acidic amino acid whose conjugate base is the neurotransmitter glutamate.", uses: "Protein building block, flavour enhancer" },
  { id: "aspartic-acid", name: "Aspartic acid", formula: "C4H7NO4", category: "amino-acid", state: "solid", description: "An acidic amino acid involved in the urea cycle and neurotransmission.", uses: "Protein building block" },
  { id: "cysteine", name: "Cysteine", formula: "C3H7NO2S", category: "amino-acid", state: "solid", description: "A sulfur-containing amino acid whose thiol groups form disulfide bridges.", uses: "Protein structure, keratin" },
  { id: "phenylalanine", name: "Phenylalanine", formula: "C9H11NO2", category: "amino-acid", state: "solid", description: "An essential aromatic amino acid with a benzyl side chain.", uses: "Protein building block, sweetener precursor" },
  { id: "proline", name: "Proline", formula: "C5H9NO2", category: "amino-acid", state: "solid", description: "A cyclic amino acid whose side chain bonds back to the amine nitrogen.", uses: "Protein building block, collagen" },
  { id: "serine", name: "Serine", formula: "C3H7NO3", category: "amino-acid", state: "solid", description: "A polar amino acid with a hydroxymethyl side chain.", uses: "Protein building block, enzyme active sites" },
  { id: "urea", name: "Urea", formula: "CH4N2O", category: "biomolecule", state: "solid", description: "The main nitrogen-containing waste product of protein metabolism in mammals.", uses: "Fertiliser, skincare, protein denaturant" },
  { id: "caffeine", name: "Caffeine", formula: "C8H10N4O2", category: "biomolecule", state: "solid", description: "A purine alkaloid stimulant found in coffee, tea and cocoa.", uses: "Stimulant, medicine" },
  { id: "paracetamol", name: "Paracetamol (acetaminophen)", formula: "C8H9NO2", category: "biomolecule", state: "solid", description: "A widely used analgesic and antipyretic drug.", uses: "Medicine", safety: "Take only as directed; overdose causes liver damage." },
  { id: "sodium-stearate", name: "Sodium stearate", formula: "C17H35COONa", category: "salt", state: "solid", description: "The sodium salt of stearic acid; a principal component of soap.", uses: "Soap, emulsifiers" },
];
