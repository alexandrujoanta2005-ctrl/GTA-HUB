-- GTA HUB: politici corecte pentru setările playerului principal YouTube
-- Rulează în Supabase > SQL Editor > Run.
create table if not exists public.site_settings (
  key text primary key,
  value text not null,
  updated_at timestamptz not null default now()
);

alter table public.site_settings enable row level security;
grant usage on schema public to anon, authenticated;
grant select on public.site_settings to anon, authenticated;
grant insert, update, delete on public.site_settings to authenticated;

drop policy if exists "public read site settings" on public.site_settings;
drop policy if exists "admin manage site settings" on public.site_settings;
drop policy if exists "Anyone can read site settings" on public.site_settings;
drop policy if exists "Only GTA HUB admin can manage site settings" on public.site_settings;
drop policy if exists "gta hub admin write settings" on public.site_settings;

create policy "public read site settings"
on public.site_settings for select
to anon, authenticated
using (true);

create policy "gta hub admin write settings"
on public.site_settings for all
to authenticated
using (lower(coalesce(auth.jwt()->>'email','')) = 'alexandrujoanta6@gmail.com')
with check (lower(coalesce(auth.jwt()->>'email','')) = 'alexandrujoanta6@gmail.com');
