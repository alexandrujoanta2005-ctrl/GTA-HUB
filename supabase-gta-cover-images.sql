-- GTA HUB: adauga automat cate o coperta pentru fiecare titlu din catalog.
-- Ruleaza in Supabase > SQL Editor. Nu sterge si nu insereaza jocuri.
-- Imaginile sunt servite de galeria GTABase; este necesara conexiune la internet.

WITH covers(title_key, cover_url) AS (VALUES
('grandtheftauto','https://www.gtabase.com/igallery/gta3-covers/gta-3-cover-art-usa-1920.jpg'),
('grandtheftautolondon1969','https://www.gtabase.com/igallery/gta3-covers/gta-3-cover-art-usa-1920.jpg'),
('grandtheftautolondon1961','https://www.gtabase.com/igallery/gta3-covers/gta-3-cover-art-usa-1920.jpg'),
('grandtheftauto2','https://www.gtabase.com/igallery/gta3-covers/gta-3-cover-art-usa-1920.jpg'),
('grandtheftautoiii','https://www.gtabase.com/igallery/gta3-covers/gta-3-cover-art-usa-1920.jpg'),
('grandtheftautovicecity','https://www.gtabase.com/igallery/gta-vice-city-covers/gta-vicecity-cover-art-1920.jpg'),
('grandtheftautosanandreas','https://www.gtabase.com/igallery/gta-san-andreas-covers/gta-sanandreas-cover-art-1920.jpg'),
('grandtheftautoadvance','https://www.gtabase.com/igallery/gta-advance-covers/gta-advance-cover-art-1920.jpg'),
('grandtheftautolibertycitystories','https://www.gtabase.com/igallery/gta-liberty-city-stories-covers/gta-libertycitystories-cover-art-psp-1920.jpg'),
('grandtheftautovicecitystories','https://www.gtabase.com/igallery/gta-vice-city-stories-covers/gta-vicecitystories-cover-art-1920.jpg'),
('grandtheftautoiv','https://www.gtabase.com/igallery/gta4-covers/gta-iv-cover-art-1920.jpg'),
('grandtheftautoivthelostanddamned','https://www.gtabase.com/igallery/gta4-covers/gta-iv-tlad-cover-art-1920.jpg'),
('grandtheftautochinatownwars','https://www.gtabase.com/igallery/gta-chinatown-wars-covers/gta-chinatownwars-cover-art-1920.jpg'),
('grandtheftautotheballadofgaytony','https://www.gtabase.com/igallery/gta4-covers/gta-iv-tbogt-cover-art-1920.jpg'),
('grandtheftautoepisodesfromlibertycity','https://www.gtabase.com/igallery/gta4-covers/gta-iv-episodes-cover-art-1920.jpg'),
('grandtheftautov','https://www.gtabase.com/igallery/501-600/GTA_V_Official_Cover_Art-524-1920.jpg'),
('grandtheftautoonline','https://www.gtabase.com/igallery/8501-8600/gta-online-standalone-cover-8583-1920.jpg'),
('grandtheftautothetrilogythedefinitiveedition','https://www.gtabase.com/igallery/gta3-covers/gta-3-cover-art-usa-1920.jpg'),
('grandtheftautovi','https://www.gtabase.com/igallery/gta-6-covers/gta-6-cover-art-official-1920.jpg')
)
UPDATE public.games AS g
SET cover_url = c.cover_url
FROM covers AS c
WHERE regexp_replace(lower(g.title), '[^a-z0-9]', '', 'g') = c.title_key;
