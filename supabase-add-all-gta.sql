-- GTA HUB: catalog complet de jocuri GTA publicate de Rockstar Games.
-- Rulează acest fișier o singură dată în Supabase > SQL Editor.
-- Este sigur să îl rulezi din nou: nu inserează titluri deja existente.

WITH incoming(title, release_year, description) AS (
  VALUES
    ('Grand Theft Auto','1997','Primul joc al seriei GTA, cu acțiune în Liberty City, San Andreas și Vice City.'),
    ('Grand Theft Auto: London 1969','1999','Pachet de expansiune GTA plasat în Londra anului 1969.'),
    ('Grand Theft Auto: London 1961','1999','Pachet suplimentar gratuit pentru GTA, plasat în Londra anului 1961.'),
    ('Grand Theft Auto 2','1999','Al doilea joc principal al seriei, într-un oraș futurist.'),
    ('Grand Theft Auto III','2001','Primul GTA tridimensional din universul 3D, plasat în Liberty City.'),
    ('Grand Theft Auto: Vice City','2002','Aventură în Vice City, inspirată de atmosfera anilor 1980.'),
    ('Grand Theft Auto: San Andreas','2004','Aventură în statul San Andreas, cu Carl Johnson.'),
    ('Grand Theft Auto Advance','2004','Joc portabil GTA pentru Game Boy Advance.'),
    ('Grand Theft Auto: Liberty City Stories','2005','Joc portabil GTA cu Toni Cipriani, plasat în Liberty City.'),
    ('Grand Theft Auto: Vice City Stories','2006','Joc GTA portabil plasat în Vice City în 1984.'),
    ('Grand Theft Auto IV','2008','Povestea lui Niko Bellic în Liberty City.'),
    ('Grand Theft Auto IV: The Lost and Damned','2009','Episod de expansiune GTA IV, cu Johnny Klebitz.'),
    ('Grand Theft Auto: Chinatown Wars','2009','Joc GTA portabil cu Huang Lee.'),
    ('Grand Theft Auto: The Ballad of Gay Tony','2009','Episod de expansiune GTA IV, cu Luis Lopez.'),
    ('Grand Theft Auto: Episodes from Liberty City','2009','Colecție care include The Lost and Damned și The Ballad of Gay Tony.'),
    ('Grand Theft Auto V','2013','Povestea lui Michael, Franklin și Trevor în Los Santos și Blaine County.'),
    ('Grand Theft Auto Online','2013','Lumea online GTA, cu personaje și activități create de jucători.'),
    ('Grand Theft Auto: The Trilogy – The Definitive Edition','2021','Colecție remasterizată cu GTA III, Vice City și San Andreas.'),
    ('Grand Theft Auto VI','2026','Noul joc principal GTA, plasat în statul Leonida și Vice City.')
)
INSERT INTO public.games (title, release_year, description)
SELECT i.title, i.release_year, i.description
FROM incoming i
WHERE NOT EXISTS (
  SELECT 1
  FROM public.games g
  WHERE regexp_replace(lower(g.title), '[^a-z0-9]', '', 'g')
        = regexp_replace(lower(i.title), '[^a-z0-9]', '', 'g')
     OR (i.title = 'Grand Theft Auto V' AND lower(g.title) IN ('gta v','gta 5','grand theft auto 5'))
     OR (i.title = 'Grand Theft Auto VI' AND lower(g.title) IN ('gta vi','gta 6','grand theft auto 6'))
);
