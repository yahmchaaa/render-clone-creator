/**
 * What's-in-the-bag reference: the actual compounded IV kits, premixes, and
 * single ingredients used by US infusion clinics (source: Olympia / Wesley
 * pharmacy product info sheets, 2024–2026).
 *
 * Educational reference only. Compounded products are not evaluated by the FDA
 * for safety, efficacy, or quality. Rx only — a licensed provider decides what
 * goes in your bag.
 */

export const PHARMACY_NOTE =
  "These are the real compounded kits and vials clinics draw from. Compounded products aren't FDA-evaluated for safety, efficacy, or quality, and everything here is prescription-only — this page is for understanding what's on the label, not for self-dosing.";

export interface IvKit {
  slug: string;
  name: string;
  tags: string[];
  /** What the kit is built around, in plain language. */
  overview: string;
  /** Label contents, verbatim concentrations where published. */
  contents: string[];
  /** Ingredient-by-ingredient "why it's in there". */
  why: { label: string; points: string[] }[];
  yields?: string;
  precautions?: string;
}

export const IV_KITS: IvKit[] = [
  {
    slug: "get-up-and-go",
    name: "Get-Up-And-Go Kit",
    tags: ["Energy", "IV Kits"],
    overview:
      "The simplest energy kit on the shelf: a B-complex blend plus an amino blend, built to kickstart metabolism when you're running on empty.",
    contents: ["Olympia Vita-Complex 30mL", "Amino Blend 30mL"],
    why: [
      {
        label: "Vita-Complex (B-complex)",
        points: [
          "Helps reduce excess fatigue caused by dehydration",
          "Supports carbohydrate metabolism, which can improve mood and energy",
          "Reduces tension throughout the body",
        ],
      },
      {
        label: "Amino Blend",
        points: [
          "Supports athletic performance",
          "Supports fat metabolism",
          "Supports normal metabolic rate",
        ],
      },
    ],
    yields: "10+ infusions depending on dose",
  },
  {
    slug: "reboot",
    name: "Reboot Kit",
    tags: ["Recovery", "IV Kits"],
    overview:
      "The hangover kit. Rehydration minerals and B-vitamins with an anti-nausea med on hand, for the mornings that need more than water.",
    contents: [
      "Ondansetron 1mg/mL 30mL",
      "Olympia Vita-Complex 30mL",
      "Olympia Mineral Blend 30mL",
    ],
    why: [
      {
        label: "Ondansetron",
        points: ["Reduces nausea", "Prevents vomiting"],
      },
      {
        label: "Vita-Complex (B-complex)",
        points: [
          "Helps reduce excess fatigue caused by dehydration",
          "Helps reduce the physiologic response to stress",
        ],
      },
      {
        label: "Mineral Blend",
        points: [
          "Essential electrolytes for hydration",
          "Helps regulate fluid and electrolyte balance across cell membranes",
        ],
      },
    ],
    yields: "10+ infusions depending on dose",
  },
  {
    slug: "alleviate",
    name: "Alleviate Kit",
    tags: ["PMS", "IV Kits"],
    overview:
      "Built for PMS weeks — cramping, bloating, irritability, lower-back pain, and migraine-type headaches.",
    contents: [
      "Calcium Chloride 10% (100 mg/mL) 30mL",
      "Olympia Vita-Complex 30mL",
      "Hydroxocobalamin B12 2mg/mL 30mL",
      "Magnesium Chloride 300mg/mL 30mL",
    ],
    why: [
      {
        label: "Calcium Chloride",
        points: [
          "Restores serum calcium shifted by fluctuating estrogen",
          "Associated with relief of muscle cramps and irritability",
        ],
      },
      {
        label: "Vita-Complex (B-complex)",
        points: [
          "Supports carbohydrate metabolism for mood and energy",
          "Reduces tension throughout the body",
        ],
      },
      {
        label: "Hydroxocobalamin (B12)",
        points: [
          "Assists mood regulation",
          "Supports healthy brain, blood, cell, and nerve function",
        ],
      },
      {
        label: "Magnesium Chloride",
        points: [
          "Relaxes uterine muscle spasms",
          "Reduces prostaglandin production, decreasing pain and inflammation",
          "Often used for head/migraine pain",
        ],
      },
    ],
    yields: "7 infusions when used as instructed",
  },
  {
    slug: "debloat",
    name: "Debloat Kit",
    tags: ["Gut health", "IV Nutrition"],
    overview:
      "A gut-health kit: B-vitamins, minerals, and L-glutamine, aimed at the intestinal lining, inflammation, and the bloating-indigestion cycle.",
    contents: [
      "Olympia Vita-Complex",
      "Magnesium Chloride 300mg/mL",
      "L-Glutamine 25mg/mL",
      "Zinc Sulfate 10mg/mL",
    ],
    why: [
      {
        label: "The blend, together",
        points: [
          "Nutrients associated with repairing the intestinal lining",
          "Reducing inflammation and helping balance gut bacteria",
          "May support bloating, indigestion, diarrhea, and constipation",
          "Also used for energy, muscle recovery, and immune function",
        ],
      },
    ],
    precautions:
      "Skip with an allergy to any component. Caution in liver and renal disease. Not for anyone with a history of seizure, Myasthenia Gravis, or gout.",
  },
  {
    slug: "healing",
    name: "Healing (Post-Op) Kit",
    tags: ["Wellness", "IV Kits"],
    overview:
      "A post-op and wound-healing kit built on high-dose ascorbic acid, trace minerals, B-vitamins, and taurine.",
    contents: [
      "Preserved Ascorbic Acid 500mg/mL 30mL",
      "Olympia Mineral Blend 30mL",
      "Olympia Vita-Complex 30mL",
      "Taurine 50mg/mL 30mL",
    ],
    why: [
      {
        label: "Why these four",
        points: [
          "Ascorbic acid is studied for its role in collagen synthesis",
          "Zinc and copper are recognized for cellular proliferation",
          "B-vitamins play a role in tissue regeneration",
          "Taurine is researched for antioxidant and anti-inflammatory properties",
        ],
      },
    ],
    yields: "10+ infusions depending on dosage",
    precautions:
      "Avoid with allergies to any ingredient, corn allergy, G6PD mutation, or decreased kidney or liver function.",
  },
  {
    slug: "brainstorm",
    name: "Brainstorm Kit",
    tags: ["Focus", "IV Kits"],
    overview:
      "A cognitive-leaning kit: vitamin B6, taurine, and alpha-lipoic acid, used in regimens built around memory and mental clarity.",
    contents: [
      "Pyridoxine 85mg/mL 30mL",
      "Taurine 50mg/mL 30mL",
      "Alpha Lipoic Acid 25mg/mL 30mL",
    ],
    why: [
      {
        label: "Pyridoxine (B6)",
        points: ["Involved in neurotransmitter production and cognitive development"],
      },
      {
        label: "Taurine",
        points: [
          "Reduces inflammation and supports cellular regeneration",
          "Regulates osmotic and electrolyte balance",
        ],
      },
      {
        label: "Alpha Lipoic Acid",
        points: [
          "The \u201cuniversal antioxidant\u201d — recycles vitamins C and E, CoQ10, and glutathione",
          "Works inside mitochondria, where glucose becomes energy",
        ],
      },
    ],
    yields: "10+ treatments depending on dosage",
  },
  {
    slug: "myers-premix",
    name: "Myers Cocktail (2026 reformulation)",
    tags: ["Premix", "IV Nutrition", "Longevity"],
    overview:
      "The original vitamin drip, as a single-use 10mL premix. Olympia reformulated it in July 2026 with a higher ascorbic acid concentration for more antioxidant coverage.",
    contents: [
      "Ascorbic Acid 200mg/mL",
      "Magnesium Chloride 10mg/mL",
      "Dexpanthenol 4mg/mL",
      "Riboflavin-5'-Phosphate 3mg/mL",
      "Niacinamide 2mg/mL",
      "Pyridoxine HCl 2mg/mL",
      "Thiamine HCl 2mg/mL",
      "Calcium Chloride 1.3mg/mL",
    ],
    why: [
      {
        label: "What it's formulated for",
        points: [
          "Vitality, longevity, and pain-management regimens",
          "Maximized antioxidant protection via higher-dose ascorbic acid",
          "Cellular health and general recovery support",
        ],
      },
    ],
    precautions:
      "Avoid with hypersensitivity to any component, renal disease, corn allergy, or G6PD mutation. Refrigerated, protected from light.",
  },
  {
    slug: "circulate-premix",
    name: "Circulate Premix",
    tags: ["Premix", "Circulation"],
    overview:
      "A 10mL single-use blood-flow premix: arginine plus three B-vitamin and amino partners chosen for multi-pathway circulation.",
    contents: [
      "Arginine HCl 100mg/mL",
      "Niacinamide 10mg/mL",
      "Pyridoxine HCl 10mg/mL",
      "Taurine 5mg/mL",
    ],
    why: [
      {
        label: "Arginine",
        points: [
          "Improves blood flow by relaxing vascular smooth muscle",
          "Enhances microcirculation for oxygen and nutrient delivery",
        ],
      },
      {
        label: "Niacinamide (B3)",
        points: [
          "Supports NAD+/NADH pathways for cellular energy in vascular tissue",
          "Supports endothelial resilience and red blood cell flexibility",
        ],
      },
      {
        label: "Pyridoxine (B6)",
        points: [
          "Reduces homocysteine, a known vascular irritant",
          "Supports neurotransmitter production",
        ],
      },
      {
        label: "Taurine",
        points: [
          "Supports heart function",
          "Regulates osmotic and electrolyte balance for circulatory flow",
        ],
      },
    ],
  },
];

export const INGREDIENT_GROUPS = [
  "Blends",
  "Vitamins",
  "Minerals",
  "Antioxidants",
  "Hormone & metabolic",
] as const;

export interface IvIngredient {
  slug: string;
  name: string;
  aka: string;
  /** One of INGREDIENT_GROUPS. */
  group: string;
  concentration: string;
  route: string;
  what: string;
  points: string[];
  caution?: string;
}

export const IV_INGREDIENTS: IvIngredient[] = [
  {
    slug: "vita-complex",
    name: "Olympia Vita-Complex",
    aka: "The B-complex workhorse",
    group: "Blends",
    concentration:
      "Thiamine (B1) 100mg/mL · Niacinamide (B3) 100mg/mL · Riboflavin (B2) 2mg/mL · Dexpanthenol (B5) 2mg/mL · Pyridoxine (B6) 2mg/mL",
    route: "IV or IM",
    what:
      "The B-vitamin backbone inside most energy, recovery, and hangover kits. Its job is converting what you eat into usable energy.",
    points: [
      "B1 helps convert fat and carbs into energy and supports immunity",
      "B3 eases inflammation and supports healthy-looking skin",
      "B2 supports metabolism and immune function",
      "B5 maintains healthy skin, hair, eyes, and liver",
      "B6 promotes red blood cell production",
    ],
  },
  {
    slug: "mineral-blend",
    name: "Olympia Mineral Blend",
    aka: "The electrolyte four-pack",
    group: "Blends",
    concentration:
      "Magnesium Chloride 80mg/mL · Zinc Sulfate 1mg/mL · Manganese 20mcg/mL · Copper Gluconate 0.2mg/mL",
    route: "IV or IM",
    what:
      "The hydration half of a recovery bag: the minerals your cells use to move fluid where it belongs.",
    points: [
      "Reverses the effects of dehydration",
      "Helps regulate fluid balance across cell membranes",
      "Zinc and copper support healing and energy production",
      "Manganese supports carbohydrate metabolism and reduces inflammation",
    ],
  },
  {
    slug: "glutathione",
    name: "Glutathione",
    aka: "The master antioxidant",
    group: "Antioxidants",
    concentration: "200mg/mL (5mL and 30mL vials)",
    route: "IV / IM / SubQ",
    what:
      "A tripeptide of cysteine, glycine, and glutamic acid — the antioxidant your own cells make, used in longevity, vitality, and skin-focused protocols.",
    points: [
      "Vital to mitochondrial function and DNA production",
      "Supports immune function and metabolism",
      "Involved in tissue building and repair",
      "Common in glow and skin-health regimens",
    ],
    caution: "Refrigerated and light-protected; potency drops if mishandled.",
  },
  {
    slug: "alpha-lipoic-acid",
    name: "Alpha Lipoic Acid",
    aka: "The universal antioxidant",
    group: "Antioxidants",
    concentration: "25mg/mL",
    route: "IV only",
    what:
      "A fatty acid your body makes that works in both water and fat environments — which is why it can recharge other antioxidants.",
    points: [
      "Recycles vitamins C and E, CoQ10, and glutathione back to active form",
      "Works inside mitochondria converting glucose to energy",
      "Mimics insulin, supporting glucose metabolism and insulin sensitivity",
      "Also found in red meat, organ meat, broccoli, spinach, and tomatoes",
    ],
  },
  {
    slug: "ascorbic-acid",
    name: "Ascorbic Acid",
    aka: "High-dose vitamin C",
    group: "Vitamins",
    concentration: "500mg/mL (preserved), 200mg/mL in Myers premix",
    route: "IV",
    what:
      "Vitamin C at doses you can't reach orally. Central to immunity kits and the collagen story behind post-op and glow protocols.",
    points: [
      "Studied for its role in collagen synthesis",
      "Antioxidant support against oxidative stress",
      "Standard in immunity and wound-healing regimens",
    ],
    caution:
      "Providers screen for G6PD mutation, kidney disease, and corn allergy before high-dose vitamin C.",
  },
  {
    slug: "hydroxocobalamin",
    name: "Hydroxocobalamin (B12)",
    aka: "The long-acting B12",
    group: "Vitamins",
    concentration: "2mg/mL, 30mL",
    route: "IV / IM / SubQ",
    what:
      "A highly bioavailable form of vitamin B12, used when someone is actually deficient rather than just tired.",
    points: [
      "Helps metabolize carbohydrates for energy",
      "Cofactor converting homocysteine to methionine",
      "Supports brain, blood, cell, and nerve function",
    ],
    caution: "Avoid with a cobalt allergy.",
  },
  {
    slug: "methylcobalamin",
    name: "Methylcobalamin (B12)",
    aka: "The active B12",
    group: "Vitamins",
    concentration: "5mg/mL (10mL / 30mL)",
    route: "IV / IM / SubQ",
    what:
      "The already-active form of B12 — no conversion step needed, which is why energy-support regimens reach for it.",
    points: [
      "Helps use fats and carbohydrates for energy",
      "Supports metabolism, blood cells, and nerve function",
      "Common weekly IM shot outside of full drips",
    ],
    caution: "Avoid with a cobalt allergy or hyperkalemia.",
  },
  {
    slug: "magnesium-chloride",
    name: "Magnesium Chloride",
    aka: "The relaxation mineral",
    group: "Minerals",
    concentration: "300mg/mL (80mg/mL inside Mineral Blend)",
    route: "IV",
    what:
      "The mineral behind nerve, muscle, bone, and heart function — and the reason a drip can feel calming.",
    points: [
      "Integral to energy synthesis inside cells and to DNA creation",
      "Used for muscle spasms and migraine-type pain",
      "Associated with lower stress and better sleep",
      "Deficiency is common with poor diet, alcohol use, and diuretics",
    ],
  },
  {
    slug: "calcium-chloride",
    name: "Calcium Chloride",
    aka: "The 10% electrolyte",
    group: "Minerals",
    concentration: "100mg/mL (10%)",
    route: "IV only",
    what:
      "Calcium is the fifth most abundant element in your body and runs nerve signalling, blood clotting, and heart contractility.",
    points: [
      "Helps regulate the levels of other minerals",
      "Supports proper muscle and nerve function",
      "Used for muscle spasms and bone health support",
    ],
  },
  {
    slug: "zinc-sulfate",
    name: "Zinc Sulfate",
    aka: "The healing mineral",
    group: "Minerals",
    concentration: "10mg/mL",
    route: "IV",
    what:
      "An essential mineral for building and maintaining tissue, with anti-inflammatory properties that show up in healing and skin protocols.",
    points: [
      "Helps facilitate healing of wounds and burns",
      "Research suggests early supplementation may shorten a common cold",
      "Used in protocols aimed at acne and eczema",
    ],
  },
  {
    slug: "taurine",
    name: "Taurine",
    aka: "The balance amino",
    group: "Blends",
    concentration: "50mg/mL",
    route: "IV",
    what:
      "An amino acid used in circulation, healing, and cognitive kits for its antioxidant and osmotic-balance roles.",
    points: [
      "Supports heart function",
      "Regulates osmotic and electrolyte balance for circulatory flow",
      "Researched for antioxidant and anti-inflammatory effects",
      "Associated with reduced inflammation and cellular regeneration",
    ],
  },
  {
    slug: "sodium-bicarbonate",
    name: "Sodium Bicarbonate 8.4%",
    aka: "The pH buffer",
    group: "Minerals",
    concentration: "8.4%, 30mL",
    route: "IV",
    what:
      "An alkalinizing agent used to neutralize acidity — most often in vein care, where it makes local anesthetic sting far less.",
    points: [
      "Neutralizes the pH of lidocaine-epinephrine solutions to reduce injection pain",
      "Supportive role in sclerotherapy and endovenous procedures",
      "Not a treatment for venous disease on its own",
    ],
    caution:
      "Contraindicated with chloride loss from vomiting or GI suction, or on diuretics that cause hypochloremic alkalosis.",
  },
  {
    slug: "sermorelin",
    name: "Sermorelin Acetate",
    aka: "The GH releaser",
    group: "Hormone & metabolic",
    concentration: "0.9mg/mL aqueous, 10mL",
    route: "SubQ or IM",
    what:
      "A growth-hormone-releasing peptide now supplied as a ready-to-use liquid — no reconstitution, no mixing syringe.",
    points: [
      "Signals your own pituitary rather than replacing growth hormone",
      "Refrigerated 2–8°C before and after opening",
      "Discard 28 days after opening, and before the BUD",
      "Often bundled with NAD+ in longevity programs",
    ],
    caution: "Prescription only, and dosing is individualized by a provider.",
  },
  {
    slug: "gonadorelin",
    name: "Gonadorelin",
    aka: "The GnRH signal",
    group: "Hormone & metabolic",
    concentration: "1mg/mL, 5mL",
    route: "IV / IM / SubQ",
    what:
      "A synthetic gonadotropin-releasing hormone that prompts LH and FSH release, used inside hormone-optimization plans.",
    points: [
      "Supports the body's own testosterone signalling pathway",
      "Common alongside TRT and BHRT protocols",
      "Refrigerated, protected from light",
    ],
    caution:
      "Caution with hormone-dependent tumors, ovarian cysts, undiagnosed vaginal bleeding, GnRH sensitivity, or pregnancy/breastfeeding.",
  },
  {
    slug: "dhea",
    name: "DHEA",
    aka: "The precursor hormone",
    group: "Hormone & metabolic",
    concentration: "5mg, 10mg, or 25mg capsules (60 count)",
    route: "Oral",
    what:
      "A naturally occurring hormone upstream of both estrogen and testosterone, which declines with age.",
    points: [
      "Supports natural production of estrogen and testosterone",
      "May help preserve bone strength and lean muscle",
      "Associated with energy, mood, and mental clarity support",
    ],
    caution: "Dose is individualized by age, sex, and health status.",
  },
  {
    slug: "lipo-trim-sl",
    name: "Lipo-Trim SL",
    aka: "The sublingual metabolism spray",
    group: "Hormone & metabolic",
    concentration: "30mL sublingual spray",
    route: "Sublingual",
    what:
      "Amino acids and B-vitamins in a mango, green-coffee-bean, and raspberry-ketone base — sprayed under the tongue so it skips digestion.",
    points: [
      "Acetyl-L-carnitine, methylcobalamin, leucine, arginine, inositol, methionine, betaine, thiamine, folic acid",
      "Formulated to help the body convert fat into energy",
      "Sublingual absorption beats oral vitamins that lose potency in digestion",
    ],
  },
];
