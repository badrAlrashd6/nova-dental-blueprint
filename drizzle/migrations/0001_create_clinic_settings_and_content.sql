CREATE TABLE public.clinic_settings (
  singleton boolean PRIMARY KEY DEFAULT true CHECK (singleton),
  name_ar text NOT NULL CHECK (char_length(btrim(name_ar)) BETWEEN 2 AND 120),
  name_en text NOT NULL CHECK (char_length(btrim(name_en)) BETWEEN 2 AND 120),
  tagline_ar text CHECK (tagline_ar IS NULL OR char_length(tagline_ar) <= 240),
  tagline_en text CHECK (tagline_en IS NULL OR char_length(tagline_en) <= 240),
  description_ar text CHECK (description_ar IS NULL OR char_length(description_ar) <= 1200),
  description_en text CHECK (description_en IS NULL OR char_length(description_en) <= 1200),
  phone text CHECK (phone IS NULL OR phone ~ '^\+?[0-9][0-9 ()-]{5,23}$'),
  whatsapp text CHECK (whatsapp IS NULL OR whatsapp ~ '^\+?[0-9][0-9 ()-]{5,23}$'),
  email text CHECK (email IS NULL OR (char_length(email) <= 254 AND email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]{2,}$')),
  address_ar text CHECK (address_ar IS NULL OR char_length(address_ar) <= 300),
  address_en text CHECK (address_en IS NULL OR char_length(address_en) <= 300),
  map_url text CHECK (map_url IS NULL OR map_url ~ '^https?://'),
  instagram_url text CHECK (instagram_url IS NULL OR instagram_url ~ '^https?://'),
  facebook_url text CHECK (facebook_url IS NULL OR facebook_url ~ '^https?://'),
  x_url text CHECK (x_url IS NULL OR x_url ~ '^https?://'),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.clinic_settings TO anon, authenticated;
GRANT UPDATE ON public.clinic_settings TO authenticated;
GRANT ALL ON public.clinic_settings TO service_role;
ALTER TABLE public.clinic_settings ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.opening_hours (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  weekday smallint NOT NULL UNIQUE CHECK (weekday BETWEEN 0 AND 6),
  opens_at time,
  closes_at time,
  is_closed boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT opening_hours_valid_times CHECK (is_closed OR (opens_at IS NOT NULL AND closes_at IS NOT NULL AND opens_at <> closes_at))
);
GRANT SELECT ON public.opening_hours TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.opening_hours TO authenticated;
GRANT ALL ON public.opening_hours TO service_role;
ALTER TABLE public.opening_hours ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.content_entries (
  content_key text PRIMARY KEY CHECK (content_key ~ '^[a-z][a-z0-9_]{1,80}$'),
  value_ar text NOT NULL CHECK (char_length(btrim(value_ar)) BETWEEN 1 AND 2000),
  value_en text NOT NULL CHECK (char_length(btrim(value_en)) BETWEEN 1 AND 2000),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.content_entries TO anon, authenticated;
GRANT UPDATE ON public.content_entries TO authenticated;
GRANT ALL ON public.content_entries TO service_role;
ALTER TABLE public.content_entries ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$$;

CREATE TRIGGER clinic_settings_touch_updated_at BEFORE UPDATE ON public.clinic_settings
FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER opening_hours_touch_updated_at BEFORE UPDATE ON public.opening_hours
FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER content_entries_touch_updated_at BEFORE UPDATE ON public.content_entries
FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

CREATE POLICY "Public can read clinic settings" ON public.clinic_settings
FOR SELECT TO anon USING (true);
CREATE POLICY "Signed-in users can read public settings and admin can manage" ON public.clinic_settings
FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admin can update clinic settings" ON public.clinic_settings
FOR UPDATE TO authenticated USING ((select public.is_nova_admin())) WITH CHECK ((select public.is_nova_admin()));

CREATE POLICY "Public can read opening hours" ON public.opening_hours
FOR SELECT TO anon USING (true);
CREATE POLICY "Signed-in users can read opening hours" ON public.opening_hours
FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admin can add opening hours" ON public.opening_hours
FOR INSERT TO authenticated WITH CHECK ((select public.is_nova_admin()));
CREATE POLICY "Admin can update opening hours" ON public.opening_hours
FOR UPDATE TO authenticated USING ((select public.is_nova_admin())) WITH CHECK ((select public.is_nova_admin()));
CREATE POLICY "Admin can delete opening hours" ON public.opening_hours
FOR DELETE TO authenticated USING ((select public.is_nova_admin()));

CREATE POLICY "Public can read content entries" ON public.content_entries
FOR SELECT TO anon USING (true);
CREATE POLICY "Signed-in users can read content entries" ON public.content_entries
FOR SELECT TO authenticated USING (true);
CREATE POLICY "Admin can update content entries" ON public.content_entries
FOR UPDATE TO authenticated USING ((select public.is_nova_admin())) WITH CHECK ((select public.is_nova_admin()));

INSERT INTO public.clinic_settings (name_ar, name_en, description_ar, description_en)
VALUES (
  'عيادة نوفا لطب الأسنان',
  'Nova Dental Clinic',
  'تصور أكاديمي لعيادة أسنان خيالية في دمشق، سوريا؛ لا يمثل عيادة عاملة أو رعاية طبية فعلية.',
  'An academic concept for a fictional dental clinic in Damascus, Syria; not an operating clinic or a real healthcare service.'
);

INSERT INTO public.content_entries (content_key, value_ar, value_en) VALUES
  ('home_hero_title', 'عيادة نوفا لطب الأسنان', 'Nova Dental Clinic'),
  ('home_hero_description', 'تصور أكاديمي لعيادة أسنان خيالية في دمشق، سوريا؛ لا يمثل عيادة عاملة أو رعاية طبية فعلية.', 'An academic concept for a fictional dental clinic in Damascus, Syria; not an operating clinic or a real healthcare service.'),
  ('about_story_one', 'في القصة الخيالية بدأ المشروع عام ٢٠١٤ بغرفتي علاج ثم توسع إلى مساحة ١٢٠٠ متر مربع وثماني غرف. السنوات والمساحات والمرافق مختلقة للعرض فقط.', 'In the fictional story, the clinic began in 2014 with two rooms and expanded to 1,200 m² with eight suites. Dates, dimensions and facilities are invented demonstration data.'),
  ('about_story_two', 'تعرض القصة قيماً تصورية مثل التشخيص الأمين وخطة العلاج الواضحة، ولا تمثل التزامات عيادة فعلية.', 'The story illustrates values such as honest diagnosis and clear treatment planning, not commitments from an actual clinic.'),
  ('home_cta_title', 'جاهز لابتسامة تستحقها؟', 'Ready for the smile you deserve?'),
  ('home_cta_description', 'نموذج حجز أكاديمي فقط؛ يُحفظ الطلب للعرض التجريبي ولا يُؤكد أي موعد حقيقي.', 'Academic booking demonstration only; requests are stored for the demo and no real appointment is confirmed.');