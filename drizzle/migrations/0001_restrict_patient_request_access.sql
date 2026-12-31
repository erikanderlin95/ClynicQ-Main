DROP POLICY "Service role full access" ON public.queue_verifications;
CREATE POLICY "Service role full access" ON public.queue_verifications
  FOR ALL TO service_role USING (true) WITH CHECK (true);
REVOKE ALL ON public.queue_verifications FROM anon, authenticated;

DROP POLICY "Anyone can view managed care cases" ON public.managed_care_cases;
DROP POLICY "Anyone can create managed care cases" ON public.managed_care_cases;
CREATE POLICY "Patients can submit managed care requests" ON public.managed_care_cases
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    case_id ~ '^MC-[A-Z0-9]{8}$'
    AND length(btrim(patient_name)) BETWEEN 1 AND 200
    AND contact_number ~ '^\+?[0-9]{8,15}$'
    AND length(coalesce(clinic_name, '')) <= 300
    AND length(coalesce(condition_concern, '')) <= 2000
    AND length(coalesce(preferred_location, '')) <= 300
    AND length(coalesce(preferred_timing, '')) <= 300
    AND urgency IN ('flexible', 'soon', 'urgent')
    AND source IN ('marketplace', 'organization_profile', 'consultant_profile')
    AND case_type = 'managed_care'
    AND status = 'pending_coordinator_review'
  );
REVOKE ALL ON public.managed_care_cases FROM anon, authenticated;
GRANT INSERT ON public.managed_care_cases TO anon, authenticated;

DROP POLICY "Anyone can view booking leads" ON public.booking_leads;
DROP POLICY "Anyone can create booking leads" ON public.booking_leads;
CREATE POLICY "Visitors can submit service enquiries" ON public.booking_leads
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    clinic_id IS NULL
    AND length(btrim(clinic_name)) BETWEEN 1 AND 300
    AND length(btrim(patient_name)) BETWEEN 1 AND 200
    AND mobile_number ~ '^\+?[0-9]{8,15}$'
    AND booking_type IN ('speaker_enquiry', 'afterlife_enquiry')
    AND source = 'service_profile'
    AND case_id ~ '^CQ-(SPK|ALS)-[0-9]{8}-[A-Z0-9]{4,8}$'
    AND status = 'initiated'
    AND redirect_type = 'whatsapp'
    AND redirect_url IS NULL
  );
REVOKE ALL ON public.booking_leads FROM anon, authenticated;
GRANT INSERT ON public.booking_leads TO anon, authenticated;