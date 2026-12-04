-- Rulează acest upgrade o singură dată în Supabase SQL Editor.
create table if not exists public.site_settings (key text primary key, value text not null, updated_at timestamptz default now());
alter table public.site_settings enable row level security;
drop policy if exists "public read site settings" on public.site_settings;
create policy "public read site settings" on public.site_settings for select using (true);
drop policy if exists "admin manage site settings" on public.site_settings;
create policy "admin manage site settings" on public.site_settings for all to authenticated using ((auth.jwt()->>'email')='alexandrujoanta6@gmail.com') with check ((auth.jwt()->>'email')='alexandrujoanta6@gmail.com');
