// app/about/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FadeIn from "../../components/FadeIn";

export const metadata: Metadata = {
  title: "About Ben Chang",
  description:
    "Ben Chang, owner of Chang Energy Group in Warminster, PA. Your business energy bill gets read line by line — including page two — and you get a straight answer on whether you're overpaying.",
  alternates: { canonical: "/about" },
};

const steps = [
  {
    title: "Send a photo of your bill",
    body: "One photo is all it takes. No forms to decode, no passwords to hand over.",
  },
  {
    title: "It gets read, line by line",
    body: "Your rate, your end date, and the traps on page two — the parts nobody has time to read.",
  },
  {
    title: "It gets checked against the market",
    body: "What you're paying is compared with what suppliers are actually offering right now.",
  },
  {
    title: "You get a straight answer",
    body: "In plain English: what you're paying, what you should be paying — and if yours can't be beaten, you hear that too.",
  },
];

const expectations = [
  {
    title: "A straight answer, even when it's “stay put”",
    body: "If what you're paying can't be beaten, I'll tell you that too — and you'll owe me nothing.",
  },
  {
    title: "No sales calls. Ever.",
    body: "I don't cold-call businesses, and a free review never turns into a pitch.",
  },
  {
    title: "Free means free",
    body: "The review costs you nothing. If we end up doing business, I'm paid by the supplier — never by you.",
  },
  {
    title: "A real person picks up the phone",
    body: "When you call, you get me — not a call center, not an assistant.",
  },
];

const credentials = [
  "In business since 2018",
  "Based in Warminster, PA — PECO country",
  "Serving businesses in every deregulated state",
  "Independent — I work for you, not a supplier",
];

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="band-dark relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_260px_at_80%_0px,rgba(249,115,22,0.14),transparent)]"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-14 md:py-20">
          <FadeIn>
            <span className="eyebrow">About</span>
            <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-white md:text-5xl">
              I&apos;m Ben Chang. I read the paper.
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-300">
              I help business owners understand what they&apos;re actually
              paying for energy. Send me your bill and I&apos;ll read it the
              slow way — every line, page two included — and tell you
              straight whether you&apos;re overpaying.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* The moment it started */}
      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-start gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
            <FadeIn>
              <figure>
                <Image
                  src="/images/ben-chang.jpg"
                  alt="Ben Chang, owner of Chang Energy Group"
                  width={800}
                  height={800}
                  className="w-64 rounded-2xl object-cover shadow-md md:w-80"
                />
                <figcaption className="mt-3 text-sm text-slate-500">
                  Ben Chang — owner, Chang Energy Group
                </figcaption>
              </figure>
            </FadeIn>

            <FadeIn delay={120}>
              <div className="max-w-3xl">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                  The moment it started
                </h2>
                <div className="mt-5 space-y-5 text-lg leading-relaxed text-slate-700">
                  <p>
                    A salesman stood at a business owner&apos;s counter with
                    a contract and a pen. The owner was mid-shift — customers
                    waiting, staff calling his name, a phone that
                    wouldn&apos;t stop — and the pitch was simple: sign here
                    and save money. So he signed. Nobody walked him through
                    page two. Nobody said the rate out loud, or the end
                    date, or what would happen when the contract quietly
                    renewed itself. He found out the way most owners find
                    out: a year later, staring at a bill higher than
                    anything he remembered agreeing to.
                  </p>
                  <p>
                    I started Chang Energy Group in 2018 because I kept
                    watching that scene repeat — good owners, running good
                    businesses, paying rates nobody had ever explained to
                    them. So I built the other side of that counter: the
                    person who reads page two before you sign, and tells
                    you plainly what&apos;s on it. If any of that sounds
                    familiar, it&apos;s not just you. It&apos;s how most
                    energy contracts get signed.
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* What happens when you send a bill */}
      <section className="bg-slate-50 py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              What happens when you send a bill
            </h2>
          </FadeIn>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <FadeIn key={step.title} delay={i * 100}>
                <div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 text-base font-bold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate-700">
                    {step.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={150}>
            <p className="mt-12 max-w-3xl text-lg leading-relaxed text-slate-700">
              That&apos;s not a one-time promise. One pizza-shop owner has
              had me read his energy contract for almost ten years now. He
              doesn&apos;t stay because of a pitch — he stays because when
              his bill shows up, he knows exactly what&apos;s on it, and
              why.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* What you can expect */}
      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
              What you can expect
            </h2>
          </FadeIn>
          <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
            {expectations.map((item, i) => (
              <FadeIn key={item.title} delay={i * 100}>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate-700">
                    {item.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Credentials strip */}
          <FadeIn delay={150}>
            <div className="mt-16 border-y border-slate-200 py-8">
              <ul className="grid gap-6 text-center sm:grid-cols-2 lg:grid-cols-4">
                {credentials.map((item) => (
                  <li
                    key={item}
                    className="text-base font-semibold text-slate-900"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* A little about me */}
      <section className="bg-white pb-14 md:pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <div className="max-w-3xl">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                A little about me
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-700">
                I&apos;m a husband and a dad, and a business owner myself —
                so I know what a surprise bill does to a thin month.
                I&apos;ve had those months. Energy is the one bill nobody
                has time to decode, so I made decoding it my job.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="band-dark relative overflow-hidden py-14 md:py-20">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(800px_340px_at_50%_0px,rgba(249,115,22,0.16),transparent)]"
        />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <FadeIn>
            <h2 className="text-2xl font-bold tracking-tight text-white md:text-3xl">
              Get your free bill review
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-lg text-slate-300">
              One photo of your bill is all it takes. The review is free,
              there&apos;s no obligation, and no sales call follows — just
              a straight answer about what you&apos;re paying, and what you
              should be.
            </p>
            <div className="mt-8">
              <Link href="/#upload" className="btn btn-primary btn-lg">
                Upload Your Bill — Free Review
              </Link>
            </div>
            <p className="mt-10 text-lg text-slate-200">
              — Ben Chang, Owner, Chang Energy Group
            </p>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
