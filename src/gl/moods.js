// The colour of the air for each mood: sky, fog, snow, sun, and how the picture is graded.
export const MOODS = {
  classic: {
    top: "#081644", mid: "#24489c", low: "#ffa071", fog: "#2c4a94", snow: "#d5e2f8",
    key: "#ffcf9c", keyI: 1.55, rim: "#7ea6ff", rimI: 1.7, sky: "#4468c4", gnd: "#2a3a78",
    stars: 0.7, exp: 1.02, lift: [0.0, 0.004, 0.018], gain: [1.05, 1.0, 0.98], sat: 1.16,
    sash: "#b3222c", band: "#b01c2a"
  },
  desi: {
    top: "#170d44", mid: "#5e2766", low: "#ff9550", fog: "#5b3260", snow: "#f3e2dc",
    key: "#ffd8ac", keyI: 1.55, rim: "#ff8ab4", rimI: 1.5, sky: "#7d5aa2", gnd: "#4c3056",
    stars: 0.4, exp: 1.02, lift: [0.008, 0.002, 0.018], gain: [1.04, 0.99, 0.97], sat: 1.04,
    sash: "#c2185b", band: "#c2185b"
  },
  midnight: {
    top: "#02040f", mid: "#0b1c4a", low: "#235a8a", fog: "#13264f", snow: "#cfdcf2",
    key: "#c6dcff", keyI: 1.3, rim: "#7fc0ff", rimI: 1.7, sky: "#3b5ba6", gnd: "#1e2c56",
    stars: 1, exp: 1.05, lift: [0.002, 0.008, 0.022], gain: [0.97, 1.0, 1.06], sat: 1.04,
    sash: "#2c4f9a", band: "#2c5aa8", cold: true
  },
  gulabi: {
    top: "#3a0f3c", mid: "#a2386e", low: "#ffb3a0", fog: "#8c3f6c", snow: "#ffe3e6",
    key: "#ffd9c0", keyI: 1.6, rim: "#ff9cc4", rimI: 1.6, sky: "#b8639a", gnd: "#6b2f55",
    stars: 0.35, exp: 1.0, lift: [0.012, 0.002, 0.012], gain: [1.05, 0.98, 0.99], sat: 1.06,
    sash: "#e0457b", band: "#d13a72"
  },
  goa: {
    top: "#0a2d4e", mid: "#1f7f8f", low: "#ff8a5c", fog: "#2f6d80", snow: "#e2f1ee",
    key: "#ffc48a", keyI: 1.65, rim: "#5fe0d6", rimI: 1.5, sky: "#4aa0ac", gnd: "#2a5560",
    stars: 0.35, exp: 1.02, lift: [0.0, 0.006, 0.012], gain: [1.06, 1.0, 0.95], sat: 1.12,
    sash: "#ff6a3d", band: "#1c8a93"
  },
  neon: {
    top: "#07021c", mid: "#2b0f63", low: "#ff2e9a", fog: "#2a1160", snow: "#cdc6ff",
    key: "#d9b8ff", keyI: 1.25, rim: "#2ee6ff", rimI: 2.2, sky: "#5a3bc0", gnd: "#2a1560",
    stars: 0.8, exp: 1.06, lift: [0.006, 0.0, 0.024], gain: [1.02, 0.98, 1.06], sat: 1.22,
    sash: "#7a2bff", band: "#ff2e9a", cold: true
  },
  kesar: {
    top: "#3b1a12", mid: "#9c5a35", low: "#ffdc94", fog: "#7a4a30", snow: "#fbe9cf",
    key: "#ffe0a0", keyI: 1.75, rim: "#ffb46a", rimI: 1.4, sky: "#a89274", gnd: "#5a3f28",
    stars: 0.25, exp: 1.0, lift: [0.01, 0.004, 0.0], gain: [1.04, 1.0, 0.95], sat: 1.04,
    sash: "#d9780f", band: "#a8321c"
  },
  pahadi: {
    top: "#123a5a", mid: "#4f8fa6", low: "#ffd0b0", fog: "#5a8aa0", snow: "#eef6fb",
    key: "#ffe6c8", keyI: 1.7, rim: "#b8e4ff", rimI: 1.5, sky: "#7fb0c8", gnd: "#4a6a80",
    stars: 0.25, exp: 0.98, lift: [0.0, 0.004, 0.01], gain: [1.02, 1.0, 1.0], sat: 1.1,
    sash: "#b8442e", band: "#2f6f86"
  },
  jungle: {
    top: "#03140f", mid: "#0f4a3a", low: "#d8c46a", fog: "#12403a", snow: "#d6ebe0",
    key: "#ffe6a8", keyI: 1.4, rim: "#6af0b4", rimI: 1.6, sky: "#3a8a70", gnd: "#1a4438",
    stars: 0.8, exp: 1.04, lift: [0.0, 0.008, 0.008], gain: [0.99, 1.02, 0.97], sat: 1.1,
    sash: "#0f7a50", band: "#a11f2a"
  }
};
export const moodFor = (id) => MOODS[id] || MOODS.classic;
