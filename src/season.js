// The New Year theme and "More by Vineet". Both are switched in the dashboard and kept inside parts the
// database already knows: the theme in "look" (look.newyear), the other sites in "text" (text.more).
export const NEWYEAR = { on: true, until: "2027-01-15", text: "" };
export const MORE = {
  on: true,
  title: "",
  sites: [
    {
      name: "My Travel Timeline",
      line: "Turn your Google Maps Timeline into a map film of everywhere you went this year.",
      url: "https://mytraveltimeline.vercel.app"
    }
  ]
};
export const MOST_SITES = 8;
const IST = 5.5 * 3600e3,
  str = (v, n) => (typeof v === "string" ? v.trim().slice(0, n) : ""),
  two = (n) => String(n).padStart(2, "0");
export const address = (v) => {
  try {
    const u = new URL(str(v, 200));
    return u.protocol === "https:" ? u.href : "";
  } catch {
    return "";
  }
};
export function newyearOf(look) {
  const x = look?.newyear || {};
  return {
    on: x.on !== false,
    until: x.until === "" || /^\d{4}-\d{2}-\d{2}$/.test(x.until || "") ? x.until : NEWYEAR.until,
    text: str(x.text, 60)
  };
}
export const dayIn = (t) => new Date(t + IST).toISOString().slice(0, 10);
export const inSeason = (look, t) => {
  const s = newyearOf(look);
  return s.on && (!s.until || dayIn(t) <= s.until);
};
// Counts down to midnight in India, like everything else here. From October it means the coming year.
export function greeting(look, t) {
  const d = new Date(t + IST),
    year = d.getUTCFullYear() + (d.getUTCMonth() >= 9 ? 1 : 0),
    s = Math.ceil((Date.UTC(year, 0, 1) - IST - t) / 1000);
  if (s <= 0) return newyearOf(look).text || `Happy New Year ${year}`;
  const days = Math.floor(s / 86400);
  return `${year} starts in ${days ? `${days} ${days === 1 ? "day" : "days"} ` : ""}${two(Math.floor(s / 3600) % 24)}:${two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
}
export function moreOf(text) {
  const x = text?.more || {},
    sites = (Array.isArray(x.sites) ? x.sites : MORE.sites)
      .map((s) => ({ name: str(s?.name, 40), line: str(s?.line, 140), url: address(s?.url) }))
      .filter((s) => s.name && s.url)
      .slice(0, MOST_SITES);
  return { on: x.on !== false, title: str(x.title, 40) || "More by Vineet", sites };
}
