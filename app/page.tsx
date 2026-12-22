// app/page.tsx
import type { Metadata } from "next";
import Offering from "../components/Offering";
import FadeIn from "../components/FadeIn";
import QuickUpload from "../components/QuickUpload";
import HeroFork from "../components/HeroFork";
import { SOCIALS } from "../lib/socials";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Free Business Energy Bill Review — Ben Chang",
  description:
    "Bill doubled? Rate tripled? Nobody warned you. Your business energy bill gets read for free — every line, including page two. Upload your bill in 30 seconds.",
  alternates: { canonical: "/" },
};

function HeroHome() {
  return (
    <section id="upload" className="relative overflow-hidden">
      <Image
        src="/images/hero-storefront.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/70 to-slate-950/90" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr]">
        <FadeIn>
          <div className="text-white">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-200 ring-1 ring-white/15 backdrop-blur">
              Chang Energy Group
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl">
              Your bill doubled.
              <br />
              Your rate tripled.
              <br />
              <span className="text-brand-400">Nobody warned you.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-200 md:text-xl">
              Page two of your bill is where your rate, your end date, and the
              traps live — the fine print nobody has time to read. Send yours
              over and it gets read line by line — with a straight answer on
              what you should be paying. Free, and no sales pitch.
            </p>
            <ul className="mt-7 space-y-2.5 text-[15px] text-slate-200">
              {[
                "Takes about 30 seconds — a phone photo works",
                "Read by a real person — never a call center",
                "Free, no obligation, no pushy follow-up calls",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <svg
                    className="mt-0.5 flex-none text-brand-400"
                    width="18"
                    height="18"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M16.7 5.3a1 1 0 00-1.4-1.4L8 11.17 4.7 7.88a1 1 0 10-1.4 1.42l4 4a1 1 0 001.4 0l8-8z" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </FadeIn>

        <FadeIn delay={150}>
          <HeroFork />
          <div id="commercial-upload" className="scroll-mt-24">
            <QuickUpload />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    { t: "Every line, actually read", d: "Your rate, your end date, and page two — where the traps live." },
    { t: "No hidden markups", d: "You see exactly what the supplier charges. Every number, in the open." },
    { t: "Same utility, same wires", d: "Your power never blinks. Only the rate you pay changes." },
    { t: "Free, and straight with you", d: "If what you're paying can't be beaten, you'll hear that too." },
  ];
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 py-10 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((x, i) => (
          <FadeIn key={x.t} delay={i * 80}>
            <div className="flex items-start gap-3">
              <span className="inline-flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-brand-100 text-brand-700">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path d="M16.7 5.3a1 1 0 00-1.4-1.4L8 11.17 4.7 7.88a1 1 0 10-1.4 1.42l4 4a1 1 0 001.4 0l8-8z" />
                </svg>
              </span>
              <div>
                <p className="font-semibold text-slate-900">{x.t}</p>
                <p className="mt-0.5 text-sm text-slate-600">{x.d}</p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

const stories = [
  {
    hook: "He said no at 6 cents. Now he pays double.",
    body: "An owner passed on a 6-cent rate because it didn't feel urgent. The market didn't wait — his next rate came in at 12.66 cents. The bill never asked his permission.",
  },
  {
    hook: "Later has a price tag.",
    body: "\"Not now. After the holidays. When things slow down.\" Meanwhile the contract renewed itself, at the new rate, while he was busy running his shop.",
  },
  {
    hook: "Your bill is two bills. You read the wrong one.",
    body: "Page one is just the total. Page two is where the rate, the end date, and the rollover traps are printed — the page nobody reads until it's too late.",
  },
  {
    hook: "AI moved in. You pay.",
    body: "The grid auctions off backup power every year. Three years ago it went for $29. Then the data centers showed up — $270, then $329 — and the cost got spread into every business's supply rate. Fair, or theft?",
  },
  {
    hook: "Ten years. Same broker.",
    body: "Jose has made pizzas for a long time. For ten years, one person has read his energy contract before he signs anything — so Jose always knows what's on his bill, and why. That's what a broker is supposed to be.",
  },
  {
    hook: "The power company never calls.",
    body: "Nobody phones you to say your rate doubled. Nobody explains it, either. It just shows up on the bill, and you're expected to pay it. That's the whole game.",
  },
];

function Stories() {
  return (
    <section className="bg-brand-50">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <span className="eyebrow justify-center">Real stories, real bills</span>
            <h2 className="h2 mt-4">Stories that might sound familiar</h2>
            <p className="p mx-auto mt-4 max-w-2xl text-lg">
              These are the situations that land on owners&apos; desks every
              week — the renewal nobody noticed, the rate nobody explained,
              the page nobody read. They&apos;re broken down on video,
              contract by contract. If one of them sounds like your shop,
              that&apos;s not a coincidence.
            </p>
          </FadeIn>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((s, i) => (
            <FadeIn key={s.hook} delay={i * 70}>
              <div className="card flex h-full flex-col p-7">
                <p className="text-lg font-bold leading-snug tracking-tight text-slate-900">
                  {s.hook}
                </p>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-slate-600">
                  {s.body}
                </p>
                <a
                  href="#upload"
                  className="mt-5 text-sm font-semibold text-brand-600 hover:text-brand-700"
                >
                  Get your bill read →
                </a>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  {
    n: "1",
    title: "Snap your bill",
    body: "One photo of a recent electric bill. That's the whole application — no forms, no account numbers, no homework. Thirty seconds, tops.",
  },
  {
    n: "2",
    title: "Every line gets read",
    body: "Your rate, your end date, the page-two traps — plus a line-by-line check for billing errors and demand-charge waste, and real supplier bids on your usage.",
  },
  {
    n: "3",
    title: "You see the number",
    body: "What you're paying next to what you should be paying, in plain English. Like it, we handle the switch. Don't, you keep the reading for free.",
  },
];

function HowItWorks() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <span className="eyebrow justify-center">How it works</span>
            <h2 className="h2 mt-4">Thirty seconds now. Answers within a day.</h2>
            <p className="p mx-auto mt-4 max-w-2xl text-lg">
              No cold calls, no 40-page contracts to decode. Just a clear look
              at what you&apos;re paying and what you could be paying.
            </p>
          </FadeIn>
        </div>

        <div className="relative mt-12 grid gap-6 md:grid-cols-3">
          <div aria-hidden className="absolute left-[16%] right-[16%] top-8 hidden h-px bg-slate-300 md:block" />
          {steps.map((s, i) => (
            <FadeIn key={s.n} delay={i * 120}>
              <div className="card relative h-full p-7 text-center">
                <span className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-950 text-2xl font-bold text-white shadow-md">
                  {s.n}
                  <span className="absolute -right-1 -top-1 h-4 w-4 rounded-full bg-brand-500 ring-4 ring-white" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{s.body}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function MeetBen() {
  const stands = [
    "The contract is written to beat you — unless somebody actually reads it.",
    "Owners over utilities. Every time.",
    "Every number in the open. No hidden markups, ever.",
    "If your rate can't be beaten, you'll hear it straight.",
  ];
  return (
    <section className="band-dark">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_340px_at_20%_0px,rgba(249,115,22,0.16),transparent)]"
      />
      <div className="relative mx-auto grid max-w-7xl items-start gap-10 px-6 py-20 md:py-24 lg:grid-cols-2">
        <FadeIn>
          <span className="eyebrow">Meet your broker</span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
            The person who&apos;ll read your bill
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            Ben Chang runs Chang Energy Group — and he&apos;s a business
            owner himself, so he knows what a surprise bill does to a thin
            month. His whole job is reading the contract you don&apos;t have
            time to read: the rate, the end date, the fine print. Then
            telling you, in plain English, what&apos;s actually in it.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">
            That&apos;s the deal owners stick with. Jose Mendez has trusted
            one broker with the energy contract at Montgomery Pizza for
            almost ten years — not because of a sales pitch, but because
            when his bill shows up, he knows exactly what&apos;s on it, and
            why.
          </p>
          <figure className="mt-8">
            <Image
              src="/images/ben-chang.jpg"
              alt="Ben Chang, owner of Chang Energy Group"
              width={800}
              height={800}
              className="w-52 rounded-2xl object-cover ring-1 ring-white/15 md:w-60"
            />
            <figcaption className="mt-3 text-sm text-slate-400">
              Ben Chang — owner, Chang Energy Group.
            </figcaption>
          </figure>
          <div className="mt-8 flex flex-wrap gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light !px-5 !py-2.5 !text-sm"
              >
                {s.label}
              </a>
            ))}
          </div>
          <p className="mt-4 text-sm text-slate-400">
            Watch real bills and real contracts get broken down — new
            stories every week.
          </p>
        </FadeIn>

        <FadeIn delay={120}>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-7">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-brand-300">
              What you can count on
            </h3>
            <ul className="mt-5 space-y-4">
              {stands.map((t) => (
                <li key={t} className="flex items-start gap-3 text-[17px] font-medium leading-relaxed text-white">
                  <svg
                    className="mt-1 flex-none text-brand-400"
                    width="18"
                    height="18"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M16.7 5.3a1 1 0 00-1.4-1.4L8 11.17 4.7 7.88a1 1 0 10-1.4 1.42l4 4a1 1 0 001.4 0l8-8z" />
                  </svg>
                  {t}
                </li>
              ))}
            </ul>
            <a href="#upload" className="btn btn-primary btn-lg mt-8 w-full">
              Upload Your Bill — Free Review
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

const industries = [
  { name: "Restaurants & Chains", d: "Kitchens running full tilt on thin margins." },
  { name: "Laundromats & Auto Shops", d: "The little guys hit hardest when rates spike." },
  { name: "Offices & Retail", d: "One clean picture across every location." },
  { name: "Manufacturing", d: "Power costs that move with your shifts." },
  { name: "Cold Storage", d: "Round-the-clock cooling without the scary bills.", href: "/industries/cold-storage" },
  { name: "Healthcare", d: "Reliable power with costs under control." },
];

function IndustriesStrip() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <FadeIn>
            <span className="eyebrow">Industries</span>
            <h2 className="h2 mt-4 max-w-xl">Built for businesses that feel every penny of their electric bill</h2>
          </FadeIn>
          <FadeIn delay={100}>
            <Link href="/industries" className="btn btn-outline">
              All industries
              <span aria-hidden>→</span>
            </Link>
          </FadeIn>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <FadeIn key={ind.name} delay={i * 70}>
              <Link
                href={ind.href ?? "/industries"}
                className="card card-hover group flex h-full items-start gap-4 p-6"
              >
                <span className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-slate-950 text-brand-400 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>
                  <span className="block font-semibold text-slate-900">{ind.name}</span>
                  <span className="mt-1 block text-sm text-slate-600">{ind.d}</span>
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqs = [
  {
    q: "Will my power be interrupted if I switch suppliers?",
    a: "Nope — not for a second. Your local utility still delivers electricity over the same wires and handles any outages. The only thing that changes is the company supplying the energy, and the rate you pay for it.",
  },
  {
    q: "What do you need from me to get started?",
    a: "Just one thing: a recent electricity bill. That's it — it shows your usage, your current rate, and any demand charges, which is everything we need to shop better bids and check for errors.",
  },
  {
    q: "I'm already under contract. Can you still help?",
    a: "Yes. Send the bill and your contract if you have it. We'll review the terms, flag the end date, and time a switch so you avoid rollover into an expensive default rate.",
  },
  {
    q: "Which areas do you serve?",
    a: "We're set up across Pennsylvania, Ohio, Texas, and New England — including the big deregulated markets (PJM and ERCOT). If your business is in one of those states, we can almost certainly help.",
  },
  {
    q: "What does the bill review cost?",
    a: "Nothing. The review is free and there's no obligation. If we can't beat what you're paying, we'll tell you straight.",
  },
];

function Faq() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-4xl px-6 py-20 md:py-24">
        <div className="text-center">
          <FadeIn>
            <span className="eyebrow justify-center">FAQ</span>
            <h2 className="h2 mt-4">Questions we hear all the time</h2>
          </FadeIn>
        </div>
        <div className="mt-10 space-y-4">
          {faqs.map((f, i) => (
            <FadeIn key={f.q} delay={i * 60}>
              <details className="card group p-6 open:shadow-lift">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-transform group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M8 3v10M3 8h10" strokeLinecap="round" />
                    </svg>
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
              </details>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="band-dark">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_340px_at_50%_0px,rgba(249,115,22,0.18),transparent)]"
      />
      <div className="relative mx-auto max-w-4xl px-6 py-20 text-center md:py-24">
        <FadeIn>
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl">
            Thirty seconds. One photo of your bill.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
            That&apos;s all it takes to find out what you should be paying —
            and you&apos;ll hear it straight, usually within one business
            day.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#upload" className="btn btn-primary btn-lg">
              Upload My Bill
            </a>
            <a href="mailto:ben@changenergygroup.com" className="btn btn-lg btn-outline-light">
              Email It Instead
            </a>
          </div>
          <p className="mt-6 text-sm text-slate-400">
            Free review · No obligation · No sales calls
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroHome />
      <TrustBar />
      <Stories />
      <HowItWorks />
      <MeetBen />
      <Offering />
      <IndustriesStrip />
      <Faq />
      <FinalCta />
    </>
  );
}
