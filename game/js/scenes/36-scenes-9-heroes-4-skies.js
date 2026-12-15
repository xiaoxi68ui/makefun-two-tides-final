// 36 scenes = 9 giant heroes x 4 skies. Scene order is permuted per sky
// block so neighbouring scenes never repeat a hero, and scene 18 lands on
// the lighthouse at dusk.
export const HEROES = [
  { id: 'lighthouse', name: 'Lighthouse', place: 'Gullrock Light' },
  { id: 'moon-bell', name: 'Moon Bell', place: 'Bell of the Low Moon' },
  { id: 'clock-tower', name: 'Clock Tower', place: 'Nine-Minute Tower' },
  { id: 'windmill', name: 'Windmill', place: 'Saltwind Mill' },
  { id: 'ferris-wheel', name: 'Ferris Wheel', place: 'Harbor Wheel' },
  { id: 'pagoda', name: 'Pagoda', place: 'Five-Roof Pagoda' },
  { id: 'whale', name: 'Whale', place: 'The Patient Whale' },
  { id: 'spire', name: 'Spire', place: 'Needle Spire' },
  { id: 'ship', name: 'Ship', place: 'SS Two Tides' },
];

export const SCENE_COUNT = 36;

export function heroForScene(sceneIndex) {
  const skyBlock = Math.floor(sceneIndex / 9);
  const pos = sceneIndex % 9;
  return HEROES[(pos + skyBlock) % 9];
}

export function sceneTitle(sceneIndex) {
  const hero = heroForScene(sceneIndex);
  return `Scene ${sceneIndex + 1}: ${hero.place}`;
}

export function allScenes() {
  return Array.from({ length: SCENE_COUNT }, (_, i) => ({
    index: i,
    hero: heroForScene(i),
    title: sceneTitle(i),
  }));
}
