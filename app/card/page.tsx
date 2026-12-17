// app/card/page.tsx
// Ben's digital business card — share-only page (QR code / text message).
// Deliberately noindex and absent from nav, footer, and sitemaps.
// Site chrome (header/footer/sticky bar) hides itself on this route.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SOCIALS } from "../../lib/socials";

export const metadata: Metadata = {
  title: { absolute: "Ben Chang — Chang Energy Group" },
  description:
    "Ben Chang, owner of Chang Energy Group. I read your energy bill line by line and tell you straight if you're overpaying.",
  alternates: { canonical: "/card" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "Ben Chang — Chang Energy Group",
    description:
      "I read your energy bill line by line and tell you straight if you're overpaying.",
    url: "/card",
    type: "profile",
    images: [
      {
        url: "/images/ben-chang.jpg",
        width: 800,
        height: 800,
        alt: "Ben Chang, owner of Chang Energy Group",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ben Chang — Chang Energy Group",
    description:
      "I read your energy bill line by line and tell you straight if you're overpaying.",
    images: ["/images/ben-chang.jpg"],
  },
};

const actions = [
  { href: "tel:+12673408300", label: "Call Ben" },
  { href: "sms:+12673408300", label: "Text Ben" },
  { href: "mailto:ben@changenergygroup.com", label: "Email Ben" },
];

export default function CardPage() {
  return (
    <div className="bg-slate-50 px-4 py-10 md:py-16">
      <div className="mx-auto w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-xl ring-1 ring-slate-200 md:p-8">
        <Image
          src="/images/ben-chang.jpg"
          alt="Ben Chang, owner of Chang Energy Group"
          width={800}
          height={800}
          priority
          className="mx-auto w-40 rounded-2xl object-cover md:w-48"
        />
        <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">
          Ben Chang
        </h1>
        <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-brand-600">
          Owner — Chang Energy Group
        </p>
        <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
          Your bill, read line by line — and a straight answer on whether
          you&apos;re overpaying.
        </p>

        <div className="mt-7 flex flex-col gap-3">
          <a
            href="/ben-chang.vcf"
            download
            className="btn w-full bg-slate-950 text-white hover:bg-slate-800"
          >
            Save to Contacts
          </a>
          <Link href="/#upload" className="btn btn-primary btn-lg w-full">
            Upload Your Bill — Free Review
          </Link>
          {actions.map((a) => (
            <a key={a.label} href={a.href} className="btn btn-outline w-full">
              {a.label}
            </a>
          ))}
          <Link href="/" className="btn btn-outline w-full">
            Visit the Website
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-slate-300 px-3.5 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-brand-400 hover:text-brand-600"
            >
              {s.label}
            </a>
          ))}
        </div>

        <p className="mt-6 text-xs text-slate-400">
          Free bill review · No obligation · No sales calls
        </p>
      </div>
    </div>
  );
}
