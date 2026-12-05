-- GTA HUB: curata duplicatele din catalog, pastrand cate un singur rand per joc.
-- Pastreaza codurile asociate: muta game_id pe randul pastrat inainte de stergere.
-- Nu sterge jocurile distincte si nu sterge coduri.
BEGIN;

WITH normalized AS (
  SELECT id,
         CASE
           WHEN regexp_replace(lower(title), '[^a-z0-9]', '', 'g') IN ('gta5','grandtheftauto5','grandtheftautov') THEN 'grandtheftautov'
           WHEN regexp_replace(lower(title), '[^a-z0-9]', '', 'g') IN ('gta6','grandtheftauto6','grandtheftautovi') THEN 'grandtheftautovi'
           ELSE regexp_replace(lower(title), '[^a-z0-9]', '', 'g')
         END AS game_key,
         row_number() OVER (
           PARTITION BY CASE
             WHEN regexp_replace(lower(title), '[^a-z0-9]', '', 'g') IN ('gta5','grandtheftauto5','grandtheftautov') THEN 'grandtheftautov'
             WHEN regexp_replace(lower(title), '[^a-z0-9]', '', 'g') IN ('gta6','grandtheftauto6','grandtheftautovi') THEN 'grandtheftautovi'
             ELSE regexp_replace(lower(title), '[^a-z0-9]', '', 'g')
           END
           ORDER BY (cover_url IS NOT NULL) DESC, (description IS NOT NULL) DESC, created_at ASC NULLS LAST, id
         ) AS rn
  FROM public.games
), duplicates AS (
  SELECT d.id AS duplicate_id, k.id AS keep_id
  FROM normalized d
  JOIN normalized k ON k.game_key = d.game_key AND k.rn = 1
  WHERE d.rn > 1
)
UPDATE public.codes c
SET game_id = d.keep_id
FROM duplicates d
WHERE c.game_id = d.duplicate_id;

WITH normalized AS (
  SELECT id,
         CASE
           WHEN regexp_replace(lower(title), '[^a-z0-9]', '', 'g') IN ('gta5','grandtheftauto5','grandtheftautov') THEN 'grandtheftautov'
           WHEN regexp_replace(lower(title), '[^a-z0-9]', '', 'g') IN ('gta6','grandtheftauto6','grandtheftautovi') THEN 'grandtheftautovi'
           ELSE regexp_replace(lower(title), '[^a-z0-9]', '', 'g')
         END AS game_key,
         row_number() OVER (
           PARTITION BY CASE
             WHEN regexp_replace(lower(title), '[^a-z0-9]', '', 'g') IN ('gta5','grandtheftauto5','grandtheftautov') THEN 'grandtheftautov'
             WHEN regexp_replace(lower(title), '[^a-z0-9]', '', 'g') IN ('gta6','grandtheftauto6','grandtheftautovi') THEN 'grandtheftautovi'
             ELSE regexp_replace(lower(title), '[^a-z0-9]', '', 'g')
           END
           ORDER BY (cover_url IS NOT NULL) DESC, (description IS NOT NULL) DESC, created_at ASC NULLS LAST, id
         ) AS rn
  FROM public.games
)
DELETE FROM public.games g
USING normalized n
WHERE g.id = n.id AND n.rn > 1;

COMMIT;

-- Verificare: ar trebui sa ramana un singur rand GTA V si un singur rand GTA VI.
SELECT title, release_year
FROM public.games
WHERE regexp_replace(lower(title), '[^a-z0-9]', '', 'g') IN
 ('grandtheftautov','gta5','grandtheftauto5','grandtheftautovi','gta6','grandtheftauto6')
ORDER BY release_year, title;
