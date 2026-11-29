/*
 * neoviv mock content layer.
 *
 * Backend/data is handled separately, this module is the swappable seam.
 * Replace these static exports with fetchers later; components only depend
 * on the types and accessor functions below.
 */

export type LegalStatus = "RUO" | "FDA-Approved" | "Clinical" | "Not Reviewed";

import { EXTENDED_PEPTIDES } from "./peptides-extended";

export interface Peptide {
  /** short mono badge, e.g. "BPC" */
  code: string;
  name: string;
  fullName: string;
  category: string;
  legalStatus: LegalStatus;
  whatItIs: string;
  commonlyResearchedFor: string[];
  researchSummary: string;
  safetyNotes: string[];
  /** glossary term keys */
  relatedTerms: string[];
}

export interface GlossaryTerm {
  term: string;
  definition: string;
}

export const SAFETY_BANNER_TEXT =
  "Educational reference only. Not medical advice. Most peptides shown are not FDA-approved for human use.";

export const LAST_UPDATED = "Aug 2026";

export const CATEGORIES = [
  "Healing & Recovery",
  "Growth Hormone",
  "Metabolic & GLP-1",
  "Skin & Pigment",
  "Longevity & Cellular",
  "Immune & Vitality",
  "Cognitive & Mood",
  "Libido & Sexual Health",
  "Hormone & Reproductive",
  "Prescription Medicines",
] as const;

export function categorySlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function termSlug(term: string): string {
  return term
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const RUO_BASE = [
  "Not approved by the FDA for human use.",
  'Sold as "research use only" (RUO) where applicable.',
  "Talk to a licensed physician before acting on anything in this app.",
];

const FDA_BASE = [
  "Only the branded product is FDA-approved; compounded or generic versions may not carry the same approval.",
  'Sold as "research use only" (RUO) where applicable.',
  "Talk to a licensed physician before acting on anything in this app.",
];

const UNREVIEWED_BASE = [
  "Not approved by the FDA for human use in the United States.",
  "Regulatory status varies by country; check local rules.",
  "Talk to a licensed physician before acting on anything in this app.",
];

const WADA_NOTE = "Prohibited in competitive sport under WADA rules.";

const HEDGE =
  "Treat anecdotal or forum claims with caution, and don't treat this page as a recommendation to use anything.";

const CORE_PEPTIDES: Peptide[] = [
  // ── Healing & Recovery ──────────────────────────────────────────────
  {
    code: "BPC",
    name: "BPC-157",
    fullName: "Body Protection Compound-157",
    category: "Healing & Recovery",
    legalStatus: "RUO",
    whatItIs:
      "A synthetic peptide derived from a protective protein found in gastric juice. One of the most discussed peptides in recovery-focused research communities.",
    commonlyResearchedFor: [
      "Gut lining integrity",
      "Tendon & ligament recovery",
      "General tissue repair",
    ],
    researchSummary: `Most evidence comes from animal and in-vitro studies; large-scale human clinical trials are limited. ${HEDGE}`,
    safetyNotes: [...RUO_BASE, `BPC-157 is ${WADA_NOTE.toLowerCase()}`],
    relatedTerms: ["RUO", "Secretagogue", "Half-life"],
  },
  {
    code: "TB",
    name: "TB-500",
    fullName: "Thymosin Beta-4 Fragment",
    category: "Healing & Recovery",
    legalStatus: "RUO",
    whatItIs:
      "A synthetic fragment of thymosin beta-4, studied for its role in cell migration during wound healing.",
    commonlyResearchedFor: [
      "Wound healing",
      "Flexibility & tissue repair",
      "Inflammation response",
    ],
    researchSummary: `Most evidence comes from preclinical and animal research; human data is sparse. ${HEDGE}`,
    safetyNotes: [
      ...RUO_BASE,
      "Thymosin beta-4 and its fragments are prohibited in competitive sport under WADA rules.",
    ],
    relatedTerms: ["RUO", "Half-life"],
  },
  {
    code: "KPV",
    name: "KPV",
    fullName: "Lysine–Proline–Valine",
    category: "Healing & Recovery",
    legalStatus: "RUO",
    whatItIs:
      "A tripeptide fragment of alpha-MSH studied for anti-inflammatory signaling, particularly in gut and skin research models.",
    commonlyResearchedFor: [
      "Inflammation response",
      "Gut lining research",
      "Skin irritation models",
    ],
    researchSummary: `Evidence is almost entirely preclinical and in-vitro; human trial data is very limited. ${HEDGE}`,
    safetyNotes: RUO_BASE,
    relatedTerms: ["RUO", "In Vitro"],
  },
  {
    code: "ARA",
    name: "ARA-290",
    fullName: "Cibinetide (ARA-290)",
    category: "Healing & Recovery",
    legalStatus: "RUO",
    whatItIs:
      "A small peptide derived from erythropoietin's structure, studied for tissue-protective and nerve-repair signaling without EPO's blood-related effects.",
    commonlyResearchedFor: [
      "Nerve repair research",
      "Tissue protection",
      "Neuropathic discomfort models",
    ],
    researchSummary: `Early-phase human trials exist for specific neuropathy indications, but it remains investigational and unapproved. ${HEDGE}`,
    safetyNotes: RUO_BASE,
    relatedTerms: ["RUO", "Clinical Trial"],
  },

  // ── Growth Hormone ──────────────────────────────────────────────────
  {
    code: "CJC",
    name: "CJC-1295",
    fullName: "CJC-1295 (GHRH Analog)",
    category: "Growth Hormone",
    legalStatus: "RUO",
    whatItIs:
      "A growth-hormone-releasing hormone (GHRH) analog studied for its effect on the body's natural GH pulses.",
    commonlyResearchedFor: ["Growth hormone signaling", "Often studied alongside GH secretagogues"],
    researchSummary: `Most evidence comes from early-phase and preclinical research; it is not approved for human use. ${HEDGE}`,
    safetyNotes: [
      ...RUO_BASE,
      "GH-affecting peptides are prohibited in competitive sport under WADA rules.",
    ],
    relatedTerms: ["GHRH", "RUO", "Secretagogue", "Analog"],
  },
  {
    code: "IPA",
    name: "Ipamorelin",
    fullName: "Ipamorelin",
    category: "Growth Hormone",
    legalStatus: "RUO",
    whatItIs:
      "A selective growth hormone secretagogue researched for stimulating GH release with fewer off-target effects than older peptides.",
    commonlyResearchedFor: ["GH release", "Body composition research"],
    researchSummary: `Limited human clinical data exists; most findings are preclinical. ${HEDGE}`,
    safetyNotes: [
      ...RUO_BASE,
      "Growth hormone secretagogues are prohibited in competitive sport under WADA rules.",
    ],
    relatedTerms: ["Secretagogue", "RUO"],
  },
  {
    code: "SERM",
    name: "Sermorelin",
    fullName: "Sermorelin Acetate",
    category: "Growth Hormone",
    legalStatus: "Not Reviewed",
    whatItIs:
      "A shorter GHRH analog with a long research history; earlier branded formulations had prior FDA approval that was later discontinued.",
    commonlyResearchedFor: ["GH stimulation in aging-related research"],
    researchSummary: `Some clinical history exists from its formerly-approved formulation; current compounded versions are not FDA-approved. ${HEDGE}`,
    safetyNotes: [
      ...UNREVIEWED_BASE,
      "The earlier branded formulation was discontinued; current compounded versions are not FDA-approved.",
    ],
    relatedTerms: ["GHRH", "503A/503B", "Analog"],
  },
  {
    code: "TESA",
    name: "Tesamorelin",
    fullName: "Tesamorelin Acetate",
    category: "Growth Hormone",
    legalStatus: "FDA-Approved",
    whatItIs:
      "A GHRH analog FDA-approved under a specific brand for reducing excess abdominal fat in a defined patient population (HIV-associated lipodystrophy).",
    commonlyResearchedFor: [
      "Visceral fat research (under its approved brand)",
      "GH axis signaling",
    ],
    researchSummary: `Its branded form has an established clinical trial base for one narrow indication; all other uses are off-label or unapproved. ${HEDGE}`,
    safetyNotes: [
      ...FDA_BASE,
      "Approval covers a single, narrow indication, not general weight loss or anti-aging use.",
    ],
    relatedTerms: ["GHRH", "Not FDA-Approved"],
  },
  {
    code: "GRP2",
    name: "GHRP-2",
    fullName: "Growth Hormone Releasing Peptide-2",
    category: "Growth Hormone",
    legalStatus: "RUO",
    whatItIs:
      "One of the earliest synthetic GH secretagogues, acting on the ghrelin receptor to trigger growth hormone release.",
    commonlyResearchedFor: ["GH release", "Appetite signaling (ghrelin pathway)"],
    researchSummary: `Older secretagogue with mostly early-phase human data; largely superseded in research by more selective compounds. ${HEDGE}`,
    safetyNotes: [
      ...RUO_BASE,
      "Growth hormone secretagogues are prohibited in competitive sport under WADA rules.",
      "Known to increase hunger via the ghrelin pathway in research settings.",
    ],
    relatedTerms: ["Secretagogue", "Receptor", "RUO"],
  },
  {
    code: "GRP6",
    name: "GHRP-6",
    fullName: "Growth Hormone Releasing Peptide-6",
    category: "Growth Hormone",
    legalStatus: "RUO",
    whatItIs:
      "A first-generation GH secretagogue similar to GHRP-2, noted in research for strong ghrelin-mediated appetite effects.",
    commonlyResearchedFor: ["GH release", "Appetite stimulation research"],
    researchSummary: `Evidence base is early-phase and dated; selectivity is lower than newer secretagogues like ipamorelin. ${HEDGE}`,
    safetyNotes: [
      ...RUO_BASE,
      "Growth hormone secretagogues are prohibited in competitive sport under WADA rules.",
    ],
    relatedTerms: ["Secretagogue", "RUO"],
  },
  {
    code: "MK-677",
    name: "MK-677",
    fullName: "Ibutamoren",
    category: "Growth Hormone",
    legalStatus: "RUO",
    whatItIs:
      "An orally active ghrelin-receptor agonist that raises GH and IGF-1. Technically a small molecule rather than a peptide, but it's grouped with GH secretagogues in most research contexts.",
    commonlyResearchedFor: ["GH & IGF-1 elevation", "Appetite and sleep architecture research"],
    researchSummary: `Has more human trial data than most research compounds (including multi-month studies), but it was never approved and development was discontinued. ${HEDGE}`,
    safetyNotes: [
      ...RUO_BASE,
      "Not actually a peptide: it's an orally active small molecule.",
      "Prohibited in competitive sport under WADA rules.",
    ],
    relatedTerms: ["Agonist", "Secretagogue", "Receptor"],
  },
  {
    code: "IGF",
    name: "IGF-1 LR3",
    fullName: "Insulin-like Growth Factor-1 Long R3",
    category: "Growth Hormone",
    legalStatus: "RUO",
    whatItIs:
      "A modified analog of IGF-1 with an extended half-life, studied for its role in muscle-cell signaling downstream of growth hormone.",
    commonlyResearchedFor: ["Muscle cell signaling", "Downstream GH pathway research"],
    researchSummary: `Research is preclinical; the modified structure makes it far more potent and longer-lasting than natural IGF-1, with correspondingly less predictable effects. ${HEDGE}`,
    safetyNotes: [
      ...RUO_BASE,
      "IGF-1 and its analogs are prohibited in competitive sport under WADA rules.",
      "Potent growth-factor activity means theoretical risks differ from milder peptides.",
    ],
    relatedTerms: ["Analog", "Half-life", "RUO"],
  },

  // ── Metabolic & GLP-1 ───────────────────────────────────────────────
  {
    code: "SEMA",
    name: "Semaglutide",
    fullName: "Semaglutide",
    category: "Metabolic & GLP-1",
    legalStatus: "FDA-Approved",
    whatItIs:
      "A GLP-1 receptor agonist approved by the FDA under specific brand names for type 2 diabetes and chronic weight management.",
    commonlyResearchedFor: [
      "Blood sugar regulation",
      "Weight management (under its approved brand)",
    ],
    researchSummary: `Extensive clinical trial history exists for its approved indications; compounded (non-branded) versions face significant FDA restrictions. ${HEDGE}`,
    safetyNotes: [
      ...FDA_BASE,
      "The FDA has warned about dosing errors and unapproved compounded versions.",
    ],
    relatedTerms: ["GLP-1", "503A/503B", "Agonist"],
  },
  {
    code: "TIRZ",
    name: "Tirzepatide",
    fullName: "Tirzepatide",
    category: "Metabolic & GLP-1",
    legalStatus: "FDA-Approved",
    whatItIs:
      "A dual GIP/GLP-1 receptor agonist approved by the FDA under specific brand names for type 2 diabetes and weight management.",
    commonlyResearchedFor: [
      "Blood sugar regulation",
      "Weight management (under its approved brand)",
    ],
    researchSummary: `Strong clinical trial base exists for approved uses; compounding of this peptide is heavily restricted. ${HEDGE}`,
    safetyNotes: [
      ...FDA_BASE,
      "Compounding is heavily restricted while the branded products remain available.",
    ],
    relatedTerms: ["GLP-1", "503A/503B", "Agonist"],
  },
  {
    code: "RETA",
    name: "Retatrutide",
    fullName: "Retatrutide",
    category: "Metabolic & GLP-1",
    legalStatus: "Clinical",
    whatItIs:
      "A triple agonist targeting GIP, GLP-1, and glucagon receptors, currently in late-stage clinical trials for weight management.",
    commonlyResearchedFor: ["Weight management (investigational)", "Metabolic signaling research"],
    researchSummary: `Phase 2 trial results drew wide attention for large average weight reductions; it remains investigational and is not approved anywhere. ${HEDGE}`,
    safetyNotes: [
      ...UNREVIEWED_BASE,
      "Any product sold as retatrutide today is unapproved and outside the clinical trial supply chain.",
    ],
    relatedTerms: ["GLP-1", "Agonist", "Clinical Trial"],
  },
  {
    code: "LIRA",
    name: "Liraglutide",
    fullName: "Liraglutide",
    category: "Metabolic & GLP-1",
    legalStatus: "FDA-Approved",
    whatItIs:
      "An earlier-generation GLP-1 receptor agonist FDA-approved under specific brands for type 2 diabetes and weight management.",
    commonlyResearchedFor: [
      "Blood sugar regulation",
      "Weight management (under its approved brand)",
    ],
    researchSummary: `Long clinical history as the first GLP-1 approved for weight management; largely succeeded by newer agents in practice. ${HEDGE}`,
    safetyNotes: FDA_BASE,
    relatedTerms: ["GLP-1", "Agonist"],
  },
  {
    code: "AOD",
    name: "AOD-9604",
    fullName: "Advanced Obesity Drug 9604",
    category: "Metabolic & GLP-1",
    legalStatus: "Not Reviewed",
    whatItIs:
      "A modified fragment of human growth hormone (amino acids 176–191) originally developed and studied for fat metabolism without GH's growth effects.",
    commonlyResearchedFor: ["Fat metabolism research", "Cartilage repair models"],
    researchSummary: `Development for obesity was abandoned after trials failed to show meaningful efficacy; it remains unapproved. ${HEDGE}`,
    safetyNotes: [
      ...UNREVIEWED_BASE,
      "Failed its original clinical development program for weight loss.",
      WADA_NOTE,
    ],
    relatedTerms: ["Analog", "Clinical Trial"],
  },
  {
    code: "5A",
    name: "5-Amino-1MQ",
    fullName: "5-Amino-1-Methylquinolinium",
    category: "Metabolic & GLP-1",
    legalStatus: "RUO",
    whatItIs:
      "A small molecule (not a peptide) that inhibits the NNMT enzyme, studied in preclinical models for effects on cellular energy metabolism.",
    commonlyResearchedFor: ["Cellular metabolism research", "NNMT inhibition"],
    researchSummary: `Evidence is limited to animal and cell studies; there are no published human trials. ${HEDGE}`,
    safetyNotes: [
      ...RUO_BASE,
      "Not actually a peptide: it's a small-molecule enzyme inhibitor.",
      "No human safety data exists.",
    ],
    relatedTerms: ["RUO", "In Vitro"],
  },

  // ── Skin & Pigment ──────────────────────────────────────────────────
  {
    code: "GHK",
    name: "GHK-Cu",
    fullName: "Copper Tripeptide-1",
    category: "Skin & Pigment",
    legalStatus: "Not Reviewed",
    whatItIs:
      "A naturally occurring copper-binding peptide studied for skin repair and collagen signaling; widely used in topical cosmetic formulations.",
    commonlyResearchedFor: ["Skin repair signaling", "Collagen production (topical research)"],
    researchSummary: `Reasonably well-studied topically; injectable use is far less researched and not approved. ${HEDGE}`,
    safetyNotes: [
      ...UNREVIEWED_BASE,
      "Topical cosmetic use is different from injectable use, which is not approved.",
    ],
    relatedTerms: ["Bioavailability", "Endogenous"],
  },
  {
    code: "MT-II",
    name: "Melanotan II",
    fullName: "Melanotan II",
    category: "Skin & Pigment",
    legalStatus: "RUO",
    whatItIs: "A synthetic analog of alpha-MSH originally studied for skin pigmentation.",
    commonlyResearchedFor: ["Pigmentation research"],
    researchSummary: `Not approved for human use in the US; the FDA has issued public warnings about unapproved injectable versions. ${HEDGE}`,
    safetyNotes: [
      ...RUO_BASE,
      "The FDA has issued public warnings about unapproved injectable versions.",
    ],
    relatedTerms: ["RUO", "Analog"],
  },
  {
    code: "MT-I",
    name: "Melanotan I",
    fullName: "Afamelanotide",
    category: "Skin & Pigment",
    legalStatus: "FDA-Approved",
    whatItIs:
      "An alpha-MSH analog; its branded implant form is FDA-approved for a rare light-sensitivity condition (erythropoietic protoporphyria).",
    commonlyResearchedFor: [
      "Pigmentation research",
      "Light sensitivity (under its approved brand)",
    ],
    researchSummary: `The approved implant has a defined clinical trial base for one rare condition; non-branded injectable versions sold online are unapproved. ${HEDGE}`,
    safetyNotes: [
      ...FDA_BASE,
      "Approval covers a rare condition via a physician-administered implant, not cosmetic tanning.",
    ],
    relatedTerms: ["Analog", "Agonist"],
  },
  {
    code: "ARG",
    name: "Argireline",
    fullName: "Acetyl Hexapeptide-8",
    category: "Skin & Pigment",
    legalStatus: "Not Reviewed",
    whatItIs:
      "A cosmetic peptide used in topical serums, studied for reducing the appearance of expression lines by modulating muscle-contraction signaling at the skin surface.",
    commonlyResearchedFor: ["Topical appearance-of-wrinkles research"],
    researchSummary: `Studied almost exclusively as a topical cosmetic ingredient; evidence supports modest cosmetic effects, not structural change. ${HEDGE}`,
    safetyNotes: [
      ...UNREVIEWED_BASE,
      "Studied for topical use only: injectable use is not a researched or approved route.",
    ],
    relatedTerms: ["Bioavailability"],
  },

  // ── Longevity & Cellular ────────────────────────────────────────────
  {
    code: "EPI",
    name: "Epithalon",
    fullName: "Epithalon (Epitalon)",
    category: "Longevity & Cellular",
    legalStatus: "RUO",
    whatItIs:
      "A synthetic tetrapeptide studied in early research for a proposed role in telomerase activity and aging biology.",
    commonlyResearchedFor: ["Cellular aging research"],
    researchSummary: `Almost entirely preclinical; treat longevity claims with significant caution. ${HEDGE}`,
    safetyNotes: [
      ...RUO_BASE,
      "No established human safety profile; long-term effects are unknown.",
    ],
    relatedTerms: ["RUO", "Telomerase"],
  },
  {
    code: "MOTS",
    name: "MOTS-c",
    fullName: "Mitochondrial Open-Reading-Frame of the 12S rRNA-c",
    category: "Longevity & Cellular",
    legalStatus: "RUO",
    whatItIs:
      "A peptide encoded by mitochondrial DNA, studied for its role in cellular energy regulation and exercise-mimetic effects in animal models.",
    commonlyResearchedFor: [
      "Mitochondrial function research",
      "Metabolic flexibility models",
      "Exercise-response research",
    ],
    researchSummary: `Early human trials have begun for related compounds, but MOTS-c itself remains preclinical-to-early-phase. ${HEDGE}`,
    safetyNotes: [...RUO_BASE, WADA_NOTE],
    relatedTerms: ["Mitochondria", "RUO", "Endogenous"],
  },
  {
    code: "SS-31",
    name: "SS-31",
    fullName: "Elamipretide (SS-31)",
    category: "Longevity & Cellular",
    legalStatus: "FDA-Approved",
    whatItIs:
      "A mitochondria-targeted peptide, also known by its drug name elamipretide. It received accelerated FDA approval in 2025 for Barth syndrome; other uses remain investigational.",
    commonlyResearchedFor: ["Mitochondrial disease (clinical trials)", "Cellular energy research"],
    researchSummary: `One of the more clinically studied compounds in this library. Approval covers Barth syndrome only, and results in other conditions have been mixed. ${HEDGE}`,
    safetyNotes: [
      "FDA-approved only as prescription elamipretide for Barth syndrome.",
      "Products sold online as SS-31 are outside the regulated supply chain.",
      "Talk to a licensed physician before acting on anything in this app.",
    ],
    relatedTerms: ["Mitochondria", "Clinical Trial"],
  },
  {
    code: "HUM",
    name: "Humanin",
    fullName: "Humanin",
    category: "Longevity & Cellular",
    legalStatus: "RUO",
    whatItIs:
      "A mitochondria-derived peptide studied for cytoprotective signaling, the idea that it helps cells resist stress and programmed death in lab models.",
    commonlyResearchedFor: ["Cellular stress resistance", "Neuroprotection models"],
    researchSummary: `Entirely preclinical; most data comes from cell and animal models of age-related disease. ${HEDGE}`,
    safetyNotes: RUO_BASE,
    relatedTerms: ["Mitochondria", "Endogenous", "RUO"],
  },
  {
    code: "FOXO",
    name: "FOXO4-DRI",
    fullName: "FOXO4-D-Retro-Inverso Peptide",
    category: "Longevity & Cellular",
    legalStatus: "RUO",
    whatItIs:
      "A research peptide designed in the lab to disrupt the FOXO4–p53 interaction, studied in mice for clearing senescent ('zombie') cells.",
    commonlyResearchedFor: ["Cellular senescence research"],
    researchSummary: `Famous from a single line of mouse studies; there is no human data, and senolytic science is still young. ${HEDGE}`,
    safetyNotes: [
      ...RUO_BASE,
      "Zero human safety or efficacy data, all findings are from animal models.",
    ],
    relatedTerms: ["In Vitro", "RUO"],
  },
  {
    code: "THYM",
    name: "Thymalin",
    fullName: "Thymalin (Thymic Extract Complex)",
    category: "Longevity & Cellular",
    legalStatus: "Not Reviewed",
    whatItIs:
      "A thymic-peptide preparation used in some countries outside the US, studied in older Russian literature for immune and aging-related endpoints.",
    commonlyResearchedFor: ["Immune aging research (non-US literature)"],
    researchSummary: `Most cited studies are decades old, non-English, and below modern evidence standards; treat claims cautiously. ${HEDGE}`,
    safetyNotes: [
      ...UNREVIEWED_BASE,
      "Evidence base does not meet modern clinical trial standards.",
    ],
    relatedTerms: ["Not FDA-Approved", "Clinical Trial"],
  },

  // ── Immune & Vitality ───────────────────────────────────────────────
  {
    code: "TA-1",
    name: "Thymosin Alpha-1",
    fullName: "Thymosin Alpha-1",
    category: "Immune & Vitality",
    legalStatus: "Not Reviewed",
    whatItIs:
      "A thymic peptide studied for immune-modulating effects; approved as a prescription drug in some countries outside the US.",
    commonlyResearchedFor: ["Immune response research"],
    researchSummary: `More established outside the US; not FDA-approved domestically. ${HEDGE}`,
    safetyNotes: [
      ...UNREVIEWED_BASE,
      "Approved in some countries outside the US; not FDA-approved domestically.",
    ],
    relatedTerms: ["Not FDA-Approved", "Endogenous"],
  },
  {
    code: "LL-37",
    name: "LL-37",
    fullName: "Cathelicidin LL-37",
    category: "Immune & Vitality",
    legalStatus: "RUO",
    whatItIs:
      "A naturally occurring antimicrobial peptide made by the human immune system, studied for broad antimicrobial and immune-signaling activity.",
    commonlyResearchedFor: ["Antimicrobial research", "Immune signaling models"],
    researchSummary: `Well-characterized in lab settings as part of innate immunity; therapeutic use in humans is unstudied and unapproved. ${HEDGE}`,
    safetyNotes: [
      ...RUO_BASE,
      "Bioactive in many immune pathways; lab familiarity is not the same as a human safety profile.",
    ],
    relatedTerms: ["Endogenous", "In Vitro", "RUO"],
  },
  {
    code: "VIP",
    name: "VIP",
    fullName: "Vasoactive Intestinal Peptide",
    category: "Immune & Vitality",
    legalStatus: "Not Reviewed",
    whatItIs:
      "A naturally occurring neuropeptide involved in blood-vessel dilation and immune regulation, studied in clinical research for inflammatory and pulmonary conditions.",
    commonlyResearchedFor: [
      "Inflammatory condition research",
      "Pulmonary studies (inhaled, clinical settings)",
    ],
    researchSummary: `Real clinical research exists for inhaled and IV forms in specific diseases, but nothing is FDA-approved. ${HEDGE}`,
    safetyNotes: [
      ...UNREVIEWED_BASE,
      "Affects blood pressure and heart rate; research use has required medical monitoring.",
    ],
    relatedTerms: ["Endogenous", "Clinical Trial"],
  },

  // ── Cognitive & Mood ────────────────────────────────────────────────
  {
    code: "SMX",
    name: "Semax",
    fullName: "Semax (ACTH 4-7 Analog)",
    category: "Cognitive & Mood",
    legalStatus: "Not Reviewed",
    whatItIs:
      "A synthetic peptide analog of an ACTH fragment, used clinically in Russia and studied for attention and neuroprotection, without the hormonal effects of ACTH.",
    commonlyResearchedFor: ["Attention & focus research", "Neuroprotection models"],
    researchSummary: `Approved in Russia for certain neurological uses; Western clinical trial data is limited, so evidence quality varies. ${HEDGE}`,
    safetyNotes: [
      ...UNREVIEWED_BASE,
      "Approved in Russia and some neighboring countries; not FDA-reviewed.",
    ],
    relatedTerms: ["Analog", "Nootropic", "Not FDA-Approved"],
  },
  {
    code: "SLK",
    name: "Selank",
    fullName: "Selank (Tuftsin Analog)",
    category: "Cognitive & Mood",
    legalStatus: "Not Reviewed",
    whatItIs:
      "A synthetic analog of the immune peptide tuftsin, used in Russia as an anxiolytic and studied for calm-focus effects.",
    commonlyResearchedFor: ["Anxiety-response research", "Stress resilience models"],
    researchSummary: `Russian clinical use exists, but rigorous Western-style trials are lacking; mechanisms remain under study. ${HEDGE}`,
    safetyNotes: [...UNREVIEWED_BASE, "Approved in Russia; not FDA-reviewed."],
    relatedTerms: ["Analog", "Nootropic"],
  },
  {
    code: "DHX",
    name: "Dihexa",
    fullName: "Dihexa (N-hexanoic-Tyr-Ile-(6) aminohexanoic amide)",
    category: "Cognitive & Mood",
    legalStatus: "RUO",
    whatItIs:
      "A lab-developed peptide derived from angiotensin IV research, studied in cell and animal models for potent effects on synapse formation.",
    commonlyResearchedFor: ["Synapse formation research (preclinical)"],
    researchSummary: `Extremely early-stage: animal data only, unusually potent in models, and long-term effects are completely uncharacterized. ${HEDGE}`,
    safetyNotes: [
      ...RUO_BASE,
      "No human studies exist at all; potency in animal models cuts both ways.",
    ],
    relatedTerms: ["In Vitro", "RUO"],
  },
  {
    code: "P21",
    name: "P21",
    fullName: "P21 (CNTF-Derived Peptide)",
    category: "Cognitive & Mood",
    legalStatus: "RUO",
    whatItIs:
      "A peptide derived from ciliary neurotrophic factor research, studied in animal models of neurodegeneration for its effect on neurogenesis.",
    commonlyResearchedFor: ["Neurogenesis research (animal models)"],
    researchSummary: `Preclinical only; a small number of rodent studies drive all the interest. ${HEDGE}`,
    safetyNotes: [...RUO_BASE, "No human safety data exists."],
    relatedTerms: ["In Vitro", "RUO"],
  },
  {
    code: "DSIP",
    name: "DSIP",
    fullName: "Delta Sleep-Inducing Peptide",
    category: "Cognitive & Mood",
    legalStatus: "RUO",
    whatItIs:
      "A neuropeptide first isolated in the 1970s from rabbits in deep sleep, studied on and off for decades for sleep architecture and stress response.",
    commonlyResearchedFor: ["Sleep architecture research", "Stress response models"],
    researchSummary: `Decades of small, mixed studies; results have never been consistent enough to drive approval anywhere. ${HEDGE}`,
    safetyNotes: RUO_BASE,
    relatedTerms: ["Endogenous", "Half-life", "RUO"],
  },
  {
    code: "CBL",
    name: "Cerebrolysin",
    fullName: "Cerebrolysin (Porcine Brain-Derived Peptide Mixture)",
    category: "Cognitive & Mood",
    legalStatus: "Not Reviewed",
    whatItIs:
      "A mixture of brain-derived peptides used in some countries for stroke and dementia, with a genuinely large, but contested, clinical literature.",
    commonlyResearchedFor: ["Stroke recovery (non-US clinical use)", "Dementia research"],
    researchSummary: `Many trials exist, but independent replications are mixed and major Western regulators have not approved it. ${HEDGE}`,
    safetyNotes: [
      ...UNREVIEWED_BASE,
      "It's a biological mixture, not a single peptide, composition can vary between manufacturers.",
    ],
    relatedTerms: ["Clinical Trial", "Not FDA-Approved"],
  },

  // ── Libido & Sexual Health ──────────────────────────────────────────
  {
    code: "PT-141",
    name: "PT-141 (Bremelanotide)",
    fullName: "Bremelanotide",
    category: "Libido & Sexual Health",
    legalStatus: "FDA-Approved",
    whatItIs:
      "A melanocortin receptor agonist; its active ingredient is FDA-approved under a specific brand for a defined condition, though compounded versions are commonly sold as research chemicals.",
    commonlyResearchedFor: ["Sexual arousal response research (under its approved brand)"],
    researchSummary: `A clinical trial base exists for the approved indication; compounded versions carry less oversight. ${HEDGE}`,
    safetyNotes: [
      ...FDA_BASE,
      "Can raise blood pressure; compounded versions carry less oversight.",
    ],
    relatedTerms: ["RUO", "Agonist", "Receptor"],
  },
  {
    code: "KISS",
    name: "Kisspeptin-10",
    fullName: "Kisspeptin-10",
    category: "Libido & Sexual Health",
    legalStatus: "RUO",
    whatItIs:
      "A fragment of the naturally occurring kisspeptin hormone, studied for its role as a master switch of the reproductive hormone axis.",
    commonlyResearchedFor: [
      "Reproductive hormone signaling",
      "Fertility research (clinical settings)",
    ],
    researchSummary: `Legitimate early-phase human studies exist for fertility applications, but it is investigational everywhere. ${HEDGE}`,
    safetyNotes: [
      ...RUO_BASE,
      "Directly influences reproductive hormones; human use belongs in clinical research.",
    ],
    relatedTerms: ["Endogenous", "Clinical Trial", "RUO"],
  },
  {
    code: "OXY",
    name: "Oxytocin",
    fullName: "Oxytocin",
    category: "Libido & Sexual Health",
    legalStatus: "FDA-Approved",
    whatItIs:
      "A naturally occurring peptide hormone; the FDA-approved form is used in hospital obstetric care, while other formulations studied for social-bonding research remain unapproved.",
    commonlyResearchedFor: [
      "Social bonding & trust research",
      "Labor induction (approved hospital use)",
    ],
    researchSummary: `Approved and essential in obstetrics; behavioral-science findings for intranasal use have proven hard to replicate. ${HEDGE}`,
    safetyNotes: [
      ...FDA_BASE,
      "The approved form is an IV hospital drug, unapproved sprays and troches are a different, unstudied product class.",
    ],
    relatedTerms: ["Endogenous", "Bioavailability"],
  },
];

export const CORE_PEPTIDE_COUNT = CORE_PEPTIDES.length;
export const PEPTIDES: Peptide[] = [...CORE_PEPTIDES, ...EXTENDED_PEPTIDES];

export const GLOSSARY: GlossaryTerm[] = [
  {
    term: "503A/503B",
    definition:
      "FDA designations for pharmacy compounding that determine what a licensed pharmacy may legally prepare.",
  },
  {
    term: "Agonist",
    definition:
      "A substance that binds to a receptor and switches it on, mimicking the body's own signal.",
  },
  {
    term: "Amino Acid",
    definition:
      "The building blocks of peptides and proteins; a peptide is a short chain of amino acids.",
  },
  {
    term: "Analog",
    definition:
      "A lab-modified version of a natural molecule, changed to last longer, bind better, or behave differently.",
  },
  {
    term: "Antagonist",
    definition:
      "A substance that binds to a receptor and blocks it, preventing the usual signal from getting through.",
  },
  {
    term: "Bioavailability",
    definition:
      "How much of a substance actually reaches circulation in an active form, the reason most peptides can't simply be swallowed.",
  },
  {
    term: "Clinical Trial",
    definition:
      "A formal, regulated study in humans. Phase 1 checks safety, Phase 2 looks for effect, Phase 3 confirms it at scale before approval.",
  },
  {
    term: "Compounding",
    definition:
      "When a licensed pharmacy prepares a customized version of a drug for an individual patient, legal in narrow circumstances, heavily restricted for many peptides.",
  },
  {
    term: "Endogenous",
    definition:
      "Made naturally by your own body, the opposite of something introduced from outside.",
  },
  {
    term: "GHRH",
    definition:
      "Growth Hormone-Releasing Hormone, a signal that tells the pituitary gland to release growth hormone.",
  },
  {
    term: "GLP-1",
    definition:
      "Glucagon-Like Peptide-1: a hormone/receptor target involved in blood sugar and appetite regulation.",
  },
  {
    term: "Half-life",
    definition: "The time it takes for half of a substance to clear from the body.",
  },
  {
    term: "In Vitro",
    definition:
      'Studied "in glass" : in a dish or test tube, not in a living organism. The earliest and weakest form of evidence.',
  },
  {
    term: "In Vivo",
    definition:
      "Studied in a living organism: stronger evidence than in-vitro work, but animal results often don't translate to humans.",
  },
  {
    term: "Lyophilized",
    definition:
      "Freeze-dried into a stable powder, the form most research peptides are shipped in before reconstitution.",
  },
  {
    term: "Mitochondria",
    definition:
      "The structures inside cells that produce energy; a growing focus of peptide research.",
  },
  {
    term: "Nootropic",
    definition:
      "A broad, informal label for substances claimed to affect cognition, memory, or focus.",
  },
  {
    term: "Not FDA-Approved",
    definition:
      "The substance has not gone through FDA review and approval for the use being discussed.",
  },
  {
    term: "Peptide",
    definition:
      "A short chain of amino acids: smaller than a protein. Insulin is a famous example.",
  },
  {
    term: "Placebo",
    definition:
      "An inactive substance given for comparison in trials; the reason anecdote alone can't prove a peptide does anything.",
  },
  {
    term: "Receptor",
    definition:
      "A protein on a cell's surface that receives chemical signals, the 'lock' that peptides act as 'keys' for.",
  },
  {
    term: "Reconstitution",
    definition: "Mixing a freeze-dried peptide powder with liquid to prepare it for research use.",
  },
  {
    term: "RUO",
    definition:
      "Research Use Only: a label meaning a substance is sold for lab research, not approved or labeled for human use.",
  },
  {
    term: "Secretagogue",
    definition: "A substance that triggers another substance, like a hormone, to be released.",
  },
  {
    term: "Subcutaneous",
    definition:
      "Into the fat layer just under the skin, the route most injectable peptides are studied with.",
  },
  {
    term: "Telomerase",
    definition:
      "An enzyme that maintains the protective caps on chromosomes; a major focus, and source of hype, in aging research.",
  },
  {
    term: "WADA",
    definition:
      "The World Anti-Doping Agency: its prohibited list bans many peptides in competitive sport, even ones sold legally as research chemicals.",
  },
];

/** "Frequently looked up" ordering on Home */
export const FEATURED_CODES = ["BPC", "SEMA", "TIRZ", "TB", "IPA", "GHK", "RETA", "SMX"];

export function getPeptide(code: string): Peptide | undefined {
  return PEPTIDES.find((p) => p.code.toLowerCase() === code.toLowerCase());
}

export function getFeatured(): Peptide[] {
  return FEATURED_CODES.map((c) => getPeptide(c)).filter((p): p is Peptide => Boolean(p));
}

export function getByCategory(category: string): Peptide[] {
  return PEPTIDES.filter((p) => p.category === category);
}

export function categoryCount(category: string): number {
  return getByCategory(category).length;
}

/* ---- NeoViv IV therapy (the service behind this guide) ---- */

export const NEOVIV_URL = "https://neoviv.app";
export const SUPPORT_EMAIL = "support@neoviv.app";

export const INFUSION_INTRO =
  "An IV (intravenous) infusion delivers fluids, electrolytes, and vitamins directly into the bloodstream through a small drip, the same delivery method hospitals rely on, adapted by NeoViv into a calm, concierge wellness visit.";

export interface InfusionPoint {
  title: string;
  detail: string;
}

/** Order pairs with the icon list on the Infusions screen. */
export const INFUSION_BENEFITS: InfusionPoint[] = [
  {
    title: "Rapid hydration",
    detail:
      "Fluids reach the bloodstream immediately, rehydrating far faster than drinking water alone when you're already depleted.",
  },
  {
    title: "Full absorption",
    detail:
      "Digestion breaks down much of an oral supplement. IV delivery bypasses the gut, so close to 100% of each nutrient stays available.",
  },
  {
    title: "Natural energy",
    detail:
      "B-vitamins and amino blends support the body's own energy production: no caffeine spike, no crash.",
  },
  {
    title: "Faster recovery",
    detail:
      "Electrolytes and antioxidants replenish what training, heat, and long South Florida days take out of you.",
  },
  {
    title: "Immune support",
    detail:
      "Vitamin C, zinc, and other micronutrients play well-documented roles in normal immune function.",
  },
  {
    title: "Travel & events",
    detail:
      "A favorite before and after flights, festivals, and race weekends, when you need to feel right on a schedule.",
  },
];

/** Order pairs with the icon list on the Infusions screen. */
export const INFUSION_STEPS: InfusionPoint[] = [
  {
    title: "Book online",
    detail:
      "Choose a treatment and a time at neoviv.app. A short health review makes sure the drip is a good fit.",
  },
  {
    title: "A nurse comes to you",
    detail:
      "A licensed NeoViv nurse arrives at your home, hotel, office, gym, or event, anywhere across South Florida.",
  },
  {
    title: "Relax for 45–60 min",
    detail:
      "The drip runs while you rest, work, or get ready. Most people step straight back into their day.",
  },
];

export const INFUSION_SAFETY_NOTE =
  "Every NeoViv infusion is administered by a licensed nurse after a health review. This page is educational, not medical advice, talk to a qualified clinician about what's right for you.";

/* ---- Membership ---- */

export const MEMBERSHIP_PRICE = "$4.99";
export const MEMBERSHIP_LIFETIME_PRICE = "$99.99";
export const MEMBERSHIP_TRIAL_DAYS = 3;

/**
 * Order pairs with the icon list on the Membership screen. Membership covers
 * Droppy (the AI guide) plus the deals tier. The reference itself (library,
 * profiles, drip menu, deep-dives, glossary, saved) is free for everyone,
 * always.
 */
export const MEMBERSHIP_PERKS: InfusionPoint[] = [
  {
    title: "Droppy, unlocked",
    detail: "Unlimited answers from the AI guide: dosing context, mechanisms, interactions, and where things live in the guide.",
  },
  {
    title: "30% off your first drip",
    detail: "Members get launch pricing on their first NeoViv infusion, code NEODROP30 at booking.",
  },
  {
    title: "Members-only drip pricing",
    detail: "Monthly deals on recovery, energy, glow, and reset infusions across South Florida.",
  },
  {
    title: "The Drop newsletter",
    detail: "New drips, fresh research in plain language, and member deals, first, in your inbox.",
  },
  {
    title: "Priority booking",
    detail: "First dibs on weekend, event, and group slots when the schedule fills up.",
  },
];

/* ---- Youth-focused infusion pillars ---- */

/** Order pairs with the icon list on the Infusions screen. */
export const INFUSION_PILLARS: InfusionPoint[] = [
  {
    title: "Recovery & performance",
    detail:
      "Fluids, electrolytes, and aminos to help you bounce back from training, long runs, and everything in between.",
  },
  {
    title: "Energy & focus",
    detail:
      "B-vitamins and NAD+ support your cells' own energy production: locked in, without the caffeine crash.",
  },
  {
    title: "Skin & glow",
    detail:
      "Deep hydration plus antioxidants like glutathione and vitamin C, the inside-out glow routine.",
  },
  {
    title: "Reset & immunity",
    detail:
      "The morning-after, post-flight, pre-festival reset: fluids, zinc, and vitamin C when you need to feel human on a schedule.",
  },
];

/* ---- Drip deep-dives (members-only guides) ---- */

export interface DripGuideSection {
  heading: string;
  body: string;
}

export interface DripGuide {
  slug: string;
  title: string;
  minutes: string;
  teaser: string;
  sections: DripGuideSection[];
}

export const DRIP_GUIDES: DripGuide[] = [
  {
    slug: "recovery-playbook",
    title: "The Recovery Playbook",
    minutes: "3 min read",
    teaser:
      "Hard training drains more than your legs, here's what a recovery drip puts back, and when to book it.",
    sections: [
      {
        heading: "What training takes out",
        body: "Intense sessions burn through fluids, electrolytes, and amino acids, and generate oxidative stress. You feel it as soreness, heavy legs, and flat energy the next day. Food and water replace all of this eventually, digestion just takes the scenic route.",
      },
      {
        heading: "What goes in a recovery drip",
        body: "Recovery-style infusions typically combine fluids and electrolytes with amino blends, B-vitamins, and antioxidants such as vitamin C or glutathione. IV delivery bypasses the gut, so those nutrients are fully available to your bloodstream within the session rather than over hours.",
      },
      {
        heading: "Timing it",
        body: "Most people book within a day of a big effort, after races, tournaments, or a heavy training block. Think of it as a head start on the recovery your body is already doing, not a replacement for sleep, protein, and rest days.",
      },
    ],
  },
  {
    slug: "nad-energy-molecule",
    title: "NAD+ & the Energy Molecule",
    minutes: "3 min read",
    teaser:
      "The coenzyme behind cellular energy, why it trends, and what to realistically expect from a session.",
    sections: [
      {
        heading: "What NAD+ actually is",
        body: "NAD+ (nicotinamide adenine dinucleotide) is a coenzyme found in every cell, central to turning food into ATP, your cells' energy currency. Levels naturally decline with age, which is one reason it has become a longevity-world favorite.",
      },
      {
        heading: "Why people infuse it",
        body: "Oral NAD+ is largely broken down in digestion, which is why clinics deliver it by IV or injection. People commonly report clearer energy and focus in the days after a session; research into its broader effects is active but still early.",
      },
      {
        heading: "Setting expectations",
        body: "An NAD+ drip runs slower than a hydration drip, often one to two hours, because fast infusion can cause temporary flushing or nausea. It's a 'feel it build over days' drip, not an instant buzz.",
      },
    ],
  },
  {
    slug: "glow-guide",
    title: "The Glow Guide",
    minutes: "2 min read",
    teaser:
      "Glutathione, vitamin C, and what 'skin from within' actually means: beyond the filter.",
    sections: [
      {
        heading: "Skin starts with hydration",
        body: "Dehydrated skin looks dull, full stop. IV fluids restore hydration quickly, which is part of why people notice a fresher look the same day. The rest of the glow story is antioxidants.",
      },
      {
        heading: "The antioxidant duo",
        body: "Glutathione is the body's master antioxidant, and vitamin C supports normal collagen formation. Together they're the backbone of most glow-style drips, studied for roles in skin brightness and oxidative stress, with research still developing.",
      },
    ],
  },
  {
    slug: "morning-after-reset",
    title: "The Morning-After Reset",
    minutes: "2 min read",
    teaser: "Festivals, flights, and big nights, the plain science of bouncing back fast.",
    sections: [
      {
        heading: "Why you feel wrecked",
        body: "Alcohol and long travel days are both dehydration multipliers: fluid loss, electrolyte imbalance, poor sleep, and inflammation stack up into the classic 'never again' morning.",
      },
      {
        heading: "What a reset drip does",
        body: "A reset-style infusion rehydrates directly and typically adds B-vitamins, vitamin C, and sometimes anti-nausea support. It won't erase last night, but replacing what you lost is the fastest route back to functional.",
      },
    ],
  },
];

/* ---- Drip menu: infusion types on the US market ---- */

export interface InfusionType {
  slug: string;
  name: string;
  aka: string;
  /** One of INFUSION_TYPE_CATEGORIES. */
  category: string;
  session: string;
  inside: string[];
  tagline: string;
  whatItDoes: string;
  goodFor: string[];
}

export const INFUSION_TYPE_CATEGORIES = [
  "Recovery",
  "Energy",
  "Glow",
  "Immunity",
  "Clinical",
] as const;

export const INFUSION_TYPES: InfusionType[] = [
  {
    slug: "myers-cocktail",
    name: "Myers' Cocktail",
    aka: "The OG",
    category: "Energy",
    session: "45–60 min",
    inside: ["Magnesium", "Calcium", "B-complex", "B12", "Vitamin C"],
    tagline: "The original IV vitamin drip: a 1960s formula that started the entire industry.",
    whatItDoes:
      "Named for Baltimore physician John Myers, this is the blueprint most modern drips are built on: magnesium, calcium, B-vitamins, and vitamin C delivered straight to the bloodstream. It's the all-rounder: people reach for it for general energy, immune support, and those weeks when everything feels like a lot. Research on the formula itself is limited, but each ingredient has well-documented roles in normal energy metabolism and immune function.",
    goodFor: ["First-timers", "All-around reset", "Low-energy weeks"],
  },
  {
    slug: "pure-hydration",
    name: "Pure Hydration",
    aka: "The classic",
    category: "Recovery",
    session: "30–45 min",
    inside: ["Saline or Lactated Ringer's", "Electrolytes"],
    tagline:
      "Just fluids and electrolytes: the same foundation hospitals use, minus the waiting room.",
    whatItDoes:
      "The simplest drip on the menu and the backbone of every other one. When you're already depleted by heat, flights, training, or a stomach bug, drinking water has to queue behind digestion. IV fluids skip the line, restoring hydration directly. No vitamins, no extras, no mystery: this is the drip for 'I just need to feel human again.'",
    goodFor: ["Heat days", "Post-flight", "Sweat-heavy workouts"],
  },
  {
    slug: "nad-plus",
    name: "NAD+",
    aka: "The longevity drip",
    category: "Energy",
    session: "1–2 hrs",
    inside: ["NAD+ (nicotinamide adenine dinucleotide)"],
    tagline:
      "The coenzyme your cells use to make energy, slow-dripped, because fast isn't the point.",
    whatItDoes:
      "NAD+ sits at the center of how cells turn food into ATP, your energy currency, and levels naturally decline with age, which is why oral precursors like NMN and NR became supplement staples. IV NAD+ skips digestion entirely (oral NAD+ is largely broken down before it lands). Sessions run slow, one to two hours, because a fast drip can cause temporary flushing, chest pressure, or nausea, nurses pace it to how you feel, and clinics often schedule it as a short series rather than a one-off. People commonly describe clearer energy and focus building over the days after; broader longevity research is active but still early.",
    goodFor: ["Deep energy", "Focus blocks", "Longevity-curious", "Series programs"],
  },
  {
    slug: "b12-energy",
    name: "B12 Energy",
    aka: "The spark",
    category: "Energy",
    session: "30–45 min",
    inside: ["Vitamin B12", "B-complex", "Fluids"],
    tagline: "B-vitamins that support your body's own energy production: no caffeine, no crash.",
    whatItDoes:
      "B12 supports normal red blood cell formation and cellular energy production, and it's famously hard to get enough of on plant-based diets, it's found almost entirely in animal foods. A B12 drip restocks it directly. This is the 'locked in without the jitters' option: steady support for your cells' energy machinery rather than a stimulant spike.",
    goodFor: ["Plant-based diets", "Study sessions", "Busy weeks"],
  },
  {
    slug: "athletic-recovery",
    name: "Athletic Recovery",
    aka: "The comeback",
    category: "Recovery",
    session: "45–60 min",
    inside: ["Fluids", "Electrolytes", "Amino blend", "Magnesium", "B vitamins", "Vitamin C"],
    tagline: "Fluids, aminos, and electrolytes to replace what hard training actually takes.",
    whatItDoes:
      "Intense sessions drain fluids, electrolytes, and amino acids while generating oxidative stress, that's the soreness and heavy legs the next day. Recovery drips combine rehydration with amino blends (the building blocks of muscle repair), magnesium, and antioxidants like vitamin C. Think of it as a head start on the recovery your body is already doing, not a replacement for sleep and protein.",
    goodFor: ["Post-race", "Tournament weekends", "Heavy training blocks"],
  },
  {
    slug: "morning-after",
    name: "Morning-After Reset",
    aka: "The hangover helper",
    category: "Recovery",
    session: "45–60 min",
    inside: ["Fluids", "Electrolytes", "B vitamins", "Vitamin C", "Anti-nausea support"],
    tagline: "Festivals, weddings, big nights, the fastest route back to functional.",
    whatItDoes:
      "Alcohol is a dehydration multiplier: fluid loss, electrolyte imbalance, poor sleep, and inflammation stack into the classic 'never again' morning. A reset drip rehydrates directly, restocks B-vitamins, and can include anti-nausea support after a nurse's health review. It won't erase last night: but replacing what you lost beats waiting it out on the couch.",
    goodFor: ["Festivals", "Weddings", "Big nights out"],
  },
  {
    slug: "travel-reset",
    name: "Jet Lag & Travel Reset",
    aka: "The red-eye remedy",
    category: "Recovery",
    session: "45 min",
    inside: ["Fluids", "Electrolytes", "B-complex", "Vitamin C", "Zinc"],
    tagline: "Cabin air is desert-dry: this is the 'land and feel like yourself' drip.",
    whatItDoes:
      "A few hours at altitude dehydrates you more than you'd guess, and broken sleep compounds it. Travel drips pair direct rehydration with B-vitamins for energy metabolism and vitamin C plus zinc for normal immune function, the two things frequent flyers deplete fastest. Popular on both sides of a trip: pre-flight to start topped up, post-flight to arrive human.",
    goodFor: ["Long flights", "Work trips", "Away-game weekends"],
  },
  {
    slug: "glow",
    name: "Glow",
    aka: "The beauty drip",
    category: "Glow",
    session: "45–60 min",
    inside: ["Biotin", "Vitamin C", "Glutathione", "Fluids"],
    tagline: "Deep hydration plus the antioxidant duo, the inside-out glow routine.",
    whatItDoes:
      "Dehydrated skin looks dull, full stop, so glow drips start with direct rehydration, then add the antioxidants. Biotin supports normal hair and skin, vitamin C supports normal collagen formation, and glutathione is the body's own master antioxidant. It's the favorite before events, shoots, and weddings: a same-week freshness that works from the bloodstream out, not the filter down.",
    goodFor: ["Events", "Photoshoots", "Skincare maximalists"],
  },
  {
    slug: "glutathione-push",
    name: "Glutathione",
    aka: "The master antioxidant",
    category: "Glow",
    session: "15–30 min",
    inside: ["Glutathione"],
    tagline: "Your body's own master antioxidant, topped up, solo or stacked onto another drip.",
    whatItDoes:
      "Glutathione is made by your body and defends cells against oxidative stress, but production dips with age, stress, and hard training. IV delivery raises blood levels far more reliably than oral supplements, which digestion largely breaks down. It's often given as a quick 'push' after a hydration or glow drip, and is studied for roles in detoxification pathways and skin brightness.",
    goodFor: ["Glow stacks", "Recovery add-on", "Antioxidant support"],
  },
  {
    slug: "immunity",
    name: "Immunity",
    aka: "The shield",
    category: "Immunity",
    session: "45–60 min",
    inside: ["Vitamin C", "Zinc", "Vitamin D", "Fluids"],
    tagline:
      "The immune-function trio: for cold season, travel season, and everyone's-coughing season.",
    whatItDoes:
      "Vitamin C, zinc, and vitamin D each have well-documented roles in normal immune function, this drip simply delivers them without the gut as a middleman. It won't make you invincible (nothing will), but keeping these nutrients topped up is one of the more evidence-backed things you can do when the office starts dropping like flies.",
    goodFor: ["Cold season", "Pre-travel", "Everyone's coughing"],
  },
  {
    slug: "high-dose-vitamin-c",
    name: "High-Dose Vitamin C",
    aka: "The big C",
    category: "Immunity",
    session: "60–90 min",
    inside: ["High-dose vitamin C"],
    tagline: "Antioxidant support at blood levels you simply can't reach with a gummy.",
    whatItDoes:
      "Oral vitamin C absorption plateaus, your gut caps how much gets through. IV delivery pushes blood levels many times higher, where vitamin C acts as a potent antioxidant. It's a staple of integrative clinics, and research continues into its wider roles. Higher doses require a nurse's health review first, which NeoViv handles as part of booking.",
    goodFor: ["Intensive immune support", "Recovery support", "Antioxidant reset"],
  },
  {
    slug: "magnesium-calm",
    name: "Magnesium Calm",
    aka: "The chill drip",
    category: "Recovery",
    session: "30–45 min",
    inside: ["Magnesium", "Fluids"],
    tagline: "The relaxation mineral: for tense shoulders, restless nights, and wired weeks.",
    whatItDoes:
      "Magnesium supports normal muscle relaxation and nervous-system function, and modern diets run chronically low on it. IV magnesium bypasses the digestive upset that high-dose oral magnesium can cause. People reach for it during high-stress stretches, for muscle tightness, and as an evening wind-down, it's the closest a drip gets to a deep exhale.",
    goodFor: ["Tense weeks", "Muscle tightness", "Wind-down support"],
  },
  {
    slug: "migraine-relief",
    name: "Migraine & Head Relief",
    aka: "The head-clearer",
    category: "Clinical",
    session: "45–60 min",
    inside: ["Magnesium", "Fluids", "Anti-nausea support", "Pain support"],
    tagline: "The ER-style 'headache cocktail,' adapted for a calm room and a nurse at your side.",
    whatItDoes:
      "Emergency departments have long used IV combinations, fluids, magnesium, and symptom-targeted support, for severe headaches and migraines. The concierge version brings the same idea to your couch, minus the fluorescent lights. Because this drip involves medication-level support, it always follows a health review, and recurring migraines deserve a real workup with your clinician.",
    goodFor: ["Migraine-prone", "Tension-heavy weeks", "After a health review"],
  },
  {
    slug: "iron-infusion",
    name: "Iron Infusion",
    aka: "The rebuild",
    category: "Clinical",
    session: "60+ min",
    inside: ["Iron (clinical formulation)", "Fluids"],
    tagline: "For diagnosed low iron: the clinical fix when oral supplements aren't cutting it.",
    whatItDoes:
      "Iron deficiency is one of the most common nutrient gaps in the US, especially among women and endurance athletes, and oral iron is famously rough on the stomach and slow to work. IV iron rebuilds stores directly, with energy typically improving over the following weeks. This one is strictly clinical: it requires lab work showing deficiency and medical oversight, not just feeling tired.",
    goodFor: ["Diagnosed low iron", "Always tired, confirmed by labs", "When oral iron fails"],
  },
  {
    slug: "alpha-lipoic-acid",
    name: "Alpha-Lipoic Acid",
    aka: "The amplifier",
    category: "Clinical",
    session: "30–45 min",
    inside: ["Alpha-lipoic acid", "Fluids"],
    tagline: "The antioxidant that recharges other antioxidants, including glutathione itself.",
    whatItDoes:
      "Alpha-lipoic acid (ALA) is unusual among antioxidants: it works in both water and fat environments, and it helps regenerate other antioxidants like glutathione and vitamin C back into active form. It's studied for roles in nerve health and oxidative stress, and clinics often pair it with glutathione in antioxidant-focused protocols. Research is promising but still developing.",
    goodFor: ["Antioxidant protocols", "Pairs with glutathione", "Oxidative-stress support"],
  },
  {
    slug: "lipo-mic",
    name: "Lipo (MIC) Metabolism",
    aka: "The metabolism blend",
    category: "Energy",
    session: "30–45 min",
    inside: ["Methionine", "Inositol", "Choline", "B12", "Fluids"],
    tagline: "Nutrients that support normal fat metabolism, a training partner, not a shortcut.",
    whatItDoes:
      "MIC stands for methionine, inositol, and choline, nutrients involved in how the body processes fats, usually paired with B12. Honest framing: these support normal metabolism, and they work best alongside training and nutrition, not instead of them. People typically book it as part of a broader program rather than a one-off.",
    goodFor: ["Training programs", "Metabolism support", "Structured plans"],
  },
];
