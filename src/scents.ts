export type ScentPrice = { ml: 30 | 50 | 100; eur: number };

export type Scent = {
  id: string;
  name: string;
  concentration: string;
  family: string;
  image: string;
  /** Hotspot center on the shelf photo, in percent of its width and height. */
  hotspot: { x: number; y: number };
  prices: ScentPrice[];
  notes: { top: string[]; heart: string[]; base: string[] };
  /** 1 (soft) to 5 (deep). */
  intensity: number;
  longevity: string;
  batch: string;
  description: string;
};

export const scents: Scent[] = [
  {
    id: "nuit-rose",
    name: "Nuit Rose",
    concentration: "Extrait de parfum",
    family: "Floral, spiced",
    image: "./assets/scents/nuit-rose.webp",
    hotspot: { x: 11.4, y: 47 },
    prices: [
      { ml: 30, eur: 145 },
      { ml: 50, eur: 210 },
      { ml: 100, eur: 320 },
    ],
    notes: {
      top: ["Black pepper", "Pink peppercorn"],
      heart: ["Damask rose", "Turkish rose"],
      base: ["Oud", "Ambrette seed"],
    },
    intensity: 5,
    longevity: "10 hours and more",
    batch: "Batch 14",
    description:
      "Rose after midnight. Damask rose and black pepper over a slow base of oud and ambrette.",
  },
  {
    id: "iris-glass",
    name: "Iris Glass",
    concentration: "Eau de parfum",
    family: "Powdery, cool",
    image: "./assets/scents/iris-glass.webp",
    hotspot: { x: 27, y: 47 },
    prices: [
      { ml: 30, eur: 120 },
      { ml: 50, eur: 175 },
      { ml: 100, eur: 260 },
    ],
    notes: {
      top: ["Bergamot", "Aldehydes"],
      heart: ["Orris butter", "Violet leaf"],
      base: ["White musk", "Cashmere wood"],
    },
    intensity: 3,
    longevity: "6 to 8 hours",
    batch: "Batch 09",
    description:
      "Light through frosted glass. Orris butter softened with violet leaf and a clean cashmere wood.",
  },
  {
    id: "smoked-vetiver",
    name: "Smoked Vetiver",
    concentration: "Eau de parfum",
    family: "Woody, smoky",
    image: "./assets/scents/smoked-vetiver.webp",
    hotspot: { x: 42.4, y: 47 },
    prices: [
      { ml: 30, eur: 115 },
      { ml: 50, eur: 165 },
      { ml: 100, eur: 245 },
    ],
    notes: {
      top: ["Grapefruit", "Cardamom"],
      heart: ["Haitian vetiver", "Cedar"],
      base: ["Birch tar", "Labdanum"],
    },
    intensity: 4,
    longevity: "8 hours",
    batch: "Batch 11",
    description:
      "Green roots over a low fire. Haitian vetiver and cedar with a thin thread of birch smoke.",
  },
  {
    id: "amber-hour",
    name: "Amber Hour",
    concentration: "Extrait de parfum",
    family: "Warm, resinous",
    image: "./assets/scents/amber-hour.webp",
    hotspot: { x: 58.3, y: 47 },
    prices: [
      { ml: 30, eur: 150 },
      { ml: 50, eur: 220 },
      { ml: 100, eur: 330 },
    ],
    notes: {
      top: ["Saffron", "Mandarin"],
      heart: ["Benzoin", "Tonka bean"],
      base: ["Amber", "Vanilla absolute"],
    },
    intensity: 5,
    longevity: "12 hours",
    batch: "Batch 07",
    description:
      "The last warm hour of the evening. Saffron and benzoin melting into amber and vanilla.",
  },
  {
    id: "white-fig",
    name: "White Fig",
    concentration: "Eau de toilette",
    family: "Green, milky",
    image: "./assets/scents/white-fig.webp",
    hotspot: { x: 74.3, y: 47 },
    prices: [
      { ml: 30, eur: 95 },
      { ml: 50, eur: 135 },
      { ml: 100, eur: 195 },
    ],
    notes: {
      top: ["Fig leaf", "Green pear"],
      heart: ["Fig milk", "Jasmine"],
      base: ["Sandalwood", "Soft musk"],
    },
    intensity: 2,
    longevity: "4 to 6 hours",
    batch: "Batch 16",
    description:
      "A fig tree in the shade. Green leaf, milky fig and a clean sandalwood skin.",
  },
  {
    id: "salt-lily",
    name: "Salt Lily",
    concentration: "Eau de parfum",
    family: "Aquatic, floral",
    image: "./assets/scents/salt-lily.webp",
    hotspot: { x: 89.8, y: 47 },
    prices: [
      { ml: 30, eur: 110 },
      { ml: 50, eur: 160 },
      { ml: 100, eur: 235 },
    ],
    notes: {
      top: ["Sea salt", "Lime"],
      heart: ["Water lily", "Magnolia"],
      base: ["Driftwood", "Ambergris accord"],
    },
    intensity: 3,
    longevity: "6 hours",
    batch: "Batch 12",
    description:
      "A lily left on a sea wall. Sea salt and lime over water lily and pale driftwood.",
  },
];

export const scentById = (id: string) => scents.find((scent) => scent.id === id);
