export type DroppyScene = "hello" | "drip" | "peptide" | "provider" | "cta";

// Timings and captions from the supplied droppy_voice.vtt (SRT-style timestamps).
export const DROPPY_CUES: { start: number; end: number; scene: DroppyScene; text: string }[] = [
  { start: 0.1, end: 2.216, scene: "hello", text: "Hey, I'm Droppy!" },
  { start: 2.166, end: 5.13, scene: "hello", text: "Let's talk drips and peptides." },
  { start: 5.13, end: 13.63, scene: "drip", text: "An IV drip sends fluids, vitamins, and minerals straight into your bloodstream, so your body can use them fast." },
  { start: 13.63, end: 18.107, scene: "drip", text: "People use them for hydration, energy, and recovery." },
  { start: 18.107, end: 23.833, scene: "peptide", text: "Peptides are short chains of amino acids, the building blocks of protein." },
  { start: 23.833, end: 30.083, scene: "peptide", text: "Your body uses them as messengers for things like healing, skin, and metabolism." },
  { start: 30.083, end: 35.333, scene: "provider", text: "Everyone is different, so always talk to a licensed provider first." },
  { start: 35.333, end: 38.38, scene: "cta", text: "Want to try a drip or peptide plan?" },
  { start: 38.38, end: 41.535, scene: "cta", text: "Tap below to explore with Neoviv!" },
];

export const DROPPY_DURATION = 41.592;

export function droppyCueAt(time: number) {
  // Later cue wins the small overlap in the supplied file. Hold the final caption.
  let active = DROPPY_CUES[0];
  for (const cue of DROPPY_CUES) {
    if (time >= cue.start) active = cue;
  }
  return active;
}