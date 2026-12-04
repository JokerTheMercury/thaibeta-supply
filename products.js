/*
 * ThaiBeta Supply catalogue.
 * SAMPLE DATA: product names, prices and specs are placeholders for the preview.
 * Replace with real stock from your distributors before launch.
 * Places: north | northeast | andaman | gym
 */
window.CATALOGUE = {
  currency: "฿",
  shipping: { flat: 60, freeOver: 1500 },
  line: { id: "@thaibetasupply", sample: true },
  promptpay: { id: "0XX-XXX-XXXX", name: "ThaiBeta Supply", sample: true },

  products: [
    // ---------- Hike ----------
    { id: "pack-ridge22", ref: "A2", cat: "hike", icon: "pack", name: "Ridge 22 daypack", price: 1890,
      place: "north", usedAt: "Doi Luang Chiang Dao", elev: "2,175 m",
      note: "Back panel stays ventilated in 34 °C. Fits a 2 L bladder and a rain shell.",
      specs: ["22 L", "740 g", "Rain cover included"] },
    { id: "shell-monsoon", ref: "A3", cat: "hike", icon: "shell", name: "Monsoon rain shell", price: 2690,
      place: "north", usedAt: "Doi Inthanon summit trail", elev: "2,565 m",
      note: "Pit zips you can open in a downpour. Packs into its own pocket.",
      specs: ["2.5-layer waterproof", "290 g", "Sizes S–XXL"] },
    { id: "shoe-trail", ref: "A4", cat: "hike", icon: "shoe", name: "Laterite trail shoe", price: 3290,
      place: "north", usedAt: "Kew Mae Pan nature trail", elev: "2,100 m",
      note: "Grips on wet red clay. Drains after stream crossings. Runs true to size.",
      specs: ["Mesh upper", "4 mm drop", "EU 38–46"], sizes: ["38", "39", "40", "41", "42", "43", "44", "45", "46"] },
    { id: "lamp-200", ref: "B2", cat: "hike", icon: "lamp", name: "Dawn 300 headlamp", price: 890,
      place: "north", usedAt: "Sunrise start, Doi Inthanon", elev: "2,565 m",
      note: "USB-C rechargeable, red night mode. Lasts a full dark-to-dawn summit push.",
      specs: ["300 lumens", "IPX4", "USB-C"] },
    { id: "poles-alu", ref: "B3", cat: "hike", icon: "poles", name: "Fold trekking poles (pair)", price: 1490,
      place: "north", usedAt: "Phu Chi Fa descent", elev: "1,628 m",
      note: "Fold to 38 cm so they fit inside a daypack on the songthaew ride.",
      specs: ["Aluminium", "520 g pair", "Cork grips"] },
    { id: "drybag-20", ref: "B4", cat: "hike", icon: "drybag", name: "Roll-top dry bag 20 L", price: 450,
      place: "andaman", usedAt: "Longtail boat to Tonsai", elev: "sea level",
      note: "Keeps a phone, wallet and a change of clothes dry on the boat.",
      specs: ["20 L", "Roll-top", "Shoulder strap"] },

    // ---------- Camp ----------
    { id: "tent-2p", ref: "C2", cat: "camp", icon: "tent", name: "Pha Taem 2-person tent", price: 5900,
      place: "northeast", usedAt: "Lam Takhong campground, Khao Yai", elev: "730 m",
      note: "Full mesh inner for hot nights, with a fly that holds up in a storm. Pitches in about 6 minutes.",
      specs: ["2 person", "2.1 kg", "3,000 mm fly"] },
    { id: "pad-air", ref: "C3", cat: "camp", icon: "pad", name: "Insulated air pad", price: 2190,
      place: "northeast", usedAt: "Pha Kluai Mai campsite, Khao Yai", elev: "730 m",
      note: "Keeps you off cold, damp ground on December nights at altitude.",
      specs: ["7 cm thick", "R-value 3.2", "480 g"] },
    { id: "bag-15", ref: "C4", cat: "camp", icon: "bag", name: "Cool-season sleeping bag", price: 2490,
      place: "north", usedAt: "Doi Inthanon campsite in January", elev: "2,565 m",
      note: "Comfortable to about 8 °C. Doi Inthanon nights can drop that low in January.",
      specs: ["Comfort 8 °C", "1.1 kg", "Synthetic fill"] },
    { id: "stove-mini", ref: "D2", cat: "camp", icon: "stove", name: "Mini gas stove", price: 890,
      place: "northeast", usedAt: "Khao Yai campground", elev: "730 m",
      note: "Screws onto standard camping gas canisters. Boils water for coffee in about 3 minutes.",
      specs: ["Piezo igniter", "85 g", "Case included"] },
    { id: "chair-low", ref: "D3", cat: "camp", icon: "chair", name: "Low camp chair", price: 1290,
      place: "northeast", usedAt: "Campfire at Khao Yai", elev: "730 m",
      note: "Sits low by the fire and packs down to the size of a water bottle.",
      specs: ["Holds 120 kg", "900 g", "Packs to 35 cm"] },

    // ---------- Climb ----------
    { id: "shoe-karst", ref: "E2", cat: "climb", icon: "shoe", name: "Karst climbing shoe", price: 4590,
      place: "andaman", usedAt: "Railay East, steep limestone", elev: "sea-level crag",
      note: "Downturned and soft for pockets and tufas. Most of us went half a size up from street size.",
      specs: ["Velcro", "Downturned", "EU 36–45"], sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45"] },
    { id: "shoe-gym", ref: "E3", cat: "climb", icon: "shoe", name: "Rental-graduate gym shoe", price: 3290,
      place: "gym", usedAt: "Bangkok bouldering gyms", elev: "indoor",
      note: "Flat and comfortable for long gym sessions. A good first pair after rental shoes.",
      specs: ["Velcro", "Flat", "EU 36–46"], sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44", "45", "46"] },
    { id: "harness-crag", ref: "E4", cat: "climb", icon: "harness", name: "Crag harness", price: 2390,
      place: "andaman", usedAt: "Tonsai multi-pitch", elev: "sea-level crag",
      note: "Four gear loops, comfortable for hanging belays. CE / UIAA certified.",
      specs: ["CE EN 12277", "UIAA", "Sizes S–L"] },
    { id: "rope-70", ref: "F2", cat: "climb", icon: "rope", name: "70 m sport rope, 9.8 mm", price: 6900,
      place: "andaman", usedAt: "Thaiwand Wall, Railay", elev: "sea-level crag",
      note: "A 70 m rope is enough for most Railay sport routes. The middle is marked.",
      specs: ["9.8 mm", "70 m", "CE EN 892 / UIAA"] },
    { id: "draws-6", ref: "F3", cat: "climb", icon: "draw", name: "Quickdraw 6-pack", price: 3490,
      place: "andaman", usedAt: "Railay sport crags", elev: "sea-level crag",
      note: "Keylock gates don't snag when clipping. Stainless steel lower biners hold up better in salty coastal air.",
      specs: ["6 × 12 cm", "CE EN 12275", "Keylock"] },
    { id: "chalk-bag", ref: "F4", cat: "climb", icon: "chalk", name: "Chalk bag + 200 g chalk", price: 650,
      place: "gym", usedAt: "Any gym, any crag", elev: "indoor",
      note: "Brush holder, wide opening. The chalk is fine-ground for humid Bangkok afternoons.",
      specs: ["Brush loop", "Belt included", "200 g chalk"] },
    { id: "chalk-refill", ref: "G2", cat: "climb", icon: "chalk", name: "Chalk refill 400 g", price: 390,
      place: "gym", usedAt: "Bangkok bouldering gyms", elev: "indoor",
      note: "The most re-ordered item. Add it to any order.",
      specs: ["400 g", "Fine ground"] }
  ],

  bundles: [
    { id: "b-hike", name: "First Hike", grade: "Easy", icon: "summit",
      items: ["pack-ridge22", "lamp-200", "shell-monsoon"], price: 4990,
      line: "A daypack, headlamp and rain shell for a first Doi Inthanon sunrise." },
    { id: "b-camp", name: "Weekend Camp", grade: "Moderate", icon: "camp",
      items: ["tent-2p", "pad-air", "stove-mini"], price: 8290,
      line: "Two nights at Khao Yai: tent, sleeping pad and coffee in the morning." },
    { id: "b-climb", name: "Gym to Crag", grade: "Steep", icon: "crag",
      items: ["shoe-gym", "harness-crag", "chalk-bag"], price: 5790,
      line: "Your own shoes, a harness and chalk, ready for a first trip to Railay." }
  ],

  rentals: [
    { id: "rent-camp", name: "Camp kit", icon: "tent", price: 690, unit: "weekend", ref: "R1",
      place: "northeast", usedAt: "Khao Yai campgrounds",
      contains: "2-person tent, two sleeping pads, mini stove", deposit: 2000 },
    { id: "rent-climb", name: "Climbing trip kit", icon: "rope", price: 1200, unit: "3 days", ref: "R2",
      place: "andaman", usedAt: "Railay and Tonsai",
      contains: "70 m rope, 12 quickdraws, belay device", deposit: 5000 },
    { id: "rent-pad", name: "Crash pad", icon: "crashpad", price: 300, unit: "day", ref: "R3",
      place: "north", usedAt: "Chiang Mai bouldering",
      contains: "One folding crash pad, 100 × 120 cm", deposit: 1500 }
  ],

  places: {
    north: "North · Chiang Mai, Doi Inthanon",
    northeast: "Khao Yai and the northeast",
    andaman: "Andaman coast · Krabi, Railay",
    gym: "Climbing gyms"
  }
};
