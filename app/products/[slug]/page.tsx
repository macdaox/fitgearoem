import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { InquiryForm } from "@/components/InquiryForm";
import { JsonLd } from "@/components/JsonLd";
import { getProductCatalog } from "@/lib/product-catalog";
import {
  buildBreadcrumbJsonLd,
  buildProductJsonLd,
  cleanDisplayText,
  mergeInquiryCategories
} from "@/lib/seo";
import { getSiteContent } from "@/lib/site-content";

type ProductPageProps = { params: Promise<{ slug: string }> };

async function getProduct(slug: string) {
  const content = await getSiteContent();
  const catalog = getProductCatalog(content);
  const product = [...catalog.series, ...catalog.featured, ...catalog.kids].find((item) => item.slug === slug);
  if (!product) notFound();

  return { content, product };
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { product } = await getProduct(slug);
  const cleanName = cleanDisplayText(product.name);
  const description =
    product.description ||
    `Factory-direct OEM/ODM ${cleanName} for global wholesale buyers. Custom logo, Pantone colors, retail/Amazon FBA packaging & DDP shipping.`;

  return {
    title: `${cleanName} | Wholesale OEM Manufacturer`,
    description,
    alternates: { canonical: `/products/${encodeURIComponent(product.slug)}` },
    openGraph: {
      title: `${cleanName} | Wholesale OEM Manufacturer`,
      description,
      images: [product.image],
      type: "website"
    }
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { content, product } = await getProduct((await params).slug);
  const cleanName = cleanDisplayText(product.name);
  const categories = mergeInquiryCategories(content.homeProducts.categories.map(({ name }) => name));
  const description =
    product.description ||
    `Factory-direct OEM/ODM ${cleanName} with private-label logo customization, retail packaging, and global wholesale export shipping.`;

  return (
    <main className="min-h-screen bg-mist py-8 sm:py-12">
      <JsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Home", pathname: "/" },
            { name: "Products", pathname: "/products" },
            { name: cleanName, pathname: `/products/${encodeURIComponent(product.slug)}` }
          ]),
          buildProductJsonLd({
            name: cleanName,
            description,
            image: product.image,
            pathname: `/products/${encodeURIComponent(product.slug)}`,
            sku: product.code,
            brandName: content.brand.name
          })
        ]}
      />
      <div className="section-shell">
        <Link href={`/products#${product.group}`} className="inline-flex items-center gap-2 text-sm font-bold text-[#006be6] hover:underline">
          <ArrowLeft aria-hidden="true" size={16} />
          Back to Product Catalog
        </Link>
        <div className="mt-5 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="grid gap-4">
            <div className="overflow-hidden rounded-lg border border-line bg-white">
              <Image src={product.image} alt={`${cleanName} OEM wholesale product`} width={900} height={750} sizes="(min-width: 1024px) 50vw, 100vw" className="aspect-[6/5] w-full object-contain" />
            </div>
            <div className="rounded-lg border border-line bg-white p-5">
              <h2 className="text-sm font-black uppercase tracking-wider text-[#081422]">B2B OEM Supply Highlights</h2>
              <ul className="mt-3 grid gap-2 text-sm text-graphite sm:grid-cols-2">
                {[
                  "MOQ from 100–300 pcs (Logo OEM)",
                  "Custom Pantone colors & retail box",
                  "5–7 days physical sample service",
                  "15–25 days bulk production lead time",
                  "ISO / BSCI / CE / RoHS / REACH support",
                  "EXW, FOB, CIF & Global DDP delivery"
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[#0d7cff]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <h1 className="text-3xl font-black tracking-tight text-ink sm:text-4xl">{cleanName}</h1>
            {product.code && <p className="mt-2 text-sm font-semibold text-graphite">Model {product.code}</p>}
            <p className="mt-4 whitespace-pre-line text-base leading-7 text-graphite">{description}</p>
            <section className="mt-6 rounded-lg border border-line bg-white p-5 shadow-soft">
              <h2 className="mb-4 text-lg font-bold text-ink">Request a Wholesale Quote</h2>
              <InquiryForm
                compact
                categories={categories}
                initialCategory={product.group === "series" ? cleanName : undefined}
                initialProductType={cleanName}
                whatsappNumber={content.brand.whatsapp}
              />
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
