import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BadgeCheck, CheckCircle2, Clock, PackageCheck, ShieldCheck } from "lucide-react";
import { InquiryForm } from "@/components/InquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getProductCatalog } from "@/lib/product-catalog";
import {
  BUYER_GUIDES,
  CORE_PRODUCT_LINES,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  buildProductJsonLd,
  getCoreProductLine,
  mergeInquiryCategories
} from "@/lib/seo";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ category: string }>;
};

export function generateStaticParams() {
  return CORE_PRODUCT_LINES.map((line) => ({ category: line.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const line = getCoreProductLine(category);
  if (!line) return {};

  return {
    title: line.seoTitle,
    description: line.seoDescription,
    keywords: line.keywords,
    alternates: { canonical: `/oem/${line.slug}` },
    openGraph: {
      title: line.seoTitle,
      description: line.seoDescription,
      images: [line.heroImage],
      type: "website"
    }
  };
}

export default async function OemCategoryPage({ params }: Props) {
  const { category } = await params;
  const line = getCoreProductLine(category);
  if (!line) notFound();

  const content = await getSiteContent();
  const catalog = getProductCatalog(content);
  const allCatalogItems = [...catalog.series, ...catalog.featured, ...catalog.kids];
  const matchedProducts = allCatalogItems.filter((item) => {
    const haystack = `${item.name} ${item.description || ""} ${item.code || ""}`.toLowerCase();
    return line.matchTerms.some((term) => haystack.includes(term));
  });

  const relatedGuides = BUYER_GUIDES.filter(
    (guide) => guide.relatedLineSlug === line.slug || guide.slug === "how-to-choose-fitness-equipment-oem-odm-factory"
  ).slice(0, 3);
  const otherLines = CORE_PRODUCT_LINES.filter((item) => item.slug !== line.slug);
  const inquiryCategories = mergeInquiryCategories(content.homeProducts.categories.map((c) => c.name));

  return (
    <main className="min-h-screen bg-[#f4f7fb]">
      <JsonLd
        data={[
          buildOrganizationJsonLd(content),
          buildBreadcrumbJsonLd([
            { name: "Home", pathname: "/" },
            { name: "OEM / ODM Service", pathname: "/oem" },
            { name: line.shortName, pathname: `/oem/${line.slug}` }
          ]),
          buildProductJsonLd({
            name: line.name,
            description: line.seoDescription,
            image: line.heroImage,
            pathname: `/oem/${line.slug}`,
            category: line.categoryLabel,
            brandName: content.brand.name
          }),
          buildFaqJsonLd(line.faqs)
        ]}
      />
      <SiteHeader brandName={content.brand.name} activePage="oem" />

      <section className="relative overflow-hidden bg-[#071016] pb-16 pt-32 text-white sm:pb-20 sm:pt-36">
        <div className="section-shell grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-white/60">
              <Link href="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <Link href="/oem" className="hover:text-white">OEM / ODM</Link>
              <span>/</span>
              <span className="text-white">{line.shortName}</span>
            </nav>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#48a5ff]">
              Factory-Direct B2B Wholesale · Global Export
            </p>
            <h1 className="mt-4 text-3xl font-black uppercase leading-[1.08] tracking-tight sm:text-5xl">
              {line.h1}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/80">{line.intro}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-[8px] border border-white/12 bg-white/5 p-3.5">
                <p className="flex items-center gap-1.5 text-[0.7rem] font-bold uppercase text-[#48a5ff]">
                  <PackageCheck size={14} /> MOQ Range
                </p>
                <p className="mt-1 text-xs font-semibold leading-5 text-white">{line.moqSummary}</p>
              </div>
              <div className="rounded-[8px] border border-white/12 bg-white/5 p-3.5">
                <p className="flex items-center gap-1.5 text-[0.7rem] font-bold uppercase text-[#48a5ff]">
                  <Clock size={14} /> Lead Time
                </p>
                <p className="mt-1 text-xs font-semibold leading-5 text-white">
                  Sample: {line.sampleLeadTime} · Bulk: {line.productionLeadTime}
                </p>
              </div>
              <div className="rounded-[8px] border border-white/12 bg-white/5 p-3.5">
                <p className="flex items-center gap-1.5 text-[0.7rem] font-bold uppercase text-[#48a5ff]">
                  <ShieldCheck size={14} /> Compliance
                </p>
                <p className="mt-1 text-xs font-semibold leading-5 text-white">{line.certifications.join(", ")}</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#category-rfq"
                className="inline-flex h-12 items-center gap-2 rounded-[6px] bg-[#0d7cff] px-6 text-sm font-bold uppercase text-white transition hover:bg-[#006be6]"
              >
                Request {line.shortName} Quote
                <ArrowRight size={17} />
              </a>
              <Link
                href="/products"
                className="inline-flex h-12 items-center gap-2 rounded-[6px] border border-white/25 bg-white/5 px-6 text-sm font-bold uppercase text-white transition hover:border-white"
              >
                Browse Full Catalog
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-[8px] border border-white/15 bg-white/5">
            <Image
              src={line.heroImage}
              width={900}
              height={680}
              priority
              alt={`${line.name} wholesale factory supply`}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="section-shell">
          <h2 className="text-2xl font-black uppercase tracking-tight text-[#081422] sm:text-3xl">
            Popular {line.shortName} Product Configurations
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {line.subTypes.map((sub) => (
              <article key={sub.name} className="rounded-[8px] border border-line bg-white p-6 shadow-soft">
                <h3 className="text-lg font-black text-[#081422]">{sub.name}</h3>
                <p className="mt-2 text-sm font-semibold text-[#0d7cff]">{sub.highlight}</p>
                <p className="mt-3 text-sm leading-6 text-graphite">{sub.specs}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {matchedProducts.length > 0 ? (
        <section className="bg-white py-14">
          <div className="section-shell">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-2xl font-black uppercase tracking-tight text-[#081422]">
                Current {line.shortName} Catalog Models
              </h2>
              <Link href="/products" className="inline-flex items-center gap-2 text-xs font-black uppercase text-[#0d7cff]">
                View All Products <ArrowRight size={14} />
              </Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {matchedProducts.slice(0, 8).map((item) => (
                <Link
                  key={item.slug}
                  href={item.href}
                  className="group overflow-hidden rounded-[8px] border border-line bg-[#f8fafc] transition hover:shadow-soft"
                >
                  <Image
                    src={item.image}
                    width={520}
                    height={390}
                    alt={`${item.name} wholesale OEM model`}
                    className="aspect-[4/3] w-full bg-white object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-sm font-bold text-[#081422] group-hover:text-[#0d7cff]">{item.name}</h3>
                    {item.code ? <p className="mt-1 text-xs font-semibold text-graphite">Model {item.code}</p> : null}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="py-14 sm:py-16">
        <div className="section-shell grid gap-8 lg:grid-cols-2">
          <div className="rounded-[8px] border border-line bg-white p-6 shadow-soft">
            <h2 className="text-xl font-black uppercase text-[#081422]">Technical Specifications &amp; OEM Capabilities</h2>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <tbody>
                  {line.specs.map(([label, value]) => (
                    <tr key={label} className="border-b border-line last:border-0">
                      <th className="w-40 py-3 pr-4 align-top font-bold text-[#081422]">{label}</th>
                      <td className="py-3 leading-6 text-graphite">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-[8px] border border-line bg-white p-6 shadow-soft">
            <h2 className="text-xl font-black uppercase text-[#081422]">MOQ &amp; Private Label Customization Tiers</h2>
            <div className="mt-5 grid gap-4">
              {line.moqTiers.map((tier) => (
                <div key={tier.tier} className="rounded-[8px] border border-line bg-[#f8fafc] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-sm font-black text-[#081422]">{tier.tier}</h3>
                    <span className="rounded bg-[#eef5ff] px-2.5 py-1 text-xs font-black text-[#0d7cff]">{tier.moq}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-graphite">{tier.scope}</p>
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-[#081422]">
                    <CheckCircle2 size={14} className="text-[#0d7cff]" />
                    Estimated Lead Time: {tier.leadTime}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="section-shell">
          <h2 className="text-2xl font-black uppercase tracking-tight text-[#081422] sm:text-3xl">
            {line.shortName} OEM Buyer FAQs
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {line.faqs.map((faq) => (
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

      <section id="category-rfq" className="py-14 sm:py-16">
        <div className="section-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="eyebrow">Factory Quotation</p>
            <h2 className="mt-3 text-3xl font-black text-[#081422] sm:text-4xl">
              Request Wholesale {line.shortName} Pricing
            </h2>
            <p className="mt-4 text-sm leading-7 text-graphite sm:text-base">
              Tell us your target model, order quantity, custom logo/packaging requirements, and destination country. Our
              export team responds with FOB/DDP pricing and sample options within 24 hours.
            </p>
            {relatedGuides.length > 0 ? (
              <div className="mt-7 rounded-[8px] border border-line bg-white p-5">
                <p className="text-xs font-black uppercase tracking-wider text-[#0d7cff]">Related Sourcing Guides</p>
                <div className="mt-3 grid gap-2.5">
                  {relatedGuides.map((guide) => (
                    <Link
                      key={guide.slug}
                      href={`/guides/${guide.slug}`}
                      className="inline-flex items-center justify-between gap-2 text-sm font-semibold text-[#081422] hover:text-[#0d7cff]"
                    >
                      <span>{guide.shortTitle}</span>
                      <ArrowRight size={14} className="shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          <InquiryForm
            categories={inquiryCategories}
            initialCategory={line.categoryLabel}
            initialProductType={line.shortName}
            whatsappNumber={content.brand.whatsapp}
          />
        </div>
      </section>

      <section className="border-t border-line bg-white py-12">
        <div className="section-shell">
          <h2 className="text-lg font-black uppercase text-[#081422]">Explore Other Core OEM Product Lines</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {otherLines.map((other) => (
              <Link
                key={other.slug}
                href={`/oem/${other.slug}`}
                className="flex items-center justify-between rounded-[8px] border border-line bg-[#f8fafc] px-4 py-3.5 text-sm font-bold text-[#081422] transition hover:border-[#0d7cff] hover:text-[#0d7cff]"
              >
                <span>{other.name}</span>
                <ArrowRight size={15} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter content={content} locationPrefix={`oem_${line.slug}_footer`} />
    </main>
  );
}
