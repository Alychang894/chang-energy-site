import Link from "next/link";

// Homepage fork: residential visitors go to the instant self-signup page;
// commercial visitors go to the business bill-review page (/contact).
// No upload form sits under the buttons — each button routes to its own page.
export default function HeroFork() {

  return (
    <div className="mb-5 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur md:p-5">
      <p className="text-center text-xs font-bold uppercase tracking-[0.18em] text-brand-200">
        First — who&apos;s this bill for?
      </p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Link
          href="/residential"
          className="group rounded-xl bg-brand-600 px-4 py-3.5 text-left transition-colors hover:bg-brand-700"
        >
          <span className="block text-lg font-bold text-white">
            Residential <span aria-hidden>→</span>
          </span>
          <span className="mt-0.5 block text-sm leading-snug text-brand-100">
            For your home — see today&apos;s rates and sign up online now.
          </span>
        </Link>
        <Link
          href="/contact"
          className="rounded-xl bg-white px-4 py-3.5 text-left transition-colors hover:bg-slate-100"
        >
          <span className="block text-lg font-bold text-slate-900">
            Commercial <span aria-hidden>→</span>
          </span>
          <span className="mt-0.5 block text-sm leading-snug text-slate-600">
            For your business — free bill review.
          </span>
        </Link>
      </div>
    </div>
  );
}
