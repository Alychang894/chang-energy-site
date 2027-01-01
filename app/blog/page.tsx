// app/blog/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "../../components/FadeIn";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Short, practical posts for production and facilities leaders: peak demand, procurement strategy, and budget control.",
  alternates: { canonical: "/blog" },
};

type Post = {
  slug: string;
  title: string;
  date: string; // ISO
  summary: string;
  tag?: string;
};

const posts: Post[] = [
  {
    slug: "gym-january-rush-energy-costs",
    title: "The January Gym Rush: More Members, Longer Hours, and a Bigger Winter Bill",
    date: "2027-01-01",
    summary:
      "January brings new members, packed early classes, and locker rooms that never slow down — right in the middle of heating season. How to handle the rush without letting the winter bill eat the new sign-ups.",
    tag: "Industry Spotlight",
  },
  {
    slug: "salon-barbershop-energy-costs",
    title: "Salon and Barbershop Energy Costs: Dryers, Hot Towels, and Warm Chairs in Winter",
    date: "2026-12-30",
    summary:
      "A salon or barbershop runs on hot water, dryers, and a warm room — and winter adds cold chairs, wet coats, and a door that never stops. Where the money goes, which part of the bill you can shop, and the checks to make now.",
    tag: "Industry Spotlight",
  },
  {
    slug: "dry-cleaner-energy-costs",
    title: "Dry Cleaner Energy Costs: Steam, Presses, Hot Water, and Winter Coats",
    date: "2026-12-28",
    summary:
      "A dry cleaner runs on steam, hot water, and heat — and winter brings heavier coats, longer days, and a colder shop to warm. Where the money goes, which part of the bill you can shop, and the checks to make now.",
    tag: "Industry Spotlight",
  },
  {
    slug: "january-energy-reset-small-business",
    title: "The January Energy Reset: 5 Checks to Start the Year Without a Bill Surprise",
    date: "2026-12-25",
    summary:
      "January is the one month your contract dates, your budget, and your winter habits all line up for a reset. Five checks — put the notice deadline on the calendar, read the December bill closely, budget from last year's real numbers, clean up the habits December left behind, and pick your renewal window while there's still time.",
    tag: "Seasonal",
  },
  {
    slug: "warehouse-storage-energy-costs",
    title: "Warehouse and Storage Energy Costs: Big Doors, High Ceilings, and Winter Heat That Escapes",
    date: "2026-12-23",
    summary:
      "A warehouse or storage space is mostly air — high ceilings, big doors, and forklifts moving in and out all day. Where the winter money goes, which part of the bill you can shop, and the checks to make now.",
    tag: "Industry Spotlight",
  },
  {
    slug: "coffee-shop-energy-costs",
    title: "Coffee Shop Energy Costs: Espresso Machines, Warm Rooms, and the Winter Morning Rush",
    date: "2026-12-21",
    summary:
      "A coffee shop starts before dawn, keeps water hot all day, and has to feel warm the moment the first customer walks in. Where the winter money goes, which part of the bill you can shop, and the checks to make now.",
    tag: "Industry Spotlight",
  },
  {
    slug: "daycare-preschool-energy-costs",
    title: "Daycare and Preschool Energy Costs: Warm Rooms, Hot Water, and Long Winter Days",
    date: "2026-12-18",
    summary:
      "A daycare or preschool has to stay warm, bright, and clean all day — there is no turning things down while the kids are there. Where the winter money goes, which part of the bill you can shop, and the checks to make now.",
    tag: "Industry Spotlight",
  },
  {
    slug: "space-heater-energy-costs",
    title: "The Space Heater Problem: A Small Plug With a Big Winter Bill",
    date: "2026-12-16",
    summary:
      "One cold corner leads to one plug-in heater, then three more — running all shift, piling onto your busiest moments, and hiding the real problem. Why space heaters quietly raise a winter bill, and the walk-through to do before buying another one.",
    tag: "Seasonal",
  },
  {
    slug: "church-nonprofit-energy-costs",
    title: "Church and Nonprofit Energy Costs: Full Pews, Big Rooms, and Winter Heating Bills",
    date: "2026-12-14",
    summary:
      "December brings extra services, concerts, and gatherings — and big, hard-to-heat rooms that sit empty most of the week. Where the money goes, which part you can shop, and the checks to make now.",
    tag: "Industry Spotlight",
  },
  {
    slug: "holiday-shutdown-energy-plan",
    title: "Closing Between Christmas and New Year's? Don't Pay to Heat an Empty Building",
    date: "2026-12-11",
    summary:
      "Many small businesses close or slow down between Christmas and New Year's. How to set back heat safely, protect pipes and inventory, turn off what doesn't need to run, and reopen in stages without a demand spike.",
    tag: "Seasonal",
  },
  {
    slug: "early-termination-fee-explained",
    title: "Early Termination Fees Explained: What Leaving a Contract Early Really Costs",
    date: "2026-12-09",
    summary:
      "Thinking about switching suppliers before your contract ends? How early termination fees work, where to find yours in the agreement, and the simple math to run before you decide in December.",
    tag: "Contracts",
  },
  {
    slug: "pet-boarding-grooming-energy-costs",
    title: "Pet Boarding and Grooming Energy Costs: Full Kennels, Warm Baths, and the Holiday Rush",
    date: "2026-12-07",
    summary:
      "December is peak boarding season — every kennel full, baths and dryers running all day, laundry that never stops, and heat on around the clock. Where the money goes, which part you can shop, and the checks to make now.",
    tag: "Industry Spotlight",
  },
  {
    slug: "december-morning-startup-demand-spike",
    title: "The December Morning Startup: How Turning Everything On at Once Spikes Your Bill",
    date: "2026-12-04",
    summary:
      "On a cold December morning, heat, lights, ovens, and equipment all starting at the same minute can set your demand charge for the whole month. How the morning startup spike works, and a simple stagger that softens it.",
    tag: "Seasonal",
  },
  {
    slug: "evergreen-clause-explained",
    title: "Evergreen Clauses Explained: When Your Energy Contract Just Keeps Going",
    date: "2026-12-02",
    summary:
      "An evergreen clause lets your energy contract continue past its end date unless you cancel the right way. How it differs from auto-renewal, the three things to find in your agreement, and the December calendar habit that prevents surprises.",
    tag: "Contracts",
  },
  {
    slug: "car-wash-energy-costs",
    title: "Car Wash Energy Costs: Hot Water, Dryers, and the Winter Salt Season",
    date: "2026-11-30",
    summary:
      "Road salt and slush bring the winter rush — and hot water, dryers, pumps, and heated bays drive the bill up with it. Where the money goes, which part you can shop, and the checks to make as winter starts.",
    tag: "Industry Spotlight",
  },
  {
    slug: "bandwidth-clause-explained",
    title: "Bandwidth Clauses Explained: What Happens When Your Usage Swings",
    date: "2026-11-27",
    summary:
      "A bandwidth clause sets how far your energy use can swing from what you expected without changing your price. How it works, why winter makes it matter, and the three questions to ask about your contract.",
    tag: "Contracts",
  },
  {
    slug: "auto-renewal-clause-explained",
    title: "Auto-Renewal Clauses: How a Quiet Contract Line Can Lock In Your Winter Rate",
    date: "2026-11-25",
    summary:
      "Many business energy contracts renew on their own — often at a new rate — if you miss the notice window. How auto-renewal clauses work, where to find yours, and why the notice deadline matters more than the end date.",
    tag: "Contracts",
  },
  {
    slug: "hotel-motel-energy-costs",
    title: "Hotel and Motel Energy Costs: Full Rooms, Hot Showers, and a Busy Travel Week",
    date: "2026-11-23",
    summary:
      "Full rooms for Thanksgiving travel, hot showers back to back, laundry that never quite catches up, and heat running in every occupied room drive a hotel or motel's energy bill. Where the money goes, which part you can shop, and the checks to make now.",
    tag: "Industry Spotlight",
  },
  {
    slug: "convenience-store-energy-costs",
    title: "Convenience Store Energy Costs: Coolers That Never Sleep and Doors That Never Stop",
    date: "2026-11-20",
    summary:
      "Coolers and freezers that run around the clock, doors opening from early morning to late night, and a busy Thanksgiving travel week ahead drive a convenience store's energy bill. Where the money goes, which part you can shop, and the checks to make now.",
    tag: "Industry Spotlight",
  },
  {
    slug: "retail-store-energy-costs",
    title: "Retail Store Energy Costs: Long Holiday Hours, Warm Doors, and Winter Bills",
    date: "2026-11-18",
    summary:
      "Extended holiday hours, doors that never stop opening, and displays lit from open to close drive a retail store's winter bill. Where the money goes, which part you can shop, and the checks to make before Black Friday.",
    tag: "Industry Spotlight",
  },
  {
    slug: "bakery-energy-costs",
    title: "Bakery Energy Costs: Ovens, Early Mornings, and the Holiday Rush",
    date: "2026-11-16",
    summary:
      "Ovens that start before dawn, refrigeration that never stops, and a holiday order book that fills up in November. Where a bakery's energy bill comes from, which part you can shop, and the checks to make before the rush peaks.",
    tag: "Industry Spotlight",
  },
  {
    slug: "cold-snap-energy-plan-for-small-business",
    title: "The First Cold Snap: How to Keep a Sudden Freeze From Spiking Your Bill",
    date: "2026-11-13",
    summary:
      "The first real freeze is when winter bills jump — the heat runs longer, backup heat kicks in, and doors let the cold pour in. A plain-English plan to get through a cold snap without paying for waste.",
    tag: "Seasonal",
  },
  {
    slug: "thanksgiving-week-energy-plan",
    title: "Thanksgiving Week and Your Energy Bill: Close, Set Back, and Reopen Right",
    date: "2026-11-11",
    summary:
      "Closing for Thanksgiving or running shorter holiday hours? How to set back the heat while you're closed, protect pipes and inventory, and avoid a demand spike when everything restarts at once.",
    tag: "Seasonal",
  },
  {
    slug: "business-natural-gas-bill-explained",
    title: "Your Business Natural Gas Bill, Explained: Why Heating Season Surprises Owners",
    date: "2026-11-09",
    summary:
      "Most owners watch their electric bill and get surprised by the gas bill. How a business natural gas bill works — therms, supply vs. delivery, and why winter changes both — in plain English.",
    tag: "Billing",
  },
  {
    slug: "utility-vs-supplier-explained",
    title: "Utility vs. Supplier: Who Does What on Your Business Energy Bill?",
    date: "2026-11-06",
    summary:
      "Your utility delivers the power and your supplier provides it — two different jobs on one bill. Who handles outages, who sets which charges, and which part you can actually shop this winter.",
    tag: "Billing",
  },
  {
    slug: "demand-charges-explained",
    title: "Demand Charges Explained: Why Your Busiest Half Hour Sets Part of Your Bill",
    date: "2026-11-04",
    summary:
      "Two businesses can use the same amount of electricity and pay very different bills. The difference is often the demand charge — billed on your highest short burst of usage, not your total. How it works, and how to soften it this winter.",
    tag: "Billing",
  },
  {
    slug: "demand-response-programs-explained",
    title: "Demand Response Programs: Can Your Business Get Paid to Power Down?",
    date: "2026-11-02",
    summary:
      "Demand response pays businesses to use less power when the grid is stressed. How the programs work in PJM, how most small businesses join through a provider, and the honest questions to ask before you sign up.",
    tag: "Programs",
  },
  {
    slug: "capacity-and-transmission-charges-explained",
    title: "Capacity and Transmission Charges, Explained",
    date: "2026-10-30",
    summary:
      "Your supply rate is only part of the bill. What capacity and transmission charges pay for, why they show up even in a quiet month, and what to check before winter.",
    tag: "Billing",
  },
  {
    slug: "commercial-bill-errors-to-check",
    title: "5 Commercial Bill Errors Worth Checking Before Winter",
    date: "2026-10-28",
    summary:
      "A rate that changed after renewal, an estimated meter read, or a charge that doesn't match your contract can quietly inflate your bill. Five errors to check before winter usage hits.",
    tag: "Billing",
  },
  {
    slug: "fixed-vs-index-energy-rates",
    title: "Fixed vs. Index vs. Block + Index: Which Rate Fits Your Business?",
    date: "2026-10-26",
    summary:
      "Fixed, index, and block + index decide who feels it when the market moves — you or your supplier. A plain-English guide to picking the structure that fits your usage before winter.",
    tag: "Procurement",
  },
  {
    slug: "small-manufacturer-energy-costs",
    title: "Small Manufacturer Energy Costs: The Bill Behind Every Production Run",
    date: "2026-10-23",
    summary:
      "Motors, compressed air, and a big shop to heat drive a small manufacturer's energy bill. Where the money goes, which part of the bill you can shop, and three fall checks to make before winter production.",
    tag: "Industry Spotlight",
  },
  {
    slug: "why-energy-rates-go-up-in-winter",
    title: "Why Energy Rates Go Up in Winter: Weather, Gas, and the Grid",
    date: "2026-10-21",
    summary:
      "A winter bill rises two ways at once — you use more, and the market price can move. How cold snaps, natural gas, and a busy grid push rates up, and what your contract type means when they do.",
    tag: "Market Basics",
  },
  {
    slug: "gym-energy-costs",
    title: "Gym Energy Costs: The Bill Behind Every Workout",
    date: "2026-10-19",
    summary:
      "Long hours, big open spaces, and endless hot showers drive a gym's energy bill. Where the money goes, which part of the bill you can shop, and three fall checks to make before the January rush.",
    tag: "Industry Spotlight",
  },
  {
    slug: "small-business-energy-budget",
    title: "How to Budget for Energy This Winter Without Guessing",
    date: "2026-10-16",
    summary:
      "Winter energy bills don't have to be a surprise. A simple way to budget from last winter's bills, separate what you can control, and build in a cushion.",
    tag: "Budgeting",
  },
  {
    slug: "auto-shop-energy-costs",
    title: "Auto Shop Energy Costs: Where the Bill Hides in the Bays",
    date: "2026-10-14",
    summary:
      "Compressors, bay doors, and bright lights drive an auto shop's energy bill. Where the money goes, which part of the bill you can shop, and three fall checks to make before winter.",
    tag: "Industry Spotlight",
  },
  {
    slug: "laundromat-energy-costs",
    title: "Laundromat Energy Costs: The Bill Behind Every Load",
    date: "2026-10-12",
    summary:
      "Hot water and dryers drive most of a laundromat's energy bill. Where the money goes, which part of the bill you can shop, and three fall checks to make before winter.",
    tag: "Industry Spotlight",
  },
  {
    slug: "restaurant-energy-costs",
    title: "Running a Restaurant? Your Energy Bill Is Eating Your Margins",
    date: "2026-10-09",
    summary:
      "Restaurants use far more energy per square foot than most businesses. Where that energy goes, the part of the bill you can shop, and the fall checks to make before winter.",
    tag: "Industry Spotlight",
  },
  {
    slug: "when-to-renew-energy-contract",
    title: "When to Renew Your Energy Contract: A Small-Business Owner's Calendar",
    date: "2026-10-07",
    summary:
      "Timing matters as much as the supplier you pick. A plain-English calendar for when to shop, when to sign, and when to sit tight — plus why October is the sweet spot.",
    tag: "Renewal Strategy",
  },
  {
    slug: "commercial-electric-bill-decoded",
    title: "Your Commercial Electric Bill, Decoded: The 3 Lines That Actually Matter",
    date: "2026-10-05",
    summary:
      "Supply, delivery, demand — what each line of your business electric bill means, which one you can actually negotiate, and five things to check before winter.",
    tag: "Billing",
  },
  {
    slug: "energy-contract-terms-translated",
    title: "Your Energy Contract, Translated: 7 Terms That Quietly Cost You Money",
    date: "2026-10-02",
    summary:
      "Evergreen clauses, bandwidth, early termination fees — the contract terms nobody explains to small-business owners, translated into plain English.",
    tag: "Contracts",
  },
  {
    slug: "winter-energy-checklist",
    title: "5 Energy Moves to Make Before Winter",
    date: "2026-09-30",
    summary:
      "Winter is when electric bills surprise small businesses. Five practical moves — contract check, rate review, and more — to make before the cold hits.",
    tag: "Seasonal",
  },
  {
    slug: "pjm-peak-demand-charges",
    title: "PJM Peak Demand Charges: 3 Moves to Cut PLC Without Disrupting Ops",
    date: "2025-10-15",
    summary:
      "How to predict peaks, use short curtailment windows, and trend PLC/NSPL year-over-year so finance trusts the savings.",
    tag: "Peak Demand",
  },
  {
    slug: "lower-commercial-energy-bills",
    title: "How to Lower Commercial Energy Bills (Without Going 100% Fixed)",
    date: "2025-10-10",
    summary:
      "Block+index basics, risk posture choices, and the contract terms that matter when markets move.",
    tag: "Procurement",
  },
];

const SITE_URL = "https://www.changenergygroup.com";

export default function BlogIndexPage() {
  return (
    <main>
      {/* JSON-LD: Blog listing */}
      <Script id="schema-blog-list" type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Chang Energy Blog",
          url: `${SITE_URL}/blog`,
        })}
      </Script>

      {/* Header band */}
      <section className="band-dark border-b border-white/10">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_260px_at_80%_0px,rgba(249,115,22,0.14),transparent)]"
        />
        <div className="relative mx-auto max-w-7xl px-6 py-14 md:py-16">
          <FadeIn>
            <span className="eyebrow">Blog</span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl">
              Energy strategy, in plain English
            </h1>
            <p className="mt-4 max-w-3xl text-lg text-slate-300">
              Short, operator-first posts on procurement, capacity, and budget
              control — no jargon, no sales pitch.
            </p>
          </FadeIn>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="grid gap-6 md:grid-cols-2">
          {posts.map((p, i) => (
            <FadeIn key={p.slug} delay={i * 80}>
              <Link
                href={`/blog/${p.slug}`}
                className="card card-hover group block h-full p-6"
              >
                <div className="flex items-center gap-3">
                  {p.tag && <span className="badge-brand">{p.tag}</span>}
                  <time className="text-xs text-slate-500" dateTime={p.date}>
                    {new Date(p.date).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </time>
                </div>
                <h2 className="mt-3 text-lg font-semibold tracking-tight text-slate-900">
                  {p.title}
                </h2>
                <p className="mt-2 text-[15px] text-slate-600">{p.summary}</p>
                <span className="link-brand mt-4 inline-flex items-center gap-1 text-sm">
                  Read article
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </main>
  );
}
