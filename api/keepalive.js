// Supabase pauses free projects that go quiet, and this site is quiet for
// eleven months. Vercel calls this four times a day so the letters stay awake.
import fs from "node:fs";
const cfg = JSON.parse(fs.readFileSync(new URL("../src/config.json", import.meta.url), "utf8")),
  API = process.env.BHAI_API || cfg.supabaseUrl;
export default async function handler(req, res) {
  let ok = 0,
    beats = null;
  for (let i = 0; i < 5; i++) {
    try {
      const r = await fetch(API + "/rest/v1/rpc/heartbeat", {
        method: "POST",
        headers: { apikey: cfg.publishableKey, "Content-Type": "application/json" },
        body: "{}",
        signal: AbortSignal.timeout(8000)
      });
      if (r.ok) {
        ok++;
        beats = (await r.json()).beats;
      }
    } catch {}
  }
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.statusCode = ok ? 200 : 503;
  res.end(JSON.stringify({ awake: ok > 0, beats }));
}
