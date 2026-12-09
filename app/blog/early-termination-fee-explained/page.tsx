// app/blog/early-termination-fee-explained/page.tsx
import type { Metadata } from "next";
import Prose from "@/components/blog/Prose";
import HeroBanner from "@/components/blog/HeroBanner";
import Callout from "@/components/blog/Callout";

export const metadata: Metadata = {
  title: "Early Termination Fees Explained: What Leaving a Contract Early Really Costs",
  description:
    "Thinking about switching suppliers before your contract ends? How early termination fees work, where to find yours, and the math to run before you decide in December.",
  alternates: {
    canonical: "/blog/early-termination-fee-explained",
  },
};

export default function Page() {
  return (
    <>
      <HeroBanner
        title="Early Termination Fees Explained: What Leaving a Contract Early Really Costs"
        kicker="Energy Insights"
        date="Dec 9, 2026"
        readTime="5 min read"
      />

      <section className="py-16">
        <div className="container mx-auto max-w-3xl">
          <Prose>
            <p>
              December is when a lot of owners take a hard look at their
              energy contract. Winter bills are coming, a new offer looks
              better than the rate you have, and switching sounds simple —
              until someone mentions the early termination fee.
            </p>
            <p>
              That fee is not a trick, but it is often a surprise. Here is
              what it is, where to find yours, and how to decide whether
              leaving early actually saves you money or just feels like it
              does.
            </p>

            <h2>What an early termination fee is</h2>
            <p>
              When you sign a fixed-rate supply contract, your supplier
              plans around the energy they expect you to use for the full
              term. If you leave before the end date, many contracts let
              the supplier charge a fee to cover the difference between
              what they planned for and what the market looks like now.
            </p>
            <p>
              Contracts handle this in different ways. Some set a flat
              fee. Some use a formula tied to your remaining usage and the
              difference between your contract rate and the current market
              rate. Some have no fee at all, or waive it in certain
              situations, like a business closing or moving. The only
              version that matters is the one written in your agreement.
            </p>

            <h2>Where to find yours</h2>
            <p>
              Look in your supply agreement for a section labeled
              termination, early termination, or cancellation. Check three
              things: whether a fee applies at all, how it is calculated,
              and whether there is a window near the end of the term when
              you can give notice and leave without one.
            </p>
            <p>
              That notice window matters more than most owners expect. In
              many contracts the clean exit is not the end date itself —
              it is the deadline weeks or months before it, when you tell
              the supplier in writing that you are not renewing. Miss that
              window and you may roll into a renewal term even though you
              meant to shop around.
            </p>

            <h2>The math to run before you switch</h2>
            <p>
              A lower new rate does not automatically mean a lower total
              cost. Before you decide, put two numbers side by side: what
              you would pay if you stayed at your current rate through the
              end of the term, and what you would pay if you switched —
              including any termination fee spread across the remaining
              months.
            </p>
            <p>
              If the fee wipes out the savings, waiting is usually the
              smarter move. Set a calendar reminder for your notice
              deadline instead, and shop when you can leave cleanly. If
              the savings still come out well ahead even after the fee —
              for example, when you have a long stretch left on a rate
              that is far above what is available now — leaving early can
              make sense. Either way, run the full math first, not just
              the headline rate.
            </p>

            <h2>Questions to ask before you sign anything new</h2>
            <p>
              Ask the new supplier, plainly: does my current contract have
              a termination fee, and have you confirmed that from the
              agreement itself? Ask what happens if your usage changes a
              lot during the new term. And ask for the new contract&apos;s
              own termination language in writing, so you are not trading
              one surprise for another next winter.
            </p>
            <p>
              A good offer should hold up to those questions. If the pitch
              depends on you not reading the fine print, that tells you
              what you need to know.
            </p>

            <h2>A simple December habit</h2>
            <p>
              You do not need a system for this. Just find your end date
              and your notice deadline, and put both on your calendar
              today. That one habit prevents most termination-fee
              surprises — because the best time to change suppliers is
              almost always the window your contract already gives you,
              and it is a lot easier to use when you see it coming.
            </p>

            <Callout
              title="Not sure what leaving your contract would cost?"
              text="Send us your bill and we'll help you find your end date, your notice deadline, and whether switching now — or waiting for your clean exit window — makes more sense. Free, no obligation."
              buttonText="Get My Free Bill Review"
              buttonHref="/contact"
            />
          </Prose>
        </div>
      </section>
    </>
  );
}
