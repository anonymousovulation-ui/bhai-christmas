-- The Bin: letters an owner has moved out, kept for 30 days. Run after dashboard.sql. Safe to run again.
-- No table changes: gifts.deleted_at has been there since upgrade_2027.sql.
begin;

-- A steady hand never gets near this. A script does.
create or replace function private.bin_busy(p_slug text)
returns jsonb language plpgsql volatile set search_path = private, pg_temp as $$
declare b text := 'bin:' || private.caller() || ':' || left(lower(trim(coalesce(p_slug, ''))), 32);
begin
  if private.too_many(b, 120, interval '15 minutes') then
    return private.refuse('429', 'slow_down', 'That’s a lot of letters at once. Wait 15 minutes, then try again.');
  end if;
  perform private.hit(b);
  return null;
end $$;

create or replace function public.owner_delete_gift(p_slug text, p_owner_code text, p_gift_id uuid)
returns jsonb language plpgsql security definer set search_path = public, private, pg_temp as $$
declare o record; w jsonb;
begin
  select * into o from private.owner_tree(p_slug, p_owner_code);
  if o.why is not null then return o.why; end if;
  w := private.bin_busy(p_slug);
  if w is not null then return w; end if;
  update public.gifts set deleted_at = now() where id = p_gift_id and tree_id = (o.tree).id and deleted_at is null;
  return jsonb_build_object('ok', true, 'deleted_id', p_gift_id);
end $$;

-- deleted_at = 'infinity' means the site's team removed it, so an owner can't bring it back or see it here.
create or replace function public.owner_restore_gift(p_slug text, p_owner_code text, p_gift_id uuid)
returns jsonb language plpgsql security definer set search_path = public, private, pg_temp as $$
declare o record; w jsonb;
begin
  select * into o from private.owner_tree(p_slug, p_owner_code);
  if o.why is not null then return o.why; end if;
  w := private.bin_busy(p_slug);
  if w is not null then return w; end if;
  update public.gifts set deleted_at = null where id = p_gift_id and tree_id = (o.tree).id and deleted_at < 'infinity';
  return jsonb_build_object('ok', true);
end $$;

-- Sealed letters stay sealed in here too: only the first words of one already opened are sent.
create or replace function public.owner_bin(p_slug text, p_owner_code text)
returns jsonb language plpgsql security definer set search_path = public, private, pg_temp as $$
declare o record; v jsonb;
begin
  select * into o from private.owner_tree(p_slug, p_owner_code);
  if o.why is not null then return o.why; end if;
  delete from public.gifts where tree_id = (o.tree).id and deleted_at < now() - interval '30 days';
  select coalesce(jsonb_agg(private.gift_json(g) || jsonb_build_object(
      'deleted_at', g.deleted_at, 'gone_at', g.deleted_at + interval '30 days',
      'preview', case when g.is_opened and now() >= private.reveal_of(g.season)
        then left(regexp_replace(g.message, '\s+', ' ', 'g'), 90) end) order by g.deleted_at desc), '[]'::jsonb) into v
  from public.gifts g where g.tree_id = (o.tree).id and g.deleted_at < 'infinity';
  return jsonb_build_object('ok', true, 'gifts', v);
end $$;

-- Only from the Bin, and only with the sender's name or the word DELETE typed out.
create or replace function public.owner_delete_forever(p_slug text, p_owner_code text, p_gift_id uuid, p_typed text)
returns jsonb language plpgsql security definer set search_path = public, private, pg_temp as $$
declare o record; w jsonb; g public.gifts; s text := lower(trim(coalesce(p_typed, '')));
begin
  select * into o from private.owner_tree(p_slug, p_owner_code);
  if o.why is not null then return o.why; end if;
  w := private.bin_busy(p_slug);
  if w is not null then return w; end if;
  select * into g from public.gifts where id = p_gift_id and tree_id = (o.tree).id and deleted_at < 'infinity';
  if g.id is null then return private.refuse('404', 'not_in_bin', 'That letter isn’t in the Bin.'); end if;
  if s = '' or not (s = 'delete' or (not g.is_anonymous and s = lower(trim(g.sender_name)))) then
    return private.refuse('400', 'not_typed', 'Type the sender’s name or DELETE to go on.');
  end if;
  delete from public.gifts where id = g.id;
  return jsonb_build_object('ok', true);
end $$;

revoke all on function private.bin_busy(text) from public, anon, authenticated;
do $$
declare f record;
begin
  for f in select p.oid::regprocedure as sig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.proname in ('owner_delete_gift', 'owner_restore_gift', 'owner_bin', 'owner_delete_forever')
  loop
    execute 'revoke execute on function ' || f.sig || ' from public';
    execute 'grant execute on function ' || f.sig || ' to anon, authenticated';
  end loop;
end $$;
notify pgrst, 'reload schema';
commit;
