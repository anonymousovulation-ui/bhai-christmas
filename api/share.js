// Serves /t/:slug with the owner's name in the link preview.
const SB = "https://gozvazdovzwupryexlqo.supabase.co";

module.exports = async (req, res) => {
  const slug = String(req.query.slug || "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 32);
  const origin = "https://" + req.headers.host;
  try {
    const page = await fetch(origin + "/");
    if (!page.ok) throw new Error("page " + page.status);
    let html = await page.text();
    const key = (html.match(/sb_publishable_[A-Za-z0-9_-]+/) || [])[0];
    let name = "";
    try {
      const r = await fetch(SB + "/rest/v1/rpc/get_public_tree", {
        method: "POST",
        headers: { apikey: key, "Content-Type": "application/json" },
        body: JSON.stringify({ p_slug: slug }),
        signal: AbortSignal.timeout(4000)
      });
      if (r.ok) name = (await r.json())?.display_name || "";
    } catch {}
    if (name) {
      const esc = (v) => v.replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
      const title = esc(name + "'s Tree 🎄");
      const desc = esc("Leave a gift under " + name + "'s Christmas tree. Opens 25 December, midnight IST.");
      html = html
        .replace(/<title>[^<]*<\/title>/, () => `<title>${title}</title>`)
        .replace(/(property="og:title" content=")[^"]*/, (_, a) => a + title)
        .replace(/(property="og:description" content=")[^"]*/, (_, a) => a + desc);
    }
    html = html.split("https://bhai-christmas.vercel.app/").join(origin + "/");
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "public, s-maxage=60");
    res.status(200).send(html);
  } catch {
    res.writeHead(302, { Location: "/#/" + slug });
    res.end();
  }
};
