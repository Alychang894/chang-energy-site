// app/blog/holiday-shutdown-energy-plan/page.tsx
import type { Metadata } from "next";
import Prose from "@/components/blog/Prose";
import HeroBanner from "@/components/blog/HeroBanner";
import Callout from "@/components/blog/Callout";

export const metadata: Metadata = {
  title: "Closing Between Christmas and New Year's? Don't Pay to Heat an Empty Building",
  description:
    "Many small businesses close or slow down between Christmas and New Year's. How to set back heat, protect pipes and inventory, and reopen without a demand spike.",
  alternates: {
    canonical: "/blog/holiday-shutdown-energy-plan",
  },
};

export default function Page() {
  return (
    <>
      <HeroBanner
        title="Closing Between Christmas and New Year's? Don't Pay to Heat an Empty Building"
        kicker="Energy Insights"
        date="Dec 11, 2026"
        readTime="5 min read"
      />

      <section className="py-16">
        <div className="container mx-auto max-w-3xl">
          <Prose>
            <p>
              The week between Christmas and New Year&apos;s is the quietest
              week of the year for a lot of small businesses. Some close
              completely. Some run a skeleton crew. Some just open late and
              close early.
            </p>
            <p>
              What often doesn&apos;t change is the building. The heat runs
              like it&apos;s a normal Tuesday, the lights are on their usual
              schedule, and equipment sits plugged in and ready — for
              customers and staff who aren&apos;t there. Here&apos;s a simple
              shutdown plan so you&apos;re not paying full price to run an
              empty building.
            </p>

            <h2>Decide what &quot;closed&quot; actually means for your building</h2>
            <p>
              Start with one question: for how many days will nobody — or
              almost nobody — be inside? A full week closed is different
              from shorter holiday hours, and the plan is different too.
            </p>
            <p>
              If you&apos;re fully closed, you&apos;re aiming for setback, not
              shutdown. If you&apos;re on reduced hours, you&apos;re aiming to
              shrink the heated, lit part of the day to match the hours
              you&apos;re actually open. Either way, write the plan down and
              give it to whoever opens and closes — holiday weeks are when
              the usual routine lives in one person&apos;s head, and that
              person may be on vacation.
            </p>

            <h2>Set the heat back — but protect pipes and inventory</h2>
            <p>
              Turning the heat down while you&apos;re closed is the single
              biggest saving in this week, but &quot;down&quot; doesn&apos;t mean
              &quot;off.&quot; In late December in the Northeast and Mid-Atlantic,
              an unheated building can get cold enough to put pipes at
              risk, and some inventory — food, liquids, certain materials —
              doesn&apos;t like a deep freeze either.
            </p>
            <p>
              Set thermostats to a safe setback temperature and leave them
              there for the whole stretch instead of cycling up and down.
              Check the spots that get coldest first: exterior walls,
              loading areas, restrooms on outside walls, and any space
              where pipes run through an unheated area. If a space has
              frozen before, it&apos;s the first place to check now, not
              after the break.
            </p>

            <h2>Walk the building for things that don&apos;t need to run</h2>
            <p>
              Do one slow walk before you lock up. Look for the quiet
              loads: display lighting, signage, vending machines, extra
              refrigerators that are empty for the week, water heaters set
              for a full schedule, space heaters left under desks, and
              kitchen or laundry equipment sitting in standby.
            </p>
            <p>
              Empty refrigerators can usually be consolidated into one unit
              and the rest turned off — just plan the restock for reopening
              day. Anything with food or product still in it stays on,
              obviously. The point isn&apos;t to unplug everything. It&apos;s to
              catch the handful of things that would otherwise run for
              seven days for no one.
            </p>

            <h2>Reopen in stages, not all at once</h2>
            <p>
              The most expensive moment of the whole break is often the
              first morning back. If the heat, the lights, the ovens, the
              compressors, and every machine all start in the same few
              minutes, that burst can set a high demand reading for the
              billing period — even if the rest of the month is calm.
            </p>
            <p>
              Come in a little early and stagger it. Bring the heat up
              first and let the building warm gradually. Then start
              equipment in order of what you actually need first, a few
              minutes apart, instead of flipping everything on in one
              pass. It costs you maybe twenty minutes of planning, and
              it&apos;s the same habit that helps on any cold Monday — it
              just matters most on the first one back.
            </p>

            <h2>Use the quiet week to check one contract date</h2>
            <p>
              While the phones are quiet, take five minutes for the one
              check owners put off all year: find your supply
              contract&apos;s end date and notice deadline, and put both on
              next year&apos;s calendar. January is when a lot of winter
              contracts roll over, and the time to know your dates is
              before that happens, not when the first higher bill arrives.
            </p>
            <p>
              That&apos;s the whole plan: set back safely, turn off what&apos;s
              empty, reopen in stages, and leave yourself one useful date
              for the new year. Enjoy the break — you shouldn&apos;t have to
              pay full freight for it.
            </p>

            <Callout
              title="Want a second set of eyes before the new year?"
              text="Send us your bill and we'll break down what you're paying, when your contract ends, and whether your current rate still makes sense heading into January. Free, no obligation."
              buttonText="Get My Free Bill Review"
              buttonHref="/contact"
            />
          </Prose>
        </div>
      </section>
    </>
  );
}
