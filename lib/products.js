export const SIZES = [39, 40, 41, 42, 43, 44, 45, 46];
export const CATEGORIES = ['All', 'Street', 'Run', 'Court', 'Training'];
export const DROP_DATE = '2027-01-15T18:00:00Z';

export const PRODUCTS = [
  { slug: 'forge-01-ignition', name: 'Forge 01 Ignition', colorway: 'forge', category: 'Street', price: 240, note: 'The signature pair',
    blurb: 'Black upper, liquid silver sole and one hit of electric orange. This is the pair the whole line is built around.' },
  { slug: 'forge-01-chrome', name: 'Forge 01 Chrome', colorway: 'chrome', category: 'Court', price: 260, note: 'New',
    blurb: 'A brushed metallic upper that throws light back at the room, grounded by a clean white sole.' },
  { slug: 'forge-01-ember', name: 'Forge 01 Ember', colorway: 'ember', category: 'Run', price: 220, note: 'New',
    blurb: 'Open orange mesh over a bright sole. Made to be seen at six in the morning.' },
  { slug: 'forge-01-phantom', name: 'Forge 01 Phantom', colorway: 'phantom', category: 'Training', price: 210, note: 'Restocked',
    blurb: 'Black on black, with gunmetal details that only show when you move.' },
  { slug: 'forge-01-anvil', name: 'Forge 01 Anvil', colorway: 'anvil', category: 'Court', price: 200, note: '',
    blurb: 'White leather look, black sole, orange where it counts.' },
  { slug: 'forge-01-molten', name: 'Forge 01 Molten', colorway: 'molten', category: 'Street', price: 290, note: 'Limited to 500',
    blurb: 'Our loudest build. Poured orange from toe to heel on a black sole, numbered inside the tongue.' },
];

export const COLLECTIONS = [
  { title: 'Ignition', line: 'Heat on black.', slugs: ['forge-01-ignition', 'forge-01-ember'] },
  { title: 'Chrome age', line: 'Silver that moves with the light.', slugs: ['forge-01-chrome', 'forge-01-anvil'] },
  { title: 'Night shift', line: 'Quiet until it moves.', slugs: ['forge-01-phantom', 'forge-01-molten'] },
];

export const bySlug = (slug) => PRODUCTS.find((p) => p.slug === slug);
