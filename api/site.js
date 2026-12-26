// The dashboard's settings, kept at the edge so visitors never wait on the database for them.
import fs from "node:fs";
const cfg = JSON.parse(fs.readFileSync(new URL("../src/config.json", import.meta.url), "utf8")),
  API = process.env.BHAI_API || cfg.supabaseUrl;
export default async function handler(req, res) {
  let d = null;
  try {
    const r = await fetch(API + "/rest/v1/rpc/get_site", {
      method: "POST",
      headers: { apikey: cfg.publishableKey, "Content-Type": "application/json" },
      body: "{}",
      signal: AbortSignal.timeout(6000)
    });
    if (r.ok) d = await r.json();
  } catch {}
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-cache");
  if (d) res.setHeader("Vercel-CDN-Cache-Control", "max-age=10, stale-while-revalidate=30");
  res.statusCode = d ? 200 : 503;
  res.end(JSON.stringify(d || {}));
}
