import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, BadgeCheck, CheckCircle2 } from "lucide-react";
import { InquiryForm } from "@/components/InquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  BUYER_GUIDES,
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  getBuyerGuide,
  getCoreProductLine,
  mergeInquiryCategories
} from "@/lib/seo";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return BUYER_GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getBuyerGuide(slug);
  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title: guide.title,
      description: guide.description,
      type: "article",
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt
    }
  };
}

export default async function GuideDetailPage({ params }: Props) {
  const { slug } = await params;
  const guide = getBuyerGuide(slug);
  if (!guide) notFound();

  const content = await getSiteContent();
  const relatedLine = getCoreProductLine(guide.relatedLineSlug);
  const categories = mergeInquiryCategories(content.homeProducts.categories.map((c) => c.name));
  const otherGuides = BUYER_GUIDES.filter((item) => item.slug !== guide.slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-[#f4f7fb]">
      <JsonLd
        data={[
          buildArticleJsonLd(guide, content.brand.name),
          buildBreadcrumbJsonLd([
            { name: "Home", pathname: "/" },
            { name: "Buyer Guides", pathname: "/guides" },
            { name: guide.shortTitle, pathname: `/guides/${guide.slug}` }
          ]),
          buildFaqJsonLd(guide.faqs)
        ]}
      />
      <SiteHeader brandName={content.brand.name} activePage="guides" />

      <article>
        <header className="bg-[#071016] pb-14 pt-32 text-white sm:pt-36">
          <div className="section-shell max-w-4xl">
            <Link href="/guides" className="inline-flex items-center gap-2 text-xs font-bold uppercase text-[#48a5ff] hover:underline">
              <ArrowLeft size={14} />
              All B2B Buyer Guides
            </Link>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-white/65">
              {guide.category} · Updated {guide.updatedAt} · {guide.readTime}
            </p>
            <h1 className="mt-3 text-3xl font-black leading-tight tracking-tight sm:text-5xl">{guide.title}</h1>
            <p className="mt-5 text-base leading-7 text-white/80 sm:text-lg">{guide.description}</p>
          </div>
        </header>

        <div className="section-shell grid gap-10 py-12 lg:grid-cols-[1fr_360px] lg:items-start">
          <div className="grid gap-8">
            <section className="rounded-[8px] border border-[#0d7cff]/25 bg-[#eef5ff] p-6">
              <h2 className="text-sm font-black uppercase tracking-wider text-[#0d7cff]">Key Sourcing Takeaways</h2>
              <ul className="mt-4 grid gap-3 text-sm leading-6 text-[#081422]">
                {guide.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#0d7cff]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </section>

            {guide.comparisonTable ? (
              <section className="rounded-[8px] border border-line bg-white p-6 shadow-soft">
                <h2 className="text-xl font-black text-[#081422]">{guide.comparisonTable.caption}</h2>
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b-2 border-[#081422] text-xs uppercase text-[#081422]">
                        {guide.comparisonTable.headers.map((header) => (
                          <th key={header} className="py-3 pr-4 font-black">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {guide.comparisonTable.rows.map((row) => (
                        <tr key={row[0]} className="border-b border-line last:border-0">
                          {row.map((cell, idx) => (
                            <td key={`${row[0]}-${idx}`} className={`py-3 pr-4 leading-6 ${idx === 0 ? "font-bold text-[#081422]" : "text-graphite"}`}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ) : null}

            <div className="grid gap-6 rounded-[8px] border border-line bg-white p-6 shadow-soft sm:p-8">
              {guide.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-xl font-black text-[#081422]">{section.heading}</h2>
                  <div className="mt-3 grid gap-3 text-base leading-7 text-graphite">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  {section.bullets ? (
                    <ul className="mt-4 grid gap-2.5 text-sm leading-6 text-[#081422]">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#0d7cff]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              ))}
            </div>

            <section className="rounded-[8px] border border-line bg-white p-6 shadow-soft">
              <h2 className="text-xl font-black text-[#081422]">Frequently Asked Questions</h2>
              <div className="mt-4 grid gap-4">
                {guide.faqs.map((faq) => (
                  <div key={faq.question} className="rounded-[8px] border border-line bg-[#f8fafc] p-4">
                    <h3 className="flex items-start gap-2 text-sm font-bold text-[#081422]">
                      <BadgeCheck size={17} className="mt-0.5 shrink-0 text-[#0d7cff]" />
                      <span>{faq.question}</span>
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-graphite">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <aside className="grid gap-6 lg:sticky lg:top-24">
            {relatedLine ? (
              <div className="rounded-[8px] border border-line bg-[#081422] p-5 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-[#48a5ff]">Factory Direct Supply</p>
                <h2 className="mt-2 text-lg font-black">{relatedLine.name}</h2>
                <p className="mt-2 text-xs leading-6 text-white/75">{relatedLine.tagline}</p>
                <p className="mt-3 text-xs font-semibold text-white/90">MOQ: {relatedLine.moqSummary}</p>
                <Link
                  href={`/oem/${relatedLine.slug}`}
                  className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-[6px] bg-[#0d7cff] px-4 text-xs font-bold uppercase text-white transition hover:bg-[#006be6]"
                >
                  View OEM Specs &amp; MOQ
                  <ArrowRight size={14} />
                </Link>
              </div>
            ) : null}

            <div className="rounded-[8px] border border-line bg-white p-5 shadow-soft">
              <h2 className="mb-3 text-base font-black text-[#081422]">Request a 24-Hour Factory Quote</h2>
              <InquiryForm
                compact
                categories={categories}
                initialCategory={relatedLine?.categoryLabel}
                initialProductType={relatedLine?.shortName}
                whatsappNumber={content.brand.whatsapp}
              />
            </div>

            <div className="rounded-[8px] border border-line bg-white p-5 shadow-soft">
              <h2 className="text-xs font-black uppercase tracking-wider text-[#0d7cff]">More Sourcing Guides</h2>
              <div className="mt-3 grid gap-3">
                {otherGuides.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/guides/${item.slug}`}
                    className="text-sm font-bold leading-snug text-[#081422] hover:text-[#0d7cff]"
                  >
                    {item.shortTitle}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </article>

      <SiteFooter content={content} locationPrefix="guide_detail_footer" />
    </main>
  );
}
