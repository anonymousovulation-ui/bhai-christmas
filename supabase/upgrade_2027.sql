-- ============================================================================
-- BHAI: every Christmas, kept.
--
-- One file for both cases:
--   * your live project (keeps every 2026 tree, gift and letter), or
--   * a brand-new Supabase project (creates everything).
--
-- HOW TO RUN: Supabase -> SQL Editor -> New query -> paste all of this -> Run.
-- Safe to run twice. It runs as one transaction, so it either finishes
-- completely or changes nothing.
--
-- Before touching anything it copies your live tables to
-- private.backup_trees_2026 and private.backup_gifts_2026.
--
-- HOW THE YEARS WORK
--   A Christmas opens on 25 December, 00:00 IST.
--   It stays "this year's" tree until 6 January. From 7 January the same tree,
--   on the same link, starts collecting for the next Christmas, and last
--   year's letters move into its rings, where the owner can always reopen them.
-- ============================================================================
begin;

create extension if not exists pgcrypto with schema extensions;
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

-- ---------------------------------------------------------------- 1. Backup
do $$
begin
  if to_regclass('public.trees') is not null and to_regclass('private.backup_trees_2026') is null then
    execute 'create table private.backup_trees_2026 as table public.trees';
  end if;
  if to_regclass('public.gifts') is not null and to_regclass('private.backup_gifts_2026') is null then
    execute 'create table private.backup_gifts_2026 as table public.gifts';
  end if;
end $$;

-- ---------------------------------------------------------------- 2. Tables
create table if not exists public.trees (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{2,31}$'),
  display_name text not null check (char_length(trim(display_name)) between 1 and 40),
  greeting text not null default 'Leave a letter under my tree. It opens at midnight on Christmas.'
    check (char_length(greeting) <= 220),
  theme text not null default 'classic' check (theme in ('classic', 'desi', 'midnight')),
  config jsonb not null default '{}'::jsonb check (octet_length(config::text) <= 65536),
  owner_code_hash text not null,
  reveal_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gifts (
  id uuid primary key default gen_random_uuid(),
  tree_id uuid not null references public.trees(id) on delete cascade,
  sender_name text not null default 'Anonymous' check (char_length(sender_name) <= 40),
  is_anonymous boolean not null default false,
  message text not null,
  box_style text not null default 'velvet'
    check (box_style in ('velvet', 'midnight', 'marigold', 'candy', 'linen', 'obsidian')),
  ribbon_color text not null default 'gold'
    check (ribbon_color in ('gold', 'ivory', 'ruby', 'ice', 'emerald', 'marigold')),
  sticker_id text null check (sticker_id is null or char_length(sticker_id) <= 48),
  pos_x numeric(5,2) not null default 50.00 check (pos_x between 4 and 96),
  pos_y numeric(5,2) not null default 84.00 check (pos_y between 12 and 97),
  scale numeric(3,2) not null default 1.00 check (scale between 0.60 and 1.50),
  rotation numeric(5,2) not null default 0.00 check (rotation between -45 and 45),
  is_opened boolean not null default false,
  client_fingerprint text null check (client_fingerprint is null or char_length(client_fingerprint) <= 100),
  created_at timestamptz not null default now()
);

-- (On a brand-new project there is nothing to back up; keep the empty copies.)
create table if not exists private.backup_trees_2026 as table public.trees with no data;
create table if not exists private.backup_gifts_2026 as table public.gifts with no data;

alter table public.trees
  add column if not exists season int,
  add column if not exists planted_season int,
  add column if not exists pass_hash text;

alter table public.gifts
  add column if not exists season int,
  add column if not exists burst text not null default 'snow',
  add column if not exists paper text not null default 'inland',
  add column if not exists receipt_hash text,
  add column if not exists opened_at timestamptz,
  add column if not exists reply text,
  add column if not exists replied_at timestamptz,
  add column if not exists deleted_at timestamptz;

-- Everything that exists before this upgrade belongs to Christmas 2026.
update public.trees set season = 2026 where season is null;
update public.trees set planted_season = 2026 where planted_season is null;
update public.gifts set season = 2026 where season is null;
alter table public.trees alter column season set not null;
alter table public.trees alter column planted_season set not null;
alter table public.gifts alter column season set not null;

-- Letters: the old rule capped them at 600 characters. The new one is 1,000
-- words, with 10,000 characters as a hard ceiling.
do $$
declare c record;
begin
  for c in
    select conname from pg_constraint
    where conrelid = 'public.gifts'::regclass and contype = 'c'
      and pg_get_constraintdef(oid) ~* '\mmessage\M'
  loop
    execute format('alter table public.gifts drop constraint %I', c.conname);
  end loop;
end $$;
alter table public.gifts add constraint gifts_message_length
  check (char_length(trim(message)) between 1 and 10000);
alter table public.gifts drop constraint if exists gifts_extras;
alter table public.gifts add constraint gifts_extras check (
  burst in ('snow', 'petals', 'fireflies', 'confetti', 'stars', 'diyas')
  and paper in ('inland', 'ruled', 'night', 'marigold')
  and (reply is null or char_length(reply) <= 500)
);

-- How the tree was dressed in each past year, so an old Christmas looks the
-- way it did.
create table if not exists public.tree_seasons (
  tree_id uuid not null references public.trees(id) on delete cascade,
  season int not null,
  theme text not null,
  config jsonb not null,
  greeting text not null,
  saved_at timestamptz not null default now(),
  primary key (tree_id, season)
);

-- Old links keep working after an owner picks a new one.
create table if not exists public.tree_aliases (
  slug text primary key,
  tree_id uuid not null references public.trees(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists private.hits (
  bucket text not null,
  at timestamptz not null default now()
);
create table if not exists private.heartbeat (
  id int primary key default 1 check (id = 1),
  beats bigint not null default 0,
  at timestamptz not null default now()
);

create index if not exists idx_gifts_tree_season on public.gifts(tree_id, season, created_at);
create unique index if not exists idx_gifts_receipt on public.gifts(receipt_hash) where receipt_hash is not null;
create index if not exists idx_gifts_rate_fp on public.gifts(client_fingerprint, created_at desc);
create index if not exists idx_aliases_tree on public.tree_aliases(tree_id);
create index if not exists idx_hits on private.hits(bucket, at desc);

-- ---------------------------------------------------------------- 3. Lock tables
alter table public.trees enable row level security;
alter table public.gifts enable row level security;
alter table public.tree_seasons enable row level security;
alter table public.tree_aliases enable row level security;
alter table public.trees force row level security;
alter table public.gifts force row level security;
alter table public.tree_seasons force row level security;
alter table public.tree_aliases force row level security;
revoke all on table public.trees, public.gifts, public.tree_seasons, public.tree_aliases
  from public, anon, authenticated;

-- ---------------------------------------------------------------- 4. Remove old functions
-- Drops every version of our own functions, whatever arguments they had.
do $$
declare f record;
begin
  for f in
    select p.oid::regprocedure as sig
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where (n.nspname = 'public' and p.proname in (
        'get_server_time', 'check_slug_available', 'create_tree', 'get_public_tree', 'submit_gift',
        'owner_login', 'owner_update_tree', 'owner_mark_gift_opened', 'owner_delete_gift',
        'owner_restore_gift', 'owner_letters', 'owner_reply_gift', 'owner_rename_link',
        'owner_set_passphrase', 'get_gift_receipts', 'sender_withdraw_gift', 'heartbeat'))
      or (n.nspname = 'private' and p.proname in (
        'assert_owner', 'season_of', 'reveal_of', 'refuse', 'caller', 'too_many', 'hit', 'find_tree',
        'owner_tree', 'tree_json', 'gift_json', 'seasons_json', 'word_count', 'generate_owner_code'))
  loop
    execute 'drop function ' || f.sig;
  end loop;
end $$;

-- ---------------------------------------------------------------- 5. Private helpers
create function private.season_of(p_at timestamptz)
returns int language sql stable set search_path = pg_catalog as $$
  select extract(year from (p_at at time zone 'Asia/Kolkata') - interval '6 days')::int;
$$;

create function private.reveal_of(p_season int)
returns timestamptz language sql stable set search_path = pg_catalog as $$
  select make_timestamptz(p_season, 12, 25, 0, 0, 0, 'Asia/Kolkata');
$$;

create function private.word_count(p_text text)
returns int language sql immutable set search_path = pg_catalog as $$
  select case when btrim(coalesce(p_text, ''), E' \t\r\n') = '' then 0
    else array_length(regexp_split_to_array(btrim(p_text, E' \t\r\n'), '\s+'), 1) end;
$$;

-- Unchanged, so every owner code handed out in 2026 keeps working.
create or replace function private.hash_owner_code(p_raw text)
returns text language sql immutable strict set search_path = extensions, pg_temp as $$
  select encode(extensions.digest(
    convert_to('bhai-2026-v1:' || upper(regexp_replace(trim(p_raw), '\s+', '', 'g')), 'UTF8'), 'sha256'), 'hex');
$$;

create function private.generate_owner_code()
returns text language plpgsql volatile set search_path = extensions, pg_temp as $$
declare v text := upper(encode(extensions.gen_random_bytes(6), 'hex'));
begin
  return 'BHAI-' || substr(v, 1, 4) || '-' || substr(v, 5, 4) || '-' || substr(v, 9, 4);
end $$;

-- A one-way fingerprint of the caller's address, used only for rate limits
-- and thrown away within a day.
create function private.caller()
returns text language plpgsql stable set search_path = extensions, pg_temp as $$
declare h json; ip text;
begin
  begin h := nullif(current_setting('request.headers', true), '')::json; exception when others then h := null; end;
  ip := coalesce(h ->> 'cf-connecting-ip', split_part(coalesce(h ->> 'x-forwarded-for', ''), ',', 1), '');
  return substr(encode(extensions.digest('bhai:' || ip, 'sha256'), 'hex'), 1, 24);
end $$;

create function private.too_many(p_bucket text, p_limit int, p_window interval)
returns boolean language sql stable set search_path = private, pg_temp as $$
  select count(*) >= p_limit from (
    select 1 from private.hits where bucket = p_bucket and at > now() - p_window limit p_limit
  ) x;
$$;

create function private.hit(p_bucket text)
returns void language plpgsql volatile set search_path = private, pg_temp as $$
begin
  insert into private.hits(bucket) values (p_bucket);
  if random() < 0.02 then delete from private.hits where at < now() - interval '1 day'; end if;
end $$;

-- Returns an error to the browser WITHOUT rolling back, so failed attempts
-- are really counted.
create function private.refuse(p_status text, p_code text, p_message text)
returns jsonb language plpgsql volatile set search_path = pg_catalog as $$
begin
  perform set_config('response.status', p_status, true);
  return jsonb_build_object('error', true, 'code', p_code, 'message', p_message);
end $$;

create function private.find_tree(p_slug text)
returns public.trees language plpgsql stable set search_path = public, pg_temp as $$
declare v public.trees; s text := lower(trim(coalesce(p_slug, '')));
begin
  select * into v from public.trees where slug = s;
  if not found then
    select t.* into v from public.trees t join public.tree_aliases a on a.tree_id = t.id where a.slug = s;
  end if;
  return v;
end $$;

-- Checks an owner's key: the BHAI code, or the password they chose.
-- why = null means "yes, this is the owner".
create function private.owner_tree(p_slug text, p_key text, out tree public.trees, out why jsonb)
language plpgsql volatile set search_path = public, private, extensions, pg_temp as $$
declare b text; k text := trim(coalesce(p_key, ''));
begin
  b := 'key:' || private.caller() || ':' || left(lower(trim(coalesce(p_slug, ''))), 32);
  if private.too_many(b, 12, interval '15 minutes') then
    why := private.refuse('429', 'slow_down', 'Too many tries. Wait 15 minutes, then try again.');
    return;
  end if;
  tree := private.find_tree(p_slug);
  if tree.id is null then
    perform private.hit(b);
    why := private.refuse('404', 'no_tree', 'Tree not found.');
    return;
  end if;
  if char_length(k) >= 6 and (
    tree.owner_code_hash = private.hash_owner_code(k)
    or (tree.pass_hash is not null and tree.pass_hash = extensions.crypt(k, tree.pass_hash))
  ) then
    return;
  end if;
  perform private.hit(b);
  tree := null;
  why := private.refuse('401', 'bad_key', 'Invalid owner code.');
end $$;

create function private.seasons_json(p_tree uuid)
returns jsonb language sql stable set search_path = public, private, pg_temp as $$
  select coalesce(jsonb_agg(jsonb_build_object(
      'season', s.season, 'gifts', s.n, 'opened', s.o,
      'opens_at', private.reveal_of(s.season),
      'is_revealed', now() >= private.reveal_of(s.season)) order by s.season), '[]'::jsonb)
  from (
    select season, count(*) n, count(*) filter (where is_opened) o
    from public.gifts where tree_id = p_tree and deleted_at is null group by season
  ) s;
$$;

create function private.tree_json(t public.trees, p_season int)
returns jsonb language plpgsql stable set search_path = public, private, pg_temp as $$
declare v_now int := private.season_of(now()); o public.tree_seasons;
begin
  -- A past Christmas is shown the way it was dressed that year.
  if p_season < v_now then
    select * into o from public.tree_seasons where tree_id = t.id and season = p_season;
  end if;
  return jsonb_build_object(
    'slug', t.slug,
    'display_name', t.display_name,
    'greeting', coalesce(o.greeting, t.greeting),
    'theme', coalesce(o.theme, t.theme),
    'config', coalesce(o.config, t.config),
    'season', p_season,
    'current_season', v_now,
    'planted_season', t.planted_season,
    'has_password', t.pass_hash is not null,
    'seasons', private.seasons_json(t.id),
    'reveal_at', private.reveal_of(p_season),
    'is_revealed', now() >= private.reveal_of(p_season),
    'server_now', now()
  );
end $$;

create function private.gift_json(g public.gifts)
returns jsonb language sql stable set search_path = pg_catalog as $$
  select jsonb_build_object(
    'id', g.id,
    'sender_name', case when g.is_anonymous then 'Anonymous' else g.sender_name end,
    'is_anonymous', g.is_anonymous,
    'box_style', g.box_style, 'ribbon_color', g.ribbon_color, 'sticker_id', g.sticker_id,
    'burst', g.burst, 'paper', g.paper, 'season', g.season,
    'pos_x', g.pos_x, 'pos_y', g.pos_y, 'scale', g.scale, 'rotation', g.rotation,
    'is_opened', g.is_opened, 'created_at', g.created_at);
$$;

-- ---------------------------------------------------------------- 6. Public functions
create function public.get_server_time()
returns jsonb language sql stable security definer set search_path = public, private, pg_temp as $$
  select jsonb_build_object(
    'server_now', now(),
    'season', private.season_of(now()),
    'reveal_at', private.reveal_of(private.season_of(now())),
    'is_revealed', now() >= private.reveal_of(private.season_of(now())));
$$;

-- Called by the site's daily keep-alive so a free Supabase project keeps
-- seeing real activity between Christmases.
create function public.heartbeat()
returns jsonb language plpgsql security definer set search_path = public, private, pg_temp as $$
declare h private.heartbeat;
begin
  insert into private.heartbeat(id, beats, at) values (1, 1, now())
  on conflict (id) do update set beats = private.heartbeat.beats + 1, at = now()
  returning * into h;
  delete from private.hits where at < now() - interval '1 day';
  return jsonb_build_object('ok', true, 'beats', h.beats, 'at', h.at);
end $$;

create function public.check_slug_available(p_slug text)
returns boolean language plpgsql stable security definer set search_path = public, pg_temp as $$
declare s text := lower(trim(coalesce(p_slug, '')));
begin
  if s !~ '^[a-z0-9][a-z0-9-]{2,31}$' or s in ('demo', 'sample', 'api') then return false; end if;
  return not exists (select 1 from public.trees where slug = s)
     and not exists (select 1 from public.tree_aliases where slug = s);
end $$;

create function public.create_tree(
  p_slug text, p_display_name text, p_greeting text default null,
  p_theme text default 'classic', p_config jsonb default '{}'::jsonb)
returns jsonb language plpgsql security definer set search_path = public, private, pg_temp as $$
declare
  s text := lower(trim(coalesce(p_slug, '')));
  n text := trim(coalesce(p_display_name, ''));
  g text := left(trim(coalesce(p_greeting, '')), 220);
  v_season int := private.season_of(now());
  v_code text; t public.trees; b text := 'plant:' || private.caller();
begin
  if s !~ '^[a-z0-9][a-z0-9-]{2,31}$' then
    raise exception 'A tree link needs 3 to 32 small letters, numbers or hyphens.';
  end if;
  if char_length(n) not between 1 and 40 then raise exception 'Your name needs 1 to 40 characters.'; end if;
  if octet_length(coalesce(p_config, '{}'::jsonb)::text) > 65536 then raise exception 'That tree has too many decorations to save.'; end if;
  if not public.check_slug_available(s) then raise exception 'That link is taken. Try another one.'; end if;
  if private.too_many(b, 30, interval '1 hour') then raise exception 'Too many new trees from this network. Try again in an hour.'; end if;
  if g = '' then g := 'Leave a letter under my tree. It opens at midnight on Christmas.'; end if;
  v_code := private.generate_owner_code();
  insert into public.trees (slug, display_name, greeting, theme, config, owner_code_hash, reveal_at, season, planted_season)
  values (s, n, g, case when p_theme in ('classic', 'desi', 'midnight') then p_theme else 'classic' end,
    coalesce(p_config, '{}'::jsonb), private.hash_owner_code(v_code), private.reveal_of(v_season), v_season, v_season)
  returning * into t;
  perform private.hit(b);
  return private.tree_json(t, v_season) || jsonb_build_object('owner_code', v_code, 'gifts', '[]'::jsonb);
end $$;

-- What visitors see. Never includes a message, a code or a password.
create function public.get_public_tree(p_slug text)
returns jsonb language plpgsql stable security definer set search_path = public, private, pg_temp as $$
declare t public.trees; v_season int := private.season_of(now()); v_gifts jsonb;
begin
  t := private.find_tree(p_slug);
  if t.id is null then return null; end if;
  select coalesce(jsonb_agg(private.gift_json(g) order by g.created_at), '[]'::jsonb) into v_gifts
  from public.gifts g where g.tree_id = t.id and g.season = v_season and g.deleted_at is null;
  return (private.tree_json(t, v_season) - 'has_password') || jsonb_build_object('gifts', v_gifts);
end $$;

create function public.submit_gift(
  p_slug text, p_sender_name text, p_is_anonymous boolean, p_message text,
  p_box_style text, p_ribbon_color text, p_sticker_id text default null,
  p_pos_x numeric default 50, p_pos_y numeric default 84,
  p_scale numeric default 1, p_rotation numeric default 0,
  p_client_fp text default null, p_honeypot text default '',
  p_burst text default 'snow', p_paper text default 'inland', p_open_year int default null)
returns jsonb language plpgsql security definer set search_path = public, private, extensions, pg_temp as $$
declare
  t public.trees; g public.gifts;
  m text := btrim(coalesce(p_message, ''), E' \t\r\n');
  who text := trim(coalesce(p_sender_name, ''));
  fp text := left(trim(coalesce(p_client_fp, '')), 100);
  v_now int := private.season_of(now());
  v_season int := coalesce(p_open_year, private.season_of(now()));
  v_receipt text := encode(extensions.gen_random_bytes(16), 'hex');
  b text := 'gift:' || private.caller();
begin
  if coalesce(trim(p_honeypot), '') <> '' then raise exception 'Submission rejected.'; end if;
  t := private.find_tree(p_slug);
  if t.id is null then raise exception 'Tree not found.'; end if;
  if m = '' then raise exception 'Write something in the letter first.'; end if;
  if private.word_count(m) > 1000 then raise exception 'A letter can be up to 1,000 words.'; end if;
  if char_length(m) > 10000 then raise exception 'That letter is too long to post.'; end if;
  if v_season not between v_now and v_now + 10 then raise exception 'Pick a Christmas within the next ten years.'; end if;

  if fp <> '' and (select count(*) from public.gifts where client_fingerprint = fp and created_at > now() - interval '2 minutes') >= 3 then
    raise exception 'Give it a minute before leaving another gift.';
  end if;
  if private.too_many(b, 40, interval '10 minutes') then
    raise exception 'A lot of gifts are coming from this network. Try again in a few minutes.';
  end if;
  if (select count(*) from public.gifts where tree_id = t.id and created_at > now() - interval '1 hour') >= 60 then
    raise exception 'This tree reached its hourly gift limit. Try again soon.';
  end if;
  if (select count(*) from public.gifts where tree_id = t.id and season = v_season and deleted_at is null) >= 400 then
    raise exception 'There is no room left under this tree this year.';
  end if;

  if coalesce(p_is_anonymous, false) then who := 'Anonymous';
  elsif who = '' then who := 'A Friend';
  else who := left(who, 40); end if;

  insert into public.gifts (tree_id, season, sender_name, is_anonymous, message, box_style, ribbon_color, sticker_id,
    pos_x, pos_y, scale, rotation, client_fingerprint, burst, paper, receipt_hash)
  values (t.id, v_season, who, coalesce(p_is_anonymous, false), m,
    case when p_box_style in ('velvet', 'midnight', 'marigold', 'candy', 'linen', 'obsidian') then p_box_style else 'velvet' end,
    case when p_ribbon_color in ('gold', 'ivory', 'ruby', 'ice', 'emerald', 'marigold') then p_ribbon_color else 'gold' end,
    nullif(left(trim(coalesce(p_sticker_id, '')), 48), ''),
    greatest(4, least(96, coalesce(p_pos_x, 50))), greatest(12, least(97, coalesce(p_pos_y, 84))),
    greatest(0.60, least(1.50, coalesce(p_scale, 1))), greatest(-45, least(45, coalesce(p_rotation, 0))),
    nullif(fp, ''),
    case when p_burst in ('snow', 'petals', 'fireflies', 'confetti', 'stars', 'diyas') then p_burst else 'snow' end,
    case when p_paper in ('inland', 'ruled', 'night', 'marigold') then p_paper else 'inland' end,
    encode(extensions.digest(v_receipt, 'sha256'), 'hex'))
  returning * into g;
  perform private.hit(b);
  return private.gift_json(g) || jsonb_build_object('receipt', v_receipt, 'opens_at', private.reveal_of(v_season));
end $$;

-- The sender's side: which of my letters were opened, and did they write back?
-- Only someone holding the random receipt from when it was sent can ask.
create function public.get_gift_receipts(p_receipts text[])
returns jsonb language sql stable security definer set search_path = public, private, extensions, pg_temp as $$
  select coalesce(jsonb_agg(jsonb_build_object(
    'receipt', r.receipt, 'slug', t.slug, 'display_name', t.display_name, 'season', g.season,
    'opens_at', private.reveal_of(g.season), 'message', g.message,
    'sender_name', g.sender_name, 'is_anonymous', g.is_anonymous,
    'box_style', g.box_style, 'ribbon_color', g.ribbon_color, 'sticker_id', g.sticker_id, 'paper', g.paper,
    'created_at', g.created_at, 'is_opened', g.is_opened, 'opened_at', g.opened_at,
    'reply', g.reply, 'replied_at', g.replied_at) order by g.created_at desc), '[]'::jsonb)
  from unnest(p_receipts[1:100]) as r(receipt)
  join public.gifts g on g.receipt_hash = encode(extensions.digest(r.receipt, 'sha256'), 'hex')
  join public.trees t on t.id = g.tree_id;
$$;

create function public.sender_withdraw_gift(p_receipt text)
returns jsonb language plpgsql security definer set search_path = public, private, extensions, pg_temp as $$
declare g public.gifts;
begin
  select * into g from public.gifts where receipt_hash = encode(extensions.digest(coalesce(p_receipt, ''), 'sha256'), 'hex');
  if not found then raise exception 'That gift is no longer there.'; end if;
  if g.is_opened or now() >= private.reveal_of(g.season) then raise exception 'It is already Christmas. This one is theirs now.'; end if;
  delete from public.gifts where id = g.id;
  return jsonb_build_object('ok', true);
end $$;

-- ---------------------------------------------------------------- 7. Owner functions
-- p_season picks a Christmas; leave it out for this year's.
-- p_light sends the first line of each opened letter instead of all of it.
create function public.owner_login(p_slug text, p_owner_code text, p_season int default null, p_light boolean default false)
returns jsonb language plpgsql security definer set search_path = public, private, pg_temp as $$
declare o record; t public.trees; s int; v_gifts jsonb; seen boolean;
begin
  select * into o from private.owner_tree(p_slug, p_owner_code);
  if o.why is not null then return o.why; end if;
  t := o.tree;
  s := coalesce(p_season, private.season_of(now()));
  seen := now() >= private.reveal_of(s);
  delete from public.gifts where tree_id = t.id and deleted_at < now() - interval '30 days';
  select coalesce(jsonb_agg(private.gift_json(g) || jsonb_build_object(
      'message', case when seen and not p_light then g.message end,
      'preview', case when seen and g.is_opened then left(regexp_replace(g.message, '\s+', ' ', 'g'), 90) end,
      'words', case when seen then private.word_count(g.message) end,
      'reply', g.reply, 'opened_at', g.opened_at) order by g.created_at), '[]'::jsonb) into v_gifts
  from public.gifts g where g.tree_id = t.id and g.season = s and g.deleted_at is null;
  return private.tree_json(t, s) || jsonb_build_object('gifts', v_gifts);
end $$;

create function public.owner_update_tree(
  p_slug text, p_owner_code text, p_display_name text, p_greeting text, p_theme text, p_config jsonb)
returns jsonb language plpgsql security definer set search_path = public, private, pg_temp as $$
declare o record; t public.trees; n text := trim(coalesce(p_display_name, '')); v_now int := private.season_of(now());
begin
  select * into o from private.owner_tree(p_slug, p_owner_code);
  if o.why is not null then return o.why; end if;
  t := o.tree;
  if char_length(n) not between 1 and 40 then raise exception 'Your name needs 1 to 40 characters.'; end if;
  if octet_length(coalesce(p_config, '{}'::jsonb)::text) > 65536 then raise exception 'That tree has too many decorations to save.'; end if;
  -- First change of a new year: keep a picture of how it looked last Christmas.
  if t.season < v_now then
    insert into public.tree_seasons (tree_id, season, theme, config, greeting)
    values (t.id, t.season, t.theme, t.config, t.greeting) on conflict do nothing;
  end if;
  update public.trees set display_name = n, greeting = left(trim(coalesce(p_greeting, '')), 220),
    theme = case when p_theme in ('classic', 'desi', 'midnight') then p_theme else 'classic' end,
    config = coalesce(p_config, '{}'::jsonb), season = v_now, updated_at = now()
  where id = t.id returning * into t;
  return private.tree_json(t, v_now) || jsonb_build_object('ok', true);
end $$;

create function public.owner_mark_gift_opened(p_slug text, p_owner_code text, p_gift_id uuid)
returns jsonb language plpgsql security definer set search_path = public, private, pg_temp as $$
declare o record; g public.gifts;
begin
  select * into o from private.owner_tree(p_slug, p_owner_code);
  if o.why is not null then return o.why; end if;
  select * into g from public.gifts where id = p_gift_id and tree_id = (o.tree).id and deleted_at is null;
  if not found then raise exception 'Gift not found.'; end if;
  if now() < private.reveal_of(g.season) then
    raise exception 'This one stays sealed until 25 December %, 00:00 IST.', g.season using errcode = '42501';
  end if;
  -- Opened before times were kept? Reading it again isn't the first opening, so the time stays empty.
  update public.gifts set opened_at = case when is_opened then opened_at else now() end, is_opened = true where id = g.id returning * into g;
  return private.gift_json(g) || jsonb_build_object('message', g.message, 'reply', g.reply, 'opened_at', g.opened_at);
end $$;

-- Every letter from one Christmas, or from all of them (for the keepsake file).
create function public.owner_letters(p_slug text, p_owner_code text, p_season int default null, p_open boolean default false)
returns jsonb language plpgsql security definer set search_path = public, private, pg_temp as $$
declare o record; r jsonb;
begin
  select * into o from private.owner_tree(p_slug, p_owner_code);
  if o.why is not null then return o.why; end if;
  if p_open then
    update public.gifts set is_opened = true, opened_at = coalesce(opened_at, now())
    where tree_id = (o.tree).id and not is_opened and deleted_at is null
      and (p_season is null or season = p_season) and now() >= private.reveal_of(season);
  end if;
  select coalesce(jsonb_agg(private.gift_json(g) || jsonb_build_object('message', g.message, 'reply', g.reply, 'opened_at', g.opened_at)
    order by g.season, g.created_at), '[]'::jsonb) into r
  from public.gifts g
  where g.tree_id = (o.tree).id and g.deleted_at is null
    and (p_season is null or g.season = p_season) and now() >= private.reveal_of(g.season);
  return jsonb_build_object('display_name', (o.tree).display_name, 'slug', (o.tree).slug, 'letters', r);
end $$;

create function public.owner_reply_gift(p_slug text, p_owner_code text, p_gift_id uuid, p_reply text)
returns jsonb language plpgsql security definer set search_path = public, private, pg_temp as $$
declare o record; g public.gifts; r text := left(trim(coalesce(p_reply, '')), 500);
begin
  select * into o from private.owner_tree(p_slug, p_owner_code);
  if o.why is not null then return o.why; end if;
  update public.gifts set reply = nullif(r, ''), replied_at = case when r = '' then null else now() end
  where id = p_gift_id and tree_id = (o.tree).id and is_opened and deleted_at is null returning * into g;
  if not found then raise exception 'Open the gift before writing back.'; end if;
  return jsonb_build_object('ok', true, 'reply', g.reply);
end $$;

-- Removing a gift hides it for 30 days before it is really gone.
create function public.owner_delete_gift(p_slug text, p_owner_code text, p_gift_id uuid)
returns jsonb language plpgsql security definer set search_path = public, private, pg_temp as $$
declare o record;
begin
  select * into o from private.owner_tree(p_slug, p_owner_code);
  if o.why is not null then return o.why; end if;
  update public.gifts set deleted_at = now() where id = p_gift_id and tree_id = (o.tree).id and deleted_at is null;
  return jsonb_build_object('ok', true, 'deleted_id', p_gift_id);
end $$;

create function public.owner_restore_gift(p_slug text, p_owner_code text, p_gift_id uuid)
returns jsonb language plpgsql security definer set search_path = public, private, pg_temp as $$
declare o record;
begin
  select * into o from private.owner_tree(p_slug, p_owner_code);
  if o.why is not null then return o.why; end if;
  update public.gifts set deleted_at = null where id = p_gift_id and tree_id = (o.tree).id;
  return jsonb_build_object('ok', true);
end $$;

create function public.owner_rename_link(p_slug text, p_owner_code text, p_new_slug text)
returns jsonb language plpgsql security definer set search_path = public, private, pg_temp as $$
declare o record; s text := lower(trim(coalesce(p_new_slug, ''))); mine boolean;
begin
  select * into o from private.owner_tree(p_slug, p_owner_code);
  if o.why is not null then return o.why; end if;
  if s = (o.tree).slug then return jsonb_build_object('ok', true, 'slug', s); end if;
  select exists (select 1 from public.tree_aliases where slug = s and tree_id = (o.tree).id) into mine;
  if not mine and not public.check_slug_available(s) then raise exception 'That link is taken. Try another one.'; end if;
  if (select count(*) from public.tree_aliases where tree_id = (o.tree).id) >= 8 then
    raise exception 'This tree has already changed its link 8 times.';
  end if;
  delete from public.tree_aliases where slug = s and tree_id = (o.tree).id;
  insert into public.tree_aliases (slug, tree_id) values ((o.tree).slug, (o.tree).id) on conflict do nothing;
  update public.trees set slug = s where id = (o.tree).id;
  return jsonb_build_object('ok', true, 'slug', s);
end $$;

-- A password the owner picks, as a second way in next year.
create function public.owner_set_passphrase(p_slug text, p_owner_code text, p_pass text)
returns jsonb language plpgsql security definer set search_path = public, private, extensions, pg_temp as $$
declare o record; p text := trim(coalesce(p_pass, ''));
begin
  select * into o from private.owner_tree(p_slug, p_owner_code);
  if o.why is not null then return o.why; end if;
  if char_length(p) not between 8 and 72 then raise exception 'Use at least 8 characters.'; end if;
  update public.trees set pass_hash = extensions.crypt(p, extensions.gen_salt('bf', 8)) where id = (o.tree).id;
  return jsonb_build_object('ok', true);
end $$;

-- ---------------------------------------------------------------- 8. Who may call what
revoke all on all functions in schema private from public, anon, authenticated;
do $$
declare f record;
begin
  for f in
    select p.oid::regprocedure as sig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname in (
      'get_server_time', 'heartbeat', 'check_slug_available', 'create_tree', 'get_public_tree', 'submit_gift',
      'get_gift_receipts', 'sender_withdraw_gift', 'owner_login', 'owner_update_tree', 'owner_mark_gift_opened',
      'owner_letters', 'owner_reply_gift', 'owner_delete_gift', 'owner_restore_gift', 'owner_rename_link',
      'owner_set_passphrase')
  loop
    execute 'revoke execute on function ' || f.sig || ' from public';
    execute 'grant execute on function ' || f.sig || ' to anon, authenticated';
  end loop;
end $$;

-- Tell the API to pick up the new functions straight away.
notify pgrst, 'reload schema';
commit;

-- What you should see: your trees and gifts, all counted under 2026.
select (select count(*) from public.trees) as trees,
       (select count(*) from public.gifts where season = 2026) as letters_from_2026,
       (select count(*) from private.backup_gifts_2026) as letters_backed_up;
