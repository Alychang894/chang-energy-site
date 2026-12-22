// app/api/residential-signup/route.ts
//
// Residential self-signup: validates the form, prices the plan server-side
// from the APG&E matrix data (never trusts a price sent by the browser),
// fills the customer's APG&E contract PDF, sends the lead alert, and
// returns the filled contract for on-screen review.
//
// PRIVACY RULES (enforced here, not just promised):
// - Date of birth and SSN last-4 are used ONLY to fill the contract PDF in
//   this request. They are excluded from the Resend email, excluded from
//   the Blob backup record, and never logged.
// - The filled contract (which contains them) is returned only to the
//   customer's own browser response. It is never emailed or stored.
//
// Signing: signNow keys are not configured yet (see lib/signnow.ts), so the
// response reports signing: "pending-key-setup" and the UI shows the
// contract as ready-to-sign. A submission here is a recorded signup lead,
// NOT a completed enrollment, and the UI says so.

import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import {
  findUtility,
  lookupCustomerPrice,
  contractPriceString,
  type PlanSelection,
} from "../../../lib/residential";
import { fillContractPdf, type SignupDetails } from "../../../lib/contract-fill";
import { SIGNNOW_ENABLED } from "../../../lib/signnow";

const LEAD_EMAIL = "support@changenergygroup.com";
const FROM_EMAIL = "Chang Energy Website <noreply@changenergygroup.com>";
const BUSINESS_PHONE = "+1-267-340-8300";

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function bad(message: string) {
  return new NextResponse(message, { status: 400 });
}

export async function POST(req: Request) {
  try {
    const form = await req.formData();
    const get = (k: string) => String(form.get(k) || "").trim();

    // ---- Plan selection (price re-derived server-side below) ----
    const state = get("state").toUpperCase();
    const utilityCode = get("utilityCode").toUpperCase();
    const profileName = get("profileName");
    const startMonth = get("startMonth");
    const termMonths = parseInt(get("termMonths"), 10);

    if (!["PA", "NJ", "OH"].includes(state)) return bad("Pick your state first.");
    const utility = findUtility(state, utilityCode);
    if (!utility) return bad("That utility isn't on our list for your state.");
    if (!profileName || !startMonth || !termMonths)
      return bad("Pick a complete plan — utility, rate class, start month, and term.");
    const customerPrice = lookupCustomerPrice(
      state,
      utilityCode,
      profileName,
      startMonth,
      termMonths
    );
    if (customerPrice === null)
      return bad("That plan isn't available — try another term or start month.");

    const plan: PlanSelection = {
      state,
      utilityCode,
      utilityName: utility.name,
      ldcCode: utility.ldcCode,
      profileName,
      product: "Fixed Price",
      startMonth,
      termMonths,
      customerPriceCents: customerPrice,
    };

    // ---- Customer details ----
    const d: SignupDetails = {
      firstName: get("firstName"),
      lastName: get("lastName"),
      email: get("email"),
      phone: get("phone"),
      dateOfBirth: get("dateOfBirth"),
      ssnLast4: get("ssnLast4"),
      mailingStreet: get("mailingStreet"),
      mailingCity: get("mailingCity"),
      mailingState: get("mailingState").toUpperCase(),
      mailingZip: get("mailingZip"),
      serviceStreet: get("serviceStreet"),
      serviceCity: get("serviceCity"),
      serviceState: get("serviceState").toUpperCase(),
      serviceZip: get("serviceZip"),
      serviceApt: get("serviceApt"),
      utilityAccountNumber: get("utilityAccountNumber"),
      estAnnualKwh: get("estAnnualKwh"),
      switchType: get("switchType") || "Standard Switch",
    };

    if (!d.firstName || !d.lastName) return bad("Add your full name.");
    if (!d.email || !d.email.includes("@"))
      return bad("Add the email your confirmation should go to.");
    if (!d.phone) return bad("Add a phone number.");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d.dateOfBirth))
      return bad("Add your date of birth — the supplier requires it on the contract.");
    if (!/^\d{4}$/.test(d.ssnLast4))
      return bad("Add the last 4 digits of your Social Security number — the supplier requires it on the contract.");
    if (!d.mailingStreet || !d.mailingCity || !d.mailingState || !d.mailingZip)
      return bad("Add your mailing address.");
    if (!d.serviceStreet || !d.serviceCity || !d.serviceState || !d.serviceZip)
      return bad("Add the service address — the home getting the power.");
    if (!d.utilityAccountNumber)
      return bad("Add your utility account number — it's on your bill.");
    if (!["Standard Switch", "Self-Selected Switch", "Renewal"].includes(d.switchType))
      return bad("Pick how the switch should happen.");

    // ---- Bill upload (part of the signup, per APG&E's packet rules) ----
    let billName: string | null = null;
    let billBase64: string | null = null;
    let billContentType = "application/octet-stream";
    const file = form.get("bill");
    if (file && typeof file !== "string" && file.size > 0) {
      if (file.size > 12 * 1024 * 1024)
        return bad("Bill file is too large (max ~12MB).");
      billName = (file.name || "bill").replace(/[^\w.\-]+/g, "_");
      billContentType = file.type || billContentType;
      billBase64 = Buffer.from(await file.arrayBuffer()).toString("base64");
    }
    if (!billBase64)
      return bad(
        "Add a photo or PDF of your latest electric bill — it's part of the signup and confirms your account."
      );

    const priceString = contractPriceString(customerPrice);
    const now = new Date();
    const stamp = now.toISOString().replace(/[:.]/g, "-");
    const slug =
      `${d.lastName}-${state}`.toLowerCase().replace(/[^\w]+/g, "-") || "residential";

    // ---- Blob backup (REDACTED record: no DOB, no SSN last-4) ----
    const record = {
      submittedAt: now.toISOString(),
      source: "website/residential-signup",
      firstName: d.firstName,
      lastName: d.lastName,
      email: d.email,
      phone: d.phone,
      mailingAddress: `${d.mailingStreet}, ${d.mailingCity}, ${d.mailingState} ${d.mailingZip}`,
      serviceAddress: `${d.serviceStreet}, ${d.serviceCity}, ${d.serviceState} ${d.serviceZip}`,
      utilityAccountNumber: d.utilityAccountNumber,
      estAnnualKwh: d.estAnnualKwh || null,
      switchType: d.switchType,
      plan: {
        state,
        utility: utility.name,
        utilityCode,
        profileName,
        product: plan.product,
        startMonth,
        termMonths,
        customerPriceCentsPerKwh: priceString,
      },
      billFileName: billName,
    };
    let stored = false;
    try {
      await put(
        `residential-leads/${stamp}_${slug}.json`,
        JSON.stringify(record, null, 2),
        { contentType: "application/json", access: "private", addRandomSuffix: false }
      );
      if (billBase64 && billName) {
        await put(`bills/${stamp}_${billName}`, Buffer.from(billBase64, "base64"), {
          contentType: billContentType,
          access: "private",
          addRandomSuffix: true,
        });
      }
      stored = true;
    } catch (e) {
      console.error("residential lead blob backup failed:", e);
    }

    // ---- Lead alert email (NO DOB / SSN last-4, NO filled contract) ----
    let emailed = false;
    const apiKey = process.env.RESEND_API_KEY;
    if (apiKey) {
      try {
        const rows: Array<[string, string]> = [
          ["Name", `${d.firstName} ${d.lastName}`],
          ["Email", d.email],
          ["Phone", d.phone],
          ["Plan", `${utility.name} — ${profileName}`],
          ["Price", `${priceString}¢/kWh fixed, ${termMonths} months, starts ${startMonth}`],
          ["Utility account #", d.utilityAccountNumber],
          ["Service address", record.serviceAddress],
          ["Mailing address", record.mailingAddress],
          ["Est. annual kWh", d.estAnnualKwh || "—"],
          ["Switch type", d.switchType],
          ["Bill attached", billName || "No"],
        ];
        const html = `
          <h2>New residential signup — ${esc(d.firstName)} ${esc(d.lastName)} (${esc(state)})</h2>
          <table cellpadding="6" cellspacing="0" border="0">
            ${rows
              .map(
                ([k, v]) =>
                  `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`
              )
              .join("")}
          </table>
          <p style="color:#666;font-size:12px">Submitted ${esc(now.toISOString())} via changenergygroup.com/residential. The filled APG&amp;E contract was shown to the customer for review; online signing activates when signNow keys are added.</p>
        `;
        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: FROM_EMAIL,
            to: [LEAD_EMAIL],
            reply_to: d.email,
            subject:
              `Residential signup: ${d.lastName} — ${utility.name} ${termMonths}mo @ ${priceString}¢`.slice(0, 120),
            html,
            ...(billBase64 && billName
              ? { attachments: [{ filename: billName, content: billBase64 }] }
              : {}),
          }),
        });
        if (res.ok) emailed = true;
        else console.error("resend failed:", await res.text());
      } catch (e) {
        console.error("resend error:", e);
      }
    } else {
      console.warn("RESEND_API_KEY not set — lead email alert skipped");
    }

    if (!emailed && !stored) {
      return new NextResponse(
        `We couldn't save your signup. Please call ${BUSINESS_PHONE}.`,
        { status: 500 }
      );
    }

    // ---- Fill the contract (in-memory only; returned to this customer) ----
    const { bytes, fileName } = await fillContractPdf(plan, d, priceString);
    const pdfBase64 = Buffer.from(bytes).toString("base64");

    return NextResponse.json({
      ok: true,
      signing: SIGNNOW_ENABLED ? "ready" : "pending-key-setup",
      pdfBase64,
      contractFileName: fileName,
      plan: { ...plan, customerPriceCents: priceString },
    });
  } catch (err: any) {
    return new NextResponse(err?.message || "Error", { status: 400 });
  }
}
