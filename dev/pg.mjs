// A real Postgres (PGlite) standing in for Supabase, for tests and local work.
import { PGlite } from "@electric-sql/pglite";
import { pgcrypto } from "@electric-sql/pglite/contrib/pgcrypto";
import fs from "node:fs";
const here = new URL(".", import.meta.url).pathname;

// now() is swapped for a clock we can move, so next Christmas can be tested today.
const movable = (sql) => sql.replace(/\bnow\(\)/g, "clock.now()");

export async function openDb({ legacy = true, seed } = {}) {
  const db = new PGlite({ extensions: { pgcrypto } });
  await db.exec(`create role anon; create role authenticated; create schema extensions; create schema clock;
    create function clock.now() returns timestamptz language sql stable as
      $$ select coalesce(nullif(current_setting('clock.at', true), '')::timestamptz, pg_catalog.now()) $$;
    grant usage on schema clock, extensions to public;`);
  if (legacy) {
    await db.exec(movable(fs.readFileSync(here + "old-schema.sql", "utf8")));
    if (seed) await seed(db);
  }
  const upgrade = movable(fs.readFileSync(here + "../supabase/upgrade_2027.sql", "utf8"));
  const dash = movable(fs.readFileSync(here + "../supabase/dashboard.sql", "utf8"));
  const bin = movable(fs.readFileSync(here + "../supabase/bin.sql", "utf8"));
  const run = async () => {
    await db.exec(upgrade);
    if (!process.env.NO_DASH) await db.exec(dash), await db.exec(bin);
  };
  let at = "";
  return {
    db,
    upgrade: run,
    travel: (iso) => {
      at = iso || "";
    },
    async rpc(fn, args = {}, ip = "1.2.3.4") {
      const keys = Object.keys(args).filter((k) => args[k] !== undefined);
      const vals = keys.map((k) =>
        args[k] && typeof args[k] === "object" && !Array.isArray(args[k]) ? JSON.stringify(args[k]) : args[k]
      );
      const cast = (k) =>
        /config|p_args/.test(k)
          ? "::jsonb"
          : k === "p_gift_id"
            ? "::uuid"
            : k === "p_receipts"
              ? "::text[]"
              : /pos|scale|rotation/.test(k)
                ? "::numeric"
                : "";
      return db.transaction(async (tx) => {
        await tx.query(
          "select set_config('clock.at',$1,true), set_config('request.headers',$2,true), set_config('response.status','',true)",
          [at, JSON.stringify({ "cf-connecting-ip": ip })]
        );
        await tx.exec("set local role anon");
        const r = await tx.query(
          `select public.${fn}(${keys.map((k, i) => `${k} => $${i + 1}${cast(k)}`).join(",")}) as r`,
          vals
        );
        const s = await tx.query("select current_setting('response.status',true) as s");
        return { status: Number(s.rows[0].s) || 200, data: r.rows[0].r };
      });
    }
  };
}
