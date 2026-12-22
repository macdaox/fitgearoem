import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CheckCircle2, Globe2, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import { InquiryForm } from "@/components/InquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  CORE_PRODUCT_LINES,
  HOME_FAQS,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  mergeInquiryCategories
} from "@/lib/seo";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "OEM / ODM Fitness Equipment Manufacturing | Private Label MOQ & Compliance",
  description:
    "One-stop OEM/ODM fitness equipment manufacturing for global B2B buyers outside China. Custom jump ropes, massage guns, yoga mats, yoga blocks & resistance bands with low MOQ and DDP shipping.",
  alternates: { canonical: "/oem" }
};

const customizationTiers = [
  {
    tier: "Tier 1: Low-MOQ Stock Private Label",
    moq: "100 – 300 pcs / sets",
    leadTime: "10 – 18 days",
    idealFor: "New DTC brands, Amazon FBA test launches, local gyms & studios",
    includes: [
      "Custom laser, silk-screen, debossed, or woven brand logo",
      "Stocked bestseller models & colorways",
      "Custom insert card, belly band, pouch, or Amazon FNSKU barcode labels",
      "5–7 day physical sample turnaround"
    ]
  },
  {
    tier: "Tier 2: Custom Pantone & Retail Packaging",
    moq: "500 – 1,000 pcs / sets",
    leadTime: "18 – 28 days",
    idealFor: "Established fitness brands, regional importers, wholesale distributors",
    includes: [
      "Pantone-matched handles, cables, mat colors, EVA blocks & woven bands",
      "Custom printed retail gift box, EVA carry case & localized manuals",
      "Matched multi-SKU bundles (e.g., yoga mat + 2 blocks + band set)",
      "Pre-shipment AQL quality inspection report"
    ]
  },
  {
    tier: "Tier 3: Full ODM & Private Tooling",
    moq: "2,000 – 5,000+ pcs",
    leadTime: "30 – 55 days",
    idealFor: "Global sporting goods chains & proprietary hardware brands",
    includes: [
      "Industrial design (ID), 3D CAD, custom injection/aluminum mold tooling",
      "Custom brushless motor/PCB tuning & exclusive embossed textures",
      "Full market certification support (CE, FCC, RoHS, UKCA, REACH, EN71)",
      "NDA protection and exclusive mold ownership"
    ]
  }
];

const complianceMatrix = [
  {
    standard: "ISO 9001 & BSCI",
    scope: "Factory Management & Ethical Audit",
    details: "Structured IQC / IPQC / OQC workflows, batch traceability, and social compliance for retail chains."
  },
  {
    standard: "CE / FCC / RoHS / UKCA",
    scope: "Massage Guns & Smart Digital Jump Ropes",
    details: "Electromagnetic safety, hazardous substance limits, and US/EU/UK import compliance documentation."
  },
  {
    standard: "UN38.3 & MSDS",
    scope: "Lithium Battery Export Safety",
    details: "Mandatory air freight, ocean freight, courier, and Amazon FBA Hazmat clearance documents for percussion massagers."
  },
  {
    standard: "REACH / SGS / EN71",
    scope: "Yoga Mats, Yoga Blocks, Resistance Bands & Kids Ropes",
    details: "PVC-free, phthalate-free, odorless material options supporting EU REACH and kids toy/sports safety standards."
  }
];

export default async function OemPage() {
  const content = await getSiteContent();
  const categories = mergeInquiryCategories(content.homeProducts.categories.map((c) => c.name));

  return (
    <main className="min-h-screen bg-[#f4f7fb]">
      <JsonLd
        data={[
          buildOrganizationJsonLd(content),
          buildBreadcrumbJsonLd([
            { name: "Home", pathname: "/" },
            { name: "OEM / ODM Service", pathname: "/oem" }
          ]),
          buildFaqJsonLd(HOME_FAQS)
        ]}
      />
      <SiteHeader brandName={content.brand.name} activePage="oem" />

      <section className="bg-[#071016] pb-16 pt-32 text-white sm:pb-20 sm:pt-36">
        <div className="section-shell">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs font-semibold text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white">OEM / ODM Service</span>
          </nav>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#48a5ff]">
            Factory-Direct Private Label Program · Global Export (Ex-China)
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black uppercase leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            One-Stop OEM &amp; ODM Fitness Equipment Manufacturing
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-white/80 sm:text-lg">
            Source jump ropes, massage guns, yoga mats, yoga blocks, and resistance bands from one coordinated B2B
            manufacturing partner—with low MOQ private labeling, Pantone color matching, Amazon FBA prep, and global DDP delivery.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#oem-inquiry"
              className="inline-flex h-12 items-center gap-2 rounded-[6px] bg-[#0d7cff] px-6 text-sm font-bold uppercase text-white transition hover:bg-[#006be6]"
            >
              Request OEM Quotation
              <ArrowRight size={17} />
            </a>
            <Link
              href="/guides"
              className="inline-flex h-12 items-center gap-2 rounded-[6px] border border-white/25 bg-white/5 px-6 text-sm font-bold uppercase text-white transition hover:border-white"
            >
              Read B2B Sourcing Guides
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="section-shell">
          <h2 className="text-2xl font-black uppercase tracking-tight text-[#081422] sm:text-3xl">
            5 Core OEM / ODM Product Lines
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-graphite sm:text-base">
            Explore full material specifications, MOQ tiers, export certifications, and customization workflows for each category.
          </p>
          <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {CORE_PRODUCT_LINES.map((line) => (
              <Link
                key={line.slug}
                href={`/oem/${line.slug}`}
                className="group flex flex-col justify-between rounded-[8px] border border-line bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-[#0d7cff]"
              >
                <div>
                  <span className="inline-flex rounded bg-[#eef5ff] px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-[#0d7cff]">
                    MOQ: {line.moqSummary.split("/")[0].trim()}
                  </span>
                  <h3 className="mt-3 text-xl font-black text-[#081422] group-hover:text-[#0d7cff]">{line.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-graphite">{line.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {line.certifications.slice(0, 4).map((cert) => (
                      <span key={cert} className="rounded border border-line bg-[#f8fafc] px-2 py-0.5 text-[0.68rem] font-semibold text-[#081422]">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="mt-5 inline-flex items-center gap-2 text-xs font-black uppercase text-[#0d7cff]">
                  View Specs &amp; MOQ
                  <ArrowRight size={14} className="transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="section-shell">
          <h2 className="text-2xl font-black uppercase tracking-tight text-[#081422] sm:text-3xl">
            Transparent OEM / ODM Customization &amp; MOQ Tiers
          </h2>
          <div className="mt-7 grid gap-5 lg:grid-cols-3">
            {customizationTiers.map((item) => (
              <article key={item.tier} className="flex flex-col rounded-[8px] border border-line bg-[#f8fafc] p-6">
                <p className="text-xs font-black uppercase tracking-wider text-[#0d7cff]">{item.moq}</p>
                <h3 className="mt-2 text-xl font-black text-[#081422]">{item.tier}</h3>
                <p className="mt-2 text-xs font-semibold text-graphite">
                  Lead Time: {item.leadTime} · Ideal for: {item.idealFor}
                </p>
                <ul className="mt-5 grid gap-2.5 text-sm text-[#081422]">
                  {item.includes.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#0d7cff]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="section-shell">
          <h2 className="text-2xl font-black uppercase tracking-tight text-[#081422] sm:text-3xl">
            Quality Control, Certifications &amp; Global Export Support
          </h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {complianceMatrix.map((item) => (
              <article key={item.standard} className="rounded-[8px] border border-line bg-white p-5 shadow-soft">
                <ShieldCheck size={24} className="text-[#0d7cff]" />
                <h3 className="mt-3 text-base font-black text-[#081422]">{item.standard}</h3>
                <p className="mt-1 text-xs font-bold text-[#0d7cff]">{item.scope}</p>
                <p className="mt-3 text-sm leading-6 text-graphite">{item.details}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 grid gap-4 rounded-[8px] border border-line bg-[#081422] p-6 text-white sm:grid-cols-3 sm:p-8">
            <div className="flex items-start gap-3">
              <Globe2 size={24} className="shrink-0 text-[#48a5ff]" />
              <div>
                <h3 className="text-sm font-black uppercase">Global Markets (Ex-China)</h3>
                <p className="mt-1 text-xs leading-6 text-white/75">
                  Serving US, Canada, UK, EU, Australia, Middle East, Latin America &amp; APAC importers.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <PackageCheck size={24} className="shrink-0 text-[#48a5ff]" />
              <div>
                <h3 className="text-sm font-black uppercase">Amazon FBA &amp; Retail Ready</h3>
                <p className="mt-1 text-xs leading-6 text-white/75">
                  FNSKU barcodes, outer carton labels, drop-tested gift boxes &amp; consolidated multi-SKU kits.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Truck size={24} className="shrink-0 text-[#48a5ff]" />
              <div>
                <h3 className="text-sm font-black uppercase">EXW, FOB, CIF &amp; DDP</h3>
                <p className="mt-1 text-xs leading-6 text-white/75">
                  Flexible air freight, sea freight, express courier, and customs-cleared door-to-door DDP.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="section-shell">
          <h2 className="text-2xl font-black uppercase tracking-tight text-[#081422] sm:text-3xl">
            Frequently Asked B2B OEM Questions
          </h2>
          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {HOME_FAQS.map((faq) => (
              <article key={faq.question} className="rounded-[8px] border border-line bg-[#f8fafc] p-5">
                <h3 className="flex items-start gap-2 text-base font-bold text-[#081422]">
                  <BadgeCheck size={18} className="mt-0.5 shrink-0 text-[#0d7cff]" />
                  <span>{faq.question}</span>
                </h3>
                <p className="mt-3 text-sm leading-6 text-graphite">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="oem-inquiry" className="py-16">
        <div className="section-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="eyebrow">Direct Factory RFQ</p>
            <h2 className="mt-3 text-3xl font-black text-[#081422] sm:text-4xl">Get Your OEM Quote Within 24 Hours</h2>
            <p className="mt-4 text-sm leading-7 text-graphite sm:text-base">
              Share your target products (jump ropes, massage guns, yoga mats, yoga blocks, or resistance bands), estimated
              quantity, destination country, and logo/packaging needs.
            </p>
          </div>
          <InquiryForm categories={categories} whatsappNumber={content.brand.whatsapp} />
        </div>
      </section>

      <SiteFooter content={content} locationPrefix="oem_footer" />
    </main>
  );
}
