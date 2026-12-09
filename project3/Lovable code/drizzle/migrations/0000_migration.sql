CREATE TABLE public.struggles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  body text NOT NULL CHECK (char_length(btrim(body)) BETWEEN 1 AND 600),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX struggles_created_at_idx ON public.struggles (created_at DESC);
GRANT SELECT, INSERT ON public.struggles TO anon, authenticated;
GRANT ALL ON public.struggles TO service_role;
ALTER TABLE public.struggles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read struggles" ON public.struggles FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Anyone can share a struggle" ON public.struggles FOR INSERT TO anon, authenticated WITH CHECK (char_length(btrim(body)) BETWEEN 1 AND 600);