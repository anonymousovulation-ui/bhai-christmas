-- ============================================================================
-- BHAI — CHRISTMAS EDITION (2026)
-- Supabase PostgreSQL Schema, Strict RLS & Server-Enforced Dec 25 IST Reveal
-- Target Reveal: 2026-12-25 00:00:00+05:30 (Asia/Kolkata / 2026-12-24 18:30 UTC)
--
-- HOW TO RUN:
-- 1. Open your Supabase project -> SQL Editor -> New query
-- 2. Paste this entire file and tap Run
-- 3. NEVER put your secret (sb_secret_...) or service_role key in index.html.
--    Only paste your Project URL and Publishable key (sb_publishable_...)
--    (or legacy anon key on older projects) into index.html.
-- ============================================================================

create extension if not exists pgcrypto with schema extensions;

-- 1. Core tables
create table if not exists public.trees (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{2,31}$'),
  display_name text not null check (char_length(trim(display_name)) between 1 and 40),
  greeting text not null default 'Leave a gift under my tree. Opens Christmas midnight IST.'
    check (char_length(greeting) <= 220),
  theme text not null default 'classic' check (theme in ('classic', 'desi', 'midnight')),
  config jsonb not null default '{}'::jsonb check (octet_length(config::text) <= 65536),
  owner_code_hash text not null,
  reveal_at timestamptz not null default timestamptz '2026-12-25 00:00:00+05:30',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.gifts (
  id uuid primary key default gen_random_uuid(),
  tree_id uuid not null references public.trees(id) on delete cascade,
  sender_name text not null default 'Anonymous' check (char_length(sender_name) <= 40),
  is_anonymous boolean not null default false,
  message text not null check (char_length(trim(message)) between 1 and 600),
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

create index if not exists idx_trees_slug on public.trees(slug);
create index if not exists idx_gifts_tree_created on public.gifts(tree_id, created_at desc);
create index if not exists idx_gifts_rate_fp on public.gifts(client_fingerprint, created_at desc);

-- 2. Lock down direct table access (all reads/writes run through RPC functions)
alter table public.trees enable row level security;
alter table public.gifts enable row level security;
alter table public.trees force row level security;
alter table public.gifts force row level security;

revoke all on table public.trees from public, anon, authenticated;
revoke all on table public.gifts from public, anon, authenticated;

-- 3. Private internal helpers (not exposed via Data API / PostgREST)
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create or replace function private.hash_owner_code(p_raw text)
returns text
language sql
immutable
strict
set search_path = extensions, pg_temp
as $$
  select encode(
    extensions.digest(
      convert_to('bhai-2026-v1:' || upper(regexp_replace(trim(p_raw), '\s+', '', 'g')), 'UTF8'),
      'sha256'
    ),
    'hex'
  );
$$;

create or replace function private.generate_owner_code()
returns text
language plpgsql
volatile
set search_path = extensions, pg_temp
as $$
declare
  v_bytes bytea := extensions.gen_random_bytes(5);
  v_hex text := upper(encode(v_bytes, 'hex'));
begin
  return 'BHAI-' || substr(v_hex, 1, 4) || '-' || substr(v_hex, 5, 4);
end;
$$;

create or replace function private.assert_owner(p_slug text, p_owner_code text)
returns public.trees
language plpgsql
stable
set search_path = public, private, pg_temp
as $$
declare
  v_tree public.trees;
  v_hash text;
begin
  if p_slug is null or p_owner_code is null or char_length(trim(p_owner_code)) < 6 then
    raise exception 'Invalid owner credentials' using errcode = '28000';
  end if;

  select * into v_tree
  from public.trees
  where slug = lower(trim(p_slug));

  if not found then
    raise exception 'Tree not found' using errcode = 'P0002';
  end if;

  v_hash := private.hash_owner_code(p_owner_code);
  if v_tree.owner_code_hash <> v_hash then
    raise exception 'Invalid owner code' using errcode = '28000';
  end if;

  return v_tree;
end;
$$;

revoke all on all functions in schema private from public, anon, authenticated;

-- 4. Public RPC Endpoints

create or replace function public.get_server_time()
returns jsonb
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select jsonb_build_object(
    'server_now', now(),
    'server_now_ist', to_char(now() at time zone 'Asia/Kolkata', 'YYYY-MM-DD HH24:MI:SS'),
    'reveal_at', timestamptz '2026-12-25 00:00:00+05:30',
    'is_revealed', now() >= timestamptz '2026-12-25 00:00:00+05:30'
  );
$$;

create or replace function public.check_slug_available(p_slug text)
returns boolean
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $$
declare
  v_slug text := lower(trim(coalesce(p_slug, '')));
begin
  if v_slug !~ '^[a-z0-9][a-z0-9-]{2,31}$' then
    return false;
  end if;
  return not exists (select 1 from public.trees where slug = v_slug);
end;
$$;

create or replace function public.create_tree(
  p_slug text,
  p_display_name text,
  p_greeting text default 'Leave a gift under my tree. Opens Christmas midnight IST.',
  p_theme text default 'classic',
  p_config jsonb default '{}'::jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public, private, pg_temp
as $$
declare
  v_slug text := lower(trim(coalesce(p_slug, '')));
  v_name text := trim(coalesce(p_display_name, ''));
  v_greet text := left(trim(coalesce(p_greeting, '')), 220);
  v_theme text := case when p_theme in ('classic', 'desi', 'midnight') then p_theme else 'classic' end;
  v_code text;
  v_row public.trees;
begin
  if v_slug !~ '^[a-z0-9][a-z0-9-]{2,31}$' then
    raise exception 'Tree link must be 3 to 32 characters (lowercase letters, numbers, hyphens only).';
  end if;

  if char_length(v_name) < 1 or char_length(v_name) > 40 then
    raise exception 'Display name must be between 1 and 40 characters.';
  end if;

  if v_greet = '' then
    v_greet := 'Leave a gift under my tree. Opens Christmas midnight IST.';
  end if;

  if octet_length(coalesce(p_config, '{}'::jsonb)::text) > 65536 then
    raise exception 'Tree decoration config is too large.';
  end if;

  if exists (select 1 from public.trees where slug = v_slug) then
    raise exception 'That tree link is already taken. Try another name.';
  end if;

  v_code := private.generate_owner_code();

  insert into public.trees (slug, display_name, greeting, theme, config, owner_code_hash, reveal_at)
  values (
    v_slug,
    v_name,
    v_greet,
    v_theme,
    coalesce(p_config, '{}'::jsonb),
    private.hash_owner_code(v_code),
    timestamptz '2026-12-25 00:00:00+05:30'
  )
  returning * into v_row;

  return jsonb_build_object(
    'slug', v_row.slug,
    'display_name', v_row.display_name,
    'greeting', v_row.greeting,
    'theme', v_row.theme,
    'config', v_row.config,
    'reveal_at', v_row.reveal_at,
    'server_now', now(),
    'server_now_ist', to_char(now() at time zone 'Asia/Kolkata', 'YYYY-MM-DD HH24:MI:SS'),
    'is_revealed', now() >= v_row.reveal_at,
    'owner_code', v_code,
    'gifts', '[]'::jsonb
  );
end;
$$;

-- NEVER exposes messages or owner_code_hash
create or replace function public.get_public_tree(p_slug text)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $$
declare
  v_tree public.trees;
  v_gifts jsonb;
begin
  select * into v_tree
  from public.trees
  where slug = lower(trim(coalesce(p_slug, '')));

  if not found then
    return null;
  end if;

  select coalesce(jsonb_agg(
    jsonb_build_object(
      'id', g.id,
      'sender_name', case when g.is_anonymous then 'Anonymous' else g.sender_name end,
      'is_anonymous', g.is_anonymous,
      'box_style', g.box_style,
      'ribbon_color', g.ribbon_color,
      'sticker_id', g.sticker_id,
      'pos_x', g.pos_x,
      'pos_y', g.pos_y,
      'scale', g.scale,
      'rotation', g.rotation,
      'is_opened', g.is_opened,
      'created_at', g.created_at
    ) order by g.created_at asc
  ), '[]'::jsonb)
  into v_gifts
  from public.gifts g
  where g.tree_id = v_tree.id;

  return jsonb_build_object(
    'slug', v_tree.slug,
    'display_name', v_tree.display_name,
    'greeting', v_tree.greeting,
    'theme', v_tree.theme,
    'config', v_tree.config,
    'reveal_at', v_tree.reveal_at,
    'server_now', now(),
    'server_now_ist', to_char(now() at time zone 'Asia/Kolkata', 'YYYY-MM-DD HH24:MI:SS'),
    'is_revealed', now() >= v_tree.reveal_at,
    'gifts', v_gifts
  );
end;
$$;

create or replace function public.submit_gift(
  p_slug text,
  p_sender_name text,
  p_is_anonymous boolean,
  p_message text,
  p_box_style text,
  p_ribbon_color text,
  p_sticker_id text default null,
  p_pos_x numeric default 50,
  p_pos_y numeric default 84,
  p_scale numeric default 1,
  p_rotation numeric default 0,
  p_client_fp text default null,
  p_honeypot text default ''
)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_tree public.trees;
  v_msg text := trim(coalesce(p_message, ''));
  v_sender text := trim(coalesce(p_sender_name, ''));
  v_fp text := left(trim(coalesce(p_client_fp, '')), 100);
  v_recent_fp int;
  v_recent_tree int;
  v_box text := case
    when p_box_style in ('velvet', 'midnight', 'marigold', 'candy', 'linen', 'obsidian')
    then p_box_style else 'velvet' end;
  v_ribbon text := case
    when p_ribbon_color in ('gold', 'ivory', 'ruby', 'ice', 'emerald', 'marigold')
    then p_ribbon_color else 'gold' end;
  v_row public.gifts;
begin
  if coalesce(trim(p_honeypot), '') <> '' then
    raise exception 'Submission rejected.';
  end if;

  select * into v_tree
  from public.trees
  where slug = lower(trim(coalesce(p_slug, '')));

  if not found then
    raise exception 'Tree not found.';
  end if;

  if char_length(v_msg) < 1 or char_length(v_msg) > 600 then
    raise exception 'Message must be between 1 and 600 characters.';
  end if;

  if coalesce(p_is_anonymous, false) then
    v_sender := 'Anonymous';
  elsif char_length(v_sender) < 1 then
    v_sender := 'A Friend';
  else
    v_sender := left(v_sender, 40);
  end if;

  if v_fp <> '' then
    select count(*) into v_recent_fp
    from public.gifts
    where client_fingerprint = v_fp
      and created_at > now() - interval '2 minutes';
    if v_recent_fp >= 3 then
      raise exception 'Slow down a moment before leaving another gift.';
    end if;
  end if;

  select count(*) into v_recent_tree
  from public.gifts
  where tree_id = v_tree.id
    and created_at > now() - interval '1 hour';
  if v_recent_tree >= 40 then
    raise exception 'This tree reached its hourly gift limit. Try again soon.';
  end if;

  insert into public.gifts (
    tree_id, sender_name, is_anonymous, message,
    box_style, ribbon_color, sticker_id,
    pos_x, pos_y, scale, rotation, client_fingerprint
  )
  values (
    v_tree.id,
    v_sender,
    coalesce(p_is_anonymous, false),
    v_msg,
    v_box,
    v_ribbon,
    case when p_sticker_id is null or trim(p_sticker_id) = '' then null else left(trim(p_sticker_id), 48) end,
    greatest(4, least(96, coalesce(p_pos_x, 50))),
    greatest(12, least(97, coalesce(p_pos_y, 84))),
    greatest(0.60, least(1.50, coalesce(p_scale, 1))),
    greatest(-45, least(45, coalesce(p_rotation, 0))),
    nullif(v_fp, '')
  )
  returning * into v_row;

  return jsonb_build_object(
    'id', v_row.id,
    'sender_name', case when v_row.is_anonymous then 'Anonymous' else v_row.sender_name end,
    'is_anonymous', v_row.is_anonymous,
    'box_style', v_row.box_style,
    'ribbon_color', v_row.ribbon_color,
    'sticker_id', v_row.sticker_id,
    'pos_x', v_row.pos_x,
    'pos_y', v_row.pos_y,
    'scale', v_row.scale,
    'rotation', v_row.rotation,
    'is_opened', v_row.is_opened,
    'created_at', v_row.created_at
  );
end;
$$;

-- Owner inbox (message is strictly NULL on server until 2026-12-25 00:00:00+05:30)
create or replace function public.owner_login(p_slug text, p_owner_code text)
returns jsonb
language plpgsql
stable
security definer
set search_path = public, private, pg_temp
as $$
declare
  v_tree public.trees;
  v_revealed boolean;
  v_gifts jsonb;
begin
  v_tree := private.assert_owner(p_slug, p_owner_code);
  v_revealed := now() >= v_tree.reveal_at;

  select coalesce(jsonb_agg(
    jsonb_build_object(
      'id', g.id,
      'sender_name', case when g.is_anonymous then 'Anonymous' else g.sender_name end,
      'is_anonymous', g.is_anonymous,
      'message', case when v_revealed then g.message else null end,
      'box_style', g.box_style,
      'ribbon_color', g.ribbon_color,
      'sticker_id', g.sticker_id,
      'pos_x', g.pos_x,
      'pos_y', g.pos_y,
      'scale', g.scale,
      'rotation', g.rotation,
      'is_opened', g.is_opened,
      'created_at', g.created_at
    ) order by g.created_at desc
  ), '[]'::jsonb)
  into v_gifts
  from public.gifts g
  where g.tree_id = v_tree.id;

  return jsonb_build_object(
    'slug', v_tree.slug,
    'display_name', v_tree.display_name,
    'greeting', v_tree.greeting,
    'theme', v_tree.theme,
    'config', v_tree.config,
    'reveal_at', v_tree.reveal_at,
    'server_now', now(),
    'server_now_ist', to_char(now() at time zone 'Asia/Kolkata', 'YYYY-MM-DD HH24:MI:SS'),
    'is_revealed', v_revealed,
    'gifts', v_gifts
  );
end;
$$;

create or replace function public.owner_update_tree(
  p_slug text,
  p_owner_code text,
  p_display_name text,
  p_greeting text,
  p_theme text,
  p_config jsonb
)
returns jsonb
language plpgsql
security definer
set search_path = public, private, pg_temp
as $$
declare
  v_tree public.trees;
  v_name text := trim(coalesce(p_display_name, ''));
  v_greet text := left(trim(coalesce(p_greeting, '')), 220);
  v_theme text := case when p_theme in ('classic', 'desi', 'midnight') then p_theme else 'classic' end;
begin
  v_tree := private.assert_owner(p_slug, p_owner_code);

  if char_length(v_name) < 1 or char_length(v_name) > 40 then
    raise exception 'Display name must be between 1 and 40 characters.';
  end if;

  if octet_length(coalesce(p_config, '{}'::jsonb)::text) > 65536 then
    raise exception 'Tree decoration config is too large.';
  end if;

  update public.trees
  set display_name = v_name,
      greeting = v_greet,
      theme = v_theme,
      config = coalesce(p_config, '{}'::jsonb),
      updated_at = now()
  where id = v_tree.id
  returning * into v_tree;

  return jsonb_build_object(
    'ok', true,
    'slug', v_tree.slug,
    'display_name', v_tree.display_name,
    'greeting', v_tree.greeting,
    'theme', v_tree.theme,
    'config', v_tree.config,
    'updated_at', v_tree.updated_at
  );
end;
$$;

create or replace function public.owner_mark_gift_opened(
  p_slug text,
  p_owner_code text,
  p_gift_id uuid
)
returns jsonb
language plpgsql
security definer
set search_path = public, private, pg_temp
as $$
declare
  v_tree public.trees;
  v_gift public.gifts;
begin
  v_tree := private.assert_owner(p_slug, p_owner_code);

  if now() < v_tree.reveal_at then
    raise exception 'Gifts stay sealed until 25 December 2026, 00:00 IST.' using errcode = '42501';
  end if;

  update public.gifts
  set is_opened = true
  where id = p_gift_id and tree_id = v_tree.id
  returning * into v_gift;

  if not found then
    raise exception 'Gift not found.';
  end if;

  return jsonb_build_object(
    'id', v_gift.id,
    'sender_name', case when v_gift.is_anonymous then 'Anonymous' else v_gift.sender_name end,
    'is_anonymous', v_gift.is_anonymous,
    'message', v_gift.message,
    'box_style', v_gift.box_style,
    'ribbon_color', v_gift.ribbon_color,
    'sticker_id', v_gift.sticker_id,
    'is_opened', v_gift.is_opened
  );
end;
$$;

create or replace function public.owner_delete_gift(
  p_slug text,
  p_owner_code text,
  p_gift_id uuid
)
returns jsonb
language plpgsql
security definer
set search_path = public, private, pg_temp
as $$
declare
  v_tree public.trees;
begin
  v_tree := private.assert_owner(p_slug, p_owner_code);

  delete from public.gifts
  where id = p_gift_id and tree_id = v_tree.id;

  return jsonb_build_object('ok', true, 'deleted_id', p_gift_id);
end;
$$;

-- 5. Least-privilege execute grants
revoke execute on function public.get_server_time() from public;
revoke execute on function public.check_slug_available(text) from public;
revoke execute on function public.create_tree(text, text, text, text, jsonb) from public;
revoke execute on function public.get_public_tree(text) from public;
revoke execute on function public.submit_gift(text, text, boolean, text, text, text, text, numeric, numeric, numeric, numeric, text, text) from public;
revoke execute on function public.owner_login(text, text) from public;
revoke execute on function public.owner_update_tree(text, text, text, text, text, jsonb) from public;
revoke execute on function public.owner_mark_gift_opened(text, text, uuid) from public;
revoke execute on function public.owner_delete_gift(text, text, uuid) from public;

grant execute on function public.get_server_time() to anon, authenticated;
grant execute on function public.check_slug_available(text) to anon, authenticated;
grant execute on function public.create_tree(text, text, text, text, jsonb) to anon, authenticated;
grant execute on function public.get_public_tree(text) to anon, authenticated;
grant execute on function public.submit_gift(text, text, boolean, text, text, text, text, numeric, numeric, numeric, numeric, text, text) to anon, authenticated;
grant execute on function public.owner_login(text, text) to anon, authenticated;
grant execute on function public.owner_update_tree(text, text, text, text, text, jsonb) to anon, authenticated;
grant execute on function public.owner_mark_gift_opened(text, text, uuid) to anon, authenticated;
grant execute on function public.owner_delete_gift(text, text, uuid) to anon, authenticated;
