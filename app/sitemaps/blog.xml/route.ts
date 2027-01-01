// app/sitemaps/blog.xml/route.ts
const BASE = "https://www.changenergygroup.com";

function url(loc: string, dateISO: string, changefreq = "monthly", priority = "0.6") {
  return `
    <url>
      <loc>${BASE}${loc}</loc>
      <lastmod>${dateISO}</lastmod>
      <changefreq>${changefreq}</changefreq>
      <priority>${priority}</priority>
    </url>`;
}

export async function GET() {
  // Keep this in sync with your posts above
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${url("/blog", new Date().toISOString(), "weekly", "0.7")}
  ${url("/blog/gym-january-rush-energy-costs", "2027-01-01T00:00:00.000Z")}
  ${url("/blog/salon-barbershop-energy-costs", "2026-12-30T00:00:00.000Z")}
  ${url("/blog/dry-cleaner-energy-costs", "2026-12-28T00:00:00.000Z")}
  ${url("/blog/january-energy-reset-small-business", "2026-12-25T00:00:00.000Z")}
  ${url("/blog/warehouse-storage-energy-costs", "2026-12-23T00:00:00.000Z")}
  ${url("/blog/coffee-shop-energy-costs", "2026-12-21T00:00:00.000Z")}
  ${url("/blog/daycare-preschool-energy-costs", "2026-12-18T00:00:00.000Z")}
  ${url("/blog/space-heater-energy-costs", "2026-12-16T00:00:00.000Z")}
  ${url("/blog/church-nonprofit-energy-costs", "2026-12-14T00:00:00.000Z")}
  ${url("/blog/holiday-shutdown-energy-plan", "2026-12-11T00:00:00.000Z")}
  ${url("/blog/early-termination-fee-explained", "2026-12-09T00:00:00.000Z")}
  ${url("/blog/pet-boarding-grooming-energy-costs", "2026-12-07T00:00:00.000Z")}
  ${url("/blog/december-morning-startup-demand-spike", "2026-12-04T00:00:00.000Z")}
  ${url("/blog/evergreen-clause-explained", "2026-12-02T00:00:00.000Z")}
  ${url("/blog/car-wash-energy-costs", "2026-11-30T00:00:00.000Z")}
  ${url("/blog/bandwidth-clause-explained", "2026-11-27T00:00:00.000Z")}
  ${url("/blog/auto-renewal-clause-explained", "2026-11-25T00:00:00.000Z")}
  ${url("/blog/hotel-motel-energy-costs", "2026-11-23T00:00:00.000Z")}
  ${url("/blog/convenience-store-energy-costs", "2026-11-20T00:00:00.000Z")}
  ${url("/blog/retail-store-energy-costs", "2026-11-18T00:00:00.000Z")}
  ${url("/blog/bakery-energy-costs", "2026-11-16T00:00:00.000Z")}
  ${url("/blog/cold-snap-energy-plan-for-small-business", "2026-11-13T00:00:00.000Z")}
  ${url("/blog/thanksgiving-week-energy-plan", "2026-11-11T00:00:00.000Z")}
  ${url("/blog/business-natural-gas-bill-explained", "2026-11-09T00:00:00.000Z")}
  ${url("/blog/utility-vs-supplier-explained", "2026-11-06T00:00:00.000Z")}
  ${url("/blog/demand-charges-explained", "2026-11-04T00:00:00.000Z")}
  ${url("/blog/demand-response-programs-explained", "2026-11-02T00:00:00.000Z")}
  ${url("/blog/capacity-and-transmission-charges-explained", "2026-10-30T00:00:00.000Z")}
  ${url("/blog/commercial-bill-errors-to-check", "2026-10-28T00:00:00.000Z")}
  ${url("/blog/fixed-vs-index-energy-rates", "2026-10-26T00:00:00.000Z")}
  ${url("/blog/small-manufacturer-energy-costs", "2026-10-23T00:00:00.000Z")}
  ${url("/blog/why-energy-rates-go-up-in-winter", "2026-10-21T00:00:00.000Z")}
  ${url("/blog/gym-energy-costs", "2026-10-19T00:00:00.000Z")}
  ${url("/blog/small-business-energy-budget", "2026-10-16T00:00:00.000Z")}
  ${url("/blog/auto-shop-energy-costs", "2026-10-14T00:00:00.000Z")}
  ${url("/blog/laundromat-energy-costs", "2026-10-12T00:00:00.000Z")}
  ${url("/blog/restaurant-energy-costs", "2026-10-09T00:00:00.000Z")}
  ${url("/blog/when-to-renew-energy-contract", "2026-10-07T00:00:00.000Z")}
  ${url("/blog/commercial-electric-bill-decoded", "2026-10-05T00:00:00.000Z")}
  ${url("/blog/pjm-peak-demand-charges", "2025-10-15T00:00:00.000Z")}
  ${url("/blog/lower-commercial-energy-bills", "2025-10-10T00:00:00.000Z")}
  ${url("/blog/winter-energy-checklist", "2026-09-30T00:00:00.000Z")}
  ${url("/blog/energy-contract-terms-translated", "2026-10-02T00:00:00.000Z")}
</urlset>`;
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
