CREATE TABLE public.faq_entries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 category_ar text NOT NULL CHECK (char_length(btrim(category_ar)) BETWEEN 1 AND 120),
 category_en text NOT NULL CHECK (char_length(btrim(category_en)) BETWEEN 1 AND 120),
 question_ar text NOT NULL CHECK (char_length(btrim(question_ar)) BETWEEN 1 AND 300),
 question_en text NOT NULL CHECK (char_length(btrim(question_en)) BETWEEN 1 AND 300),
 answer_ar text NOT NULL CHECK (char_length(btrim(answer_ar)) BETWEEN 1 AND 2000),
 answer_en text NOT NULL CHECK (char_length(btrim(answer_en)) BETWEEN 1 AND 2000),
 is_active boolean NOT NULL DEFAULT false,
 sort_order integer NOT NULL DEFAULT 0 CHECK (sort_order BETWEEN 0 AND 9999),
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.faq_entries TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.faq_entries TO authenticated;
GRANT ALL ON public.faq_entries TO service_role;
ALTER TABLE public.faq_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can read published FAQs" ON public.faq_entries FOR SELECT TO anon USING (is_active);
CREATE POLICY "Signed-in users read published FAQs or admin drafts" ON public.faq_entries FOR SELECT TO authenticated USING (is_active OR (select public.is_nova_admin()));
CREATE POLICY "Admin can create FAQs" ON public.faq_entries FOR INSERT TO authenticated WITH CHECK ((select public.is_nova_admin()));
CREATE POLICY "Admin can edit FAQs" ON public.faq_entries FOR UPDATE TO authenticated USING ((select public.is_nova_admin())) WITH CHECK ((select public.is_nova_admin()));
CREATE POLICY "Admin can delete FAQs" ON public.faq_entries FOR DELETE TO authenticated USING ((select public.is_nova_admin()));
CREATE INDEX faq_entries_active_order_idx ON public.faq_entries (is_active, sort_order, id);
CREATE TRIGGER faq_entries_touch_updated_at BEFORE UPDATE ON public.faq_entries FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
INSERT INTO public.faq_entries (category_ar,category_en,question_ar,question_en,answer_ar,answer_en,is_active,sort_order) VALUES
('المواعيد','Appointments','كيف أحجز موعداً في عيادة نوفا؟','How do I book an appointment at Nova?','النموذج تجربة أكاديمية؛ يُحفظ الطلب في قاعدة بيانات العرض التجريبي فقط ولا ينشئ موعداً حقيقياً. بيانات التواصل غير متاحة.','The form is an academic demonstration; requests are stored in the demo database only and no real appointment is created. Contact details are unavailable.',true,0),
('التأمين','Insurance','هل تقبلون التأمين الطبي؟','Do you accept medical insurance?','لا توجد شراكات تأمين فعلية. الأسماء المعروضة أمثلة تجريبية فقط.','There are no real insurance partnerships. Displayed names are demonstration examples only.',true,1),
('الطوارئ','Emergency','ماذا أفعل في حالة طوارئ الأسنان؟','What should I do in a dental emergency?','هذا الموقع لا يقدم رعاية أو خط طوارئ. في حالة طارئة تواصل مع مقدم رعاية محلي فعلي أو خدمات الطوارئ المحلية.','This site provides no care or emergency line. In an emergency, contact an actual local healthcare provider or local emergency services.',true,2),
('العلاجات','Treatments','كم تستغرق زراعة السن؟','How long does a dental implant take?','الأوقات المعروضة أمثلة خيالية وليست نصيحة طبية. يحدد طبيب مؤهل المدة بحسب الحالة.','Displayed timings are fictional examples, not medical advice. A qualified clinician must assess timing for each case.',true,3),
('الألم','Pain','هل العلاج مؤلم؟','Is treatment painful?','وصف الراحة هنا محتوى خيالي وليس ضماناً لغياب الألم. ناقش خيارات التخدير مع طبيب مؤهل.','Comfort descriptions here are fictional, not a guarantee of pain-free care. Discuss anaesthesia options with a qualified clinician.',true,4),
('الدفع','Payment','ما هي طرق الدفع المتاحة؟','Which payment methods do you accept?','لا تُقبل مدفوعات ولا تُعرض خطط تقسيط. رمز العملة في المشروع هو SYP؛ لا توجد أسعار منشورة.','This project accepts no payments and offers no instalment plans. Its currency code is SYP; no prices are published.',true,5),
('ساعات العمل','Clinic Hours','ما هي ساعات عمل المركز؟','What are the clinic hours?','ساعات العمل غير متاحة؛ هذا مشروع أكاديمي وليس عيادة عاملة.','Opening hours are unavailable; this is an academic project, not an operating clinic.',true,6),
('المواقف','Parking','هل تتوفر مواقف للسيارات؟','Is parking available?','صور المبنى والمرافق توضيحية فقط؛ لا توجد معلومات فعلية عن المواقف أو خدمة صف السيارات.','Building and facility images are illustrative only; no actual parking or valet arrangements are provided.',true,7);