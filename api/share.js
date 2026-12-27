// Serves /t/:slug. Puts the owner's name in the link preview, and tucks the
// tree itself into the page so slow phones don't have to ask for it again.
import fs from "node:fs";
import path from "node:path";
const cfg = JSON.parse(fs.readFileSync(new URL("../src/config.json", import.meta.url), "utf8")),
  API = process.env.BHAI_API || cfg.supabaseUrl;
let page = "";
const esc = (v) => String(v).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
async function template(origin) {
  if (page && !process.env.BHAI_API) return page;
  for (const f of [path.join(process.cwd(), "public/index.html"), new URL("../public/index.html", import.meta.url)]) {
    try {
      return (page = fs.readFileSync(f, "utf8"));
    } catch {}
  }
  const r = await fetch(origin + "/");
  if (!r.ok) throw new Error("page " + r.status);
  return (page = await r.text());
}
export default async function handler(req, res) {
  const slug = String(req.query.slug || "")
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, "")
      .slice(0, 32),
    origin = "https://" + String(req.headers.host || "").replace(/[^\w.:-]/g, "");
  let html;
  try {
    html = await template(origin);
  } catch {
    res.writeHead(302, { Location: "/#/" + slug });
    return res.end();
  }
  let t = null,
    asked = false;
  try {
    const r = await fetch(API + "/rest/v1/rpc/get_public_tree", {
      method: "POST",
      headers: { apikey: cfg.publishableKey, "Content-Type": "application/json" },
      body: JSON.stringify({ p_slug: slug }),
      signal: AbortSignal.timeout(4500)
    });
    if (r.ok) {
      t = await r.json();
      asked = true;
    }
  } catch {}
  if (t?.display_name) {
    const n = t.display_name,
      title = esc(n + (/s$/i.test(n) ? "’" : "’s") + " Christmas tree"),
      live = t.is_revealed,
      desc = esc(
        live
          ? `Leave ${n} a letter under the tree.`
          : `Leave a letter under ${n}’s tree. It stays sealed until midnight on 25 December.`
      );
    html = html
      .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
      .replace(/(property="og:title"\s+content=")[^"]*/, (_, a) => a + title)
      .replace(/(property="og:description"\s+content=")[^"]*/, (_, a) => a + desc)
      .replace(/(name="description"\s+content=")[^"]*/, (_, a) => a + desc)
      .replace(
        "<!--DATA-->",
        () =>
          `<script type="application/json" id="tree-data">${JSON.stringify({ ...t, asked: slug, server_now: undefined }).replace(/</g, "\\u003c")}</script>`
      );
  }
  // Someone's own page: none of the home page's words or search markup, and its own address in previews.
  html = html
    .replace(/<link rel="canonical"[^>]*>\s*/, "")
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, "")
    .replace(/<main id="about">[\s\S]*?<\/main>/, () => (t?.display_name ? `<main id="about"><h1>${esc(t.display_name + (/s$/i.test(t.display_name) ? "’" : "’s"))} tree</h1></main>` : ""))
    .replace(/(property="og:url"\s+content=")[^"]*/, (_, a) => a + origin + "/t/" + slug);
  html = html.split("https://bhai-christmas.vercel.app/").join(origin + "/");
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("X-Robots-Tag", "noindex, nofollow, noarchive"); // people's trees stay out of search engines
  res.setHeader("Cache-Control", t ? "public, max-age=0, s-maxage=30, stale-while-revalidate=120" : "no-store");
  // A tree that isn't there says so properly. If the database couldn't be asked, that isn't known.
  res.statusCode = asked && !t && !/^(sample|demo)$/.test(slug) ? 404 : 200;
  res.end(html);
}
