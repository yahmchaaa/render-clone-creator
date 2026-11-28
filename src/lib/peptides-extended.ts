/*
 * Extended catalog entries (same shape as the core 40 in data.ts).
 * Statuses: FDA-Approved = an approved US product exists; Clinical = investigational,
 * in human trials, not approved; RUO = research or cosmetic use only.
 * No dosing information belongs here.
 */
import type { LegalStatus, Peptide } from "./data";

const FDA = [
  "Approval covers specific branded products and indications only; compounded or online versions are not the same.",
  "Prescription use only, under a licensed provider's care.",
  "Talk to a licensed physician before acting on anything in this app.",
];
const CLIN = [
  "Investigational: not FDA-approved. Safety and benefit are still being studied in trials.",
  "Products sold outside of trials are not the trial drug and may not be what the label says.",
  "Talk to a licensed physician before acting on anything in this app.",
];
const RUO = [
  "Not approved by the FDA for human use.",
  'Sold as "research use only" (RUO) where applicable.',
  "Talk to a licensed physician before acting on anything in this app.",
];
const COSMETIC = [
  "Used as a cosmetic ingredient in topical skincare; not an FDA-approved drug.",
  "Cosmetic claims are not reviewed by the FDA the way drug claims are.",
  "Patch test new skincare and talk to a dermatologist about concerns.",
];
const SUPP = [
  "Sold as a dietary supplement or food ingredient; supplements are not FDA-approved for treating disease.",
  "Quality varies between brands.",
  "Talk to a licensed physician before acting on anything in this app.",
];

const SUMMARY: Record<LegalStatus | "Cosmetic" | "Supplement", string> = {
  "FDA-Approved": "Approved in the US for specific medical uses based on clinical trials. Benefits outside the approved uses are not established.",
  Clinical: "Being studied in human clinical trials. Results so far are preliminary and it is not approved for any use.",
  RUO: "Evidence is mostly from animal, cell or small early studies. Human data is limited, so treat online claims with caution.",
  "Not Reviewed": "Not reviewed by the FDA for human use in the United States.",
  Cosmetic: "Studied mainly in lab and small cosmetic studies of topical products. Effects are modest and vary.",
  Supplement: "Studied as a food or supplement ingredient. Evidence quality varies by use.",
};

type Kind = LegalStatus | "Cosmetic" | "Supplement";
function e(
  code: string, name: string, fullName: string, category: string, kind: Kind,
  whatItIs: string, helps: string[], extraNote?: string, terms: string[] = [],
): Peptide {
  const legalStatus: LegalStatus = kind === "Cosmetic" || kind === "Supplement" ? "Not Reviewed" : kind;
  const base = kind === "FDA-Approved" ? FDA : kind === "Clinical" ? CLIN : kind === "Cosmetic" ? COSMETIC : kind === "Supplement" ? SUPP : RUO;
  const defTerms = kind === "FDA-Approved" ? ["Peptide", "Clinical Trial"] : kind === "Clinical" ? ["Clinical Trial", "Peptide"] : kind === "RUO" ? ["RUO", "Not FDA-Approved"] : ["Peptide"];
  return {
    code, name, fullName, category, legalStatus, whatItIs,
    commonlyResearchedFor: helps,
    researchSummary: SUMMARY[kind],
    safetyNotes: extraNote ? [...base, extraNote] : base,
    relatedTerms: terms.length ? terms : defTerms,
  };
}

const H = "Healing & Recovery", GH = "Growth Hormone", M = "Metabolic & GLP-1", S = "Skin & Pigment",
  L = "Longevity & Cellular", I = "Immune & Vitality", C = "Cognitive & Mood", X = "Libido & Sexual Health",
  HR = "Hormone & Reproductive", RX = "Prescription Medicines";
const WADA = "Prohibited in competitive sport under WADA rules.";
const BIO = "Part of the Khavinson short-peptide 'bioregulator' family, studied mostly in Russia; independent human evidence is limited.";

export const EXTENDED_PEPTIDES: Peptide[] = [
  // Healing & recovery
  e("PDA", "Pentadeca Arginate", "Pentadeca Arginate (PDA)", H, "RUO", "A BPC-157-like peptide with an added arginine salt form, marketed as a more stable alternative.", ["Tissue repair", "Gut comfort", "Recovery"], "Almost no published human research exists."),
  e("TB4", "Thymosin Beta-4", "Thymosin Beta-4 (full length)", H, "Clinical", "The natural 43-amino-acid protein that TB-500 is based on. Involved in cell movement and wound repair.", ["Wound healing", "Eye surface repair", "Heart tissue research"], WADA),
  e("LARA", "Larazotide", "Larazotide Acetate", H, "Clinical", "An oral peptide designed to tighten the junctions between gut lining cells.", ["Celiac disease research", "Gut barrier function"]),
  e("TEDU", "Teduglutide", "Teduglutide (Gattex)", H, "FDA-Approved", "A GLP-2 analog that helps the gut lining grow and absorb nutrients.", ["Short bowel syndrome", "Nutrient absorption"]),
  e("MGF", "MGF", "Mechano Growth Factor", H, "RUO", "A splice variant of IGF-1 produced by muscle after stress or injury.", ["Muscle repair", "Recovery after exercise"], WADA),
  e("PMGF", "PEG-MGF", "Pegylated Mechano Growth Factor", H, "RUO", "MGF with a PEG chain attached so it lasts longer in the body.", ["Muscle repair", "Recovery"], WADA),
  e("FST", "Follistatin 344", "Follistatin 344", H, "RUO", "A protein that binds myostatin, a signal that limits muscle growth.", ["Muscle growth research", "Myostatin signaling"], WADA),
  e("COLL", "Collagen Peptides", "Hydrolyzed Collagen Peptides", H, "Supplement", "Collagen broken into small peptides, taken as a food supplement.", ["Skin elasticity", "Joint comfort", "Protein intake"]),
  e("CARN", "Carnosine", "L-Carnosine (beta-alanyl-L-histidine)", H, "Supplement", "A dipeptide found in muscle and brain that buffers acid and acts as an antioxidant.", ["Muscle endurance", "Antioxidant support"]),
  // Growth hormone
  e("CJCD", "CJC-1295 DAC", "CJC-1295 with Drug Affinity Complex", GH, "RUO", "A longer-lasting GHRH analog that binds to albumin in the blood.", ["Growth hormone release", "Sleep and recovery"], WADA, ["GHRH", "Half-life"]),
  e("MODG", "Mod GRF 1-29", "CJC-1295 without DAC (Modified GRF 1-29)", GH, "RUO", "A short-acting GHRH analog, often what people mean by 'CJC-1295 no DAC'.", ["Growth hormone pulses", "Recovery"], WADA, ["GHRH", "Half-life"]),
  e("HEX", "Hexarelin", "Hexarelin", GH, "RUO", "A strong synthetic growth hormone secretagogue related to GHRP-6.", ["Growth hormone release", "Heart tissue research"], WADA, ["Secretagogue"]),
  e("FRAG", "HGH Fragment 176-191", "HGH Fragment 176-191", GH, "RUO", "A piece of the growth hormone molecule studied for fat metabolism without growth effects.", ["Fat metabolism", "Body composition"], WADA),
  e("SOMA", "Somatropin", "Somatropin (human growth hormone)", GH, "FDA-Approved", "Recombinant human growth hormone, a 191-amino-acid protein.", ["Growth hormone deficiency", "Childhood growth disorders"], WADA),
  e("MACI", "Macimorelin", "Macimorelin (Macrilen)", GH, "FDA-Approved", "An oral ghrelin-receptor agonist used as a diagnostic test for adult growth hormone deficiency. Technically a peptidomimetic.", ["Diagnostic testing"]),
  e("MECA", "Mecasermin", "Mecasermin (Increlex)", GH, "FDA-Approved", "Recombinant IGF-1 used for children with severe primary IGF-1 deficiency.", ["Childhood growth"], WADA),
  // Metabolic
  e("DULA", "Dulaglutide", "Dulaglutide (Trulicity)", M, "FDA-Approved", "A once-weekly GLP-1 receptor agonist.", ["Type 2 diabetes", "Blood sugar control", "Heart risk reduction"], undefined, ["GLP-1", "Agonist"]),
  e("EXEN", "Exenatide", "Exenatide (Byetta, Bydureon)", M, "FDA-Approved", "The first GLP-1 drug, based on a peptide found in Gila monster saliva.", ["Type 2 diabetes", "Blood sugar control"], undefined, ["GLP-1", "Agonist"]),
  e("LIXI", "Lixisenatide", "Lixisenatide (Adlyxin, in Soliqua)", M, "FDA-Approved", "A short-acting GLP-1 receptor agonist.", ["Type 2 diabetes", "After-meal blood sugar"], undefined, ["GLP-1"]),
  e("CAGRI", "Cagrilintide", "Cagrilintide", M, "Clinical", "A long-acting amylin analog studied alone and with semaglutide (CagriSema).", ["Weight management research", "Appetite signaling"]),
  e("SURVO", "Survodutide", "Survodutide", M, "Clinical", "A dual GLP-1 and glucagon receptor agonist.", ["Weight management research", "Fatty liver research"], undefined, ["GLP-1", "Agonist"]),
  e("MAZ", "Mazdutide", "Mazdutide", M, "Clinical", "A dual GLP-1 and glucagon receptor agonist, approved in China but not the US.", ["Weight management research", "Type 2 diabetes research"], undefined, ["GLP-1", "Agonist"]),
  e("ORFO", "Orforglipron", "Orforglipron", M, "Clinical", "An oral GLP-1 receptor agonist. Note: it is a small molecule, not a peptide, listed here for comparison.", ["Weight management research", "Type 2 diabetes research"], "Not a peptide; included because it works on the same GLP-1 pathway.", ["GLP-1"]),
  e("PRAM", "Pramlintide", "Pramlintide (Symlin)", M, "FDA-Approved", "A synthetic version of amylin, a hormone released with insulin.", ["Type 1 and type 2 diabetes", "After-meal blood sugar"]),
  e("INS", "Insulin", "Insulin (human and analogs)", M, "FDA-Approved", "The 51-amino-acid hormone that moves sugar from the blood into cells. Many approved versions exist.", ["Type 1 diabetes", "Type 2 diabetes"], "Wrong use can cause dangerous low blood sugar."),
  e("GCG", "Glucagon", "Glucagon", M, "FDA-Approved", "A hormone that raises blood sugar, used as an emergency rescue for severe lows.", ["Severe low blood sugar", "Diagnostic imaging"]),
  e("DASI", "Dasiglucagon", "Dasiglucagon (Zegalogue)", M, "FDA-Approved", "A stable glucagon analog in a ready-to-use rescue pen.", ["Severe low blood sugar"]),
  e("SETM", "Setmelanotide", "Setmelanotide (Imcivree)", M, "FDA-Approved", "An MC4 receptor agonist for rare genetic forms of obesity.", ["Rare genetic obesity", "Appetite signaling"]),
  e("TESO", "Tesofensine", "Tesofensine", M, "Clinical", "An appetite-suppressing drug sometimes grouped with peptides online. Note: it is a small molecule, not a peptide.", ["Weight management research"], "Not a peptide."),
  e("AICAR", "AICAR", "Acadesine (AICAR)", M, "RUO", "An AMPK activator sometimes sold alongside peptides. Note: it is a nucleoside, not a peptide.", ["Endurance research", "Metabolism"], WADA),
  // Skin & cosmetic
  e("MATX", "Matrixyl", "Palmitoyl Pentapeptide-4", S, "Cosmetic", "A signal peptide used in anti-aging creams to support collagen.", ["Fine lines", "Skin firmness"]),
  e("MTX3", "Matrixyl 3000", "Palmitoyl Tripeptide-1 + Palmitoyl Tetrapeptide-7", S, "Cosmetic", "A two-peptide skincare blend aimed at collagen support and calmer skin.", ["Fine lines", "Skin texture"]),
  e("LEU", "Leuphasyl", "Pentapeptide-18", S, "Cosmetic", "A topical peptide designed to soften expression lines, often paired with Argireline.", ["Expression lines"]),
  e("SNAP", "SNAP-8", "Acetyl Octapeptide-3", S, "Cosmetic", "A longer cousin of Argireline used in topical anti-wrinkle products.", ["Expression lines", "Forehead lines"]),
  e("SYNA", "Syn-Ake", "Dipeptide Diaminobutyroyl Benzylamide Diacetate", S, "Cosmetic", "A small peptide inspired by a compound in temple viper venom, used in topical skincare.", ["Expression lines", "Smoother skin"]),
  e("COPP", "Copper Tripeptide-1", "Copper Tripeptide-1 (topical GHK-Cu)", S, "Cosmetic", "The skincare-ingredient name for GHK-Cu in serums and creams.", ["Skin firmness", "Brightness", "Scalp care"]),
  e("PALT", "Palmitoyl Tripeptide-38", "Palmitoyl Tripeptide-38 (Matrixyl Synthe'6)", S, "Cosmetic", "A topical signal peptide aimed at supporting several skin matrix proteins.", ["Wrinkles", "Skin plumpness"]),
  e("AFAM", "Afamelanotide", "Afamelanotide (Scenesse)", S, "FDA-Approved", "An implant form of Melanotan I approved for a rare light-sensitivity condition.", ["Erythropoietic protoporphyria", "Light tolerance"], "Unapproved 'Melanotan' tanning products are not the same as the approved implant."),
  e("DIFE", "Difelikefalin", "Difelikefalin (Korsuva)", S, "FDA-Approved", "A peptide that targets kappa-opioid receptors outside the brain to reduce itch.", ["Itch in kidney dialysis patients"]),
  // Longevity & bioregulators
  e("NAEPI", "N-Acetyl Epitalon", "N-Acetyl Epitalon Amidate", L, "RUO", "A modified Epitalon marketed as more stable.", ["Sleep rhythm", "Cell aging research"], BIO, ["Telomerase", "RUO"]),
  e("THYG", "Thymogen", "Thymogen (Glu-Trp)", L, "Not Reviewed", "A dipeptide derived from thymus research, used in Russia as an immune support drug.", ["Immune balance", "Recovery from illness"], BIO),
  e("VIL", "Vilon", "Vilon (Lys-Glu)", L, "RUO", "A dipeptide bioregulator associated with the immune system and thymus.", ["Immune aging research"], BIO),
  e("CORT", "Cortagen", "Cortagen (Ala-Glu-Asp-Pro)", L, "RUO", "A tetrapeptide bioregulator associated with brain tissue.", ["Nervous system research"], BIO),
  e("PINE", "Pinealon", "Pinealon (Glu-Asp-Arg)", L, "RUO", "A tripeptide bioregulator studied for brain cell protection.", ["Memory research", "Sleep rhythm"], BIO),
  e("CARD", "Cardiogen", "Cardiogen (Ala-Glu-Asp-Arg)", L, "RUO", "A tetrapeptide bioregulator associated with heart tissue.", ["Heart tissue research"], BIO),
  e("BRON", "Bronchogen", "Bronchogen (Ala-Glu-Asp-Leu)", L, "RUO", "A tetrapeptide bioregulator associated with lung and airway tissue.", ["Airway research"], BIO),
  e("CHON", "Chonluten", "Chonluten (Glu-Asp-Gly)", L, "RUO", "A tripeptide bioregulator associated with the lungs and stomach lining.", ["Airway research", "Stomach lining"], BIO),
  e("LIVA", "Livagen", "Livagen (Lys-Glu-Asp-Ala)", L, "RUO", "A tetrapeptide bioregulator associated with the liver and gene activity.", ["Liver research", "Cell aging"], BIO),
  e("OVAG", "Ovagen", "Ovagen (Glu-Asp-Leu)", L, "RUO", "A tripeptide bioregulator associated with the liver.", ["Liver research"], BIO),
  e("PROS", "Prostamax", "Prostamax (Lys-Glu-Asp-Pro)", L, "RUO", "A tetrapeptide bioregulator associated with prostate tissue.", ["Prostate research"], BIO),
  e("TESTA", "Testagen", "Testagen (Lys-Glu-Asp-Gly)", L, "RUO", "A tetrapeptide bioregulator associated with the testes.", ["Reproductive research"], BIO),
  e("VESU", "Vesugen", "Vesugen (Lys-Glu-Asp)", L, "RUO", "A tripeptide bioregulator associated with blood vessels.", ["Blood vessel research"], BIO),
  e("PANC", "Pancragen", "Pancragen (Lys-Glu-Asp-Trp)", L, "RUO", "A tetrapeptide bioregulator associated with the pancreas.", ["Pancreas research", "Blood sugar research"], BIO),
  e("CRYS", "Crystagen", "Crystagen (Pro-Glu-Asp)", L, "RUO", "A tripeptide bioregulator associated with the immune system.", ["Immune research"], BIO),
  e("GLUT", "Glutathione", "Glutathione (tripeptide)", L, "Supplement", "The body's main antioxidant, made of three amino acids. Sold orally and given in some IV drips.", ["Antioxidant support", "Liver detox pathways", "Skin brightness"]),
  e("ELAM", "Elamipretide", "Elamipretide (SS-31, Forzinity)", L, "FDA-Approved", "The drug name for SS-31, a mitochondria-targeting peptide. Received accelerated FDA approval in 2025 for Barth syndrome.", ["Barth syndrome", "Mitochondrial function"], undefined, ["Mitochondria"]),
  // Immune & antimicrobial
  e("THYMO", "Thymosin Alpha-1 (Zadaxin)", "Thymalfasin", I, "Not Reviewed", "The drug name for Thymosin Alpha-1, approved in several countries but not the US.", ["Immune support research", "Hepatitis research"]),
  e("DERM", "Dermorphin", "Dermorphin", I, "RUO", "A potent opioid peptide originally found in frog skin.", ["Pain research"], "Banned in horse racing and sport; strong opioid effects carry serious risk."),
  e("AVIP", "Aviptadil", "Aviptadil (synthetic VIP)", I, "Clinical", "A synthetic form of vasoactive intestinal peptide studied for lung conditions.", ["Lung inflammation research", "Breathing research"]),
  e("VANC", "Vancomycin", "Vancomycin", RX, "FDA-Approved", "A glycopeptide antibiotic used for serious bacterial infections such as MRSA.", ["Serious bacterial infections", "C. difficile infection"]),
  e("DAPT", "Daptomycin", "Daptomycin (Cubicin)", RX, "FDA-Approved", "A lipopeptide antibiotic for serious skin and bloodstream infections.", ["Skin infections", "Bloodstream infections"]),
  e("COLI", "Colistin", "Colistin (Polymyxin E)", RX, "FDA-Approved", "An older peptide antibiotic used as a last resort for resistant infections.", ["Multidrug-resistant infections"]),
  e("POLB", "Polymyxin B", "Polymyxin B", RX, "FDA-Approved", "A peptide antibiotic used for resistant infections and in topical products.", ["Resistant infections", "Topical antibiotic use"]),
  e("BACI", "Bacitracin", "Bacitracin", RX, "FDA-Approved", "A peptide antibiotic best known from over-the-counter first-aid ointments.", ["Minor cuts and scrapes"]),
  e("ENFU", "Enfuvirtide", "Enfuvirtide (Fuzeon)", RX, "FDA-Approved", "An HIV fusion inhibitor that blocks the virus from entering cells.", ["HIV treatment"]),
  e("CYCL", "Cyclosporine", "Cyclosporine", RX, "FDA-Approved", "A cyclic peptide that calms the immune system.", ["Organ transplant", "Autoimmune conditions", "Dry eye"]),
  e("CASP", "Caspofungin", "Caspofungin (Cancidas)", RX, "FDA-Approved", "A lipopeptide antifungal for serious fungal infections.", ["Serious fungal infections"]),
  // Cognitive
  e("NASLK", "N-Acetyl Selank", "N-Acetyl Selank Amidate", C, "RUO", "A modified Selank marketed as longer lasting.", ["Calm and stress response", "Focus"], undefined, ["Nootropic", "RUO"]),
  e("NASMX", "N-Acetyl Semax", "N-Acetyl Semax Amidate", C, "RUO", "A modified Semax marketed as longer lasting.", ["Focus", "Memory research"], undefined, ["Nootropic", "RUO"]),
  e("ZICO", "Ziconotide", "Ziconotide (Prialt)", C, "FDA-Approved", "A peptide from cone snail venom, delivered into the spine for severe chronic pain.", ["Severe chronic pain"]),
  e("NOOP", "Noopept", "Noopept (omberacetam)", C, "RUO", "A dipeptide-derived nootropic sold in some countries. Not approved in the US.", ["Memory research", "Focus"], undefined, ["Nootropic"]),
  // Libido & hormones
  e("GONA", "Gonadorelin", "Gonadorelin (GnRH)", HR, "FDA-Approved", "A synthetic version of gonadotropin-releasing hormone, the signal that starts the reproductive hormone chain. US approval is limited and mostly diagnostic or veterinary.", ["Reproductive hormone signaling", "Diagnostic testing"]),
  e("TRIP", "Triptorelin", "Triptorelin (Trelstar, Triptodur)", HR, "FDA-Approved", "A GnRH agonist that, with ongoing use, lowers sex hormones.", ["Advanced prostate cancer", "Early puberty"]),
  e("LEUP", "Leuprolide", "Leuprolide (Lupron)", HR, "FDA-Approved", "A widely used GnRH agonist that lowers testosterone or estrogen over time.", ["Prostate cancer", "Endometriosis", "Early puberty"]),
  e("DEGA", "Degarelix", "Degarelix (Firmagon)", HR, "FDA-Approved", "A GnRH antagonist that quickly lowers testosterone.", ["Advanced prostate cancer"]),
  e("GOSE", "Goserelin", "Goserelin (Zoladex)", HR, "FDA-Approved", "A GnRH agonist implant used in hormone-sensitive cancers.", ["Prostate cancer", "Breast cancer", "Endometriosis"]),
  e("CETR", "Cetrorelix", "Cetrorelix (Cetrotide)", HR, "FDA-Approved", "A GnRH antagonist used in IVF to prevent early ovulation.", ["Fertility treatment"]),
  e("GANI", "Ganirelix", "Ganirelix", HR, "FDA-Approved", "A GnRH antagonist used in IVF cycles.", ["Fertility treatment"]),
  e("HCG", "hCG", "Human Chorionic Gonadotropin", HR, "FDA-Approved", "A pregnancy hormone used in fertility treatment.", ["Fertility treatment", "Ovulation trigger"], WADA),
  e("VASO", "Vasopressin", "Vasopressin (Vasostrict)", HR, "FDA-Approved", "The body's antidiuretic hormone, used in hospitals to raise low blood pressure.", ["Low blood pressure in shock"]),
  e("DDAVP", "Desmopressin", "Desmopressin (DDAVP)", HR, "FDA-Approved", "A vasopressin analog that reduces urine production.", ["Bedwetting", "Diabetes insipidus", "Some bleeding disorders"], "Can cause low sodium levels."),
  e("CARBE", "Carbetocin", "Carbetocin", X, "Not Reviewed", "A long-acting oxytocin analog used after childbirth in many countries, not approved in the US.", ["Postpartum bleeding prevention"]),
  e("TERI", "Teriparatide", "Teriparatide (Forteo)", HR, "FDA-Approved", "The active part of parathyroid hormone, used to build bone.", ["Osteoporosis"]),
  e("ABAL", "Abaloparatide", "Abaloparatide (Tymlos)", HR, "FDA-Approved", "A PTHrP analog that stimulates new bone formation.", ["Osteoporosis"]),
  e("CALC", "Calcitonin", "Calcitonin Salmon", HR, "FDA-Approved", "A thyroid hormone that slows bone breakdown, made from the salmon version.", ["Osteoporosis", "Paget's disease", "High calcium"]),
  e("PALO", "Palopegteriparatide", "Palopegteriparatide (Yorvipath)", HR, "FDA-Approved", "A long-acting parathyroid hormone replacement.", ["Low parathyroid hormone"]),
  e("OCTR", "Octreotide", "Octreotide (Sandostatin)", HR, "FDA-Approved", "A somatostatin analog that switches down several hormones.", ["Acromegaly", "Hormone-producing tumors"]),
  e("LANR", "Lanreotide", "Lanreotide (Somatuline)", HR, "FDA-Approved", "A long-acting somatostatin analog.", ["Acromegaly", "Neuroendocrine tumors"]),
  e("PASI", "Pasireotide", "Pasireotide (Signifor)", HR, "FDA-Approved", "A somatostatin analog that acts on more receptor types.", ["Cushing's disease", "Acromegaly"]),
  e("ETEL", "Etelcalcetide", "Etelcalcetide (Parsabiv)", HR, "FDA-Approved", "A peptide that lowers parathyroid hormone in kidney dialysis patients.", ["Secondary hyperparathyroidism"]),
  e("VOSO", "Vosoritide", "Vosoritide (Voxzogo)", HR, "FDA-Approved", "A CNP analog that helps bones grow in children with achondroplasia.", ["Achondroplasia"]),
  e("CORTI", "Cosyntropin", "Cosyntropin (synthetic ACTH)", HR, "FDA-Approved", "A fragment of ACTH used to test adrenal gland function.", ["Adrenal function testing"]),
  // Prescription: heart, gut, other
  e("BIVA", "Bivalirudin", "Bivalirudin (Angiomax)", RX, "FDA-Approved", "A blood thinner peptide used during heart procedures.", ["Blood clot prevention in heart procedures"]),
  e("EPTI", "Eptifibatide", "Eptifibatide (Integrilin)", RX, "FDA-Approved", "A cyclic peptide that stops platelets from clumping.", ["Heart attack care", "Heart procedures"]),
  e("NESI", "Nesiritide", "Nesiritide (Natrecor)", RX, "FDA-Approved", "A synthetic B-type natriuretic peptide that relaxes blood vessels.", ["Acute heart failure"]),
  e("ICAT", "Icatibant", "Icatibant (Firazyr)", RX, "FDA-Approved", "A bradykinin blocker used to stop swelling attacks.", ["Hereditary angioedema attacks"]),
  e("ECAL", "Ecallantide", "Ecallantide (Kalbitor)", RX, "FDA-Approved", "A kallikrein-blocking protein for swelling attacks.", ["Hereditary angioedema attacks"]),
  e("LINA", "Linaclotide", "Linaclotide (Linzess)", RX, "FDA-Approved", "An oral peptide that acts in the gut to ease constipation.", ["IBS with constipation", "Chronic constipation"]),
  e("PLEC", "Plecanatide", "Plecanatide (Trulance)", RX, "FDA-Approved", "An oral peptide similar to the gut hormone uroguanylin.", ["Chronic constipation", "IBS with constipation"]),
  e("CARF", "Carfilzomib", "Carfilzomib (Kyprolis)", RX, "FDA-Approved", "A peptide-based proteasome inhibitor used in blood cancer.", ["Multiple myeloma"]),
  e("BORT", "Bortezomib", "Bortezomib (Velcade)", RX, "FDA-Approved", "A dipeptide-based proteasome inhibitor for blood cancers.", ["Multiple myeloma", "Mantle cell lymphoma"]),
  e("ROMI", "Romidepsin", "Romidepsin (Istodax)", RX, "FDA-Approved", "A cyclic peptide cancer drug.", ["T-cell lymphoma"]),
  e("LUTA", "Lutetium Dotatate", "Lutetium Lu-177 Dotatate (Lutathera)", RX, "FDA-Approved", "A radioactive peptide that targets certain tumors.", ["Neuroendocrine tumors"]),
  e("ZILU", "Zilucoplan", "Zilucoplan (Zilbrysq)", RX, "FDA-Approved", "A small cyclic peptide that blocks part of the immune complement system.", ["Generalized myasthenia gravis"]),
  e("PEGC", "Pegcetacoplan", "Pegcetacoplan (Empaveli, Syfovre)", RX, "FDA-Approved", "A pegylated peptide complement inhibitor.", ["Paroxysmal nocturnal hemoglobinuria", "Geographic atrophy of the eye"]),
  e("ATOS", "Atosiban", "Atosiban", RX, "Not Reviewed", "An oxytocin blocker used to delay preterm labor outside the US.", ["Preterm labor"]),
  e("TERL", "Terlipressin", "Terlipressin (Terlivaz)", RX, "FDA-Approved", "A vasopressin analog used for a serious kidney complication of liver disease.", ["Hepatorenal syndrome"]),
  e("GLAT", "Glatiramer", "Glatiramer Acetate (Copaxone)", RX, "FDA-Approved", "A mix of random peptide chains used to calm the immune attack in MS.", ["Multiple sclerosis"]),
];
