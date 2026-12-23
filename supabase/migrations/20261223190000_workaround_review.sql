-- Keep historical service values valid without counting them in the offer test.
ALTER TABLE public.contact_leads
  DROP CONSTRAINT contact_leads_service_check,
  ADD CONSTRAINT contact_leads_service_check CHECK (
    service IN ('ai-jumpstart', 'custom-ai-build', 'not-sure', 'free-conversation', 'workaround-review')
  );
