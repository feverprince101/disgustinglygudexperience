DROP POLICY IF EXISTS "anyone logs a visit" ON public.visits;
CREATE POLICY "anyone logs a visit" ON public.visits FOR INSERT TO anon, authenticated
WITH CHECK (
  char_length(visitor_id) BETWEEN 1 AND 40
  AND (device IS NULL OR device IN ('mobile','desktop'))
  AND (referrer IS NULL OR char_length(referrer) <= 120)
);

DROP POLICY IF EXISTS "anyone logs an event" ON public.events;
CREATE POLICY "anyone logs an event" ON public.events FOR INSERT TO anon, authenticated
WITH CHECK (
  type ~ '^[a-z_]{1,32}$'
  AND (visitor_id IS NULL OR char_length(visitor_id) <= 40)
  AND (ref IS NULL OR char_length(ref) <= 80)
);

DROP POLICY IF EXISTS "anyone can upload painting images" ON storage.objects;
CREATE POLICY "anyone can upload painting images" ON storage.objects FOR INSERT TO anon, authenticated
WITH CHECK (
  bucket_id = 'paintings'
  AND name ~ '^[0-9]{10,16}-[a-z0-9]{1,8}\.jpg$'
);