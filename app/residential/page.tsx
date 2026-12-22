// app/residential/page.tsx
import type { Metadata } from "next";
import FadeIn from "../../components/FadeIn";
import ResidentialSignup from "../../components/ResidentialSignup";
import { RATES_AS_OF } from "../../lib/residential";

export const metadata: Metadata = {
  title: "Residential Electric Rates — See Today's Price & Sign Up Online",
  description:
    "Fixed residential electric supply rates for PA, NJ, and OH homes. See today's price for your utility, fill in one short form, and review your contract on the spot.",
  // Not launched yet — keep this page out of search results until go-live.
  robots: { index: false, follow: false },
};

function formatAsOf(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];
  return `${months[m - 1]} ${d}, ${y}`;
}

export default function ResidentialPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-slate-950">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_340px_at_20%_0px,rgba(249,115,22,0.16),transparent)]"
        />
        <div className="relative mx-auto max-w-4xl px-6 py-16 text-center md:py-20">
          <FadeIn>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-200 ring-1 ring-white/15">
              For your home · Pennsylvania · New Jersey · Ohio
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white md:text-5xl">
              Your home&apos;s rate, locked in.
              <br />
              <span className="text-brand-400">Sign up online, right now.</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
              No phone tag and no waiting for a callback. See today&apos;s
              fixed supply price for your utility, pick how long you want it
              locked, fill in one short form — and read your actual contract,
              filled in with your numbers, before you sign anything.
            </p>
            <p className="mt-4 text-sm font-medium text-slate-400">
              Rates as of {formatAsOf(RATES_AS_OF)} — new rates post every
              morning.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-brand-50">
        <div className="mx-auto max-w-4xl px-6 py-12 md:py-16">
          <FadeIn>
            <ResidentialSignup />
          </FadeIn>
          <p className="mt-8 text-center text-sm leading-relaxed text-slate-500">
            Brought to you by Chang Energy Group. Your electric supply comes
            from AP Gas &amp; Electric (APG&amp;E); your local utility keeps
            delivering it, same as today. Questions before you start? The
            contact options are in the footer below.
          </p>
        </div>
      </section>
    </>
  );
}
