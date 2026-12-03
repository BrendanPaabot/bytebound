-- Persistent Player Runs Table + Session-Authenticated RPCs
-- Ensures player campaign runs & progress persist cleanly in Supabase across devices/sessions.
-- Safe to run multiple times (idempotent).

create table if not exists public.player_runs (
  id bigint generated always as identity primary key,
  user_id bigint not null references public.users(id) on delete cascade,
  username_key text not null,
  run_id text not null check (char_length(btrim(run_id)) between 1 and 80),
  run_name text not null default 'Run',
  is_active boolean not null default false,
  mode text not null default 'explore',
  level integer not null default 1,
  cleared_count integer not null default 0,
  kills integer not null default 0,
  score integer not null default 0,
  hero_hp integer not null default 100,
  hero_max_hp integer not null default 100,
  snapshot jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, run_id)
);

create index if not exists player_runs_user_updated_idx
  on public.player_runs (user_id, updated_at desc);

alter table public.player_runs enable row level security;

revoke all on public.player_runs from public, anon, authenticated;

create or replace function public.auth_get_player_runs(p_session_token text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id bigint;
  v_active_id text;
  v_saves jsonb;
begin
  v_user_id := public._resolve_session_user_id(p_session_token);
  if v_user_id is null then
    raise exception 'AUTH_SESSION_INVALID';
  end if;

  select pr.run_id
    into v_active_id
    from public.player_runs pr
   where pr.user_id = v_user_id and pr.is_active = true
   order by pr.updated_at desc
   limit 1;

  select coalesce(jsonb_agg(sub.snapshot order by sub.updated_at desc), '[]'::jsonb)
    into v_saves
    from (
      select pr.snapshot, pr.updated_at
        from public.player_runs pr
       where pr.user_id = v_user_id
       order by pr.updated_at desc
       limit 12
    ) sub;

  return jsonb_build_object(
    'ok', true,
    'activeId', v_active_id,
    'saves', v_saves
  );
end;
$$;

revoke all on function public.auth_get_player_runs(text) from public, anon, authenticated;
grant execute on function public.auth_get_player_runs(text) to anon, authenticated;

create or replace function public.auth_upsert_player_run(
  p_session_token text,
  p_run_id text,
  p_snapshot jsonb,
  p_is_active boolean default true
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id bigint;
  v_username_key text;
  v_run_id text := left(btrim(coalesce(p_run_id, '')), 80);
  v_run_name text;
  v_mode text;
  v_level integer;
  v_cleared integer;
  v_kills integer;
  v_score integer;
  v_hp integer;
  v_max_hp integer;
  v_now timestamptz := now();
begin
  v_user_id := public._resolve_session_user_id(p_session_token);
  if v_user_id is null then
    raise exception 'AUTH_SESSION_INVALID';
  end if;
  if v_run_id = '' or p_snapshot is null or jsonb_typeof(p_snapshot) <> 'object' then
    raise exception 'RUN_SAVE_INVALID';
  end if;

  select u.username_key into v_username_key from public.users u where u.id = v_user_id;

  v_run_name := left(coalesce(nullif(btrim(p_snapshot ->> 'name'), ''), 'Run'), 60);
  v_mode := coalesce(nullif(btrim(p_snapshot ->> 'mode'), ''), 'explore');
  v_level := greatest(1, coalesce((p_snapshot ->> 'level')::integer, 1));
  v_cleared := case when jsonb_typeof(p_snapshot -> 'clearedRooms') = 'array' then jsonb_array_length(p_snapshot -> 'clearedRooms') else 0 end;
  v_kills := greatest(0, coalesce((p_snapshot #>> '{stats,kills}')::integer, 0));
  v_score := v_kills * 100 + greatest(0, coalesce((p_snapshot #>> '{stats,correct}')::integer, 0)) * 20;
  v_hp := greatest(0, coalesce((p_snapshot #>> '{hero,hp}')::integer, 100));
  v_max_hp := greatest(1, coalesce((p_snapshot #>> '{hero,maxHp}')::integer, 100));

  if coalesce(p_is_active, true) then
    update public.player_runs
       set is_active = false
     where user_id = v_user_id and run_id <> v_run_id and is_active = true;
  end if;

  insert into public.player_runs (
    user_id, username_key, run_id, run_name, is_active, mode, level,
    cleared_count, kills, score, hero_hp, hero_max_hp, snapshot, created_at, updated_at
  ) values (
    v_user_id, v_username_key, v_run_id, v_run_name, coalesce(p_is_active, true), v_mode, v_level,
    v_cleared, v_kills, v_score, v_hp, v_max_hp, p_snapshot, v_now, v_now
  )
  on conflict (user_id, run_id) do update set
    run_name = excluded.run_name,
    is_active = excluded.is_active,
    mode = excluded.mode,
    level = excluded.level,
    cleared_count = excluded.cleared_count,
    kills = excluded.kills,
    score = excluded.score,
    hero_hp = excluded.hero_hp,
    hero_max_hp = excluded.hero_max_hp,
    snapshot = excluded.snapshot,
    updated_at = v_now;

  -- Keep at most the 12 most recently updated runs per user
  delete from public.player_runs pr
   where pr.user_id = v_user_id
     and pr.id not in (
       select keep.id
         from public.player_runs keep
        where keep.user_id = v_user_id
        order by keep.updated_at desc
        limit 12
     );

  return jsonb_build_object(
    'ok', true,
    'run_id', v_run_id,
    'updated_at', v_now
  );
end;
$$;

revoke all on function public.auth_upsert_player_run(text, text, jsonb, boolean) from public, anon, authenticated;
grant execute on function public.auth_upsert_player_run(text, text, jsonb, boolean) to anon, authenticated;

create or replace function public.auth_delete_player_run(
  p_session_token text,
  p_run_id text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id bigint;
  v_run_id text := btrim(coalesce(p_run_id, ''));
begin
  v_user_id := public._resolve_session_user_id(p_session_token);
  if v_user_id is null then
    raise exception 'AUTH_SESSION_INVALID';
  end if;

  if v_run_id = '*' then
    delete from public.player_runs where user_id = v_user_id;
  elsif v_run_id <> '' then
    delete from public.player_runs where user_id = v_user_id and run_id = v_run_id;
  end if;

  return jsonb_build_object('ok', true);
end;
$$;

revoke all on function public.auth_delete_player_run(text, text) from public, anon, authenticated;
grant execute on function public.auth_delete_player_run(text, text) to anon, authenticated;
