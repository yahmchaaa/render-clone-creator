/*
 * neoviv mock content layer.
 *
 * Backend/data is handled separately — this module is the swappable seam.
 * Replace these static exports with fetchers later; components only depend
 * on the types and accessor functions below.
 */

export type LegalStatus = "RUO" | "FDA-Approved" | "Not Reviewed";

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
  "Libido & Sexual Health",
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

const HEDGE =
  "Treat anecdotal or forum claims with caution, and don't treat this page as a recommendation to use anything.";

export const PEPTIDES: Peptide[] = [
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
    safetyNotes: [
      ...RUO_BASE,
      "BPC-157 is prohibited in competitive sport under WADA rules.",
    ],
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
    code: "CJC",
    name: "CJC-1295",
    fullName: "CJC-1295 (GHRH Analog)",
    category: "Growth Hormone",
    legalStatus: "RUO",
    whatItIs:
      "A growth-hormone-releasing hormone (GHRH) analog studied for its effect on the body's natural GH pulses.",
    commonlyResearchedFor: [
      "Growth hormone signaling",
      "Often studied alongside GH secretagogues",
    ],
    researchSummary: `Most evidence comes from early-phase and preclinical research; it is not approved for human use. ${HEDGE}`,
    safetyNotes: [
      ...RUO_BASE,
      "GH-affecting peptides are prohibited in competitive sport under WADA rules.",
    ],
    relatedTerms: ["GHRH", "RUO", "Secretagogue"],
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
      ...RUO_BASE,
      "The earlier branded formulation was discontinued; current compounded versions are not FDA-approved.",
    ],
    relatedTerms: ["GHRH", "503A/503B"],
  },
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
    relatedTerms: ["GLP-1", "503A/503B"],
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
    relatedTerms: ["GLP-1", "503A/503B"],
  },
  {
    code: "GHK",
    name: "GHK-Cu",
    fullName: "Copper Tripeptide-1",
    category: "Skin & Pigment",
    legalStatus: "Not Reviewed",
    whatItIs:
      "A naturally occurring copper-binding peptide studied for skin repair and collagen signaling; widely used in topical cosmetic formulations.",
    commonlyResearchedFor: [
      "Skin repair signaling",
      "Collagen production (topical research)",
    ],
    researchSummary: `Reasonably well-studied topically; injectable use is far less researched and not approved. ${HEDGE}`,
    safetyNotes: [
      ...RUO_BASE,
      "Topical cosmetic use is different from injectable use, which is not approved.",
    ],
    relatedTerms: ["RUO"],
  },
  {
    code: "MT-II",
    name: "Melanotan II",
    fullName: "Melanotan II",
    category: "Skin & Pigment",
    legalStatus: "RUO",
    whatItIs:
      "A synthetic analog of alpha-MSH originally studied for skin pigmentation.",
    commonlyResearchedFor: ["Pigmentation research"],
    researchSummary: `Not approved for human use in the US; the FDA has issued public warnings about unapproved injectable versions. ${HEDGE}`,
    safetyNotes: [
      ...RUO_BASE,
      "The FDA has issued public warnings about unapproved injectable versions.",
    ],
    relatedTerms: ["RUO"],
  },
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
    relatedTerms: ["RUO"],
  },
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
      ...RUO_BASE,
      "Approved in some countries outside the US; not FDA-approved domestically.",
    ],
    relatedTerms: ["Not FDA-Approved"],
  },
  {
    code: "PT-141",
    name: "PT-141 (Bremelanotide)",
    fullName: "Bremelanotide",
    category: "Libido & Sexual Health",
    legalStatus: "FDA-Approved",
    whatItIs:
      "A melanocortin receptor agonist; its active ingredient is FDA-approved under a specific brand for a defined condition, though compounded versions are commonly sold as research chemicals.",
    commonlyResearchedFor: [
      "Sexual arousal response research (under its approved brand)",
    ],
    researchSummary: `A clinical trial base exists for the approved indication; compounded versions carry less oversight. ${HEDGE}`,
    safetyNotes: [
      ...FDA_BASE,
      "Can raise blood pressure; compounded versions carry less oversight.",
    ],
    relatedTerms: ["RUO"],
  },
];

export const GLOSSARY: GlossaryTerm[] = [
  {
    term: "GHRH",
    definition:
      "Growth Hormone-Releasing Hormone — a signal that tells the pituitary gland to release growth hormone.",
  },
  {
    term: "RUO",
    definition:
      "Research Use Only — a label meaning a substance is sold for lab research, not approved or labeled for human use.",
  },
  {
    term: "Secretagogue",
    definition:
      "A substance that triggers another substance, like a hormone, to be released.",
  },
  {
    term: "503A/503B",
    definition:
      "FDA designations for pharmacy compounding that determine what a licensed pharmacy may legally prepare.",
  },
  {
    term: "Half-life",
    definition:
      "The time it takes for half of a substance to clear from the body.",
  },
  {
    term: "GLP-1",
    definition:
      "Glucagon-Like Peptide-1 — a hormone/receptor target involved in blood sugar and appetite regulation.",
  },
  {
    term: "Not FDA-Approved",
    definition:
      "The substance has not gone through FDA review and approval for the use being discussed.",
  },
];

/** "Frequently looked up" ordering on Home */
export const FEATURED_CODES = ["BPC", "SEMA", "TIRZ", "TB", "IPA", "GHK"];

export function getPeptide(code: string): Peptide | undefined {
  return PEPTIDES.find((p) => p.code.toLowerCase() === code.toLowerCase());
}

export function getFeatured(): Peptide[] {
  return FEATURED_CODES.map((c) => getPeptide(c)).filter(
    (p): p is Peptide => Boolean(p),
  );
}

export function getByCategory(category: string): Peptide[] {
  return PEPTIDES.filter((p) => p.category === category);
}

export function categoryCount(category: string): number {
  return getByCategory(category).length;
}
