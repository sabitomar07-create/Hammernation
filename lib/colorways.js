// Four paintable zones on the shoe. `metal` and `rough` shape how each one catches the studio lights.
const zone = (color, metal = 0, rough = 1) => ({ color, metal, rough });

export const COLORWAYS = {
  forge:   { name: 'Forge',   upper: zone('#1b1b1f', 0.1, 0.8), mesh: zone('#141417', 0, 1),     sole: zone('#c2c7cf', 0.72, 0.55), accent: zone('#ff5a00', 0.15, 0.55) },
  chrome:  { name: 'Chrome',  upper: zone('#9aa0aa', 0.9, 0.4), mesh: zone('#c3c8d0', 0.55, 0.6), sole: zone('#eceef1', 0.05, 0.8),  accent: zone('#ff5a00', 0.15, 0.5) },
  ember:   { name: 'Ember',   upper: zone('#17171a', 0.1, 0.8), mesh: zone('#ff5a00', 0, 0.85),   sole: zone('#e9ebee', 0.05, 0.75), accent: zone('#c6cbd3', 0.9, 0.3) },
  phantom: { name: 'Phantom', upper: zone('#121215', 0.25, 0.6), mesh: zone('#1c1c21', 0, 0.95),  sole: zone('#1a1a1e', 0.2, 0.55),  accent: zone('#aeb4bd', 0.95, 0.28) },
  molten:  { name: 'Molten',  upper: zone('#e44a00', 0.35, 0.55), mesh: zone('#ff6a0a', 0, 0.8),  sole: zone('#18181b', 0.3, 0.5),   accent: zone('#d9dde3', 0.95, 0.25) },
  anvil:   { name: 'Anvil',   upper: zone('#e8eaed', 0, 0.75),  mesh: zone('#d3d6db', 0, 0.95),   sole: zone('#202024', 0.2, 0.6),   accent: zone('#ff5a00', 0.15, 0.55) },
};

export const ZONES = [
  { key: 'upper', label: 'Upper' },
  { key: 'mesh', label: 'Mesh' },
  { key: 'sole', label: 'Sole and overlays' },
  { key: 'accent', label: 'Accents' },
];

export const SWATCHES = [
  { name: 'Carbon', ...zone('#151518', 0.15, 0.75) },
  { name: 'Liquid silver', ...zone('#c6cbd3', 0.9, 0.35) },
  { name: 'Electric orange', ...zone('#ff5a00', 0.15, 0.55) },
  { name: 'Bone', ...zone('#e9e7e2', 0, 0.8) },
  { name: 'Gunmetal', ...zone('#4a4e56', 0.8, 0.45) },
];
