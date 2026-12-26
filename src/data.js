export const THEMES = [
  { id: "classic", name: "Blue hour" },
  { id: "desi", name: "Desi dhamaka" },
  { id: "midnight", name: "Midnight" }
];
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
  ["royal", "Royal tiers"]
].map(([id, name]) => ({ id, name }));
export const FOLIAGE = [
  ["evergreen", "Evergreen", "#1f5a35"],
  ["frosted", "Frosted", "#7fb0a4"],
  ["emerald", "Emerald", "#0f7a56"],
  ["silver", "Blue spruce", "#3b6da3"],
  ["velvet", "Teal", "#1d7580"],
  ["champagne", "Snowed in", "#c2d0d4"]
].map(([id, name, dot]) => ({ id, name, dot }));
export const TOPPERS = [
  ["star", "Star"],
  ["halo", "Orbit"],
  ["crescent", "Moon"],
  ["diya", "Diya"],
  ["disco", "Disco"]
].map(([id, name]) => ({ id, name }));
export const GARLANDS = [
  ["none", "None"],
  ["gold-beads", "Gold beads"],
  ["marigold", "Marigold"],
  ["ribbon", "Ribbon"],
  ["pearl", "Pearls"]
].map(([id, name]) => ({ id, name }));
export const LIGHTS = [
  ["tungsten", "Warm", ["#ffb352", "#ffd79a"]],
  ["ruby-gold", "Ruby gold", ["#ff4a3d", "#ffbe55"]],
  ["ice", "Ice", ["#7db4ff", "#f0f6ff"]],
  ["bazaar", "Bazaar", ["#ff3f8c", "#ffa41c", "#20d6bd", "#8a5bff"]],
  ["aurora", "Aurora", ["#3df5b8", "#5aa2ff"]]
].map(([id, name, c]) => ({ id, name, dot: `linear-gradient(120deg,${c.join(",")})` }));
export const PATTERNS = [
  ["twinkle", "Twinkle"],
  ["steady", "Steady"],
  ["cascade", "Waterfall"],
  ["off", "Off"]
].map(([id, name]) => ({ id, name }));
export const WEATHER = [
  ["gentle", "Soft snow"],
  ["blizzard", "Blizzard"],
  ["petals", "Petals"],
  ["off", "Still"]
].map(([id, name]) => ({ id, name }));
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
  }
};
export const lookOf = (theme) => ({ ...(LOOK[theme] || LOOK.classic) });
const TRIM = {
  classic: ["bauble-gold", "bauble-ruby", "bell", "lantern", "bow", "globe", "cane", "bauble-ice"],
  desi: ["jhumka", "bauble-ruby", "dhol", "kulhad", "nazar", "auto", "lantern", "bauble-gold"],
  midnight: ["bauble-ice", "icicle", "starburst", "globe", "bell", "icicle", "bauble-ice", "lantern"]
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
