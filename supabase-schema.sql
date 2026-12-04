-- Rulează integral în Supabase SQL Editor.
create extension if not exists pgcrypto;
create table if not exists public.games(id uuid primary key default gen_random_uuid(),title text not null,release_year text,cover_url text,description text,created_at timestamptz default now());
create table if not exists public.codes(id uuid primary key default gen_random_uuid(),game_id uuid references public.games(id) on delete cascade,title text not null,code text not null,effect text,platform text,created_at timestamptz default now());
create table if not exists public.guides(id uuid primary key default gen_random_uuid(),title text not null,content text,created_at timestamptz default now());
create table if not exists public.vehicles(id uuid primary key default gen_random_uuid(),title text not null,description text,image_url text,created_at timestamptz default now());
create table if not exists public.tips(id uuid primary key default gen_random_uuid(),title text not null,content text,created_at timestamptz default now());
create table if not exists public.favorites(user_id uuid references auth.users(id) on delete cascade,code_id uuid references public.codes(id) on delete cascade,created_at timestamptz default now(),primary key(user_id,code_id));
do $$ declare t text; begin foreach t in array array['games','codes','guides','vehicles','tips','favorites'] loop execute format('alter table public.%I enable row level security',t); execute format('drop policy if exists "public read" on public.%I',t); execute format('create policy "public read" on public.%I for select using (true)',t); execute format('drop policy if exists "admin insert" on public.%I',t); execute format('create policy "admin insert" on public.%I for insert to authenticated with check ((auth.jwt()->>''email'') = ''alexandrujoanta6@gmail.com'')',t); execute format('drop policy if exists "admin update" on public.%I',t); execute format('create policy "admin update" on public.%I for update to authenticated using ((auth.jwt()->>''email'') = ''alexandrujoanta6@gmail.com'') with check ((auth.jwt()->>''email'') = ''alexandrujoanta6@gmail.com'')',t); execute format('drop policy if exists "admin delete" on public.%I',t); execute format('create policy "admin delete" on public.%I for delete to authenticated using ((auth.jwt()->>''email'') = ''alexandrujoanta6@gmail.com'')',t); end loop; end $$;
drop policy if exists "users manage own favorites" on public.favorites;
create policy "users manage own favorites" on public.favorites for all to authenticated using(auth.uid()=user_id) with check(auth.uid()=user_id);
-- Storage bucket public pentru coperți și imagini.
insert into storage.buckets(id,name,public) values('gta-media','gta-media',true) on conflict(id) do nothing;
drop policy if exists "public read gta media" on storage.objects;
create policy "public read gta media" on storage.objects for select using(bucket_id='gta-media');
drop policy if exists "admin upload gta media" on storage.objects;
create policy "admin upload gta media" on storage.objects for insert to authenticated with check(bucket_id='gta-media' and (auth.jwt()->>'email')='alexandrujoanta6@gmail.com');
drop policy if exists "admin update gta media" on storage.objects;
create policy "admin update gta media" on storage.objects for update to authenticated using(bucket_id='gta-media' and (auth.jwt()->>'email')='alexandrujoanta6@gmail.com') with check(bucket_id='gta-media' and (auth.jwt()->>'email')='alexandrujoanta6@gmail.com');
drop policy if exists "admin delete gta media" on storage.objects;
create policy "admin delete gta media" on storage.objects for delete to authenticated using(bucket_id='gta-media' and (auth.jwt()->>'email')='alexandrujoanta6@gmail.com');