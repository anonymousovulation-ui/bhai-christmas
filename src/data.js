export const THEMES = [
  { id: "classic", name: "Blue hour", dot: "linear-gradient(#24489c,#ffa071)" },
  { id: "desi", name: "Desi dhamaka", dot: "linear-gradient(#5e2766,#ff9550)" },
  { id: "midnight", name: "Midnight", dot: "linear-gradient(#02040f,#2f7ab0)" },
  { id: "gulabi", name: "Gulabi Jaipur", dot: "linear-gradient(#a2386e,#ffb3a0)", base: "desi" },
  { id: "goa", name: "Goa sunset", dot: "linear-gradient(#1f7f8f,#ff8a5c)", base: "desi" },
  { id: "neon", name: "Neon nights", dot: "linear-gradient(#2b0f63,#ff2e9a)", base: "midnight" },
  { id: "kesar", name: "Golden hour", dot: "linear-gradient(#a8541e,#ffd27a)", base: "desi" },
  { id: "pahadi", name: "Himalayan dawn", dot: "linear-gradient(#4f8fa6,#ffd0b0)", base: "classic" },
  { id: "jungle", name: "Emerald forest", dot: "linear-gradient(#0f4a3a,#d8c46a)", base: "classic" }
];
// The database knows the first three. A newer mood is saved next to the one it's closest to,
// so a phone still running an older page shows that instead.
export const baseMood = (id) => {
  const t = THEMES.find((x) => x.id === id);
  return t ? t.base || t.id : "classic";
};
export const ENVS = [
  ["clearing", "Pine forest"],
  ["aurora", "Northern lights"],
  ["hearth", "Log cabin"],
  ["home", "Living room"],
  ["studio", "Photo studio"],
  ["balcony", "City balcony"],
  ["rooftop", "Desi rooftop"],
  ["courtyard", "Haveli courtyard"]
].map(([id, name]) => ({ id, name }));
export const SHAPES = [
  ["classic", "Classic fir"],
  ["alpine", "Slim alpine"],
  ["spruce", "Wide spruce"],
  ["royal", "Royal tiers"],
  ["pencil", "Pencil"],
  ["round", "Round"],
  ["cake", "Three tiers"]
].map(([id, name]) => ({ id, name }));
export const FOLIAGE = [
  ["evergreen", "Evergreen", "#1f5a35"],
  ["frosted", "Frosted", "#7fb0a4"],
  ["emerald", "Emerald", "#0f7a56"],
  ["silver", "Blue spruce", "#3b6da3"],
  ["velvet", "Teal", "#1d7580"],
  ["champagne", "Snowed in", "#c2d0d4"],
  ["ivory", "White", "#eef2f6"],
  ["blush", "Pink", "#e27fa8"],
  ["gold", "Gold", "#d9a02f"],
  ["ember", "Autumn", "#c4501e"],
  ["plum", "Purple", "#6d44a8"],
  ["onyx", "Black", "#16211d"]
].map(([id, name, dot]) => ({ id, name, dot }));
export const TOPPERS = [
  ["star", "Star"],
  ["halo", "Orbit"],
  ["crescent", "Moon"],
  ["diya", "Diya"],
  ["disco", "Disco"],
  ["snowflake", "Snowflake"],
  ["heart", "Heart"],
  ["crown", "Crown"]
].map(([id, name]) => ({ id, name }));
export const GARLANDS = [
  ["none", "None"],
  ["gold-beads", "Gold beads"],
  ["marigold", "Marigold"],
  ["ribbon", "Ribbon"],
  ["pearl", "Pearls"],
  ["silver-beads", "Silver beads"],
  ["popcorn", "Popcorn"],
  ["mirchi", "Mirchi"]
].map(([id, name]) => ({ id, name }));
export const LIGHTS = [
  ["tungsten", "Warm", ["#ffb352", "#ffd79a"]],
  ["ruby-gold", "Ruby gold", ["#ff4a3d", "#ffbe55"]],
  ["ice", "Ice", ["#7db4ff", "#f0f6ff"]],
  ["bazaar", "Bazaar", ["#ff3f8c", "#ffa41c", "#20d6bd", "#8a5bff"]],
  ["aurora", "Aurora", ["#3df5b8", "#5aa2ff"]],
  ["rainbow", "Rainbow", ["#ff3b30", "#ffe03a", "#34e06a", "#2f9bff", "#a24bff"]],
  ["tiranga", "Tiranga", ["#ff8a1f", "#fff6e6", "#1fbf4a"]],
  ["candy", "Candy", ["#ff2f3f", "#fff1ef"]],
  ["gulabi", "Pink", ["#ff5fa2", "#ffc0d9"]],
  ["purple", "Purple", ["#6f3bff", "#d9b3ff"]],
  ["emerald", "Emerald", ["#1fe08a", "#ffd36a"]],
  ["neon", "Neon", ["#ff2e9a", "#2ee6ff"]],
  ["diya", "Diya", ["#ff5a14", "#ffb03a"]]
].map(([id, name, c]) => ({ id, name, dot: `linear-gradient(120deg,${c.join(",")})` }));
export const PATTERNS = [
  ["twinkle", "Twinkle"],
  ["steady", "Steady"],
  ["cascade", "Waterfall"],
  ["breathe", "Breathe"],
  ["chase", "Chase"],
  ["sparkle", "Sparkle"],
  ["dance", "Dance to the music"],
  ["off", "Off"]
].map(([id, name]) => ({ id, name }));
export const WEATHER = [
  ["gentle", "Soft snow"],
  ["blizzard", "Blizzard"],
  ["petals", "Petals"],
  ["fireflies", "Fireflies"],
  ["stardust", "Gold dust"],
  ["confetti", "Confetti"],
  ["off", "Still"]
].map(([id, name]) => ({ id, name }));
/* ---------- LED strips ---------- */
export const MOST_STRIPS = 6;
export const PATHS = [
  ["spiral", "Round and round"],
  ["cross", "Criss-cross"],
  ["drops", "Curtain"],
  ["rings", "Rings"],
  ["zigzag", "Zigzag"],
  ["swag", "Loops"],
  ["pot", "Round the pot"]
].map(([id, name]) => ({ id, name }));
export const LEDS = [
  ["dot", "Fairy lights"],
  ["bulb", "Bulbs"],
  ["globe", "Big globes"],
  ["tube", "Neon tube"]
].map(([id, name]) => ({ id, name }));
export const MOVES = [
  ["steady", "Steady"],
  ["twinkle", "Twinkle"],
  ["breathe", "Breathe"],
  ["chase", "Chase"],
  ["wave", "Wave"],
  ["comet", "Comet"],
  ["sparkle", "Sparkle"],
  ["fade", "Change colour"],
  ["rainbow", "Rainbow"],
  ["dance", "Dance to the music"]
].map(([id, name]) => ({ id, name }));
export const LED_COLORS = [
  "#ffb352", "#fff3dc", "#ff3b30", "#ff8a1f", "#ffe03a", "#34e06a", "#1fd6c3", "#2ee6ff", "#2f7bff", "#7a4bff", "#c04bff", "#ff2e9a", "#ff8fc0", "#ffffff"
];
export const READY = [
  { name: "Warm fairy", path: "spiral", look: "dot", colors: ["#ffb352", "#ffd79a"], pat: "twinkle", n: 90, wraps: 7 },
  { name: "Neon tube", path: "spiral", look: "tube", colors: ["#ff2e9a"], pat: "steady", wraps: 4 },
  { name: "Rainbow run", path: "spiral", look: "tube", colors: ["#ff3b30"], pat: "rainbow", wraps: 5 },
  { name: "Comet", path: "spiral", look: "bulb", colors: ["#2ee6ff"], pat: "comet", n: 90, wraps: 6 },
  { name: "Tiranga", path: "rings", look: "bulb", colors: ["#ff8a1f", "#fff3dc", "#34e06a"], pat: "steady", n: 84, wraps: 5 },
  { name: "Shaadi curtain", path: "drops", look: "dot", colors: ["#ffb352", "#fff3dc"], pat: "wave", n: 120, wraps: 6 },
  { name: "Disco", path: "zigzag", look: "globe", colors: ["#ff2e9a", "#2ee6ff", "#ffe03a", "#7a4bff"], pat: "dance", n: 56, wraps: 5 },
  { name: "Glowing pot", path: "pot", look: "tube", colors: ["#ffb352"], pat: "breathe", wraps: 3 }
];
const hex = (c) => /^#[0-9a-f]{6}$/i.test(c || ""),
  span = (v, lo, hi, d) => (Number.isFinite(+v) && v !== null && v !== "" ? Math.max(lo, Math.min(hi, +v)) : d),
  oneOf = (L, v, d) => (L.some((x) => x.id === v) ? v : d);
export const cleanStrip = (s) => ({
  id: String(s?.id || newId("l")).slice(0, 24),
  path: oneOf(PATHS, s?.path, "spiral"),
  look: oneOf(LEDS, s?.look, "dot"),
  colors: ((c) => (c.length ? c : ["#ffb352"]))((Array.isArray(s?.colors) ? s.colors : []).filter(hex).slice(0, 4)),
  pat: oneOf(MOVES, s?.pat, "steady"),
  speed: span(s?.speed, 0.25, 3, 1),
  bright: span(s?.bright, 0.25, 1.8, 1),
  n: Math.round(span(s?.n, 12, 120, 60)),
  wraps: span(s?.wraps, 1, 9, 5)
});
export const SASHES = [
  ["", "As the mood says", "linear-gradient(120deg,#b3222c,#c2185b,#2c4f9a)"],
  ["#b3222c", "Red", "#b3222c"],
  ["#e0457b", "Pink", "#e0457b"],
  ["#d9780f", "Saffron", "#d9780f"],
  ["#e2b13c", "Gold", "#e2b13c"],
  ["#0f7a50", "Green", "#0f7a50"],
  ["#2c4f9a", "Blue", "#2c4f9a"],
  ["#6d44a8", "Purple", "#6d44a8"],
  ["#eef2f6", "White", "#eef2f6"]
].map(([id, name, dot]) => ({ id, name, dot }));
export const ORNAMENTS = [
  ["bauble-gold", "Gold"],
  ["bauble-ruby", "Ruby"],
  ["bauble-ice", "Ice gem"],
  ["bow", "Bow"],
  ["cane", "Candy"],
  ["bell", "Bell"],
  ["lantern", "Lantern"],
  ["starburst", "Spark"],
  ["kulhad", "Kulhad"],
  ["nazar", "Nimbu mirchi"],
  ["globe", "Snow globe"],
  ["icicle", "Icicle"],
  ["jhumka", "Jhumka"],
  ["dhol", "Dhol"],
  ["auto", "Auto"]
].map(([id, name]) => ({ id, name }));
export const BOXES = [
  ["velvet", "Crimson velvet"],
  ["midnight", "Midnight stars"],
  ["marigold", "Banarasi silk"],
  ["candy", "Candy stripe"],
  ["linen", "Pahadi wool"],
  ["obsidian", "Kintsugi black"]
].map(([id, name]) => ({ id, name }));
export const RIBBONS = [
  ["gold", "Gold", "#e2a83c"],
  ["ivory", "Ivory", "#f3ead9"],
  ["ruby", "Ruby", "#c01a2c"],
  ["ice", "Ice", "#a9cbf4"],
  ["emerald", "Emerald", "#157a5a"],
  ["marigold", "Marigold", "#f68b0e"]
].map(([id, name, dot]) => ({ id, name, dot }));
export const BURSTS = [
  ["snow", "Snow"],
  ["petals", "Petals"],
  ["fireflies", "Jugnu"],
  ["confetti", "Confetti"],
  ["stars", "Stars"],
  ["diyas", "Diya sparks"]
].map(([id, name]) => ({ id, name }));
export const PAPERS = [
  ["inland", "Inland letter"],
  ["ruled", "Ruled page"],
  ["night", "Night ink"],
  ["marigold", "Marigold"]
].map(([id, name]) => ({ id, name }));

const LOOK = {
  classic: {
    foliage: "evergreen",
    env: "clearing",
    topper: "star",
    garland: "gold-beads",
    lightColor: "tungsten",
    snowMode: "gentle"
  },
  desi: {
    foliage: "evergreen",
    env: "rooftop",
    topper: "diya",
    garland: "marigold",
    lightColor: "bazaar",
    snowMode: "petals"
  },
  midnight: {
    foliage: "silver",
    env: "aurora",
    topper: "crescent",
    garland: "pearl",
    lightColor: "ice",
    snowMode: "gentle"
  },
  gulabi: { foliage: "evergreen", env: "courtyard", topper: "heart", garland: "pearl", lightColor: "gulabi", snowMode: "petals", strips: [{ id: "m1", ...READY[5], colors: ["#ff8fc0", "#fff3dc"] }] },
  goa: { foliage: "velvet", env: "balcony", topper: "star", garland: "popcorn", lightColor: "emerald", snowMode: "stardust", strips: [{ id: "m1", path: "swag", look: "globe", colors: ["#ff8a1f", "#1fd6c3", "#ffe03a"], pat: "breathe", speed: 0.7, n: 44, wraps: 4 }] },
  neon: { foliage: "onyx", env: "rooftop", topper: "disco", garland: "none", lightColor: "neon", snowMode: "off", strips: [{ id: "m1", ...READY[1], wraps: 4 }, { id: "m2", ...READY[1], colors: ["#2ee6ff"], pat: "comet", wraps: 5 }] },
  kesar: { foliage: "evergreen", env: "courtyard", topper: "crown", garland: "marigold", lightColor: "diya", snowMode: "stardust", strips: [{ id: "m1", ...READY[7] }] },
  pahadi: { foliage: "frosted", env: "clearing", topper: "snowflake", garland: "ribbon", lightColor: "tungsten", snowMode: "gentle", strips: [] },
  jungle: { foliage: "emerald", env: "aurora", topper: "star", garland: "gold-beads", lightColor: "emerald", snowMode: "fireflies", strips: [] }
};
for (const l of Object.values(LOOK)) l.strips ||= [];
export const lookOf = (theme) => {
  const l = structuredClone(LOOK[theme] || LOOK.classic);
  l.strips = l.strips.map(cleanStrip);
  return l;
};
const TRIM = {
  classic: ["bauble-gold", "bauble-ruby", "bell", "lantern", "bow", "globe", "cane", "bauble-ice"],
  desi: ["jhumka", "bauble-ruby", "dhol", "kulhad", "nazar", "auto", "lantern", "bauble-gold"],
  midnight: ["bauble-ice", "icicle", "starburst", "globe", "bell", "icicle", "bauble-ice", "lantern"],
  gulabi: ["jhumka", "bauble-gold", "bow", "bauble-ruby", "bell", "lantern", "jhumka", "globe"],
  goa: ["starburst", "bauble-gold", "auto", "bauble-ice", "nazar", "globe", "lantern", "cane"],
  neon: ["starburst", "bauble-ice", "globe", "auto", "starburst", "bauble-ruby", "icicle", "bauble-ice"],
  kesar: ["dhol", "bauble-gold", "jhumka", "lantern", "kulhad", "bell", "bauble-ruby", "bauble-gold"],
  pahadi: ["bell", "bauble-ruby", "cane", "lantern", "bow", "globe", "kulhad", "bauble-gold"],
  jungle: ["bauble-gold", "lantern", "bell", "bauble-ruby", "starburst", "bow", "bauble-gold", "globe"]
};
let n = 0;
export const newId = (p = "d") =>
  p + Date.now().toString(36) + (n++).toString(36) + Math.random().toString(36).slice(2, 5);
export function trim(theme, count = 26) {
  // spread evenly, bigger near the bottom, like someone with patience did it
  const kinds = TRIM[theme] || TRIM.classic;
  return Array.from({ length: count }, (_, i) => {
    const u = (i + 0.5) / count,
      h = Math.round(80 - 62 * Math.pow(u, 0.72));
    return {
      id: newId("o"),
      kind: "ornament",
      itemId: kinds[(i * 3 + (i >> 2)) % kinds.length],
      angle: Math.round(((i * 137.5) % 360) - 180),
      height: h,
      scale: +(0.78 + 0.36 * u).toFixed(2),
      rot: 0
    };
  });
}
export const defaultConfig = (theme = "classic") => ({
  v: 2,
  shape: "classic",
  lightPattern: "twinkle",
  density: 100,
  ...lookOf(theme),
  decor: trim(theme)
});
export function cleanDecor(d) {
  // 2026 trees stored positions two different ways; both still load
  const o = { ...d };
  if (typeof o.angle !== "number" || isNaN(o.angle)) {
    const x = Number(o.x);
    o.angle = isNaN(x) ? 0 : Math.round(((x - 50) / 38) * 75);
  }
  if (typeof o.height !== "number" || isNaN(o.height)) {
    const y = Number(o.y);
    o.height = isNaN(y) ? 50 : Math.round(100 - y);
  }
  o.height = Math.max(16, Math.min(86, o.height));
  o.scale = Math.max(0.5, Math.min(1.7, Number(o.scale) || 1));
  o.rot = Math.max(-60, Math.min(60, Number(o.rot) || 0));
  return o;
}
export const cleanConfig = (theme, c) => {
  const o = { ...defaultConfig(theme), ...(c || {}) };
  o.decor = (Array.isArray(o.decor) ? o.decor : []).slice(0, 80).map(cleanDecor);
  // A tree from before strips existed keeps looking exactly as it did.
  o.strips = (Array.isArray(c?.strips) ? c.strips : c ? [] : o.strips).slice(0, MOST_STRIPS).map(cleanStrip);
  if (o.lightMine) o.lightMine = (Array.isArray(o.lightMine) ? o.lightMine : []).filter(hex).slice(0, 4);
  return o;
};

/* ---------- The year, in India ---------- */
const IST = 5.5 * 3600e3,
  DAY = 864e5;
export const seasonOf = (ms) => new Date(ms + IST - 6 * DAY).getUTCFullYear(); // 7 Jan to 6 Jan
export const revealOf = (season) => Date.UTC(season, 11, 25) - IST; // 25 Dec, 00:00 IST
export const nextReveal = (ms) => {
  const y = new Date(ms + IST).getUTCFullYear();
  return ms < revealOf(y) ? y : y + 1;
};
export const words = (s) => {
  const t = String(s || "").trim();
  return t ? t.split(/\s+/).length : 0;
};
export const MAX_WORDS = 1000,
  MAX_CHARS = 10000;
