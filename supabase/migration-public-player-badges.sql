-- Public read-only RPC returning non-sensitive cosmetic badges (icon, frame, title, rank)
-- for players listed on Arcade / 1v1 Leaderboards.
drop function if exists public.get_public_player_badges(text[]);

create or replace function public.get_public_player_badges(
  p_names text[]
)
returns table (
  username_key text,
  icon_id text,
  frame_id text,
  title_id text,
  rank_id text
)
language sql
security definer
set search_path = ''
as $$
  with requested as (
    select distinct lower(btrim(n)) as uname
    from unnest(coalesce(p_names, array[]::text[])) as n
    where btrim(coalesce(n, '')) <> ''
    limit 50
  )
  select
    u.username_key,
    nullif(btrim(coalesce(u.review_store->>'playerAvatar', '')), '') as icon_id,
    nullif(nullif(btrim(coalesce(u.review_store->>'playerFrame', '')), ''), 'none') as frame_id,
    nullif(btrim(coalesce(u.review_store->>'equippedTitle', '')), '') as title_id,
    nullif(btrim(coalesce(u.review_store->>'playerRankId', '')), '') as rank_id
  from public.users u
  join requested r on r.uname = u.username_key;
$$;

revoke all on function public.get_public_player_badges(text[]) from public, anon, authenticated;
grant execute on function public.get_public_player_badges(text[]) to anon, authenticated;
