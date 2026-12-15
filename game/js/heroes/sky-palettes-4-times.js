// Four times of day. 9 heroes x 4 skies = 36 scenes.
export const SKIES = [
  { id: 'dawn', name: 'Dawn', top: '#2b1b4d', mid: '#7a2e5e', low: '#e8763a',
    sea: '#173a5e', street: '#241436', silhouette: '#1c1033', rim: '#ffb37a',
    moon: '#ffd76a', starAlpha: 0.35 },
  { id: 'dusk', name: 'Dusk', top: '#160b33', mid: '#3d1663', low: '#93336b',
    sea: '#0d2b4a', street: '#170b2e', silhouette: '#120826', rim: '#ff9d6b',
    moon: '#ffd76a', starAlpha: 0.8 },
  { id: 'teal-night', name: 'Teal Night', top: '#03222e', mid: '#06394a', low: '#0b5a63',
    sea: '#04263d', street: '#06222b', silhouette: '#041a24', rim: '#5fe3d0',
    moon: '#ffe9a3', starAlpha: 1 },
  { id: 'deep-night', name: 'Deep Night', top: '#070418', mid: '#180b3d', low: '#2c1458',
    sea: '#0a1e42', street: '#0d0620', silhouette: '#0a0518', rim: '#9db8ff',
    moon: '#fff3c4', starAlpha: 1 },
];

export function skyForScene(sceneIndex) {
  return SKIES[Math.floor(sceneIndex / 9) % SKIES.length];
}
