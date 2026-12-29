CREATE TABLE public.marketing_preferences (
 contact_key text PRIMARY KEY,
 consent_status boolean NOT NULL DEFAULT false,
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.marketing_preferences TO service_role;
ALTER TABLE public.marketing_preferences ENABLE ROW LEVEL SECURITY;
CREATE TABLE public.marketing_consent_events (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 contact_key text NOT NULL REFERENCES public.marketing_preferences(contact_key),
 consent_status boolean NOT NULL,
 recorded_at timestamptz NOT NULL DEFAULT now(),
 source text NOT NULL,
 wording_version text NOT NULL,
 wording text NOT NULL,
 language text NOT NULL,
 event_type text NOT NULL DEFAULT 'choice',
 withdrawal_token_hash text UNIQUE
);
CREATE INDEX marketing_consent_events_contact_time_idx ON public.marketing_consent_events(contact_key, recorded_at DESC);
GRANT ALL ON public.marketing_consent_events TO service_role;
ALTER TABLE public.marketing_consent_events ENABLE ROW LEVEL SECURITY;
CREATE FUNCTION public.record_marketing_choice(p_contact text, p_status boolean, p_source text, p_version text, p_wording text, p_language text, p_token_hash text) RETURNS void LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
 INSERT INTO public.marketing_preferences(contact_key, consent_status) VALUES(p_contact, p_status)
 ON CONFLICT(contact_key) DO UPDATE SET consent_status = excluded.consent_status, updated_at = now();
 INSERT INTO public.marketing_consent_events(contact_key, consent_status, source, wording_version, wording, language, withdrawal_token_hash)
 VALUES(p_contact, p_status, p_source, p_version, p_wording, p_language, p_token_hash);
END; $$;
REVOKE ALL ON FUNCTION public.record_marketing_choice(text, boolean, text, text, text, text, text) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.record_marketing_choice(text, boolean, text, text, text, text, text) TO service_role;
CREATE FUNCTION public.withdraw_marketing_consent(p_token_hash text) RETURNS boolean LANGUAGE plpgsql SET search_path = public AS $$
DECLARE e public.marketing_consent_events;
BEGIN
 SELECT * INTO e FROM public.marketing_consent_events WHERE withdrawal_token_hash = p_token_hash;
 IF NOT FOUND THEN RETURN false; END IF;
 UPDATE public.marketing_preferences SET consent_status = false, updated_at = now() WHERE contact_key = e.contact_key;
 INSERT INTO public.marketing_consent_events(contact_key, consent_status, source, wording_version, wording, language, event_type)
 VALUES(e.contact_key, false, 'privacy_withdrawal', e.wording_version, e.wording, e.language, 'withdrawal');
 RETURN true;
END; $$;
REVOKE ALL ON FUNCTION public.withdraw_marketing_consent(text) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.withdraw_marketing_consent(text) TO service_role;