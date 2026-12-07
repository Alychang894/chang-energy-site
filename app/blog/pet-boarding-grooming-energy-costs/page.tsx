// app/blog/pet-boarding-grooming-energy-costs/page.tsx
import type { Metadata } from "next";
import Prose from "@/components/blog/Prose";
import HeroBanner from "@/components/blog/HeroBanner";
import Callout from "@/components/blog/Callout";

export const metadata: Metadata = {
  title: "Pet Boarding and Grooming Energy Costs: Full Kennels and the Holiday Rush",
  description:
    "December is peak boarding season — every kennel full, baths and dryers running all day, laundry that never stops, and heat on around the clock. Where a pet boarding and grooming business's energy bill comes from, which part you can shop, and the checks to make now.",
  alternates: {
    canonical: "/blog/pet-boarding-grooming-energy-costs",
  },
};

export default function Page() {
  return (
    <>
      <HeroBanner
        title="Pet Boarding and Grooming Energy Costs: Full Kennels, Warm Baths, and the Holiday Rush"
        kicker="Energy Insights"
        date="Dec 7, 2026"
        readTime="5 min read"
      />

      <section className="py-16">
        <div className="container mx-auto max-w-3xl">
          <Prose>
            <p>
              December is the month your boarding calendar fills up. Owners
              travel, every kennel and suite is booked, the grooming schedule
              is stacked with holiday appointments, and the building is
              working harder than it does at any other time of year. The
              energy bill notices — even if nobody has time to look at it
              until January.
            </p>
            <p>
              Here&apos;s where that money actually goes, which part of the
              bill you can shop, and a few checks worth making while the
              rush is on.
            </p>

            <h2>Heat that can&apos;t take a night off</h2>
            <p>
              A retail store can turn the thermostat down when it closes.
              A boarding facility can&apos;t — the building is occupied
              around the clock by guests who need it warm. In December that
              means heat running through the coldest nights of the year so
              far, in a building with doors opening constantly for walks,
              drop-offs, and pickups. Comfort isn&apos;t optional in this
              business, which makes heating one of the least flexible lines
              on your bill — and one of the biggest.
            </p>

            <h2>Warm baths, hot dryers, endless laundry</h2>
            <p>
              Grooming is a hot-water business. Every bath, every rinse,
              every load of towels and bedding runs through your water
              heater, and holiday grooming appointments stack up back to
              back. Then come the dryers — high-velocity dryers working
              through a full day of appointments draw real power. Add the
              washers and dryers cycling towels, blankets, and bedding
              nearly nonstop during a full house, and the grooming and
              laundry side of the building quietly becomes one of your
              largest energy users.
            </p>

            <h2>Ventilation and lighting that run long hours</h2>
            <p>
              Kennel areas need fresh air moving — ventilation fans run long
              hours to keep the air clean and the smell down, and they run
              whether you have five dogs in the building or fifty. Lighting
              is similar: play yards, kennel rows, and grooming stations are
              lit from the first morning feeding to the last evening check.
              None of these loads are huge on their own. Together, running
              nearly all day, every day, they set the floor your bill never
              drops below.
            </p>

            <h2>Which part of the bill you can actually shop</h2>
            <p>
              Your bill has two halves. The <strong>delivery</strong> side —
              the utility bringing power and gas to your building — is set
              by regulated rates and isn&apos;t negotiable. The{" "}
              <strong>supply</strong> side — the energy itself — is the part
              you can shop in Pennsylvania and many other states. The heat,
              hot water, and dryers decide how much you use; your supply
              contract decides what you pay for each unit of it. When a full
              December pushes your usage to its yearly peak, the rate in
              that contract matters more than it does in any quiet month.
            </p>

            <h2>Three checks to make during the rush</h2>
            <p>
              <strong>1. Know when your supply contract ends.</strong> If it
              renews on its own — many do — a busy season is exactly when
              the notice deadline slips past unnoticed. Find the end date
              and the cancellation window now, while you&apos;re thinking
              about it.
            </p>
            <p>
              <strong>2. Check whether your rate is fixed or variable.</strong>{" "}
              A variable rate moves with the market, and winter is when the
              market moves most. If your busiest, highest-usage month is
              also the month your rate can float upward, that&apos;s worth
              knowing before the January bill arrives.
            </p>
            <p>
              <strong>3. Stagger the morning startup where you can.</strong>{" "}
              Water heater recovering, dryers starting, heat catching up,
              washers spinning — if everything kicks on in the same early
              hour, that burst can set a demand charge you pay on all
              month. Spreading big equipment starts out, even a little,
              softens it.
            </p>

            <p>
              A full house in December is the best problem a boarding
              business can have. The goal isn&apos;t to use less energy
              taking care of the animals — it&apos;s to make sure the rate
              you&apos;re paying on your biggest month is a fair one.
            </p>

            <Callout
              title="Full kennels this month — but is your rate fair?"
              text="Send us your bill and we'll break down what you're paying, when your contract ends, and whether your supply rate makes sense heading into the rest of winter. Free, no obligation."
              buttonText="Get My Free Bill Review"
              buttonHref="/contact"
            />
          </Prose>
        </div>
      </section>
    </>
  );
}
