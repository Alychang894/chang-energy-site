// lib/contract-fill.ts
//
// Fills APG&E's own residential contract PDFs (Schedule A + B) with the
// signup form's data. The blank forms live in lib/contracts/ (cleaned,
// decrypted copies of APG&E's fillable PDFs — the originals are
// owner-password encrypted with malformed xrefs that pdf-lib cannot parse;
// these copies were rewritten once with pypdf, all form fields preserved).
//
// FIELD MAP — every target below was verified against the printed form:
// NJ fields are named on the form itself. PA/OH share a form family whose
// residential block uses generic TBD names; those were mapped by field
// geometry against the printed labels (see BUILD-RESULT.md for the full
// mapping table). Nothing here is guessed silently.
//
// PRIVACY: date of birth and SSN last-4 enter this function and the filled
// PDF only. They are never written to Blob, never emailed, never logged
// (see app/api/residential-signup/route.ts).

import { readFile } from "fs/promises";
import path from "path";
import { PDFDocument } from "pdf-lib";
import type { PlanSelection } from "./residential";

export interface SignupDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  /** "YYYY-MM-DD" from the date input */
  dateOfBirth: string;
  ssnLast4: string;
  mailingStreet: string;
  mailingCity: string;
  mailingState: string;
  mailingZip: string;
  serviceStreet: string;
  serviceCity: string;
  serviceState: string;
  serviceZip: string;
  serviceApt: string;
  utilityAccountNumber: string;
  estAnnualKwh: string;
  /** "Standard Switch" | "Renewal" */
  switchType: string;
}

const oneLine = (...parts: string[]) =>
  parts
    .map((p) => p.trim())
    .filter(Boolean)
    .join(", ");

/** "2027-01" -> "01/01/2027" */
function startMonthToDate(startMonth: string): string {
  const [y, m] = startMonth.split("-");
  return `${m}/01/${y}`;
}

function setText(form: any, name: string, value: string) {
  if (!value) return;
  try {
    form.getTextField(name).setText(value);
  } catch {
    // Field absent in this state's form — the map is per-state, so a miss
    // means the form family changed. Surface it in logs, never crash.
    console.error(`contract fill: field ${name} not found`);
  }
}

function setChoice(form: any, name: string, value: string) {
  if (!value) return;
  try {
    form.getDropdown(name).select(value);
  } catch {
    console.error(`contract fill: dropdown ${name} not found or value invalid`);
  }
}

function checkBox(form: any, name: string) {
  try {
    form.getCheckBox(name).check();
  } catch {
    console.error(`contract fill: checkbox ${name} not found`);
  }
}

export async function fillContractPdf(
  plan: PlanSelection,
  d: SignupDetails,
  priceString: string
): Promise<{ bytes: Uint8Array; fileName: string }> {
  const key =
    plan.state === "PA"
      ? "pa-fixed"
      : plan.state === "NJ"
        ? "nj-fixed"
        : "oh-fixed";
  const filePath = path.join(process.cwd(), "lib", "contracts", `${key}.pdf`);
  const bytes = await readFile(filePath);
  const doc = await PDFDocument.load(bytes);
  const form = doc.getForm();

  const fullName = `${d.firstName} ${d.lastName}`.trim();
  const serviceAddress = oneLine(
    d.serviceStreet,
    d.serviceCity,
    `${d.serviceState} ${d.serviceZip}`.trim()
  );
  const mailingAddress = oneLine(
    d.mailingStreet,
    d.mailingCity,
    `${d.mailingState} ${d.mailingZip}`.trim()
  );
  const startDate = startMonthToDate(plan.startMonth);

  // ---- Schedule B, meter row 1 (same field names in all three states) ----
  setText(form, "METER_LDC_ACCOUNT_NUMBER", d.utilityAccountNumber);
  setText(form, "METER_LDC_CODE", plan.ldcCode);
  setText(form, "METER_SERVICE_DESCRIPTION", serviceAddress);
  setText(form, "METER_MAILING_DESCRIPTION", mailingAddress);
  setText(form, "METER_START_DATE", startDate);
  // Dropdown on the form; options are exactly "Standard Switch",
  // "Self-Selected Switch", "Renewal".
  setChoice(form, "METER_START_METHOD", d.switchType);
  setText(form, "METER_ANNUAL_KWH", d.estAnnualKwh);

  // ---- Product block (named fields, all three states) ----
  // PRICE_HISTORY_SALES_PRICE and CONTRACT_TERM also appear on each form's
  // contract-summary page under the same field names, so both fill at once.
  setText(form, "PRICE_HISTORY_SALES_PRICE", priceString);
  setText(form, "CONTRACT_TERM", String(plan.termMonths));

  if (plan.state === "PA" || plan.state === "OH") {
    // PA/OH Schedule A residential block (TBD names mapped by geometry):
    //   TBD21 Customer Name · TBD26 Email · TBD22 Date of Birth
    //   TBD23 SSN (last 4) · TBD24 Phone · TBD25 Mailing Address
    setText(form, "TBD21", fullName);
    setText(form, "TBD26", d.email);
    setText(form, "TBD22", d.dateOfBirth); // form label: (YYYY-MM-DD)
    setText(form, "TBD23", d.ssnLast4);
    setText(form, "TBD24", d.phone);
    setText(form, "TBD25", mailingAddress);
    if (plan.state === "PA") {
      // The price we present excludes PA gross receipts tax (the matrix
      // prices are not tax-inclusive), so the "Exclusive" box is the
      // truthful one. (Check Box7 = Inclusive, Check Box8 = Exclusive.)
      checkBox(form, "Check Box8");
      // PA's form pre-prints Monthly Charge $0.00 — no field to fill.
    } else {
      // OH leaves Monthly Charge blank on the form. The matrix prices carry
      // no monthly charge and PA's identical Schedule A prints $0.00, so the
      // filled value is 0.00. Flagged in BUILD-RESULT.md for confirmation.
      setText(form, "CONTRACT_METER_CHARGE", "0.00");
    }
  } else {
    // NJ Schedule A (fields named on the form).
    setText(form, "CM_FIRST_NAME_AUTHORIZED", d.firstName);
    setText(form, "CM_LAST_NAME_AUTHORIZED", d.lastName);
    setText(form, "CUSTOMER_EMAIL", d.email);
    setText(form, "CUSTOMER_PHONE", d.phone);
    // Form label: Date of Birth (YYYY/MM/DD)
    setText(form, "CUSTOMER_DATE_OF_BIRTH", d.dateOfBirth.replace(/-/g, "/"));
    setText(form, "CUSTOMER_SSN", d.ssnLast4);
    setText(form, "CM_LDC_ACCOUNT_NUMBER", d.utilityAccountNumber);
    setText(form, "CM_LDC", plan.utilityName);
    setText(form, "CONTRACT_START_DATE", startDate);
    // Same $0.00 reasoning as OH — see note above / BUILD-RESULT.md.
    setText(form, "CONTRACT_METER_CHARGE", "0.00");
    // Billing/contact block.
    setText(form, "CM_BILLING_FIRST_NAME", d.firstName);
    setText(form, "CM_BILLING_LAST_NAME", d.lastName);
    setText(form, "CUSTOMER_INVOICE_LOCATON_EMAIL", d.email); // (sic) — APG&E's field name
    setText(form, "CUSTOMER_INVOICE_LOCATION_PHONE", d.phone);
    // NOTE: on the NJ fixed form the CUSTOMER_INVOICE_LOCATION_* address
    // fields render in BOTH the Service Location block and the Billing
    // block (one field, two widgets — APG&E's form design). We fill them
    // with the service address; the mailing address still lands on
    // Schedule B's METER_MAILING_DESCRIPTION above.
    setText(form, "CUSTOMER_INVOICE_LOCATION_ADDRESS1", d.serviceStreet);
    setText(form, "CUSTOMER_INVOICE_LOCATION_CITY", d.serviceCity);
    setText(form, "CUSTOMER_INVOICE_LOCATION_STATE", d.serviceState);
    setText(form, "CUSTOMER_INVOICE_LOCATION_ZIPCODE", d.serviceZip);
    setText(form, "TBD8", d.serviceApt); // "Apt:" beside both address blocks
    // County fields exist on the NJ form; our intake doesn't collect
    // county, so they stay blank.
  }

  // Signature block (printed name / signature / date) is deliberately left
  // blank — it is completed in the signing step (signNow), not pre-filled.

  form.updateFieldAppearances();
  const out = await doc.save();
  const fileName = `apge-contract-${plan.state.toLowerCase()}-${d.lastName
    .toLowerCase()
    .replace(/[^\w]+/g, "-")}.pdf`;
  return { bytes: out, fileName };
}
