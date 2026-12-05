-- GTA HUB: galerie separata de fotografii si videoclipuri pentru fiecare joc
create table if not exists public.game_media (
 id uuid primary key default gen_random_uuid(),
 game_id uuid not null references public.games(id) on delete cascade,
 title text,
 media_url text not null,
 media_type text not null check (media_type in ('image','video')),
 created_at timestamptz not null default now()
);
alter table public.game_media enable row level security;
drop policy if exists "public read game media" on public.game_media;
create policy "public read game media" on public.game_media for select using (true);
drop policy if exists "admin insert game media" on public.game_media;
create policy "admin insert game media" on public.game_media for insert to authenticated with check ((auth.jwt()->>'email')='alexandrujoanta6@gmail.com');
drop policy if exists "admin delete game media" on public.game_media;
create policy "admin delete game media" on public.game_media for delete to authenticated using ((auth.jwt()->>'email')='alexandrujoanta6@gmail.com');
grant select on public.game_media to anon, authenticated;
grant insert, delete on public.game_media to authenticated;
