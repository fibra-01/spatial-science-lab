export type EquipmentKind =
  | "beaker"
  | "conical-flask"
  | "measuring-cylinder"
  | "burette"
  | "pipette"
  | "test-tube"
  | "volumetric-flask"
  | "evaporating-dish"
  | "funnel"
  | "gas-jar"
  | "burner"
  | "balance"
  | "thermometer"
  | "ph-meter"
  | "stand"
  | "goggles"
  | "dropper"
  | "microscope";

export type EquipmentItem = {
  id: string;
  name: string;
  kind: EquipmentKind;
  category: "Glassware" | "Measuring" | "Heating" | "Support" | "Safety" | "Analysis";
  use: string;
  precision: string;
  description: string;
  safety: string;
};

export const EQUIPMENT: EquipmentItem[] = [
  {
    id: "beaker",
    name: "Beaker",
    kind: "beaker",
    category: "Glassware",
    use: "Holding, mixing and roughly measuring liquids; heating liquids on a gauze.",
    precision: "Approximate only (scale marks ±5–10%)",
    description: "A wide cylindrical vessel with a pouring spout. Beaker graduations are approximate, so beakers are not used for accurate volume measurement.",
    safety: "Never heat a beaker directly on a Bunsen flame; use a tripod and gauze. Check for cracks before use.",
  },
  {
    id: "conical-flask",
    name: "Conical (Erlenmeyer) flask",
    kind: "conical-flask",
    category: "Glassware",
    use: "Swirling solutions during titrations and holding reaction mixtures.",
    precision: "Approximate graduations",
    description: "A conical body narrows to a neck, which reduces splashing when swirling. Commonly placed on a white tile under a burette.",
    safety: "Do not heat strongly; use a water bath or gauze for gentle warming.",
  },
  {
    id: "measuring-cylinder",
    name: "Measuring cylinder",
    kind: "measuring-cylinder",
    category: "Measuring",
    use: "Measuring volumes of liquids to moderate accuracy.",
    precision: "Typically ±0.5–1 cm³ for a 100 cm³ cylinder",
    description: "A tall graduated cylinder read at the bottom of the meniscus at eye level. Choose the smallest cylinder that holds the required volume to reduce percentage error.",
    safety: "Stable base required; never heat. Read at eye level to avoid parallax error.",
  },
  {
    id: "burette",
    name: "Burette",
    kind: "burette",
    category: "Measuring",
    use: "Delivering variable, accurately measured volumes in titrations.",
    precision: "0.05 cm³ (read to ±0.05 cm³)",
    description: "A long graduated tube with a tap (stopcock) at the bottom. Read the bottom of the meniscus at eye level and record initial and final readings.",
    safety: "Clamp securely, fill using a funnel, and remove the funnel before reading. Rinse with the solution being used.",
  },
  {
    id: "pipette",
    name: "Volumetric pipette",
    kind: "pipette",
    category: "Measuring",
    use: "Delivering a single accurate volume of solution (e.g. 25.0 cm³).",
    precision: "Typical tolerance ±0.03–0.05 cm³",
    description: "A bulb pipette calibrated to deliver one fixed volume at a stated temperature. Drain freely and touch the tip against the receiving vessel.",
    safety: "Never pipette by mouth; use a pipette filler.",
  },
  {
    id: "volumetric-flask",
    name: "Volumetric flask",
    kind: "volumetric-flask",
    category: "Measuring",
    use: "Preparing standard solutions of exactly known concentration.",
    precision: "Typical tolerance ±0.1% for Class A",
    description: "A flat-bottomed flask with a long neck and a single calibration mark. Dissolve the solute first, then make up to the mark with solvent and invert to mix.",
    safety: "Do not heat; stopper and invert carefully while holding the stopper.",
  },
  {
    id: "test-tube",
    name: "Test tube",
    kind: "test-tube",
    category: "Glassware",
    use: "Small-scale reactions, heating small volumes and qualitative tests.",
    precision: "Not a measuring vessel",
    description: "A narrow round-bottomed tube. Use a test-tube holder and heat gently while moving the tube through the flame, pointing the mouth away from people.",
    safety: "Never point a heated tube at anyone; use small volumes (no more than one-third full).",
  },
  {
    id: "evaporating-dish",
    name: "Evaporating basin",
    kind: "evaporating-dish",
    category: "Glassware",
    use: "Evaporating solvent to crystallise a dissolved solid.",
    precision: "Not a measuring vessel",
    description: "A shallow porcelain dish that spreads the solution for gentle evaporation over a water bath or tripod and gauze.",
    safety: "Do not evaporate to dryness if the solid may spit; stop when crystals begin to form and let the rest dry.",
  },
  {
    id: "funnel",
    name: "Filter funnel",
    kind: "funnel",
    category: "Glassware",
    use: "Filtering mixtures with filter paper, or transferring liquids into narrow-necked vessels.",
    precision: "Not a measuring vessel",
    description: "A conical funnel. When filtering, the filter paper stem stays against the glass and the funnel tip touches the receiving beaker wall to prevent splashing.",
    safety: "Use a stand or clamp for hot filtrates.",
  },
  {
    id: "gas-jar",
    name: "Gas jar",
    kind: "gas-jar",
    category: "Glassware",
    use: "Collecting and storing gases by upward or downward displacement of air, or over water.",
    precision: "Not a measuring vessel",
    description: "A wide glass jar with a ground-glass cover. The method of collection depends on gas density and solubility.",
    safety: "Handle toxic or flammable gases only in a fume cupboard with teacher supervision.",
  },
  {
    id: "burner",
    name: "Bunsen burner",
    kind: "burner",
    category: "Heating",
    use: "Producing a controlled flame for heating and sterilising.",
    precision: "Temperature depends on air-hole setting",
    description: "Air holes closed give a yellow safety flame; air holes open give a hotter blue non-luminous flame. Use the hottest part just above the inner cone.",
    safety: "Keep hair and clothing away, never leave lit unattended, and use a heat-proof mat.",
  },
  {
    id: "balance",
    name: "Electronic balance",
    kind: "balance",
    category: "Measuring",
    use: "Measuring mass of solids or liquids in a container.",
    precision: "Typically ±0.01 g (or ±0.001 g analytical)",
    description: "Tare (zero) the balance with an empty weighing boat on the pan, then add the solid. Record mass to the precision of the balance.",
    safety: "Keep chemicals off the pan; clean any spills immediately.",
  },
  {
    id: "thermometer",
    name: "Liquid-in-glass thermometer",
    kind: "thermometer",
    category: "Measuring",
    use: "Measuring temperature changes in reactions and physical experiments.",
    precision: "Usually ±0.5 °C or ±1 °C",
    description: "Immerse the bulb fully in the liquid without touching the vessel walls. Wait for the reading to stabilise before recording.",
    safety: "Handle carefully to avoid breakage; mercury thermometers are avoided in schools.",
  },
  {
    id: "ph-meter",
    name: "pH meter",
    kind: "ph-meter",
    category: "Analysis",
    use: "Measuring the pH of a solution more precisely than universal indicator.",
    precision: "Typically ±0.01–0.05 pH units when calibrated",
    description: "A glass electrode connected to a meter. Calibrate with buffer solutions of known pH before use and rinse the electrode with distilled water between samples.",
    safety: "Handle the glass bulb gently and store the electrode in the recommended solution.",
  },
  {
    id: "stand",
    name: "Retort stand and clamp",
    kind: "stand",
    category: "Support",
    use: "Supporting burettes, flasks, condensers and funnels.",
    precision: "N/A",
    description: "A heavy base with a vertical rod and boss-head clamps. Place the base under the apparatus for stability and tighten clamps securely but not so hard as to crack glass.",
    safety: "Ensure the stand cannot tip; keep clamps and bosses tight.",
  },
  {
    id: "goggles",
    name: "Safety goggles",
    kind: "goggles",
    category: "Safety",
    use: "Protecting eyes from splashes, fumes and flying particles.",
    precision: "N/A",
    description: "EN 166 splash-rated goggles that seal around the eyes. Required whenever handling liquids, glassware or heating in the laboratory.",
    safety: "Wear at all times in the practical area; clean with water and lens tissue.",
  },
  {
    id: "dropper",
    name: "Pasteur pipette (dropper)",
    kind: "dropper",
    category: "Glassware",
    use: "Adding liquids drop by drop, e.g. indicators or reagents in qualitative tests.",
    precision: "About 20 drops per cm³ (approximate)",
    description: "A small pipette with a squeezable bulb. Hold vertically above the vessel to add drops consistently.",
    safety: "Never use the same dropper for different reagents; keep bottles labelled.",
  },
  {
    id: "microscope",
    name: "Compound light microscope",
    kind: "microscope",
    category: "Analysis",
    use: "Magnifying cells and specimens (see the Biology cell & microscopy lab).",
    precision: "Magnification = eyepiece × objective",
    description: "Uses objective lenses (×4, ×10, ×40) and an eyepiece (×10) with a stage and focusing knobs. Start on low power, focus with the coarse knob, then use the fine knob on high power.",
    safety: "Carry with two hands, use only the fine focus on high power, and clean lenses with lens tissue only.",
  },
];

export const EQUIPMENT_BY_ID: Record<string, EquipmentItem> = Object.fromEntries(
  EQUIPMENT.map((item) => [item.id, item])
);
