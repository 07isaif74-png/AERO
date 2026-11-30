// Centralized product data.
// Each `model` path points at one of the 4 GLB files you supplied,
// copied as-is into /public/models/ (nothing downloaded or substituted).
//
// `baseRotation` [x,y,z] in radians corrects each file's own export
// orientation (measured by analyzing each GLB's vertex bounding box/
// principal axis) so every sneaker ends up sole-down, consistently
// facing the same way, instead of floating sideways or upside down.
// Tweak the Y value by eye (± a few degrees, or +Math.PI to flip the
// shoe to face the other way) if you swap in your own GLBs later.
export const PRODUCTS = [
  {
    id: 'ae-01',
    name: 'Mystic Mid',
    modelName: 'AERO MM-1',
    price: 8200,
    category: 'Lifestyle',
    description:
      'Mid-top silhouette in Mystic Navy and Mint Foam with premium leather overlays.',
    sizes: [40, 41, 42, 43, 44, 45],
    colorways: ['Mystic Navy / Mint Foam / White'],
    model: `${import.meta.env.BASE_URL}models/Nike_Air_Jordan_1_Mid_Mystic_Navy_Mint_Foam_white.glb`,
    baseRotation: [0, 0, 0],
    featured: true,
    inStock: true,
  },
  {
    id: 'ae-02',
    name: 'Zenith High',
    modelName: 'AERO ZH-2',
    price: 8900,
    category: 'Lifestyle',
    description:
      'A heritage high-top shape reimagined with modern cushioning and a clean profile.',
    sizes: [40, 41, 42, 43, 44],
    colorways: ['Lost Black'],
    model: `${import.meta.env.BASE_URL}models/Air_Jordan_1_High_Lost.glb`,
    baseRotation: [0, -1.4156, 0],
    featured: true,
    inStock: true,
  },
  {
    id: 'ae-03',
    name: 'Drift Classic',
    modelName: 'AERO DC-3',
    price: 7600,
    category: 'Casual',
    description:
      'A relaxed court-inspired build with a durable rubber cupsole.',
    sizes: [39, 40, 41, 42, 43],
    colorways: ['Standard'],
    model: `${import.meta.env.BASE_URL}models/Jordan_sneaker.glb`,
    baseRotation: [0, -1.3861, 0],
    featured: false,
    inStock: true,
  },
  {
    id: 'ae-04',
    name: 'Surge Collection',
    modelName: 'AERO SC-4',
    price: 9200,
    category: 'Performance',
    description:
      'Our tallest stack and cleanest lines — the flagship of the collection.',
    sizes: [40, 41, 42, 43, 44, 45],
    colorways: ['Standard'],
    model: `${import.meta.env.BASE_URL}models/Air_Jordans.glb`,
    baseRotation: [0, -0.7374, 0],
    featured: true,
    inStock: true,
  },
];

export function formatEGP(n) {
  return n.toLocaleString('en-US') + ' EGP';
}

export function makeOrderRef() {
  return (
    'AERO-' +
    Date.now().toString(36).toUpperCase().slice(-6) +
    '-' +
    Math.floor(Math.random() * 900 + 100)
  );
}
