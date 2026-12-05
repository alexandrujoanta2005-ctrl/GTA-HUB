-- Permite aplicației publice să citească vehiculele.
-- Politica RLS permite SELECT tuturor vizitatorilor; nu permite modificări.
GRANT SELECT ON TABLE public.vehicles TO anon, authenticated;

DROP POLICY IF EXISTS "public read" ON public.vehicles;
CREATE POLICY "public read"
ON public.vehicles
FOR SELECT
TO anon, authenticated
USING (true);
