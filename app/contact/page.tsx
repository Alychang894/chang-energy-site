// app/contact/page.tsx
"use client";

import { useState } from "react";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    if (!email && !phone) {
      setStatus("error");
      setError("Add an email or a phone number — whichever you prefer — so Ben can reach you.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", { method: "POST", body: data });
      if (!res.ok) throw new Error(await res.text());
      setStatus("success");
      form.reset();
    } catch (err: any) {
      setStatus("error");
      setError(err?.message || "Something went wrong.");
    }
  }

  const nextSteps = [
    { t: "Ben reads your bill", d: "Every line — the rate, the end date, and page two — usually within 1 business day." },
    { t: "You see real options", d: "Your usage goes out for competitive bids. You see every option with the numbers in the open." },
    { t: "You decide, we handle it", d: "Pick the rate that fits. We handle the paperwork; your utility keeps delivering, uninterrupted." },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Header band */}
      <section className="band-dark border-b border-white/10">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_260px_at_20%_0px,rgba(249,115,22,0.14),transparent)]"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-14 md:py-16">
          <span className="eyebrow">Free bill review</span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl">
            Send Ben your bill
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            That&apos;s really all it takes. Upload a recent bill — a photo from
            your phone is perfect — add one way to reach you, and Ben will read
            every line himself and tell you straight what you should be paying.
            Free, and no obligation.
          </p>
        </div>
      </section>

      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_360px]">
          <form onSubmit={onSubmit} className="card space-y-6 p-6 shadow-lift md:p-8">
            {/* Bill first — everything else is optional detail */}
            <div className="rounded-xl border-2 border-dashed border-brand-300 bg-brand-50 p-5">
              <label className="block text-base font-bold text-slate-900">
                1. Upload your electric bill
              </label>
              <p className="mt-1 text-sm text-slate-600">
                A photo from your phone works great. PDF is fine too.
              </p>
              <input
                name="bill"
                type="file"
                accept="image/*,.pdf"
                className="input mt-3 w-full file:mr-4 file:rounded-lg file:border-0 file:bg-slate-950 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-slate-800"
              />
              <p className="mt-2 text-xs text-slate-500">
                Up to ~12MB. Your bill is used only for your review — never shared.
              </p>
            </div>

            <div>
              <p className="text-base font-bold text-slate-900">2. How can Ben reach you?</p>
              <p className="mt-1 text-sm text-slate-600">
                Email or phone — whichever you prefer. Just one is plenty.
              </p>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-800">Email</label>
                  <input name="email" type="email" className="input" placeholder="you@company.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-800">Phone</label>
                  <input name="phone" type="tel" className="input" placeholder="(555) 555-5555" />
                </div>
              </div>
            </div>

            <div>
              <p className="text-base font-bold text-slate-900">3. A little about you <span className="font-normal text-slate-500">(optional)</span></p>
              <div className="mt-3 grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-800">Your name</label>
                  <input name="firstName" className="input" placeholder="First name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-800">Last name</label>
                  <input name="lastName" className="input" placeholder="Last name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-800">Business name</label>
                  <input name="company" className="input" placeholder="Business name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-800">Role / Title</label>
                  <input name="title" className="input" placeholder="Owner, manager…" />
                </div>
              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium text-slate-800">Anything Ben should know? (optional)</label>
                <textarea name="message" rows={3} className="textarea" placeholder="Sites, goals, timing…"></textarea>
              </div>
            </div>

            {status === "error" && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
                {error || "There was an issue. Please try again."}
              </div>
            )}
            {status === "success" && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
                Got it — your bill is with Ben. He&apos;ll read it himself and get
                back to you, usually within one business day.
              </div>
            )}

            <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              <button disabled={status === "submitting"} className="btn btn-primary btn-lg">
                {status === "submitting" ? "Sending…" : "Send My Bill to Ben — Free"}
              </button>
              <a href="/resources" className="btn btn-outline">
                View Guides
              </a>
            </div>
            <p className="text-xs text-slate-500">
              Questions first? Email{" "}
              <a href="mailto:ben@changenergygroup.com" className="font-semibold text-brand-600 hover:text-brand-700">
                ben@changenergygroup.com
              </a>{" "}
              — a real person (Ben) answers.
            </p>
          </form>

          {/* Side panel */}
          <aside className="space-y-6">
            <div className="card p-6">
              <h2 className="text-lg font-semibold text-slate-900">What happens next</h2>
              <ol className="mt-4 space-y-4">
                {nextSteps.map((s, i) => (
                  <li key={s.t} className="flex gap-3">
                    <span className="flex h-7 w-7 flex-none items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-slate-900">{s.t}</p>
                      <p className="mt-0.5 text-sm text-slate-600">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="band-dark rounded-2xl p-6">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(300px_160px_at_50%_0px,rgba(249,115,22,0.2),transparent)]"
              />
              <div className="relative">
                <h2 className="text-lg font-semibold text-white">Rather just email it?</h2>
                <p className="mt-1 text-sm text-slate-300">
                  Send your bill straight to Ben&apos;s inbox — he reads every one himself.
                </p>
                <a
                  href="mailto:ben@changenergygroup.com"
                  className="btn btn-primary mt-4 w-full"
                >
                  ben@changenergygroup.com
                </a>
                <a
                  href="mailto:support@changenergygroup.com"
                  className="link-brand mt-3 block text-center text-sm !text-brand-300 hover:!text-brand-200"
                >
                  support@changenergygroup.com
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
