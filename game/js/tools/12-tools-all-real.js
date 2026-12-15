// 12 tools, every one of them really triggers. Five live on the cover bar
// (hint, magnifier, bank clue, pause, map); the rest live in the tool drawer.
// Charges refill each scene.
export const TOOLS = [
  { id: 'hint', name: 'HINT', charges: 3, blurb: 'Ring one remaining difference (costs 1 clue)' },
  { id: 'magnifier', name: 'MAGNIFIER', charges: 99, blurb: 'Lens follows your pointer, truly zooms' },
  { id: 'freeze', name: 'FREEZE', charges: 2, blurb: 'Stop the clock for 8 seconds' },
  { id: 'drain', name: 'DRAIN', charges: 1, blurb: 'Pump one street dry: tide -1' },
  { id: 'sandbag', name: 'SANDBAG', charges: 2, blurb: 'Block the next wrong tap flood' },
  { id: 'lantern', name: 'LANTERN', charges: 2, blurb: 'Decoy reflections glow amber' },
  { id: 'compass', name: 'COMPASS', charges: 3, blurb: 'Arrow points at a remaining difference' },
  { id: 'bell', name: 'BELL', charges: 2, blurb: 'Ring once: one difference is marked' },
  { id: 'net', name: 'NET', charges: 2, blurb: 'Next decoy tap is caught, no flood' },
  { id: 'anchor', name: 'ANCHOR', charges: 1, blurb: 'Tide cannot rise for 15 seconds' },
  { id: 'spyglass', name: 'SPYGLASS', charges: 2, blurb: 'Reveal categories of what remains' },
  { id: 'chart', name: 'CHART', charges: 2, blurb: 'Show where the rest hide, by quarter' },
];

export function toolById(id) {
  return TOOLS.find((t) => t.id === id) || null;
}

export function freshCharges() {
  const charges = {};
  for (const tool of TOOLS) charges[tool.id] = tool.charges;
  return charges;
}
