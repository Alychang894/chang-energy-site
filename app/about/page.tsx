// app/about/page.tsx
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import FadeIn from "../../components/FadeIn";

export const metadata: Metadata = {
  title: "About Ben Chang",
  description:
    "Meet Ben Chang, owner of Chang Energy Group in Warminster, PA. He reads every business energy bill himself — every line, including page two — and tells you straight if you're overpaying.",
  alternates: { canonical: "/about" },
};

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
              Every bill. Every contract. Every line — including page two,
              where the rate, the end date, and the traps live.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Story */}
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
              <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-slate-700">
                <p>
                  I run Chang Energy Group out of Warminster, Pennsylvania —
                  PECO country. We&apos;re an energy-supply brokerage for
                  businesses, and I do the one thing the energy companies
                  count on you never doing: I read the paperwork.
                </p>
                <p>
                  Here&apos;s how most owners meet their energy contract. A
                  salesman shows up, there&apos;s a signature, and then the
                  bill just arrives every month — higher than anyone remembers
                  agreeing to. Nobody calls to explain it. Nobody warns you
                  when the rate doubles. The contract renewed itself while you
                  were busy running your business, and the first time you hear
                  about it is the total at the bottom of page one.
                </p>
                <p>
                  I built Chang Energy Group to be the person on the other
                  side of that. When a business sends me a bill, I read it
                  myself — not a call center, not an assistant. I check the
                  rate against what the market is actually doing, I find the
                  end date, and I tell the owner straight: here&apos;s what
                  you&apos;re paying, here&apos;s what you should be paying,
                  and here&apos;s the paper that proves it. And if I
                  can&apos;t beat what you&apos;ve got, I&apos;ll tell you
                  that too.
                </p>
                <p>
                  That&apos;s not a pitch. It&apos;s just how this has always
                  worked for me. Jose Mendez makes the pizzas at Montgomery
                  Pizza, and he&apos;s trusted me with his energy contract
                  for almost ten years. He didn&apos;t stay because of a
                  sales pitch. He stayed because when his bill shows up, he
                  knows exactly what&apos;s on it — and he knows I&apos;ll
                  pick up the phone and walk him through it.
                </p>
                <p>
                  We&apos;re based in Warminster and PECO is our home market,
                  and we can help businesses in any state where the energy
                  market is open. So send me your bill. One photo is all it
                  takes.
                </p>
              </div>
            </FadeIn>
          </div>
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
              The review is free, there&apos;s no obligation, and there are no
              sales calls — just a straight answer from the guy who read every
              line.
            </p>
            <div className="mt-8">
              <Link href="/#upload" className="btn btn-primary btn-lg">
                Upload Your Bill — Ben Reads It Free
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
