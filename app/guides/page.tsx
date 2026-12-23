import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BUYER_GUIDES, CORE_PRODUCT_LINES, buildBreadcrumbJsonLd, buildOrganizationJsonLd } from "@/lib/seo";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "B2B Fitness Equipment Sourcing & OEM Buyer Guides",
  description:
    "Practical OEM/ODM procurement guides for global fitness brands, importers & Amazon FBA sellers covering yoga mats, massage guns, jump ropes, yoga blocks, resistance bands, MOQ & certifications.",
  alternates: { canonical: "/guides" }
};

export default async function GuidesPage() {
  const content = await getSiteContent();

  return (
    <main className="min-h-screen bg-[#f4f7fb]">
      <JsonLd
        data={[
          buildOrganizationJsonLd(content),
          buildBreadcrumbJsonLd([
            { name: "Home", pathname: "/" },
            { name: "B2B Buyer Guides", pathname: "/guides" }
          ])
        ]}
      />
      <SiteHeader brandName={content.brand.name} activePage="guides" />

      <section className="bg-[#071016] pb-14 pt-32 text-white sm:pt-36">
        <div className="section-shell">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-2 text-xs font-semibold text-white/60">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white">Buyer Guides</span>
          </nav>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#48a5ff]">B2B Sourcing Knowledge Hub</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black uppercase leading-tight tracking-tight sm:text-5xl">
            Fitness Equipment OEM &amp; Wholesale Buyer Guides
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/80">
            Material comparisons, CE/FCC/RoHS/REACH compliance checklists, MOQ breakdowns, and Amazon FBA bundling
            playbooks written for overseas importers and fitness brands.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="section-shell grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {BUYER_GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group flex flex-col justify-between rounded-[8px] border border-line bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-[#0d7cff]"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#0d7cff]">
                  <span className="inline-flex items-center gap-1.5 uppercase">
                    <BookOpen size={14} />
                    {guide.category}
                  </span>
                  <span className="text-graphite">{guide.readTime}</span>
                </div>
                <h2 className="mt-3 text-lg font-black leading-snug text-[#081422] group-hover:text-[#0d7cff]">
                  {guide.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-graphite">{guide.description}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-2 text-xs font-black uppercase text-[#0d7cff]">
                Read Guide
                <ArrowRight size={14} className="transition group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-white py-12">
        <div className="section-shell">
          <h2 className="text-lg font-black uppercase text-[#081422]">Source Directly From Our 5 OEM Product Lines</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_PRODUCT_LINES.map((line) => (
              <Link
                key={line.slug}
                href={`/oem/${line.slug}`}
                className="flex items-center justify-between rounded-[8px] border border-line bg-[#f8fafc] px-4 py-3 text-xs font-black uppercase text-[#081422] transition hover:border-[#0d7cff] hover:text-[#0d7cff]"
              >
                <span>{line.shortName}</span>
                <ArrowRight size={14} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter content={content} locationPrefix="guides_footer" />
    </main>
  );
}
