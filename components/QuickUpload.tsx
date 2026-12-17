"use client";
import { useRef, useState } from "react";

export default function QuickUpload() {
  const [fileName, setFileName] = useState<string>("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string>("");
  const formRef = useRef<HTMLFormElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const file = fileRef.current?.files?.[0];
    if (!file) {
      setStatus("error");
      setError("Add your bill first — a photo of it is fine.");
      return;
    }
    const contact = String(data.get("contact") || "").trim();
    if (!contact) {
      setStatus("error");
      setError("Add a cell number or email so your answer can reach you.");
      return;
    }

    // Map the single contact field onto the API's email/phone fields.
    const name = String(data.get("name") || "").trim();
    const out = new FormData();
    out.set("bill", file);
    out.set("firstName", name);
    out.set("source", "homepage-quick-upload");
    if (contact.includes("@")) out.set("email", contact);
    else out.set("phone", contact);

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", { method: "POST", body: out });
      if (!res.ok) throw new Error(await res.text());
      setStatus("success");
      form.reset();
      setFileName("");
    } catch (err: any) {
      setStatus("error");
      setError(err?.message || "Something went wrong — give it another try in a moment.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl bg-white p-6 text-left shadow-lift md:p-7">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-10 w-10 flex-none items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
              <path d="M16.7 5.3a1 1 0 00-1.4-1.4L8 11.17 4.7 7.88a1 1 0 10-1.4 1.42l4 4a1 1 0 001.4 0l8-8z" />
            </svg>
          </span>
          <div>
            <p className="text-lg font-bold text-slate-900">Got it — your bill is in.</p>
            <p className="mt-1 text-[15px] leading-relaxed text-slate-600">
              Every line gets read — your rate, your end date, and page two,
              where the traps live. Expect a straight answer on what you should
              be paying, usually within one business day.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-3 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              Send another bill →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      className="rounded-2xl bg-white p-6 text-left shadow-lift md:p-7"
    >
      <label
        htmlFor="quick-bill"
        className="block cursor-pointer rounded-xl border-2 border-dashed border-brand-300 bg-brand-50 px-5 py-6 text-center transition-colors hover:border-brand-500 hover:bg-brand-100"
      >
        <svg
          className="mx-auto text-brand-600"
          width="34"
          height="34"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          aria-hidden="true"
        >
          <path
            d="M12 16V4m0 0 4 4m-4-4L8 8M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="mt-2 block text-lg font-bold text-slate-900">
          {fileName ? fileName : "Upload your electric bill"}
        </span>
        <span className="mt-1 block text-sm text-slate-600">
          {fileName
            ? "Tap to swap it for a different one."
            : "Tap here — a photo from your phone works. PDF is fine too."}
        </span>
      </label>
      <input
        ref={fileRef}
        id="quick-bill"
        name="bill"
        type="file"
        accept="image/*,.pdf"
        className="sr-only"
        onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
      />

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <input
          name="contact"
          type="text"
          inputMode="email"
          autoComplete="email"
          placeholder="Cell number or email"
          aria-label="Cell number or email"
          className="input"
        />
        <input
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your name (optional)"
          aria-label="Your name (optional)"
          className="input"
        />
      </div>

      {status === "error" && (
        <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn btn-primary btn-lg mt-4 w-full"
      >
        {status === "submitting" ? "Sending…" : "Send My Bill — Free"}
      </button>

      <p className="mt-3 text-center text-[13px] leading-relaxed text-slate-500">
        Free · No obligation · No sales calls · Your bill stays private —
        a real person reads it, never a call center.
      </p>
    </form>
  );
}
