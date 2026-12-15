// Every difference has a readable English name. Finding one announces the
// name in a toast, so the player always knows exactly what lied to them.
// slot: fixed anchor (panel-normalized) so differences never overlap.
// category: shown by the spyglass tool.
export const DIFFERENCE_TYPES = [
  { type: 'moon-color', category: 'sky', slot: [0.83, 0.15], r: 0.085,
    name: (hero) => 'the moon turned ember orange' },
  { type: 'stripe-color', category: 'hero', slot: [0.50, 0.46], r: 0.10,
    name: (hero) => `the ${hero.name.toLowerCase()} stripe turned teal` },
  { type: 'star-heart', category: 'sky', slot: [0.16, 0.14], r: 0.055,
    name: () => 'the star became a heart' },
  { type: 'flag-vanish', category: 'hero', slot: [0.63, 0.20], r: 0.055,
    name: () => 'the flag vanished' },
  { type: 'window-dark', category: 'street', slot: [0.20, 0.72], r: 0.055,
    name: () => 'the lit window went dark' },
  { type: 'orb-violet', category: 'harbor', slot: [0.80, 0.68], r: 0.055,
    name: () => 'the harbor orb turned violet' },
  { type: 'lantern-out', category: 'street', slot: [0.34, 0.66], r: 0.055,
    name: () => 'the street lantern went out' },
  { type: 'medallion-gold', category: 'hero', slot: [0.50, 0.26], r: 0.06,
    name: () => 'the medallion turned gold' },
  { type: 'banner-crimson', category: 'harbor', slot: [0.68, 0.55], r: 0.06,
    name: () => 'the banner turned crimson' },
  { type: 'bell-silver', category: 'hero', slot: [0.38, 0.32], r: 0.055,
    name: () => 'the small bell turned silver' },
  { type: 'kite-gone', category: 'sky', slot: [0.30, 0.10], r: 0.055,
    name: () => 'the kite disappeared' },
  { type: 'buoy-stripes', category: 'harbor', slot: [0.88, 0.82], r: 0.055,
    name: () => 'the buoy lost its stripes' },
];

// The two signature lies appear in every scene: the moon and the stripe.
export const SIGNATURE_TYPES = ['moon-color', 'stripe-color'];
