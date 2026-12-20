-- Quad II sync: one table holding every goal, placement, day and the section list.
-- Each row belongs to the signed-in user; nobody else can read or change it.
-- Paste this whole file into Supabase → SQL Editor → New query, then press Run.

create table if not exists public.q2_items (
  user_id    uuid        not null default auth.uid() references auth.users(id) on delete cascade,
  kind       text        not null check (kind in ('goals','places','days','sections')),
  id         text        not null,
  data       jsonb,
  deleted    boolean     not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, kind, id)
);

create index if not exists q2_items_user_updated on public.q2_items (user_id, updated_at);

alter table public.q2_items enable row level security;

drop policy if exists "own rows: read"   on public.q2_items;
drop policy if exists "own rows: insert" on public.q2_items;
drop policy if exists "own rows: update" on public.q2_items;
drop policy if exists "own rows: delete" on public.q2_items;

create policy "own rows: read"   on public.q2_items for select to authenticated using ((select auth.uid()) = user_id);
create policy "own rows: insert" on public.q2_items for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "own rows: update" on public.q2_items for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "own rows: delete" on public.q2_items for delete to authenticated using ((select auth.uid()) = user_id);

-- The server stamps the time of every change, so the newest change wins between devices.
create or replace function public.q2_touch() returns trigger
language plpgsql set search_path = '' as $$
begin new.updated_at := now(); return new; end $$;

drop trigger if exists q2_touch on public.q2_items;
create trigger q2_touch before insert or update on public.q2_items
for each row execute function public.q2_touch();
