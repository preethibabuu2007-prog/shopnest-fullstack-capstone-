// Frame & Grain — product catalog data
// Each product is a "frame" on the contact sheet, numbered like negatives.

export const CATEGORIES = ["All", "Cameras", "Film", "Darkroom", "Accessories"];

export const PRODUCTS = [
  {
    id: "fg-01",
    frame: "01",
    name: "Meridian TLR 6x6",
    category: "Cameras",
    price: 428,
    tagline: "Twin-lens reflex, waist-level finder",
    spec: "80mm f/2.8 · 120 film · manual wind",
    description:
      "A fully mechanical twin-lens reflex body built for square-format work. The waist-level finder slows you down on purpose — every frame gets composed, not grabbed.",
    icon: "tlr",
    accent: "#A63B2E",
  },
  {
    id: "fg-02",
    frame: "02",
    name: "Halide 35 Rangefinder",
    category: "Cameras",
    price: 612,
    tagline: "Coupled rangefinder, all-metal shutter",
    spec: "40mm f/1.9 · 35mm film · 1/500s max",
    description:
      "Pocketable, quiet, and built like it will outlive its owner. The rangefinder patch stays bright even in low light, and the leaf shutter barely makes a sound.",
    icon: "rangefinder",
    accent: "#8A7355",
  },
  {
    id: "fg-03",
    frame: "03",
    name: "Fieldglass Box Camera",
    category: "Cameras",
    price: 165,
    tagline: "Zone-focus, single speed, no batteries",
    spec: "Meniscus lens · 120 film · fixed 1/60s",
    description:
      "The simplest camera in the catalog and often the most fun. No batteries, one shutter speed, and a lens that renders soft, dreamy corners.",
    icon: "box",
    accent: "#3D3530",
  },
  {
    id: "fg-04",
    frame: "04",
    name: "Grainlight ISO 400",
    category: "Film",
    price: 12,
    tagline: "35mm colour negative, 36 exposures",
    spec: "C-41 process · daylight balanced",
    description:
      "A dependable everyday stock with warm mid-tones and forgiving latitude. Push it to 800 in low light without losing much shadow detail.",
    icon: "roll",
    accent: "#A63B2E",
  },
  {
    id: "fg-05",
    frame: "05",
    name: "Umbra ISO 3200",
    category: "Film",
    price: 15,
    tagline: "35mm black & white, high speed",
    spec: "C-41 process · pushable to 6400",
    description:
      "Fast, gritty, and built for rooms without good light. Grain is part of the point here, not a flaw to correct in scanning.",
    icon: "roll",
    accent: "#3D3530",
  },
  {
    id: "fg-06",
    frame: "06",
    name: "Ektone Portra-Style 160",
    category: "Film",
    price: 13,
    tagline: "120 colour negative, fine grain",
    spec: "C-41 process · portrait-tuned",
    description:
      "Fine grain and gentle skin tones make this the go-to for portrait and medium-format work where detail actually matters.",
    icon: "roll",
    accent: "#8A7355",
  },
  {
    id: "fg-07",
    frame: "07",
    name: "Safelight Developing Tank",
    category: "Darkroom",
    price: 38,
    tagline: "Stainless reel, daylight loading",
    spec: "Fits 35mm & 120 · 2-reel capacity",
    description:
      "A daylight tank that loads reliably even with cold hands. The stainless reels track true and rinse clean between sessions.",
    icon: "tank",
    accent: "#A63B2E",
  },
  {
    id: "fg-08",
    frame: "08",
    name: "Contact Print Frame",
    category: "Darkroom",
    price: 24,
    tagline: "Hinged glass, full-strip contact sheets",
    spec: "Fits 6 strips of 35mm · glass + felt",
    description:
      "The frame every contact sheet in this catalog was made with. Hinged glass keeps negatives flat under the enlarger for even exposure.",
    icon: "frame",
    accent: "#3D3530",
  },
  {
    id: "fg-09",
    frame: "09",
    name: "Amber Safelight Lamp",
    category: "Darkroom",
    price: 46,
    tagline: "OC filter, clamp mount",
    spec: "15W bulb · fits paper up to grade 3",
    description:
      "Warm, low-fog amber light for the wet side of the darkroom. The clamp mount fits most enlarger stands and shelving.",
    icon: "lamp",
    accent: "#8A7355",
  },
  {
    id: "fg-10",
    frame: "10",
    name: "Selenium Light Meter",
    category: "Accessories",
    price: 89,
    tagline: "No battery required, needle readout",
    spec: "EV 1–17 · incident & reflected",
    description:
      "A selenium cell meter that never needs a battery. Slower than a modern meter, but it will still be reading light in another fifty years.",
    icon: "meter",
    accent: "#A63B2E",
  },
  {
    id: "fg-11",
    frame: "11",
    name: "Canvas Camera Strap",
    category: "Accessories",
    price: 34,
    tagline: "Waxed cotton, brass hardware",
    spec: "38mm wide · adjustable 90–130cm",
    description:
      "Waxed canvas that softens with use and brass hardware that won't scratch your body. Wide enough to carry a TLR comfortably all day.",
    icon: "strap",
    accent: "#3D3530",
  },
  {
    id: "fg-12",
    frame: "12",
    name: "Field Tripod, Wood & Brass",
    category: "Accessories",
    price: 148,
    tagline: "Ash legs, brass locks, ball head",
    spec: "Folds to 46cm · holds up to 4kg",
    description:
      "Ash wood legs with brass locking collars, paired with a compact ball head. Light enough for a day hike, sturdy enough for long exposures.",
    icon: "tripod",
    accent: "#8A7355",
  },
];

export function getProductById(id) {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(category) {
  if (!category || category === "All") return PRODUCTS;
  return PRODUCTS.filter((p) => p.category === category);
}
