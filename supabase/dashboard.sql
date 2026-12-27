-- ============================================================================
-- BHAI: the sorting room. Everything behind bhai-christmas.vercel.app/admin.
--
-- Run it after upgrade_2027.sql, and again if you ever re-run that file.
-- Safe to run twice. It only adds things: no tree or letter is changed.
--
-- WHO CAN GET IN
--   Nobody, until an invite is made. To make the first one, run:
--     select private.invite('Your name', 'owner');
--   It prints a one-time code. Open /admin, enter it, and choose a password.
-- ============================================================================
begin;

-- ---------------------------------------------------------------- 1. Tables
create table if not exists private.admins (
  id uuid primary key default gen_random_uuid(),
  handle text unique,
  name text not null,
  role text not null check (role in ('owner', 'editor', 'viewer')),
  pass_hash text,
  invite_hash text,
  invite_until timestamptz,
  created_at timestamptz not null default now(),
  disabled_at timestamptz
);
create table if not exists private.admin_sessions (
  token_hash text primary key,
  admin_id uuid not null references private.admins(id) on delete cascade,
  agent text not null default '',
  created_at timestamptz not null default now(),
  seen_at timestamptz not null default now(),
  until timestamptz not null default now() + interval '30 days'
);
create table if not exists private.admin_log (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  who text not null,
  did text not null,
  detail text not null default ''
);
-- What the dashboard can change on the site. One row per part.
create table if not exists private.site (
  key text primary key check (key in ('text', 'rules', 'look', 'notice', 'stamps', 'sounds')),
  value jsonb not null,
  at timestamptz not null default clock_timestamp(),
  who text not null default ''
);
create table if not exists private.site_history (
  id bigint generated always as identity primary key,
  key text not null,
  value jsonb not null,
  at timestamptz not null,
  who text not null default ''
);
-- Traffic. A visitor is a fingerprint that changes every day and cannot be
-- turned back into an address, so nobody can be followed from day to day.
create table if not exists private.visitors (
  day date not null,
  vid text not null,
  country text not null default '',
  device text not null default '',
  source text not null default '',
  views int not null default 1,
  first_at timestamptz not null default now(),
  last_at timestamptz not null default now(),
  primary key (day, vid)
);
create table if not exists private.traffic (
  day date not null,
  kind text not null,
  tree uuid not null default '00000000-0000-0000-0000-000000000000',
  n int not null default 0,
  primary key (day, kind, tree)
);
create index if not exists idx_traffic_tree on private.traffic(tree, day);
create index if not exists idx_visitors_last on private.visitors(last_at desc);
create table if not exists private.salt (id int primary key default 1 check (id = 1), v text not null);
insert into private.salt(v) values (encode(extensions.gen_random_bytes(24), 'hex')) on conflict do nothing;

create table if not exists private.uploads (
  name text primary key,
  kind text not null check (kind in ('stamp', 'sound')),
  bytes int not null,
  label text not null default '',
  who text not null default '',
  at timestamptz not null default now(),
  put_until timestamptz,
  drop_until timestamptz
);
create table if not exists private.reports (
  id bigint generated always as identity primary key,
  gift_id uuid unique references public.gifts(id) on delete cascade,
  tree_id uuid not null references public.trees(id) on delete cascade,
  reason text not null default '',
  at timestamptz not null default now(),
  done_at timestamptz,
  done_by text
);
create table if not exists private.blocked (
  fp text primary key,
  at timestamptz not null default now(),
  who text not null default ''
);
create table if not exists private.snapshots (
  id bigint generated always as identity primary key,
  at timestamptz not null default now(),
  checked_at timestamptz not null default now(),
  why text not null,
  trees int not null,
  gifts int not null,
  mark text not null,
  data jsonb not null
);
alter table public.trees add column if not exists hidden_at timestamptz;
alter table public.trees add column if not exists notice jsonb;

revoke all on all tables in schema private from public, anon, authenticated;

-- ---------------------------------------------------------------- 2. Clear our own functions
do $$
declare f record;
begin
  drop trigger if exists guard_gift on public.gifts;
  drop trigger if exists guard_tree on public.trees;
  for f in
    select p.oid::regprocedure as sig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where (n.nspname = 'public' and p.proname in ('admin', 'admin_claim', 'admin_login', 'get_site', 'track', 'report_gift'))
       or (n.nspname = 'private' and p.proname in ('today', 'rule', 'invite', 'open_session', 'note', 'snap', 'guard_gift',
           'guard_tree', 'admin_overview', 'admin_trees', 'admin_tree', 'admin_letters', 'admin_files', 'counts'))
  loop
    execute 'drop function ' || f.sig;
  end loop;
end $$;

-- ---------------------------------------------------------------- 3. Helpers
create function private.today()
returns date language sql stable set search_path = pg_catalog as $$
  select (now() at time zone 'Asia/Kolkata')::date;
$$;

create function private.rule(p_key text, p_default jsonb)
returns jsonb language sql stable set search_path = private, pg_temp as $$
  select coalesce((select value -> p_key from private.site where key = 'rules'), p_default);
$$;

-- Makes a one-time code. With p_admin it is a fresh start for someone who lost their password.
create function private.invite(p_name text, p_role text default 'viewer', p_admin uuid default null)
returns text language plpgsql volatile set search_path = private, extensions, pg_temp as $$
declare h text := upper(encode(extensions.gen_random_bytes(10), 'hex')); c text;
begin
  c := substr(h, 1, 5) || '-' || substr(h, 6, 5) || '-' || substr(h, 11, 5) || '-' || substr(h, 16, 5);
  if p_admin is null then
    insert into private.admins(name, role, invite_hash, invite_until)
    values (left(trim(p_name), 40), p_role, encode(extensions.digest(c, 'sha256'), 'hex'), now() + interval '7 days');
  else
    update private.admins set invite_hash = encode(extensions.digest(c, 'sha256'), 'hex'), invite_until = now() + interval '7 days'
    where id = p_admin;
  end if;
  return c;
end $$;

create function private.open_session(p_admin uuid, p_agent text)
returns jsonb language plpgsql volatile set search_path = private, extensions, pg_temp as $$
declare t text := encode(extensions.gen_random_bytes(32), 'hex'); a private.admins;
begin
  delete from private.admin_sessions where until < now();
  insert into private.admin_sessions(token_hash, admin_id, agent)
  values (encode(extensions.digest(t, 'sha256'), 'hex'), p_admin, left(coalesce(p_agent, ''), 80));
  select * into a from private.admins where id = p_admin;
  return jsonb_build_object('token', t, 'name', a.name, 'handle', a.handle, 'role', a.role);
end $$;

create function private.note(p_who text, p_did text, p_detail text default '')
returns void language sql volatile set search_path = private, pg_temp as $$
  insert into private.admin_log(who, did, detail) values (p_who, p_did, left(coalesce(p_detail, ''), 300));
$$;

create function private.counts(p jsonb)
returns jsonb language sql immutable set search_path = pg_catalog as $$ select coalesce(p, '[]'::jsonb); $$;

-- A full copy of every tree and letter, kept inside the database.
create function private.snap(p_why text)
returns bigint language plpgsql volatile set search_path = public, private, pg_temp as $$
declare d jsonb; m text; last private.snapshots; v bigint; keep int;
begin
  select jsonb_build_object(
    'trees', (select coalesce(jsonb_agg(to_jsonb(t) order by t.id), '[]'::jsonb) from public.trees t),
    'gifts', (select coalesce(jsonb_agg(to_jsonb(g) order by g.id), '[]'::jsonb) from public.gifts g),
    'seasons', (select coalesce(jsonb_agg(to_jsonb(s) order by s.tree_id, s.season), '[]'::jsonb) from public.tree_seasons s),
    'aliases', (select coalesce(jsonb_agg(to_jsonb(a) order by a.slug), '[]'::jsonb) from public.tree_aliases a)) into d;
  m := md5(d::text);
  select * into last from private.snapshots order by id desc limit 1;
  if last.mark = m then
    update private.snapshots set checked_at = now() where id = last.id;
    return last.id;
  end if;
  insert into private.snapshots(why, trees, gifts, mark, data)
  values (p_why, jsonb_array_length(d -> 'trees'), jsonb_array_length(d -> 'gifts'), m, d) returning id into v;
  -- Keep the newest 30, or fewer once they are big, so backups can never fill the free database.
  -- The first one of each of the last 12 months stays too.
  keep := greatest(4, least(30, 80000000 / greatest(1, (select pg_column_size(data) from private.snapshots where id = v))));
  delete from private.snapshots s where s.id not in (select id from private.snapshots order by id desc limit keep)
    and (keep < 12 or s.at < now() - interval '12 months'
      or exists (select 1 from private.snapshots o where o.id < s.id and date_trunc('month', o.at) = date_trunc('month', s.at)));
  return v;
end $$;

-- ---------------------------------------------------------------- 4. House rules, enforced here and not on the phone
create function private.guard_gift()
returns trigger language plpgsql security definer set search_path = public, private, pg_temp as $$
declare lim int := greatest(1, least(50, coalesce((private.rule('perPhone', '3'))::text::int, 3)));
  w int := greatest(50, least(1000, coalesce((private.rule('maxWords', '1000'))::text::int, 1000)));
begin
  if current_setting('bhai.restoring', true) = '1' then return new; end if;
  if private.rule('gifts', 'true') = 'false'::jsonb then
    raise exception '%', coalesce(nullif(private.rule('giftsMsg', '""') #>> '{}', ''), 'Letters are paused for a little while. Try again soon.');
  end if;
  if (select hidden_at from public.trees where id = new.tree_id) is not null then raise exception 'Tree not found.'; end if;
  if private.word_count(new.message) > w then raise exception 'A letter can be up to % words.', to_char(w, 'FM9,999'); end if;
  if new.client_fingerprint is not null then
    if exists (select 1 from private.blocked where fp = new.client_fingerprint) then raise exception 'Submission rejected.'; end if;
    if (select count(*) from public.gifts where client_fingerprint = new.client_fingerprint and tree_id = new.tree_id
        and private.season_of(created_at) = private.season_of(now())) >= lim then
      raise exception 'You have left % gifts under this tree. That is the most one phone can leave each Christmas.', lim;
    end if;
  end if;
  return new;
end $$;
create trigger guard_gift before insert on public.gifts for each row execute function private.guard_gift();

create function private.guard_tree()
returns trigger language plpgsql security definer set search_path = public, private, pg_temp as $$
begin
  if current_setting('bhai.restoring', true) = '1' then return new; end if;
  if private.rule('plant', 'true') = 'false'::jsonb then
    raise exception '%', coalesce(nullif(private.rule('plantMsg', '""') #>> '{}', ''), 'New trees are paused for a little while. Try again soon.');
  end if;
  return new;
end $$;
create trigger guard_tree before insert on public.trees for each row execute function private.guard_tree();

-- ---------------------------------------------------------------- 5. What the public site calls
create function public.get_site()
returns jsonb language sql stable security definer set search_path = private, pg_temp as $$
  select coalesce(jsonb_object_agg(key, value), '{}'::jsonb)
    || jsonb_build_object('v', coalesce(floor(extract(epoch from max(at)) * 1000), 0)::bigint) from private.site;
$$;

create function public.track(p_kind text, p_slug text default '', p_device text default '', p_from text default '')
returns jsonb language plpgsql security definer set search_path = public, private, extensions, pg_temp as $$
declare h json; ip text; ua text; d date := private.today(); v text; t uuid; ok boolean;
  look boolean := p_kind in ('home', 'tree');
begin
  if p_kind not in ('home', 'tree', 'sample', 'share', 'photo', 'story', 'song', 'reminder') then return '{}'::jsonb; end if;
  begin h := nullif(current_setting('request.headers', true), '')::json; exception when others then h := null; end;
  ip := coalesce(h ->> 'cf-connecting-ip', split_part(coalesce(h ->> 'x-forwarded-for', ''), ',', 1), '');
  ua := coalesce(h ->> 'user-agent', '');
  if ua ~* 'bot|crawl|spider|preview|headless|lighthouse' then return '{}'::jsonb; end if;
  v := substr(encode(extensions.digest(ip || '|' || ua || '|' || d || '|' || (select s.v from private.salt s), 'sha256'), 'hex'), 1, 20);
  insert into private.visitors as x (day, vid, country, device, source)
  values (d, v, left(upper(regexp_replace(coalesce(h ->> 'cf-ipcountry', ''), '[^A-Za-z]', '', 'g')), 2),
    case when p_device in ('phone', 'tablet', 'computer') then p_device else '' end,
    left(lower(regexp_replace(coalesce(p_from, ''), '[^A-Za-z0-9.-]', '', 'g')), 60))
  on conflict (day, vid) do update set views = x.views + look::int, last_at = now()
  returning views < 600 into ok;
  if not ok then return '{}'::jsonb; end if;
  if p_slug <> '' then t := (private.find_tree(p_slug)).id; end if;
  if p_kind = 'tree' and t is null then return '{}'::jsonb; end if;
  insert into private.traffic as x (day, kind, tree, n) values (d, p_kind, coalesce(t, '00000000-0000-0000-0000-000000000000'), 1)
  on conflict (day, kind, tree) do update set n = x.n + 1;
  return '{}'::jsonb;
end $$;

-- A tree's owner asks for help with a letter. This is what lets editors read it.
create function public.report_gift(p_slug text, p_owner_code text, p_gift_id uuid, p_reason text default '')
returns jsonb language plpgsql security definer set search_path = public, private, pg_temp as $$
declare o record;
begin
  select * into o from private.owner_tree(p_slug, p_owner_code);
  if o.why is not null then return o.why; end if;
  if not exists (select 1 from public.gifts where id = p_gift_id and tree_id = (o.tree).id and is_opened) then
    raise exception 'Open the letter before reporting it.';
  end if;
  insert into private.reports(gift_id, tree_id, reason) values (p_gift_id, (o.tree).id, left(trim(coalesce(p_reason, '')), 300))
  on conflict (gift_id) do update set reason = excluded.reason, at = now(), done_at = null, done_by = null;
  return jsonb_build_object('ok', true);
end $$;

-- A tree taken off the site can still be opened by its owner, never by visitors.
create or replace function public.get_public_tree(p_slug text)
returns jsonb language plpgsql stable security definer set search_path = public, private, pg_temp as $$
declare t public.trees; v_season int := private.season_of(now()); v_gifts jsonb;
begin
  t := private.find_tree(p_slug);
  if t.id is null or t.hidden_at is not null then return null; end if;
  select coalesce(jsonb_agg(private.gift_json(g) order by g.created_at), '[]'::jsonb) into v_gifts
  from public.gifts g where g.tree_id = t.id and g.season = v_season and g.deleted_at is null;
  return (private.tree_json(t, v_season) - 'has_password') || jsonb_build_object('gifts', v_gifts);
end $$;

create or replace function public.owner_login(p_slug text, p_owner_code text, p_season int default null, p_light boolean default false)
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
  return private.tree_json(t, s) || jsonb_build_object('gifts', v_gifts, 'notice', t.notice, 'hidden', t.hidden_at is not null);
end $$;

-- deleted_at = 'infinity' means the site's team removed it. It is kept, and only they can bring it back.
create or replace function public.owner_restore_gift(p_slug text, p_owner_code text, p_gift_id uuid)
returns jsonb language plpgsql security definer set search_path = public, private, pg_temp as $$
declare o record;
begin
  select * into o from private.owner_tree(p_slug, p_owner_code);
  if o.why is not null then return o.why; end if;
  update public.gifts set deleted_at = null where id = p_gift_id and tree_id = (o.tree).id and deleted_at < 'infinity';
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.heartbeat()
returns jsonb language plpgsql security definer set search_path = public, private, pg_temp as $$
declare h private.heartbeat;
begin
  insert into private.heartbeat(id, beats, at) values (1, 1, now())
  on conflict (id) do update set beats = private.heartbeat.beats + 1, at = now()
  returning * into h;
  delete from private.hits where at < now() - interval '1 day';
  if not exists (select 1 from private.snapshots where checked_at > now() - interval '20 hours') then
    perform private.snap('daily');
    delete from private.visitors where day < private.today() - 400;
  end if;
  return jsonb_build_object('ok', true, 'beats', h.beats, 'at', h.at);
end $$;

-- ---------------------------------------------------------------- 6. Getting in
create function public.admin_claim(p_code text, p_handle text, p_pass text, p_agent text default '')
returns jsonb language plpgsql security definer set search_path = private, extensions, pg_temp as $$
declare b text := 'claim:' || private.caller(); a private.admins; h text := lower(trim(coalesce(p_handle, '')));
begin
  if private.too_many(b, 10, interval '1 hour') then return private.refuse('429', 'slow_down', 'Too many tries. Wait an hour, then try again.'); end if;
  select * into a from private.admins where invite_until > now() and disabled_at is null
    and invite_hash = encode(extensions.digest(upper(regexp_replace(coalesce(p_code, ''), '\s', '', 'g')), 'sha256'), 'hex');
  if not found then
    perform private.hit(b);
    return private.refuse('401', 'bad_code', 'That code is wrong, used or out of date.');
  end if;
  if h !~ '^[a-z0-9][a-z0-9._-]{2,23}$' then raise exception 'A sign-in name needs 3 to 24 letters or numbers, with no spaces.'; end if;
  if char_length(coalesce(p_pass, '')) not between 10 and 72 then raise exception 'Use a password of at least 10 characters.'; end if;
  if exists (select 1 from private.admins where handle = h and id <> a.id) then raise exception 'That sign-in name is taken.'; end if;
  update private.admins set handle = h, pass_hash = extensions.crypt(p_pass, extensions.gen_salt('bf', 10)), invite_hash = null, invite_until = null
  where id = a.id;
  delete from private.admin_sessions where admin_id = a.id;
  perform private.note(a.name, 'Set up their sign-in');
  return private.open_session(a.id, p_agent);
end $$;

create function public.admin_login(p_handle text, p_pass text, p_agent text default '')
returns jsonb language plpgsql security definer set search_path = private, extensions, pg_temp as $$
declare h text := lower(trim(coalesce(p_handle, ''))); b text := 'admin:' || private.caller(); b2 text := 'admin@' || left(lower(trim(coalesce(p_handle, ''))), 30);
  a private.admins; good boolean;
begin
  if private.too_many(b, 8, interval '15 minutes') or private.too_many(b2, 60, interval '1 hour') then
    return private.refuse('429', 'slow_down', 'Too many tries. Wait 15 minutes, then try again.');
  end if;
  select * into a from private.admins where handle = h and disabled_at is null and pass_hash is not null;
  -- Do the same work for a name that doesn't exist, so timing gives nothing away.
  good := extensions.crypt(left(coalesce(p_pass, ''), 72), coalesce(a.pass_hash, '$2a$10$abcdefghijklmnopqrstuuGZ7gYqS1rYwC5o0bYk1Zb0f8mYb2b6S')) = coalesce(a.pass_hash, '-');
  if not coalesce(good, false) then
    perform private.hit(b); perform private.hit(b2);
    return private.refuse('401', 'bad_login', 'That name and password don’t match.');
  end if;
  perform private.note(a.name, 'Signed in', left(coalesce(p_agent, ''), 80));
  return private.open_session(a.id, p_agent);
end $$;

-- ---------------------------------------------------------------- 7. The numbers
create function private.admin_overview(p_days int)
returns jsonb language sql stable set search_path = public, private, pg_temp as $$
  with r as (select private.today() as d1, private.today() - (greatest(1, least(400, p_days)) - 1) as d0),
  days as (select g::date as d from r, generate_series(r.d0, r.d1, interval '1 day') g),
  tr as (select (created_at at time zone 'Asia/Kolkata')::date d, count(*) n from public.trees group by 1),
  gi as (select (created_at at time zone 'Asia/Kolkata')::date d, count(*) n from public.gifts where deleted_at is null group by 1),
  vw as (select day d, sum(n) n from private.traffic where kind in ('home', 'tree') group by 1),
  vi as (select day d, count(*) n from private.visitors group by 1)
  select jsonb_build_object(
    'since', (select min(day) from private.visitors),
    'live', (select count(*) from private.visitors where last_at > now() - interval '5 minutes'),
    'totals', jsonb_build_object(
      'trees', (select count(*) from public.trees),
      'hidden', (select count(*) from public.trees where hidden_at is not null),
      'letters', (select count(*) from public.gifts where deleted_at is null),
      'opened', (select count(*) from public.gifts where deleted_at is null and is_opened),
      'replies', (select count(*) from public.gifts where deleted_at is null and reply is not null),
      'later', (select count(*) from public.gifts where deleted_at is null and season > private.season_of(now())),
      'with_letters', (select count(distinct tree_id) from public.gifts where deleted_at is null),
      'views', (select coalesce(sum(n), 0) from private.traffic where kind in ('home', 'tree')),
      'reports', (select count(*) from private.reports where done_at is null)),
    'days', (select jsonb_agg(jsonb_build_object('d', days.d, 'views', coalesce(vw.n, 0), 'visitors', coalesce(vi.n, 0),
        'trees', coalesce(tr.n, 0), 'letters', coalesce(gi.n, 0)) order by days.d)
      from days left join vw using (d) left join vi using (d) left join tr using (d) left join gi using (d)),
    'top', private.counts((select jsonb_agg(x) from (
      select t.id, t.slug, t.display_name as name, sum(f.n)::int as n from private.traffic f join public.trees t on t.id = f.tree, r
      where f.kind = 'tree' and f.day >= r.d0 group by t.id order by sum(f.n) desc limit 8) x)),
    'sources', private.counts((select jsonb_agg(x) from (select source as k, count(*)::int n from private.visitors, r where day >= r.d0 group by 1 order by 2 desc limit 8) x)),
    'countries', private.counts((select jsonb_agg(x) from (select country as k, count(*)::int n from private.visitors, r where day >= r.d0 group by 1 order by 2 desc limit 8) x)),
    'devices', private.counts((select jsonb_agg(x) from (select device as k, count(*)::int n from private.visitors, r where day >= r.d0 group by 1 order by 2 desc) x)),
    'did', private.counts((select jsonb_agg(x) from (select kind as k, sum(f.n)::int n from private.traffic f, r where day >= r.d0 and kind not in ('home', 'tree') group by 1 order by 2 desc) x)),
    'themes', private.counts((select jsonb_agg(x) from (select theme as k, count(*)::int n from public.trees group by 1 order by 2 desc) x)),
    'places', private.counts((select jsonb_agg(x) from (select config ->> 'env' as k, count(*)::int n from public.trees group by 1 order by 2 desc limit 8) x)),
    'stamps', private.counts((select jsonb_agg(x) from (select sticker_id as k, count(*)::int n from public.gifts where sticker_id is not null and deleted_at is null group by 1 order by 2 desc, 1 limit 10) x)),
    'hours', (select jsonb_agg(coalesce(c.n, 0) order by h) from generate_series(0, 23) h
      left join (select extract(hour from created_at at time zone 'Asia/Kolkata')::int hh, count(*) n from public.gifts where deleted_at is null group by 1) c on c.hh = h));
$$;

create function private.admin_trees(p_q text, p_sort text, p_skip int)
returns jsonb language sql stable set search_path = public, private, pg_temp as $$
  with x as (
    select t.id, t.slug, t.display_name as name, t.theme, t.config ->> 'env' as env, t.created_at, t.hidden_at is not null as hidden,
      jsonb_array_length(case when jsonb_typeof(t.config -> 'decor') = 'array' then t.config -> 'decor' else '[]'::jsonb end) as decor,
      (select count(*) from public.gifts g where g.tree_id = t.id and g.deleted_at is null)::int as letters,
      (select count(*) from public.gifts g where g.tree_id = t.id and g.deleted_at is null and g.is_opened)::int as opened,
      (select max(created_at) from public.gifts g where g.tree_id = t.id and g.deleted_at is null) as last_letter,
      (select coalesce(sum(n), 0) from private.traffic f where f.tree = t.id and f.kind = 'tree')::int as views
    from public.trees t
    where coalesce(p_q, '') = '' or t.slug ilike '%' || p_q || '%' or t.display_name ilike '%' || p_q || '%'
  )
  select jsonb_build_object('total', (select count(*) from x), 'rows', private.counts((select jsonb_agg(y) from (
    select * from x order by
      case when p_sort = 'letters' then letters end desc nulls last,
      case when p_sort = 'views' then views end desc nulls last,
      case when p_sort = 'name' then lower(name) end asc nulls last,
      created_at desc limit 40 offset greatest(0, coalesce(p_skip, 0))) y)));
$$;

-- Everything about a tree and its letters. What a letter says comes from admin('letter'), for owners only.
create function private.admin_tree(p_id uuid)
returns jsonb language sql stable set search_path = public, private, pg_temp as $$
  select jsonb_build_object(
    'id', t.id, 'slug', t.slug, 'name', t.display_name, 'greeting', t.greeting, 'theme', t.theme, 'config', t.config,
    'created_at', t.created_at, 'updated_at', t.updated_at, 'hidden', t.hidden_at is not null, 'password', t.pass_hash is not null,
    'aliases', private.counts((select jsonb_agg(slug) from public.tree_aliases where tree_id = t.id)),
    'views', (select coalesce(sum(n), 0) from private.traffic where tree = t.id and kind = 'tree'),
    'days', (select jsonb_agg(jsonb_build_object('d', g::date, 'views', coalesce(f.n, 0)) order by g)
      from generate_series(private.today() - 29, private.today(), interval '1 day') g
      left join private.traffic f on f.day = g::date and f.tree = t.id and f.kind = 'tree'),
    'letters', private.counts((select jsonb_agg(jsonb_build_object(
        'id', g.id, 'from', case when g.is_anonymous then 'Anonymous' else g.sender_name end, 'season', g.season, 'at', g.created_at,
        'words', private.word_count(g.message), 'opened', g.is_opened, 'opened_at', g.opened_at, 'replied', g.reply is not null,
        'stamp', g.sticker_id, 'box', g.box_style, 'ribbon', g.ribbon_color, 'paper', g.paper,
        'gone', case when g.deleted_at = 'infinity' then 'team' when g.deleted_at is not null then 'owner' end,
        'reported', exists (select 1 from private.reports r where r.gift_id = g.id and r.done_at is null)) order by g.created_at desc)
      from public.gifts g where g.tree_id = t.id)))
  from public.trees t where t.id = p_id;
$$;

-- p_words is true only for owners: it adds the first lines, and searches inside the letters too.
create function private.admin_letters(p_q text, p_show text, p_skip int, p_words boolean default false)
returns jsonb language sql stable set search_path = public, private, pg_temp as $$
  with x as (
    select g.id, case when g.is_anonymous then 'Anonymous' else g.sender_name end as "from", t.id as tree, t.slug, t.display_name as "to",
      g.created_at as at, g.season, private.word_count(g.message) as words, g.is_opened as opened, g.reply is not null as replied, g.sticker_id as stamp,
      g.box_style as box, g.ribbon_color as ribbon, g.deleted_at = 'infinity' as gone,
      case when p_words then left(regexp_replace(g.message, '\s+', ' ', 'g'), 160) end as start
    from public.gifts g join public.trees t on t.id = g.tree_id
    where (coalesce(p_q, '') = '' or t.display_name ilike '%' || p_q || '%' or t.slug ilike '%' || p_q || '%'
        or (not g.is_anonymous and g.sender_name ilike '%' || p_q || '%')
        or (p_words and g.message ilike '%' || p_q || '%'))
      and case p_show when 'sealed' then not g.is_opened and g.deleted_at is null when 'opened' then g.is_opened and g.deleted_at is null
        when 'later' then g.season > private.season_of(now()) and g.deleted_at is null when 'gone' then g.deleted_at = 'infinity' else g.deleted_at is null end
  )
  select jsonb_build_object('total', (select count(*) from x), 'rows',
    private.counts((select jsonb_agg(y) from (select * from x order by at desc limit 40 offset greatest(0, coalesce(p_skip, 0))) y)));
$$;

-- ---------------------------------------------------------------- 8. The one door to everything else
create function public.admin(p_token text, p_do text, p_args jsonb default '{}'::jsonb)
returns jsonb language plpgsql security definer set search_path = public, private, extensions, pg_temp as $$
declare
  s private.admin_sessions; me private.admins; a jsonb := coalesce(p_args, '{}'::jsonb); rank int; need int;
  r jsonb; t public.trees; g public.gifts; x private.admins; c text; v bigint; n1 int; n2 int; o private.site;
  hash text := encode(extensions.digest(coalesce(p_token, ''), 'sha256'), 'hex');
begin
  select * into s from private.admin_sessions where token_hash = hash and until > now();
  if found then select * into me from private.admins where id = s.admin_id and disabled_at is null; end if;
  if me.id is null then return private.refuse('401', 'signed_out', 'Please sign in again.'); end if;
  if s.seen_at < now() - interval '1 minute' then
    update private.admin_sessions set seen_at = now(), until = now() + interval '30 days' where token_hash = hash;
  end if;
  rank := case me.role when 'owner' then 3 when 'editor' then 2 else 1 end;
  need := case
    when p_do in ('me', 'overview', 'trees', 'tree', 'letters', 'site', 'logout', 'password', 'sessions', 'sessions_end', 'health', 'stamp_use') then 1
    when p_do in ('save', 'history', 'upload', 'files', 'file_drop', 'tree_hide', 'gift_remove', 'reports', 'report_done', 'sender_block') then 2
    when p_do in ('people', 'invite', 'reinvite', 'person', 'log', 'backups', 'backup_now', 'backup_restore', 'tree_code', 'letter') then 3
  end;
  if need is null then return private.refuse('400', 'unknown', 'The dashboard asked for something this database doesn’t know. Run dashboard.sql again.'); end if;
  if rank < need then return private.refuse('403', 'not_allowed', 'Your role can’t do that. Ask an owner.'); end if;

  case p_do
  when 'me' then
    return jsonb_build_object('name', me.name, 'handle', me.handle, 'role', me.role,
      'reports', (select count(*) from private.reports where done_at is null));
  when 'overview' then return private.admin_overview(coalesce((a ->> 'days')::int, 30));
  when 'trees' then return private.admin_trees(left(a ->> 'q', 40), a ->> 'sort', (a ->> 'skip')::int);
  when 'letters' then return private.admin_letters(left(a ->> 'q', 40), a ->> 'show', (a ->> 'skip')::int, me.role = 'owner');
  when 'letter' then
    -- Owners can read any letter. The site says so where letters are written. Reading one here never marks it as opened.
    select * into g from public.gifts where id = (a ->> 'id')::uuid;
    if not found then raise exception 'That letter is no longer there.'; end if;
    select * into t from public.trees where id = g.tree_id;
    if not exists (select 1 from private.admin_log where who = me.name and did = 'Read letters under a tree' and detail = t.slug and at > now() - interval '1 hour') then
      perform private.note(me.name, 'Read letters under a tree', t.slug);
    end if;
    return jsonb_build_object('id', g.id, 'message', g.message, 'reply', g.reply, 'from', case when g.is_anonymous then 'Anonymous' else g.sender_name end,
      'tree', t.id, 'slug', t.slug, 'to', t.display_name, 'at', g.created_at, 'season', g.season, 'words', private.word_count(g.message),
      'opened', g.is_opened, 'opened_at', g.opened_at, 'stamp', g.sticker_id, 'paper', g.paper,
      'gone', case when g.deleted_at = 'infinity' then 'team' when g.deleted_at is not null then 'owner' end,
      'can_block', g.client_fingerprint is not null, 'blocked', exists (select 1 from private.blocked where fp = g.client_fingerprint));
  when 'tree' then
    r := private.admin_tree((a ->> 'id')::uuid);
    if r is null then raise exception 'That tree is no longer there.'; end if;
    return r;
  when 'tree_hide' then
    update public.trees set hidden_at = case when (a ->> 'on')::boolean then now() end where id = (a ->> 'id')::uuid returning * into t;
    if not found then raise exception 'That tree is no longer there.'; end if;
    perform private.note(me.name, case when t.hidden_at is null then 'Put a tree back on the site' else 'Took a tree off the site' end, t.slug);
    return jsonb_build_object('hidden', t.hidden_at is not null);
  when 'tree_code' then
    c := private.generate_owner_code();
    update public.trees set owner_code_hash = private.hash_owner_code(c), notice = jsonb_build_object('kind', 'new_key', 'at', now())
    where id = (a ->> 'id')::uuid returning * into t;
    if not found then raise exception 'That tree is no longer there.'; end if;
    perform private.note(me.name, 'Made a new key for a tree', t.slug);
    return jsonb_build_object('code', c, 'slug', t.slug);
  when 'gift_remove' then
    update public.gifts set deleted_at = case when (a ->> 'on')::boolean then 'infinity'::timestamptz end
    where id = (a ->> 'id')::uuid returning * into g;
    if not found then raise exception 'That letter is no longer there.'; end if;
    perform private.note(me.name, case when (a ->> 'on')::boolean then 'Removed a letter' else 'Brought a letter back' end, (select slug from public.trees where id = g.tree_id));
    return '{"ok":true}'::jsonb;
  when 'sender_block' then
    select * into g from public.gifts where id = (a ->> 'id')::uuid;
    if g.client_fingerprint is null then raise exception 'This letter doesn’t say which phone it came from, so it can’t be blocked.'; end if;
    if (a ->> 'on')::boolean then insert into private.blocked(fp, who) values (g.client_fingerprint, me.name) on conflict do nothing;
    else delete from private.blocked where fp = g.client_fingerprint; end if;
    perform private.note(me.name, case when (a ->> 'on')::boolean then 'Blocked a phone from sending letters' else 'Unblocked a phone' end);
    return '{"ok":true}'::jsonb;
  when 'reports' then
    -- A letter its owner asked to have looked at. Editors can read these, and no others.
    return private.counts((select jsonb_agg(jsonb_build_object('id', p.id, 'at', p.at, 'reason', p.reason, 'done_at', p.done_at, 'done_by', p.done_by,
        'gift', q.id, 'message', q.message, 'from', case when q.is_anonymous then 'Anonymous' else q.sender_name end, 'gone', q.deleted_at is not null,
        'tree', w.id, 'slug', w.slug, 'to', w.display_name, 'sent', q.created_at,
        'blocked', exists (select 1 from private.blocked b where b.fp = q.client_fingerprint)) order by p.done_at nulls first, p.at desc)
      from private.reports p join public.gifts q on q.id = p.gift_id join public.trees w on w.id = p.tree_id));
  when 'report_done' then
    update private.reports set done_at = case when (a ->> 'on')::boolean then now() end, done_by = me.name where id = (a ->> 'id')::bigint;
    perform private.note(me.name, 'Finished with a reported letter');
    return '{"ok":true}'::jsonb;

  when 'site' then
    return (select coalesce(jsonb_object_agg(key, jsonb_build_object('value', value, 'at', at, 'who', who)), '{}'::jsonb) from private.site);
  when 'save' then
    c := a ->> 'key';
    if jsonb_typeof(a -> 'value') is distinct from 'object' or octet_length((a -> 'value')::text) > 400000 then raise exception 'That is too big to save.'; end if;
    select * into o from private.site where key = c for update;
    if found and a ? 'base' and (a ->> 'base') is distinct from to_jsonb(o.at) #>> '{}' then
      return private.refuse('409', 'changed', o.who || ' changed this while you were editing. Reload to see it.');
    end if;
    if found then insert into private.site_history(key, value, at, who) values (o.key, o.value, o.at, o.who); end if;
    insert into private.site(key, value, at, who) values (c, a -> 'value', clock_timestamp(), me.name)
    on conflict (key) do update set value = excluded.value, at = excluded.at, who = excluded.who returning * into o;
    delete from private.site_history where key = c and id not in (select id from private.site_history where key = c order by id desc limit 40);
    perform private.note(me.name, coalesce(nullif(left(a ->> 'did', 120), ''), 'Changed the site'), c);
    return jsonb_build_object('at', o.at);
  when 'history' then
    return private.counts((select jsonb_agg(jsonb_build_object('id', id, 'at', at, 'who', who, 'value', value) order by id desc)
      from (select * from private.site_history where key = a ->> 'key' order by id desc limit 20) h));

  when 'upload' then
    if a ->> 'kind' not in ('stamp', 'sound') then raise exception 'Unknown kind of file.'; end if;
    if a ->> 'ext' not in ('webp', 'png', 'jpg', 'mp3', 'm4a', 'ogg', 'wav') then raise exception 'That kind of file can’t be used.'; end if;
    v := (case when a ->> 'kind' = 'stamp' then 1500000 else 12000000 end);
    if (a ->> 'bytes')::int not between 1 and v then raise exception 'That file is too big.'; end if;
    if (select count(*) from private.uploads where at > now() - interval '1 hour') > 300 then raise exception 'That’s a lot of files. Try again in an hour.'; end if;
    c := case when a ->> 'kind' = 'stamp' then 's-' else 'a-' end || encode(extensions.gen_random_bytes(9), 'hex') || '.' || (a ->> 'ext');
    insert into private.uploads(name, kind, bytes, label, who, put_until) values (c, a ->> 'kind', (a ->> 'bytes')::int, left(coalesce(a ->> 'label', ''), 80), me.name, now() + interval '15 minutes');
    return jsonb_build_object('name', c);
  when 'files' then
    return private.counts((select jsonb_agg(jsonb_build_object('name', name, 'kind', kind, 'bytes', bytes, 'label', label, 'at', at, 'who', who) order by at desc) from private.uploads where drop_until is null));
  when 'stamp_use' then
    return coalesce((select jsonb_object_agg(k, n) from (select sticker_id k, count(*)::int n from public.gifts where sticker_id is not null group by 1) u), '{}'::jsonb);
  when 'file_drop' then
    if exists (select 1 from public.gifts where sticker_id = split_part(a ->> 'name', '.', 1)) then
      raise exception 'A letter wears this stamp, so the picture has to stay. You can still take it out of the stamp book.';
    end if;
    update private.uploads set drop_until = now() + interval '10 minutes' where name = a ->> 'name';
    perform private.note(me.name, 'Deleted a file', a ->> 'name');
    return '{"ok":true}'::jsonb;

  when 'people' then
    return private.counts((select jsonb_agg(jsonb_build_object('id', p.id, 'name', p.name, 'handle', p.handle, 'role', p.role, 'you', p.id = me.id,
      'waiting', p.pass_hash is null, 'invite_until', p.invite_until, 'off', p.disabled_at is not null,
      'seen_at', (select max(seen_at) from private.admin_sessions z where z.admin_id = p.id)) order by p.created_at) from private.admins p));
  when 'invite' then
    if coalesce(trim(a ->> 'name'), '') = '' then raise exception 'Who is this for? Add a name.'; end if;
    c := private.invite(a ->> 'name', a ->> 'role');
    perform private.note(me.name, 'Invited ' || left(a ->> 'name', 40), a ->> 'role');
    return jsonb_build_object('code', c);
  when 'reinvite' then
    select * into x from private.admins where id = (a ->> 'id')::uuid;
    if not found then raise exception 'That person is no longer there.'; end if;
    c := private.invite(null, null, x.id);
    perform private.note(me.name, 'Made a new sign-in code for ' || x.name);
    return jsonb_build_object('code', c);
  when 'person' then
    select * into x from private.admins where id = (a ->> 'id')::uuid for update;
    if not found then raise exception 'That person is no longer there.'; end if;
    if x.role = 'owner' and x.disabled_at is null and (coalesce(a ->> 'role', 'owner') <> 'owner' or coalesce((a ->> 'off')::boolean, false))
      and (select count(*) from private.admins where role = 'owner' and disabled_at is null and pass_hash is not null) <= 1 then
      raise exception 'There has to be at least one owner.';
    end if;
    update private.admins set role = coalesce(a ->> 'role', role),
      disabled_at = case when a ? 'off' then case when (a ->> 'off')::boolean then now() end else disabled_at end where id = x.id;
    if coalesce((a ->> 'off')::boolean, false) then delete from private.admin_sessions where admin_id = x.id; end if;
    perform private.note(me.name, case when a ? 'off' then case when (a ->> 'off')::boolean then 'Removed access for ' else 'Gave access back to ' end else 'Changed the role of ' end || x.name, a ->> 'role');
    return '{"ok":true}'::jsonb;
  when 'log' then
    return private.counts((select jsonb_agg(jsonb_build_object('at', at, 'who', who, 'did', did, 'detail', detail) order by id desc) from (select * from private.admin_log order by id desc limit 120) l));

  when 'sessions' then
    return private.counts((select jsonb_agg(jsonb_build_object('here', token_hash = hash, 'agent', agent, 'seen_at', seen_at, 'created_at', created_at) order by seen_at desc) from private.admin_sessions where admin_id = me.id and until > now()));
  when 'sessions_end' then
    delete from private.admin_sessions where admin_id = me.id and token_hash <> hash;
    return '{"ok":true}'::jsonb;
  when 'logout' then delete from private.admin_sessions where token_hash = hash; return '{"ok":true}'::jsonb;
  when 'password' then
    if private.too_many('pass:' || me.id, 8, interval '1 hour') then return private.refuse('429', 'slow_down', 'Too many tries. Wait an hour, then try again.'); end if;
    if me.pass_hash is distinct from extensions.crypt(left(coalesce(a ->> 'old', ''), 72), me.pass_hash) then
      perform private.hit('pass:' || me.id);
      return private.refuse('403', 'bad_login', 'That isn’t your current password.');
    end if;
    if char_length(coalesce(a ->> 'new', '')) not between 10 and 72 then raise exception 'Use a password of at least 10 characters.'; end if;
    update private.admins set pass_hash = extensions.crypt(a ->> 'new', extensions.gen_salt('bf', 10)) where id = me.id;
    delete from private.admin_sessions where admin_id = me.id and token_hash <> hash;
    perform private.note(me.name, 'Changed their password');
    return '{"ok":true}'::jsonb;

  when 'backups' then
    return private.counts((select jsonb_agg(jsonb_build_object('id', id, 'at', at, 'checked_at', checked_at, 'why', why, 'trees', trees, 'gifts', gifts, 'bytes', pg_column_size(data)) order by id desc) from private.snapshots));
  when 'backup_now' then
    v := private.snap('by ' || me.name);
    perform private.note(me.name, 'Made a backup');
    return jsonb_build_object('id', v);
  when 'backup_restore' then
    select data into r from private.snapshots where id = (a ->> 'id')::bigint;
    if r is null then raise exception 'That backup is no longer there.'; end if;
    perform private.snap('before a restore');
    perform set_config('bhai.restoring', '1', true);
    -- Only puts back what is missing. Nothing that exists now is overwritten.
    insert into public.trees select * from jsonb_populate_recordset(null::public.trees, r -> 'trees') on conflict do nothing;
    get diagnostics n1 = row_count;
    insert into public.gifts select q.* from jsonb_populate_recordset(null::public.gifts, r -> 'gifts') q join public.trees w on w.id = q.tree_id on conflict do nothing;
    get diagnostics n2 = row_count;
    insert into public.tree_seasons select q.* from jsonb_populate_recordset(null::public.tree_seasons, r -> 'seasons') q join public.trees w on w.id = q.tree_id on conflict do nothing;
    insert into public.tree_aliases select q.* from jsonb_populate_recordset(null::public.tree_aliases, r -> 'aliases') q join public.trees w on w.id = q.tree_id on conflict do nothing;
    perform set_config('bhai.restoring', '', true);
    perform private.note(me.name, 'Restored from a backup', n1 || ' trees, ' || n2 || ' letters');
    return jsonb_build_object('trees', n1, 'letters', n2);
  when 'health' then
    r := jsonb_build_object('db', pg_database_size(current_database()), 'beat', (select to_jsonb(h) from private.heartbeat h),
      'backup', (select max(checked_at) from private.snapshots), 'uploads', (select coalesce(sum(bytes), 0) from private.uploads where drop_until is null),
      'blocked', (select count(*) from private.blocked), 'season', private.season_of(now()), 'reveal', private.reveal_of(private.season_of(now())));
    return r;
  end case;
end $$;

-- ---------------------------------------------------------------- 9. Uploads
-- A file can only be put in storage while a ticket made by a signed-in person is open for that exact name.
create or replace function public.upload_ok(p_name text)
returns boolean language sql stable security definer set search_path = private, pg_temp as $$
  select exists (select 1 from private.uploads where name = p_name and put_until > now());
$$;
create or replace function public.drop_ok(p_name text)
returns boolean language sql stable security definer set search_path = private, pg_temp as $$
  select exists (select 1 from private.uploads where name = p_name and drop_until > now());
$$;
do $$
begin
  if to_regclass('storage.buckets') is null then return; end if;
  insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
  values ('media', 'media', true, 12000000, array['image/webp', 'image/png', 'image/jpeg', 'audio/mpeg', 'audio/mp4', 'audio/ogg', 'audio/wav'])
  on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
  execute 'drop policy if exists "bhai put" on storage.objects';
  execute 'drop policy if exists "bhai see" on storage.objects';
  execute 'drop policy if exists "bhai drop" on storage.objects';
  execute 'create policy "bhai put" on storage.objects for insert to anon, authenticated with check (bucket_id = ''media'' and public.upload_ok(name))';
  execute 'create policy "bhai see" on storage.objects for select to anon, authenticated using (bucket_id = ''media'' and (public.upload_ok(name) or public.drop_ok(name)))';
  execute 'create policy "bhai drop" on storage.objects for delete to anon, authenticated using (bucket_id = ''media'' and public.drop_ok(name))';
end $$;

-- ---------------------------------------------------------------- 10. Who may call what
revoke all on all functions in schema private from public, anon, authenticated;
do $$
declare f record;
begin
  for f in
    select p.oid::regprocedure as sig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname in ('admin', 'admin_claim', 'admin_login', 'get_site', 'track', 'report_gift',
      'upload_ok', 'drop_ok', 'get_public_tree', 'owner_login', 'owner_restore_gift', 'heartbeat')
  loop
    execute 'revoke execute on function ' || f.sig || ' from public';
    execute 'grant execute on function ' || f.sig || ' to anon, authenticated';
  end loop;
end $$;

select private.snap('dashboard set up');
notify pgrst, 'reload schema';
commit;
