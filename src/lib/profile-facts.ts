import type { Peptide } from './data';

const MECHANISMS: Record<string,string> = {
 BPC: 'Researchers are studying effects on cell signaling involved in blood-vessel formation and tissue repair. A confirmed mechanism in humans has not been established.',
 TB: 'Thymosin beta-4 interacts with actin, a protein that helps cells move and change shape. Findings for the full protein cannot automatically be applied to fragments sold as TB-500.',
 GHK: 'It binds copper and is studied for signaling involved in collagen production and tissue remodeling. Topical findings do not establish the safety or benefits of injection.',
 SEMA: 'It activates GLP-1 receptors, mimicking a gut hormone that influences appetite, slows stomach emptying and helps regulate insulin release when blood sugar is elevated.',
 TIRZ: 'It activates GIP and GLP-1 receptors, two hormone pathways involved in appetite and blood sugar regulation.',
 LIRA: 'It activates GLP-1 receptors, affecting appetite, stomach emptying and glucose-dependent insulin release.',
 RETA: 'It activates GIP, GLP-1 and glucagon receptors. This three-pathway approach is being studied for metabolic effects; investigational findings are not treatment recommendations.',
 IPA: 'It activates the ghrelin receptor, which signals the pituitary gland to release growth hormone. Research on hormone release does not prove long-term benefit or safety.',
 CJC: 'It mimics growth-hormone-releasing hormone and stimulates the pituitary gland. Formulations with and without a drug-affinity complex have different pharmacology.',
 SERM: 'It mimics part of growth-hormone-releasing hormone, signaling the pituitary gland to release growth hormone.',
 TESA: 'It acts on growth-hormone-releasing hormone receptors in the pituitary gland. Its approved indication does not establish benefit for general weight loss.',
 SEMAX: 'Proposed effects involve nerve-growth and neurotransmitter signaling. The exact clinically relevant mechanism remains under study.',
 SELANK: 'Proposed effects involve stress-response and inhibitory neurotransmitter pathways. A clear mechanism in humans is not established.',
};
const PHARMACOLOGY: Record<string,{halfLife:string; effects:string[]; source:string}> = {
 SEMA: { halfLife:'Approximately 1 week for injected semaglutide. This is a pharmacokinetic fact, not a dosing schedule.', effects:['Nausea, vomiting, diarrhea, abdominal pain and constipation are commonly reported.'], source:'https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/209637Orig1s039lbl.pdf' },
 TIRZ: { halfLife:'Approximately 5 days. Half-life does not determine what dose or schedule is appropriate for you.', effects:['Nausea, diarrhea, vomiting, constipation, abdominal discomfort and injection-site reactions are reported.'], source:'https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/217806s037lbl.pdf' },
 LIRA: { halfLife:'Approximately 13 hours. This is not a recommendation about administration timing.', effects:['Nausea, diarrhea, constipation, vomiting and abdominal discomfort are commonly reported.'], source:'https://www.accessdata.fda.gov/drugsatfda_docs/label/2025/206321s022lbl.pdf' },
};
export function profileFacts(p: Peptide) {
 const pharma = PHARMACOLOGY[p.code];
 return {
  mechanism: MECHANISMS[p.code] ?? `${p.whatItIs} The pathways described in research may not translate to meaningful benefits in humans. A fully established clinical mechanism is not available in this guide.`,
  halfLife: pharma?.halfLife ?? 'A reliable, formulation-specific human half-life is not established in this guide. Animal estimates and online claims should not be used to plan dosing.',
  sideEffects: pharma?.effects ?? ['Reliable rates of common side effects are not established in this guide. Limited reports do not mean a compound is safe.', ...p.safetyNotes.filter(n => /nausea|headache|pain|fluid|glucose|pressure|anxiety|pigment|appetite|sleep|reaction|risk|concern/i.test(n)).slice(0,3)],
  source: pharma?.source,
  regulatory: p.legalStatus === 'Clinical' ? 'Investigational: being studied in human clinical trials and not FDA-approved for any use. Products sold outside a trial are not the trial drug.' : p.legalStatus === 'FDA-Approved' ? 'FDA-approved branded products exist for specific indications. Approval does not apply to every formulation, source, or suggested use. Read the considerations below.' : p.legalStatus === 'RUO' ? 'Research-only / not FDA-approved for human use as described in this reference. A research label is not authorization to use a product medically.' : 'Not FDA-approved for human use in the United States as described in this reference. Status can differ by country and formulation.',
 };
}