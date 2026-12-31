# BHAI: a tree that remembers

A Christmas tree friends leave sealed letters under. Letters open at midnight on 25 December (IST).
Every year's letters stay inside the tree's rings, and the owner can reopen them any time.

## Put it live

Do these two steps in this order. Step 1 is safe while the old site is still up.

### 1. Upgrade the database (Supabase)

1. Supabase, your project, **SQL Editor**, **New query**.
2. Paste all of `supabase/upgrade_2027.sql` and press **Run**.
3. You should see one row: your trees, your 2026 letters, and the same number of letters backed up.

It copies your live tables to `private.backup_trees_2026` and `private.backup_gifts_2026` first, and runs as one
transaction: it finishes completely or changes nothing. Running it twice is fine.

### 2. Replace the site (Vercel)

Put everything in this folder into your repository in place of the old files, then push. The old `index.html`,
`share.js` and `supabase_schema.sql` at the top level should go. Vercel serves `public/` as it is: no build needed.
If your project has a build command or output folder set by hand in Vercel's settings, clear them.

Check afterwards:

- your own tree opens, and says how many 2026 letters it has;
- `/api/keepalive` shows `{"awake":true,...}`;
- Vercel, your project, **Cron Jobs** lists four jobs.

## Keeping the letters safe for a year

- **Supabase pauses free projects that go quiet for a week.** `api/keepalive.js` writes to the database four times a
  day to prevent that. Supabase doesn't promise a number that is always enough, so if they email you a pause warning,
  open the dashboard and press Restore. The paid plan is never paused and has daily backups.
- **Free projects have no automatic backups.** Every few months: Supabase, **Table Editor**, `gifts`, **Export**, CSV.
  Same for `trees`.
- Owners can save their own letters: Rings, **Download every letter**.

## How the years work

| When (IST) | What happens |
| --- | --- |
| 7 January | Last Christmas moves into the rings. The same tree, on the same link, starts collecting for the next one. |
| Until 24 December | Letters are sealed. The lock is in the database, not on the phone. |
| 25 December, 00:00 | Everything for that year opens. |
| Until 6 January | Late letters can be opened right away. |

A letter can also be sealed for a later Christmas, up to ten years ahead.

## Changing things

Source is in `src/`, and `public/a/` is built from it.

```
npm install
npm run dev       # the whole site at localhost:3000, with its own throwaway database
npm test          # 40 checks on the database upgrade, including next Christmas
npm run bundle    # rebuild public/ after changing src/
```

`src/config.json` holds the Supabase address and **publishable** key. Never put a secret key there.

## Stamps, songs and sounds

- Meme stamps are the pictures in `public/s/`, and their names are in `src/memes.json`. To add one, save a `.webp` there (about 300 pixels on its longest side), add a line to `memes.json` with its `w` and `h`, and run `npm run bundle`.
- A stamp marked `"adult": true` stays covered everywhere until the person says they are 18.
- `public/m/` holds the sound files: `balle.m4a` (the song, cut to start on its first beat), `santa-reindeer.m4a` (Santa's story), and the site's own tunes. The tunes are written in `src/audio.js`. After changing one, run `node dev/tunes.mjs`.

## The sorting room (dashboard)

`/admin` is the private dashboard: visits, trees, letters, stamps, songs, sounds, words, rules, people and backups.
It is built from `src/admin/` and needs `supabase/dashboard.sql`, which only adds things and can be run again safely.
Until that file has been run, the site works as normal and `/admin` says it isn't switched on.

- The first person gets in with a one-time code: `select private.invite('Your name', 'owner');` in Supabase's SQL editor.
- Roles: **viewer** looks, **editor** also changes the site, **owner** also handles people, backups and new tree keys.
- Owners can read every letter. The site says so once, in the Privacy Policy inside `/terms/full` (Menu, Terms & Conditions). Keep it true if access changes. Editors can read only reported letters, and viewers none.
- Visits are counted with a fingerprint that changes every day. No names or addresses are stored.
- The settings reach visitors through `/api/site`. Added stamps and songs are kept in Supabase storage and served from `/u/`.
- If you re-run `upgrade_2027.sql`, run `dashboard.sql` again after it.

## Deleting and the Bin

An owner's delete sets `gifts.deleted_at`. The letter waits in the Bin for 30 days (`supabase/bin.sql`), can be put back, and is only erased early by typing the sender's name or DELETE. `deleted_at = 'infinity'` means the site's team removed it. `node dev/test-bin.mjs` tests the rules, `node dev/plan.mjs` the screens, page headers and search markup.

## Search engines

Only `/` and `/what-to-write` are for search engines, and are in `public/sitemap.xml`. Trees are `noindex` by header. To verify the site, paste the codes from Google Search Console and Bing Webmaster Tools into `src/verify.json` and run `npm run bundle`.

## Moods and lights

- Moods are in `src/data.js` (`THEMES`, and what each one puts on the tree in `LOOK`) and their sky, light and fog in `src/gl/moods.js`. The database only knows the first three. A newer mood is saved in the tree's `config.mood`, beside its `base` in the `theme` column, so nothing there needs changing to add one.
- LED strips are in `src/gl/strips.js`: up to six on a tree, each with a path, a kind of bulb, one to four colours and a movement. `node dev/lights.mjs` tests them, the music and the moods. `node dev/thumbs.mjs new` draws picker pictures that are missing.

Tests: `npm test` checks the database rules. `node dev/room.mjs` walks through the dashboard, `node dev/extras.mjs` the newer
features, and `NO_DASH=1 node dev/before.mjs` the site on a database without the dashboard.

## Added on 27 and 28 December 2026
- The page can be used before the 3D arrives; the tree fades in behind it.
- Six-second film of the tree (`src/extra.js`), writing ideas, letters read aloud by the phone's own voices only, favourites, searching the letters (six or more), saved looks. Favourites and looks stay in the browser.
- Dashboard: Find anything (`/`), comparison with the days before, two spreadsheet downloads, last numbers shown at once.
- `node dev/more.mjs` tests all of these; `node dev/sweep.mjs s|m|l|d` checks every screen for clipped or covered words.

## New Year theme and More by Vineet
- Both are switched in the dashboard, under More. The theme is saved inside the `look` part (`look.newyear`) and the other sites inside `text` (`text.more`), so the database needs no change. Their rules and starting values are in `src/season.js`.
- The theme is on until 15 January 2027 unless the dashboard says otherwise. It counts down to midnight IST, sets off fireworks, turns the site gold, and dresses the front page's tree. People's own trees keep their look. Calm mode has no fireworks.
- `src/pages.js` puts both on `/what-to-write` and the terms. `npm run bundle` keeps its file name right in those pages.
- `node dev/newyear.mjs` tests all of it.

## Address
The site is at `bhaitree.vercel.app`. `bhai-christmas.vercel.app` must stay connected in Vercel **without a redirect**: `src/move.js` runs there, carries people's saved tree keys to the new address and then forwards them. A redirect in Vercel would skip that and owners would have to type their keys in again. `node dev/moved.mjs` tests it.
