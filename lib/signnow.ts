// lib/signnow.ts
//
// signNow integration seam for the residential signup flow.
//
// STATUS: not active yet. The business's signNow plan does not include API
// access, and no API app/keys exist yet. The planned route is signNow's free
// Dev Mode (sandbox + 250 free live invites) — see BUILD-RESULT.md in the
// residential build folder. Until keys exist, the signup flow ends at a
// filled, ready-to-sign contract PDF (see app/api/residential-signup), and
// nothing in the UI may imply a signature has happened.
//
// To activate online signing:
//   1. Create a signNow API app (Dev Mode first) and set SIGNNOW_API_KEY.
//   2. Upload each state contract (lib/contracts/*.pdf) as a signNow
//      template and set its template id:
//        SIGNNOW_TEMPLATE_PA_FIXED, SIGNNOW_TEMPLATE_NJ_FIXED,
//        SIGNNOW_TEMPLATE_OH_FIXED
//   3. Implement createEmbeddedSigningSession() below:
//        a. POST /user/oauth2/token (basic auth: api key) -> access token
//        b. POST /v2/templates/{template_id}/copy  (create document from template)
//        c. PUT  /v2/documents/{document_id}/prefill  (prefill text fields
//           with the same field map used in lib/contract-fill.ts)
//        d. POST /v2/documents/{document_id}/embedded-invites
//        e. POST /v2/documents/{document_id}/embedded-invites/{invite_id}/link
//           -> returns the embedded signing URL to render in the page.
//   4. Flip the signup page's signing step from the "pending" state to the
//      returned signing URL (the API route already reports
//      `signing: "pending-key-setup"` vs `"ready"`).

export const SIGNNOW_ENABLED = Boolean(process.env.SIGNNOW_API_KEY);

export type ContractTemplateKey = "pa-fixed" | "nj-fixed" | "oh-fixed";

export function signNowTemplateId(key: ContractTemplateKey): string | null {
  const env: Record<ContractTemplateKey, string | undefined> = {
    "pa-fixed": process.env.SIGNNOW_TEMPLATE_PA_FIXED,
    "nj-fixed": process.env.SIGNNOW_TEMPLATE_NJ_FIXED,
    "oh-fixed": process.env.SIGNNOW_TEMPLATE_OH_FIXED,
  };
  return env[key] || null;
}

export interface SigningSessionRequest {
  templateKey: ContractTemplateKey;
  /** signNow field name -> value, same map as the local PDF fill. */
  prefill: Record<string, string>;
  signerEmail: string;
  signerName: string;
}

export async function createEmbeddedSigningSession(
  _req: SigningSessionRequest
): Promise<{ signingUrl: string }> {
  throw new Error(
    "signNow is not configured yet — set SIGNNOW_API_KEY and the template ID env vars to activate online signing."
  );
}
