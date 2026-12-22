"use client";
import { useMemo, useRef, useState } from "react";
import {
  RESIDENTIAL_STATES,
  utilitiesForState,
  lookupCustomerPrice,
  displayPrice,
} from "../lib/residential";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function monthLabel(ym: string): string {
  const [y, m] = ym.split("-").map(Number);
  return `${MONTH_NAMES[m - 1]} ${y}`;
}

// Plain-terms lines, each one taken from APG&E's own contract documents
// (Schedule A / Contract Summary / Terms of Service for that state).
const STATE_INFO: Record<
  string,
  { supplier: string; tax: string; rescission: string }
> = {
  PA: {
    supplier:
      "Your supplier is AP Gas & Electric (PA), LLC — APG&E — PA PUC License No. A-2010-2192731.",
    tax: "The price doesn't include Pennsylvania gross receipts tax; your bill shows the rate with that tax rolled in.",
    rescission:
      "Changed your mind? You can cancel free of charge within 3 business days of receiving the contract terms.",
  },
  NJ: {
    supplier:
      "Your supplier is AP Gas & Electric (NJ), LLC — APG&E — NJ BPU License No. ESL-0112.",
    tax: "Your price already includes New Jersey sales and use tax — no surprise add-on.",
    rescission:
      "Changed your mind? You can rescind free of charge within 7 days of your utility's confirmation notice.",
  },
  OH: {
    supplier: "Your supplier is AP Gas & Electric (OH), LLC — APG&E.",
    tax: "Taxes aren't included in the price; they appear as their own line items on your bill, like they do today.",
    rescission:
      "Changed your mind? You can rescind free of charge within 7 days of your utility's confirmation.",
  },
};

type Step = "form" | "submitting" | "done";

interface DoneResult {
  pdfUrl: string;
  contractFileName: string;
  signing: string;
  priceString: string;
}

export default function ResidentialSignup() {
  const states = useMemo(
    () => [...RESIDENTIAL_STATES].sort((a, b) => (a === "PA" ? -1 : b === "PA" ? 1 : a.localeCompare(b))),
    []
  );
  const [state, setState] = useState("PA");
  const utilities = useMemo(() => utilitiesForState(state), [state]);
  const [utilityCode, setUtilityCode] = useState("PECO");
  const utility = utilities.find((u) => u.code === utilityCode) || utilities[0];
  const [profileName, setProfileName] = useState<string>("");
  const profile =
    utility?.profiles.find((p) => p.name === profileName) || utility?.profiles[0];
  const startMonths = useMemo(
    () => (profile ? Object.keys(profile.pricesByStartMonth).sort() : []),
    [profile]
  );
  const [startMonth, setStartMonth] = useState<string>("");
  const effectiveStartMonth =
    startMonth && startMonths.includes(startMonth)
      ? startMonth
      : startMonths.find((m) => m >= "2027-01") || startMonths[0] || "";
  const [termMonths, setTermMonths] = useState(12);
  const price = useMemo(() => {
    if (!utility || !profile || !effectiveStartMonth) return null;
    return lookupCustomerPrice(
      state,
      utility.code,
      profile.name,
      effectiveStartMonth,
      termMonths
    );
  }, [state, utility, profile, effectiveStartMonth, termMonths]);

  const [sameAddress, setSameAddress] = useState(true);
  const [step, setStep] = useState<Step>("form");
  const [error, setError] = useState("");
  const [result, setResult] = useState<DoneResult | null>(null);
  const [billName, setBillName] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function pickState(s: string) {
    setState(s);
    const utils = utilitiesForState(s);
    setUtilityCode(s === "PA" ? "PECO" : utils[0]?.code || "");
    setProfileName("");
    setStartMonth("");
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (!utility || !profile || price === null) {
      setError("Pick a complete plan above first.");
      return;
    }
    const form = e.currentTarget;
    const data = new FormData(form);
    data.set("state", state);
    data.set("utilityCode", utility.code);
    data.set("profileName", profile.name);
    data.set("startMonth", effectiveStartMonth);
    data.set("termMonths", String(termMonths));
    if (sameAddress) {
      data.set("mailingStreet", String(data.get("serviceStreet") || ""));
      data.set("mailingCity", String(data.get("serviceCity") || ""));
      data.set("mailingState", String(data.get("serviceState") || ""));
      data.set("mailingZip", String(data.get("serviceZip") || ""));
    }
    setStep("submitting");
    try {
      const res = await fetch("/api/residential-signup", {
        method: "POST",
        body: data,
      });
      if (!res.ok) throw new Error(await res.text());
      const json = await res.json();
      const bytes = Uint8Array.from(atob(json.pdfBase64), (c) => c.charCodeAt(0));
      const url = URL.createObjectURL(
        new Blob([bytes], { type: "application/pdf" })
      );
      setResult({
        pdfUrl: url,
        contractFileName: json.contractFileName,
        signing: json.signing,
        priceString: json.plan.customerPriceCents,
      });
      setStep("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      setStep("form");
      setError(err?.message || "Something went wrong — give it another try in a moment.");
    }
  }

  if (step === "done" && result) {
    return (
      <div className="rounded-2xl bg-white p-6 text-left shadow-lift md:p-8">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M16.7 5.3a1 1 0 00-1.4-1.4L8 11.17 4.7 7.88a1 1 0 10-1.4 1.42l4 4a1 1 0 001.4 0l8-8z" />
            </svg>
          </span>
          <div>
            <p className="text-xl font-bold text-slate-900">
              Your contract is filled in — give it a read.
            </p>
            <p className="mt-1 text-[15px] leading-relaxed text-slate-600">
              Everything you entered is already on it: your name, your
              account, your {result.priceString}¢/kWh fixed price. This is
              the exact document you sign — no re-typing, no surprises.
            </p>
          </div>
        </div>

        <div className="mt-5 overflow-hidden rounded-xl border border-slate-200">
          <iframe
            title="Your filled-in APG&E contract"
            src={result.pdfUrl}
            className="h-[520px] w-full"
          />
        </div>
        <a
          href={result.pdfUrl}
          download={result.contractFileName}
          className="btn btn-outline mt-4"
        >
          Download a copy (PDF)
        </a>

        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-[15px] leading-relaxed text-amber-900">
          <b>Signing is the last step — and it isn&apos;t switched on yet.</b>{" "}
          Online signing activates as soon as our signNow test keys are
          added; this is exactly where you&apos;ll sign, right on this page.
          For now, your signup has been recorded and your filled-in contract
          is ready — but this test submission is <b>not</b> a completed
          enrollment, and your supply hasn&apos;t changed.
        </div>
      </div>
    );
  }

  const info = STATE_INFO[state];
  const inputCls = "input w-full";

  return (
    <form ref={formRef} onSubmit={onSubmit} className="space-y-8">
      {/* ---------- Step 1: pick a plan ---------- */}
      <div className="rounded-2xl bg-white p-6 text-left shadow-lift md:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-600">
          Step 1 — Pick your plan
        </p>

        <div className="mt-4 flex gap-2" role="tablist" aria-label="Your state">
          {states.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => pickState(s)}
              className={`rounded-full px-5 py-2 text-sm font-bold transition-colors ${
                s === state
                  ? "bg-slate-950 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {s === "PA" ? "Pennsylvania" : s === "NJ" ? "New Jersey" : "Ohio"}
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-800">Your utility</span>
            <select
              className={inputCls}
              value={utility?.code || ""}
              onChange={(e) => {
                setUtilityCode(e.target.value);
                setProfileName("");
                setStartMonth("");
              }}
            >
              {utilities.map((u) => (
                <option key={u.code} value={u.code}>
                  {u.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-800">
              Your rate class <span className="font-normal text-slate-500">(it&apos;s printed on your bill)</span>
            </span>
            <select
              className={inputCls}
              value={profile?.name || ""}
              onChange={(e) => setProfileName(e.target.value)}
            >
              {utility?.profiles.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.name.replace(/\*$/, "")}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-800">Start month</span>
            <select
              className={inputCls}
              value={effectiveStartMonth}
              onChange={(e) => setStartMonth(e.target.value)}
            >
              {startMonths.map((m) => (
                <option key={m} value={m}>
                  {monthLabel(m)}
                </option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-800">Contract length</span>
            <select
              className={inputCls}
              value={termMonths}
              onChange={(e) => setTermMonths(parseInt(e.target.value, 10))}
            >
              {Array.from({ length: 36 }, (_, i) => i + 1).map((t) => (
                <option key={t} value={t}>
                  {t} month{t === 1 ? "" : "s"}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-6 rounded-xl bg-slate-950 px-5 py-4 text-white">
          {price !== null ? (
            <p className="text-lg leading-snug">
              Your fixed supply price:{" "}
              <span className="text-3xl font-bold text-brand-400">
                {displayPrice(price)}¢
              </span>
              <span className="text-slate-300"> /kWh for {termMonths} months, starting {monthLabel(effectiveStartMonth)}</span>
            </p>
          ) : (
            <p className="text-slate-300">That combination isn&apos;t offered — try a different term or start month.</p>
          )}
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            Fixed means fixed: this supply price can&apos;t float up during
            your term. {info.tax}
          </p>
        </div>

        <ul className="mt-5 space-y-2 text-[15px] leading-relaxed text-slate-600">
          <li>{info.supplier}</li>
          <li>{info.rescission}</li>
          <li>
            If you cancel after that window but before your term ends, an
            early termination fee applies — the exact terms are in the
            contract, which you&apos;ll read in full before you sign.
          </li>
          <li>
            Your utility still delivers your power over the same wires and
            handles outages, exactly like today. Only the supply price
            changes.
          </li>
        </ul>
      </div>

      {/* ---------- Step 2: your details ---------- */}
      <div className="rounded-2xl bg-white p-6 text-left shadow-lift md:p-8">
        <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-600">
          Step 2 — Your details, straight onto the contract
        </p>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-600">
          What you type here is what lands on your contract — you&apos;ll
          review the filled-in document before anything is signed.
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-800">First name</span>
            <input name="firstName" required autoComplete="given-name" className={inputCls} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-800">Last name</span>
            <input name="lastName" required autoComplete="family-name" className={inputCls} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-800">Email</span>
            <input name="email" type="email" required autoComplete="email" className={inputCls} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-800">Phone</span>
            <input name="phone" type="tel" required autoComplete="tel" className={inputCls} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-800">Date of birth</span>
            <input name="dateOfBirth" type="date" required className={inputCls} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-800">Social Security — last 4 digits</span>
            <input
              name="ssnLast4"
              inputMode="numeric"
              autoComplete="off"
              maxLength={4}
              pattern="\d{4}"
              required
              placeholder="1234"
              className={inputCls}
            />
          </label>
        </div>
        <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-[13px] leading-relaxed text-slate-500">
          The supplier requires your date of birth and last 4 of your Social
          for its credit check — they go only into your contract document.
          They are never stored on this website and never emailed.
        </p>

        <h3 className="mt-7 text-base font-bold text-slate-900">The home getting the power</h3>
        <div className="mt-3 grid gap-4 md:grid-cols-2">
          <label className="block md:col-span-2">
            <span className="mb-1.5 block text-sm font-semibold text-slate-800">Service address</span>
            <input name="serviceStreet" required autoComplete="street-address" className={inputCls} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-800">Apt / unit (optional)</span>
            <input name="serviceApt" className={inputCls} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-800">City</span>
            <input name="serviceCity" required className={inputCls} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-800">State</span>
            <input name="serviceState" required defaultValue={state} maxLength={2} className={inputCls} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-800">ZIP</span>
            <input name="serviceZip" required inputMode="numeric" className={inputCls} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-800">Utility account number</span>
            <input name="utilityAccountNumber" required autoComplete="off" className={inputCls} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-800">
              Estimated yearly usage, kWh <span className="font-normal text-slate-500">(optional — it&apos;s on your bill)</span>
            </span>
            <input name="estAnnualKwh" inputMode="numeric" className={inputCls} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-800">How should the switch happen?</span>
            <select name="switchType" className={inputCls} defaultValue="Standard Switch">
              <option value="Standard Switch">Standard switch — on my next meter read</option>
              <option value="Self-Selected Switch">Self-selected switch — start in the month I picked</option>
              <option value="Renewal">Renewal — my current contract is ending</option>
            </select>
          </label>
        </div>

        <label className="mt-5 flex cursor-pointer items-center gap-2.5 text-[15px] font-medium text-slate-800">
          <input
            type="checkbox"
            checked={sameAddress}
            onChange={(e) => setSameAddress(e.target.checked)}
            className="h-4 w-4 accent-brand-600"
          />
          My mailing address is the same as the service address
        </label>
        {!sameAddress && (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <label className="block md:col-span-2">
              <span className="mb-1.5 block text-sm font-semibold text-slate-800">Mailing address</span>
              <input name="mailingStreet" required className={inputCls} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-slate-800">City</span>
              <input name="mailingCity" required className={inputCls} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-slate-800">State</span>
              <input name="mailingState" required maxLength={2} className={inputCls} />
            </label>
            <label className="block">
              <span className="mb-1.5 block text-sm font-semibold text-slate-800">ZIP</span>
              <input name="mailingZip" required inputMode="numeric" className={inputCls} />
            </label>
          </div>
        )}

        <h3 className="mt-7 text-base font-bold text-slate-900">Your latest electric bill</h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">
          This upload is a step <em>inside</em> your signup — not a
          &ldquo;send it and wait&rdquo; form. Your bill confirms your
          account number and how much power your home uses, so your contract
          comes out right. You&apos;ll see the filled-in contract on the very
          next screen.
        </p>
        <label
          htmlFor="resi-bill"
          className="mt-3 block cursor-pointer rounded-xl border-2 border-dashed border-brand-300 bg-brand-50 px-5 py-5 text-center transition-colors hover:border-brand-500 hover:bg-brand-100"
        >
          <span className="block text-base font-bold text-slate-900">
            {billName || "Upload your latest electric bill"}
          </span>
          <span className="mt-1 block text-sm text-slate-600">
            {billName ? "Tap to swap it for a different one." : "A photo from your phone works. PDF is fine too."}
          </span>
        </label>
        <input
          id="resi-bill"
          name="bill"
          type="file"
          accept="image/*,.pdf"
          required
          className="sr-only"
          onChange={(e) => setBillName(e.target.files?.[0]?.name || "")}
        />

        {error && (
          <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={step === "submitting" || price === null}
          className="btn btn-primary btn-lg mt-6 w-full"
        >
          {step === "submitting"
            ? "Filling in your contract…"
            : "Continue — Fill In My Contract"}
        </button>
        <p className="mt-3 text-center text-[13px] leading-relaxed text-slate-500">
          Step 3 is review and sign — nothing is final until you&apos;ve read
          your contract and signed it.
        </p>
      </div>
    </form>
  );
}
