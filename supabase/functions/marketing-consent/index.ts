import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { z } from "npm:zod@3";
import { CONSENT_VERSION, CONSENT_VERSIONS, SOURCES, normalizeContact, explicitChoice } from "./rules.ts";
const requestSchema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("record"), mobile: z.string().max(40), email: z.string().email().max(254).optional(), consent: z.boolean(), source: z.enum(SOURCES), version: z.enum(["2026-12-28.v1", "2026-12-30.v2", "2026-12-31.v3", CONSENT_VERSION]), language: z.enum(["en", "zh", "ms", "ta"]) }),
  z.object({ action: z.literal("withdraw"), token: z.string().regex(/^[a-f0-9]{64}$/) }),
]);
async function hash(value: string) {
  return Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value))), x => x.toString(16).padStart(2, "0")).join("");
}
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" } });
Deno.serve(async req => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return reply({ error: "Method not allowed" }, 405);
  try {
    const parsed = requestSchema.safeParse(await req.json());
    if (!parsed.success) return reply({ error: "Invalid consent request" }, 400);
    const body = parsed.data;
    const client = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    // Public self-declared intake choices only; never reads or returns contact data.
    // Withdrawal authorizes its caller with an unguessable, hashed capability token.
    if (body.action === "withdraw") {
      const { data, error } = await client.rpc("withdraw_marketing_consent", { p_token_hash: await hash(body.token) });
      if (error) return reply({ error: "Could not withdraw consent" }, 503);
      if (!data) return reply({ error: "Invalid withdrawal link" }, 400);
      return reply({ success: true });
    }
    let contact: string;
    try { contact = normalizeContact(body.mobile, body.email); } catch { return reply({ error: "Invalid contact" }, 400); }
    const token = Array.from(crypto.getRandomValues(new Uint8Array(32)), x => x.toString(16).padStart(2, "0")).join("");
    const { error } = await client.rpc("record_marketing_choice", {
      p_contact: contact, p_status: explicitChoice(body.consent), p_source: body.source,
      p_version: body.version, p_wording: CONSENT_VERSIONS[body.version], p_language: body.language, p_token_hash: await hash(token),
    });
    if (error) return reply({ error: "Could not record consent" }, 503);
    return reply({ success: true, token });
  } catch { return reply({ error: "Invalid consent request" }, 400); }
});
