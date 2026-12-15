// 48 curios for the codex: clearing a scene earns its curio (36), and a
// three-star clear of the first twelve scenes earns the rare twelve.
const ADJECTIVES = ['Brass', 'Velvet', 'Salted', 'Moonlit', 'Paper', 'Glass', 'Copper', 'Silent'];
const NOUNS = ['Compass', 'Bell', 'Key', 'Lantern', 'Anchor', 'Kite'];

export const CURIOS = [];
for (const noun of NOUNS) {
  for (const adj of ADJECTIVES) CURIOS.push(`${adj} ${noun}`);
}

export function curioForScene(sceneIndex) {
  return sceneIndex % 36;
}

export function rareCurioForScene(sceneIndex) {
  return sceneIndex < 12 ? 36 + sceneIndex : -1;
}
