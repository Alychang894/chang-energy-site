// app/blog/evergreen-clause-explained/page.tsx
import type { Metadata } from "next";
import Prose from "@/components/blog/Prose";
import HeroBanner from "@/components/blog/HeroBanner";
import Callout from "@/components/blog/Callout";

export const metadata: Metadata = {
  title: "Evergreen Clauses Explained: When Your Energy Contract Just Keeps Going",
  description:
    "An evergreen clause lets your business energy contract continue past its end date unless you cancel in writing. How it differs from auto-renewal, where to find it, and what to check this December.",
  alternates: {
    canonical: "/blog/evergreen-clause-explained",
  },
};

export default function Page() {
  return (
    <>
      <HeroBanner
        title="Evergreen Clauses Explained: When Your Energy Contract Just Keeps Going"
        kicker="Energy Insights"
        date="Dec 2, 2026"
        readTime="5 min read"
      />

      <section className="py-16">
        <div className="container mx-auto max-w-3xl">
          <Prose>
            <p>
              Some contracts end. Others just keep going. If your business
              energy contract has an <strong>evergreen clause</strong>, it
              can continue month to month — or roll into a new stretch —
              after the end date printed on the first page, unless you take
              a specific step to stop it. Nothing breaks, nothing alarms.
              The bill just keeps coming, sometimes at a different rate
              than the one you signed for.
            </p>
            <p>
              December is a good time to check for one. The holidays eat
              your calendar, January gets busy fast, and a notice deadline
              buried in fine print is easy to miss until it has already
              passed.
            </p>

            <h2>Evergreen is not quite the same as auto-renewal</h2>
            <p>
              The two get mixed up a lot, and they are close cousins. An{" "}
              <strong>auto-renewal</strong> clause typically starts a whole
              new contract term — often at a new rate — when the old one
              ends. An <strong>evergreen</strong> clause usually keeps the
              existing contract alive on an ongoing basis after the initial
              term, until either side gives notice. The details vary by
              contract and supplier, which is exactly why the wording in{" "}
              <em>your</em> agreement matters more than any general rule.
            </p>
            <p>
              What they share is the part that costs owners money: both
              reward the business that reads the paperwork early, and both
              can quietly take away your chance to shop the market at the
              moment you have the most leverage — right before a new term
              begins.
            </p>

            <h2>Three things to find in your contract</h2>
            <p>
              Pull your agreement — or your most recent bills, which often
              point to the supplier and term — and look for these:
            </p>
            <ul>
              <li>
                <strong>The notice requirement.</strong> How far ahead do
                you have to notify the supplier that you do not want the
                contract to continue, and does that notice have to be in
                writing? A phone call that feels like a cancellation may
                not count if the contract calls for written notice.
              </li>
              <li>
                <strong>What rate applies after the term ends.</strong>{" "}
                Some agreements continue at the contracted rate for a
                while; others move you to a variable or month-to-month
                rate once the fixed term is over. If the post-term rate is
                not spelled out clearly, that is a question worth asking
                before the term ends, not after.
              </li>
              <li>
                <strong>Whether an early termination fee still applies.</strong>{" "}
                Owners sometimes assume a fee disappears once the initial
                term is over. Do not assume — check. In some agreements
                the fee window and the continuation window overlap in ways
                that are not obvious from the summary page.
              </li>
            </ul>

            <h2>Why winter makes this easy to miss</h2>
            <p>
              A contract that continues on its own rarely announces itself.
              Your power stays on, your bill looks familiar, and if the
              rate change is modest in the first month, it can blend into
              the normal winter rise in usage. By the time a noticeably
              higher bill gets your attention, you may already be months
              into a continuation you never chose — and the easy window to
              compare other suppliers has closed.
            </p>
            <p>
              That is not a scare story. It is just how paperwork works
              when nobody is assigned to watch it. For a small business,
              the owner is usually that somebody, in between everything
              else.
            </p>

            <h2>A simple December habit that prevents surprises</h2>
            <p>
              Put two dates on your calendar for every energy contract you
              hold: the end date, and the notice deadline — counted
              backwards from the end date using whatever notice period
              your contract requires. Set the reminder for the notice
              deadline, not the end date. By the end date itself, your
              options may already be decided for you.
            </p>
            <p>
              While you are in the paperwork, note whether your current
              rate is fixed or variable and what your business actually
              used last winter. Those few facts turn a renewal conversation
              from a guess into a decision — whether you stay with your
              current supplier or look at others.
            </p>
            <p>
              And if you cannot find the clause, or the language is written
              in a way that could mean two different things, ask. A
              supplier or broker who reads these contracts every day should
              be able to point you to the exact line and explain it in
              plain English. If the answer is vague, that tells you
              something too.
            </p>

            <Callout
              title="Not sure if your contract keeps going on its own?"
              text="Send us your bill and we'll help you find the end date, the notice deadline, and what rate applies if the contract continues — so December doesn't decide it for you. Free, no obligation."
              buttonText="Get My Free Bill Review"
              buttonHref="/contact"
            />
          </Prose>
        </div>
      </section>
    </>
  );
}
