import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { getProductCatalog } from "@/lib/product-catalog";
import { CORE_PRODUCT_LINES, buildBreadcrumbJsonLd, cleanDisplayText } from "@/lib/seo";
import { getSiteContent } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Wholesale Fitness Equipment Catalog | Jump Ropes, Massage Guns, Yoga Mats, Yoga Blocks & Resistance Bands",
  description:
    "Browse factory-direct B2B OEM/ODM jump ropes, massage guns, yoga mats, yoga blocks, resistance bands, and kids fitness products for global wholesale buyers.",
  alternates: { canonical: "/products" }
};

export default async function ProductsPage() {
  const content = await getSiteContent();
  const catalog = getProductCatalog(content);
  const sections = [
    { id: "series", title: content.homeProducts.categoriesTitle, items: catalog.series },
    { id: "featured", title: content.homeProducts.featuredTitle, items: catalog.featured },
    { id: "kids", title: content.homeProducts.kidsTitle, items: catalog.kids }
  ].filter(({ items }) => items.length);

  return (
    <main className="min-h-screen bg-mist pb-16">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", pathname: "/" },
          { name: "Product Catalog", pathname: "/products" }
        ])}
      />
      <div className="bg-[#071016] py-12 text-white sm:py-16">
        <div className="section-shell">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#48a5ff]">Factory Direct B2B Wholesale</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Wholesale Fitness Equipment Catalog</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/75 sm:text-base">
            Explore our 5 core OEM manufacturing programs and factory catalog models with custom logos, Pantone colors,
            retail/Amazon FBA packaging, and global DDP shipping.
          </p>
          <nav aria-label="Product collections" className="mt-6 flex flex-wrap gap-2">
            <a href="#core-oem" className="rounded-md bg-[#0d7cff] px-3 py-2 text-sm font-semibold text-white hover:bg-[#006be6]">
              5 Core OEM Programs
            </a>
            {sections.map(({ id, title }) => (
              <a key={id} href={`#${id}`} className="rounded-md border border-white/25 px-3 py-2 text-sm font-semibold hover:bg-white/10">
                {title}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="section-shell grid gap-12 pt-10">
        <section id="core-oem" className="scroll-mt-24">
          <h2 className="text-2xl font-black tracking-tight text-ink">Core OEM / ODM Product Lines</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CORE_PRODUCT_LINES.map((line) => (
              <Link
                key={line.slug}
                href={`/oem/${line.slug}`}
                className="group flex flex-col justify-between rounded-lg border border-line bg-white p-5 transition hover:border-[#0d7cff] hover:shadow-soft"
              >
                <div>
                  <p className="text-[0.68rem] font-black uppercase tracking-wider text-[#0d7cff]">
                    {line.moqSummary.split("/")[0].trim()}
                  </p>
                  <h3 className="mt-2 text-base font-black text-ink group-hover:text-[#0d7cff]">{line.shortName}</h3>
                  <p className="mt-2 text-xs leading-5 text-graphite">{line.tagline}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-black uppercase text-[#006be6]">
                  View OEM Specs
                  <ArrowRight aria-hidden="true" size={14} className="transition group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        {sections.map(({ id, title, items }) => (
          <section id={id} key={id} className="scroll-mt-24">
            <h2 className="text-2xl font-black tracking-tight text-ink">{title}</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {items.map((item) => {
                const cleanName = cleanDisplayText(item.name);
                return (
                  <Link key={item.slug} href={item.href} className="group flex flex-col overflow-hidden rounded-lg border border-line bg-white transition hover:shadow-soft">
                    <Image src={item.image} alt={`${cleanName} OEM wholesale product`} width={600} height={450} sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw" className="aspect-[4/3] w-full bg-mist object-cover" />
                    <div className="flex flex-1 items-center justify-between gap-3 p-4">
                      <div>
                        <h3 className="font-bold text-ink">{cleanName}</h3>
                        {item.code && <p className="mt-1 text-sm text-graphite">{item.code}</p>}
                      </div>
                      <ArrowRight aria-hidden="true" size={18} className="shrink-0 text-[#006be6] transition group-hover:translate-x-1" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
