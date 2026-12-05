-- GTA HUB: suport pentru copertă foto sau video la fiecare joc GTA
ALTER TABLE public.games
ADD COLUMN IF NOT EXISTS cover_type text NOT NULL DEFAULT 'image';

-- Opțional: verifică înregistrările după ce rulezi migrarea
-- SELECT id, title, cover_url, cover_type FROM public.games ORDER BY title;
