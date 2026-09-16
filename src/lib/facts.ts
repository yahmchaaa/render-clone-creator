/**
 * The Daily Drop: a rotating library of short, educational facts about
 * peptides, IV infusion therapy, and how NeoViv's concierge service works.
 *
 * One fact is surfaced per calendar day, both in the app and in the daily
 * newsletter email, so the app and the inbox always agree.
 */

export interface DailyFact {
  /** Stable slug, used as the email idempotency key. */
  id: string;
  tag: "Peptides" | "Infusions" | "Ingredients" | "Safety" | "NeoViv";
  title: string;
  body: string;
}

export const DAILY_FACTS: DailyFact[] = [
  {
    id: "what-is-a-peptide",
    tag: "Peptides",
    title: "A peptide is just a short protein",
    body: "Peptides are chains of amino acids, usually 2 to 50 of them. Anything longer is called a protein. That short length is why many peptides act like precise signals rather than blunt building blocks.",
  },
  {
    id: "bpc-157-origin",
    tag: "Peptides",
    title: "BPC-157 came out of stomach research",
    body: "BPC-157 is a synthetic fragment modeled on a protein found in human gastric juice. It is studied for tissue repair signaling, and in the US it is a research compound, not an approved drug.",
  },
  {
    id: "glp1-family",
    tag: "Peptides",
    title: "GLP-1 is a hormone your gut already makes",
    body: "Semaglutide and tirzepatide mimic gut hormones released after you eat. They slow stomach emptying and blunt appetite signaling, which is why food noise tends to quiet down.",
  },
  {
    id: "tirzepatide-dual",
    tag: "Peptides",
    title: "Tirzepatide works on two receptors",
    body: "Where semaglutide targets GLP-1 alone, tirzepatide is a dual agonist that also hits GIP. Two overlapping signals is the leading theory for its larger effect sizes in trials.",
  },
  {
    id: "collagen-peptides",
    tag: "Peptides",
    title: "GHK-Cu is a copper carrier",
    body: "GHK-Cu is a three amino acid peptide that binds copper. It appears naturally in plasma and drops with age, which is why it shows up so often in skin research.",
  },
  {
    id: "half-life",
    tag: "Peptides",
    title: "Half-life explains dosing schedules",
    body: "Half-life is how long it takes your body to clear half a dose. Short half-life peptides need frequent dosing, long ones can be weekly. It is the single biggest driver of any protocol.",
  },
  {
    id: "oral-bioavailability",
    tag: "Peptides",
    title: "Most peptides do not survive your stomach",
    body: "Digestive enzymes break peptide bonds, so swallowing many peptides destroys them before absorption. That is why research protocols usually use injection rather than capsules.",
  },
  {
    id: "ruo-label",
    tag: "Safety",
    title: "RUO means research use only",
    body: "An RUO label is not a quality grade and not an approval. It means the compound is sold for laboratory research and has not been reviewed for human use. Read it as a stop sign, not a shrug.",
  },
  {
    id: "compounded-vs-approved",
    tag: "Safety",
    title: "Compounded is not the same as approved",
    body: "A compounding pharmacy prepares a drug for a specific patient under a prescription. The preparation itself is not FDA approved even when the active ingredient is.",
  },
  {
    id: "reconstitution",
    tag: "Safety",
    title: "Reconstitution is a math problem",
    body: "Lyophilized powder plus bacteriostatic water gives you a concentration, not a dose. Change the water volume and every mark on the syringe means something different.",
  },
  {
    id: "cold-chain",
    tag: "Safety",
    title: "Peptides are fragile once mixed",
    body: "Dry powder is relatively stable. Once reconstituted, most peptides want refrigeration, darkness, and no shaking. Heat and agitation break the chain apart.",
  },
  {
    id: "myers-cocktail",
    tag: "Infusions",
    title: "The Myers' Cocktail is the original IV blend",
    body: "Developed by Dr. John Myers in Baltimore, it pairs magnesium, calcium, B vitamins, and vitamin C. Nearly every modern wellness drip menu is a variation on it.",
  },
  {
    id: "iv-vs-oral",
    tag: "Infusions",
    title: "IV skips the gut entirely",
    body: "Swallowed vitamin C caps out at what your intestine will absorb. Delivered intravenously it goes straight to plasma, which is the whole point of a drip.",
  },
  {
    id: "nad-role",
    tag: "Ingredients",
    title: "NAD+ is in every cell you have",
    body: "NAD+ is a coenzyme your mitochondria use to turn food into energy. Levels decline with age, and that decline is the reason NAD+ drips became popular.",
  },
  {
    id: "nad-slow-drip",
    tag: "Ingredients",
    title: "NAD+ has to go in slowly",
    body: "Push NAD+ too fast and people feel chest tightness, flushing, or cramping. That is why a NAD+ appointment runs long, the pace is the protocol.",
  },
  {
    id: "glutathione",
    tag: "Ingredients",
    title: "Glutathione is your master antioxidant",
    body: "Your liver makes it constantly to neutralize oxidative stress. It is also the ingredient behind most skin brightening drips.",
  },
  {
    id: "b12-forms",
    tag: "Ingredients",
    title: "Not all B12 is the same",
    body: "Methylcobalamin is the active form your cells use directly. Cyanocobalamin is cheaper and has to be converted first. Ask which one is in your bag.",
  },
  {
    id: "magnesium-calm",
    tag: "Ingredients",
    title: "Magnesium is a muscle relaxer",
    body: "Magnesium blocks calcium at the neuromuscular junction, which is why it eases cramps, tension headaches, and that wired-but-tired feeling.",
  },
  {
    id: "saline-tonicity",
    tag: "Infusions",
    title: "Normal saline matches your blood",
    body: "0.9% sodium chloride has roughly the same salt concentration as plasma, so it hydrates without pulling water in or out of your cells.",
  },
  {
    id: "hydration-liter",
    tag: "Infusions",
    title: "A liter is one liter, no more",
    body: "A standard hydration bag holds one liter, about four cups. It rehydrates you fast, it does not replace daily water intake.",
  },
  {
    id: "vitamin-c-high-dose",
    tag: "Ingredients",
    title: "High dose vitamin C needs screening",
    body: "Before large vitamin C infusions, clinics check for G6PD deficiency. It is a simple blood test and it is not optional.",
  },
  {
    id: "zinc-immunity",
    tag: "Ingredients",
    title: "Zinc shortens the clock, not the cold",
    body: "Zinc supports immune cell function and studies suggest it can trim the duration of a cold. It does not prevent one.",
  },
  {
    id: "amino-blend",
    tag: "Ingredients",
    title: "Amino blends are recovery fuel",
    body: "Arginine, ornithine, citrulline, and lysine show up in athletic drips because they feed protein synthesis and nitric oxide production.",
  },
  {
    id: "lipo-mic",
    tag: "Ingredients",
    title: "MIC stands for three compounds",
    body: "Methionine, inositol, and choline, usually paired with B12. They support the liver's handling of fat, which is where the lipotropic name comes from.",
  },
  {
    id: "toradol",
    tag: "Ingredients",
    title: "Ketorolac is a non-opioid painkiller",
    body: "Better known as Toradol, it is an anti-inflammatory used in migraine and hangover drips. Because it is a real drug it needs a clinician's call.",
  },
  {
    id: "zofran",
    tag: "Ingredients",
    title: "Ondansetron settles the stomach",
    body: "Ondansetron blocks serotonin receptors in the gut that trigger nausea. It is the reason a recovery drip can help within minutes.",
  },
  {
    id: "iron-infusion",
    tag: "Infusions",
    title: "Iron infusions are medical, not wellness",
    body: "IV iron is for diagnosed deficiency or anemia, confirmed with labs. It requires monitoring and is never a walk-in wellness add-on.",
  },
  {
    id: "drip-duration",
    tag: "Infusions",
    title: "Most drips run 30 to 60 minutes",
    body: "Hydration and vitamin blends are quick. NAD+ and iron take considerably longer because the rate has to stay low.",
  },
  {
    id: "vitamin-flush",
    tag: "Infusions",
    title: "That warm rush is normal",
    body: "Many people feel a warm flush or taste vitamins mid-drip. It comes from B vitamins and magnesium moving fast through plasma and it passes.",
  },
  {
    id: "gauge-size",
    tag: "Infusions",
    title: "A smaller needle is not always better",
    body: "Nurses pick catheter gauge based on flow rate and your veins. A slightly larger gauge can mean a shorter, more comfortable appointment.",
  },
  {
    id: "hydration-before",
    tag: "Infusions",
    title: "Drink water before your appointment",
    body: "Well hydrated veins are easier to access. Water an hour beforehand genuinely makes the stick faster and less eventful.",
  },
  {
    id: "eat-first",
    tag: "Infusions",
    title: "Eat something first",
    body: "An empty stomach plus a fast vitamin push is how people get lightheaded. A small meal beforehand prevents most of it.",
  },
  {
    id: "alcohol-dehydration",
    tag: "Infusions",
    title: "Hangovers are mostly volume loss",
    body: "Alcohol suppresses vasopressin, so you lose fluid faster than you replace it. Fluids plus electrolytes address the actual mechanism.",
  },
  {
    id: "travel-reset",
    tag: "Infusions",
    title: "Cabin air is desert dry",
    body: "Aircraft cabin humidity sits near 10 to 20 percent. A long flight dehydrates you before the time zone math even starts.",
  },
  {
    id: "sleep-recovery",
    tag: "Safety",
    title: "No drip beats sleep",
    body: "Growth hormone release, tissue repair, and glymphatic clearance all happen while you sleep. Infusions support recovery, sleep is recovery.",
  },
  {
    id: "labs-first",
    tag: "Safety",
    title: "Labs turn guessing into a plan",
    body: "A basic panel with ferritin, B12, vitamin D, and a metabolic profile tells you what you actually lack. Start there, not with a menu.",
  },
  {
    id: "kidney-load",
    tag: "Safety",
    title: "Your kidneys clear the extras",
    body: "Water soluble vitamins you do not need are filtered out. That is safe for healthy kidneys and a real consideration if yours are not.",
  },
  {
    id: "drug-interactions",
    tag: "Safety",
    title: "Bring your full medication list",
    body: "Blood thinners, blood pressure medication, thyroid medication, and chemotherapy all interact with common drip ingredients. Say everything out loud.",
  },
  {
    id: "pregnancy",
    tag: "Safety",
    title: "Pregnancy changes every answer",
    body: "Many peptides and several drip ingredients have no safety data in pregnancy or breastfeeding. That is a conversation with your own clinician first.",
  },
  {
    id: "not-medical-advice",
    tag: "Safety",
    title: "neoviv is a field guide, not a clinician",
    body: "Everything here is educational reference. Dosing, diagnosis, and treatment decisions belong to a licensed professional who knows your history.",
  },
  {
    id: "neoviv-concierge",
    tag: "NeoViv",
    title: "NeoViv comes to you",
    body: "NeoViv's licensed nurses run mobile appointments, so the drip happens at your home, hotel, or office instead of a waiting room.",
  },
  {
    id: "neoviv-intake",
    tag: "NeoViv",
    title: "Every booking starts with intake",
    body: "A health history and medication review happens before any drip is mixed. That review is what makes a mobile appointment safe.",
  },
  {
    id: "neoviv-pillars",
    tag: "NeoViv",
    title: "Four reasons people book",
    body: "Recovery and performance, energy and focus, skin and glow, reset and immunity. Almost every appointment starts with one of those four goals.",
  },
  {
    id: "neoviv-first-drip",
    tag: "NeoViv",
    title: "First drip discount lives on the site",
    body: "Join the list at neoviv.app and you get 30 percent off your first infusion. The offer is redeemed through the site, not in the app.",
  },
  {
    id: "neoviv-nurses",
    tag: "NeoViv",
    title: "Registered nurses place every line",
    body: "IV access is a licensed skill. NeoViv appointments are staffed by RNs working under a medical director, never by a technician.",
  },
  {
    id: "whats-inside",
    tag: "Ingredients",
    title: "You can look up your own bag",
    body: "The What's Inside section lists the actual kits and ingredients used in practice, so you can read the label before your appointment.",
  },
  {
    id: "compare-drips",
    tag: "Infusions",
    title: "Compare before you book",
    body: "The Drip Menu lets you line up to three infusions side by side on length, ingredients, and purpose. It is the fastest way to choose.",
  },
  {
    id: "ipamorelin",
    tag: "Peptides",
    title: "Ipamorelin is a selective secretagogue",
    body: "It nudges the pituitary to release growth hormone without moving cortisol or prolactin much, which is why it appears so often in research literature.",
  },
  {
    id: "tb-500",
    tag: "Peptides",
    title: "TB-500 mirrors thymosin beta-4",
    body: "It is a synthetic fragment of a naturally occurring protein involved in cell migration and actin regulation, studied in tissue repair contexts.",
  },
  {
    id: "cjc-1295",
    tag: "Peptides",
    title: "CJC-1295 was built to last longer",
    body: "It is a modified growth hormone releasing hormone analog engineered for a longer half-life than the natural hormone it copies.",
  },
  {
    id: "pt-141",
    tag: "Peptides",
    title: "Some peptides act in the brain",
    body: "PT-141 works on melanocortin receptors in the central nervous system rather than on blood vessels, a completely different mechanism from vascular drugs.",
  },
  {
    id: "melanotan",
    tag: "Safety",
    title: "Tanning peptides are not cosmetics",
    body: "Melanocortin analogs sold for tanning are unapproved and linked to mole changes and nausea. Dermatology follow-up matters if you have used them.",
  },
  {
    id: "aod-9604",
    tag: "Peptides",
    title: "AOD-9604 is a fragment, not the hormone",
    body: "It corresponds to the tail end of human growth hormone and was studied for fat metabolism without the growth signaling of the full molecule.",
  },
  {
    id: "thymosin-alpha",
    tag: "Peptides",
    title: "Thymosin alpha-1 is an immune modulator",
    body: "Derived from thymus tissue signaling, it is studied for T cell function. It is approved in some countries and not in the US.",
  },
  {
    id: "epitalon",
    tag: "Peptides",
    title: "Epitalon research is mostly preclinical",
    body: "The telomerase and pineal claims around epitalon come from a small body of largely animal research. Human evidence is thin. Treat it as early science.",
  },
  {
    id: "subcutaneous",
    tag: "Peptides",
    title: "Subcutaneous means into fat, not muscle",
    body: "Most research peptide protocols use a short needle into subcutaneous fat, which slows absorption compared to intramuscular delivery.",
  },
  {
    id: "injection-site-rotation",
    tag: "Safety",
    title: "Rotate injection sites",
    body: "Using the same spot repeatedly causes lumps and scarring that change absorption. Rotation is basic technique, not optional detail.",
  },
  {
    id: "sterile-technique",
    tag: "Safety",
    title: "Sterile technique is the whole ballgame",
    body: "Alcohol on the vial stopper, alcohol on the skin, a fresh needle every time. Infection risk is the most common real world harm.",
  },
  {
    id: "bacteriostatic",
    tag: "Safety",
    title: "Bacteriostatic water is not sterile water",
    body: "It contains 0.9 percent benzyl alcohol to inhibit bacterial growth in a multi-use vial. Plain sterile water has no preservative and behaves differently.",
  },
  {
    id: "grey-market",
    tag: "Safety",
    title: "Grey market vials are unverified",
    body: "Independent testing of research peptide vials regularly finds wrong dose, wrong compound, or contamination. Provenance is a safety feature.",
  },
  {
    id: "placebo-effect",
    tag: "Safety",
    title: "Feeling better is not proof",
    body: "Novel treatments carry strong expectation effects, especially for energy and mood. It is why controlled trials exist and anecdotes do not settle questions.",
  },
  {
    id: "electrolytes",
    tag: "Ingredients",
    title: "Electrolytes carry the charge",
    body: "Sodium, potassium, magnesium, and calcium run nerve signaling and muscle contraction. Rehydration without them is only half the job.",
  },
  {
    id: "biotin-labs",
    tag: "Ingredients",
    title: "Biotin can skew your lab results",
    body: "High dose biotin interferes with some thyroid and troponin assays. Tell the lab if you have had a beauty drip recently.",
  },
  {
    id: "vitamin-d",
    tag: "Ingredients",
    title: "Vitamin D is fat soluble",
    body: "Unlike B and C vitamins, vitamin D stores in your tissue rather than flushing out. That is exactly why it is dosed by lab value, not by vibe.",
  },
  {
    id: "taurine",
    tag: "Ingredients",
    title: "Taurine is not a stimulant",
    body: "Despite living in every energy drink, taurine is an amino sulfonic acid involved in calcium signaling and bile salts. It does not act like caffeine.",
  },
  {
    id: "coq10",
    tag: "Ingredients",
    title: "CoQ10 sits in your mitochondria",
    body: "It shuttles electrons in the respiratory chain. Statin users are the most studied group for depletion, which is why it appears on energy menus.",
  },
  {
    id: "carnitine",
    tag: "Ingredients",
    title: "Carnitine is a shuttle",
    body: "L-carnitine transports fatty acids into mitochondria to be burned. Without it, fat cannot reach the furnace.",
  },
  {
    id: "glow-timing",
    tag: "Infusions",
    title: "Skin results take a series",
    body: "Brightening protocols are typically studied as a course over weeks. One glutathione appointment before an event is hydration and a nice mood, not a transformation.",
  },
  {
    id: "athlete-timing",
    tag: "Infusions",
    title: "Recovery drips work best after, not before",
    body: "Post-effort is when fluid, electrolyte, and amino replacement matter most. Pre-event volume mostly just sends you looking for a bathroom.",
  },
  {
    id: "wada",
    tag: "Safety",
    title: "Competitive athletes have extra rules",
    body: "WADA restricts IV infusions above 100 mL per 12 hours outside hospital care, plus many peptides outright. Check your sport's list before booking.",
  },
  {
    id: "droppy",
    tag: "NeoViv",
    title: "Droppy is always free",
    body: "The in-app assistant explains anything in the guide in plain language, at no cost. It teaches, it never diagnoses or doses.",
  },
  {
    id: "library-size",
    tag: "NeoViv",
    title: "The library is a reference, not a catalog",
    body: "Every profile lists mechanism, research status, and cautions, including for compounds you should not use. Knowing why matters as much as knowing what.",
  },
];

const DAY_MS = 86_400_000;

/** Index of the fact for a given UTC day, so app and email agree. */
export function factIndexForDate(date: Date = new Date()): number {
  const days = Math.floor(date.getTime() / DAY_MS);
  return ((days % DAILY_FACTS.length) + DAILY_FACTS.length) % DAILY_FACTS.length;
}

/** Today's Daily Drop fact. */
export function factForDate(date: Date = new Date()): DailyFact {
  return DAILY_FACTS[factIndexForDate(date)]!;
}
