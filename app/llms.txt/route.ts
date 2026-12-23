import { getProductCatalog } from "@/lib/product-catalog";
import { BUYER_GUIDES, CORE_PRODUCT_LINES, absoluteUrl, getSiteUrl } from "@/lib/seo";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export async function GET() {
  const siteUrl = getSiteUrl();
  let brandName = "FitGear OEM";
  let email = "sales@fitgearoem.com";
  let whatsapp = "+86 156 1867 5393";
  let dynamicProducts: Array<{ name: string; code?: string; href: string }> = [];

  try {
    const content = await getSiteContent();
    brandName = content.brand.name || brandName;
    email = content.brand.email || email;
    whatsapp = content.brand.whatsapp || whatsapp;
    const catalog = getProductCatalog(content);
    dynamicProducts = [...catalog.series, ...catalog.featured, ...catalog.kids];
  } catch {
    // Fallback to static summary if KV/R2 is unavailable during build/edge check.
  }

  const lines: string[] = [
    `# ${brandName}`,
    "",
    `> Factory-direct B2B OEM/ODM fitness equipment manufacturer serving global wholesale buyers, fitness brands, importers, gym chains, and Amazon FBA sellers outside mainland China.`,
    "",
    `Website: ${siteUrl}`,
    `Contact Email: ${email}`,
    `WhatsApp: ${whatsapp}`,
    `Target Markets: Global (North America, Europe, UK, Australia, Middle East, Latin America, APAC — excluding mainland China)`,
    `Trade Terms: EXW, FOB, CIF, Global DDP (Air Freight, Sea Freight, Express)`,
    `Certifications Supported: ISO 9001, BSCI, CE, FCC, RoHS, UKCA, REACH, SGS, EN71/CPSIA (Kids), UN38.3/MSDS (Lithium Batteries)`,
    `Typical Lead Times: 5-10 days custom sampling | 15-25 days accessories mass production | 20-30 days massage guns mass production`,
    "",
    "## Core OEM / ODM Product Lines",
    ...CORE_PRODUCT_LINES.map(
      (line) =>
        `- [${line.name}](${absoluteUrl(`/oem/${line.slug}`)}): ${line.tagline} MOQ: ${line.moqSummary}. Certifications: ${line.certifications.join(", ")}.`
    ),
    "",
    "## Key Pages",
    `- [Homepage](${absoluteUrl("/")}) — Factory overview, 5 core product lines, certifications, and wholesale quote form`,
    `- [OEM / ODM Custom Manufacturing](${absoluteUrl("/oem")}) — Private label MOQ tiers, logo/packaging options, QC workflow, and global DDP shipping`,
    `- [Full Product Catalog](${absoluteUrl("/products")}) — Browse current wholesale models and series`,
    `- [B2B Sourcing & Buyer Guides](${absoluteUrl("/guides")}) — Procurement guides comparing materials, certifications, MOQs, and FBA bundles`,
    `- [About Us & Factory Capabilities](${absoluteUrl("/about")}) — Manufacturing background, export workflow, and company standards`,
    "",
    "## B2B Buyer Guides",
    ...BUYER_GUIDES.map((guide) => `- [${guide.title}](${absoluteUrl(`/guides/${guide.slug}`)}): ${guide.description}`)
  ];

  if (dynamicProducts.length > 0) {
    lines.push("", "## Featured Catalog Models");
    for (const item of dynamicProducts.slice(0, 25)) {
      const code = item.code ? ` (Model ${item.code})` : "";
      lines.push(`- [${item.name}${code}](${absoluteUrl(item.href)})`);
    }
  }

  return new Response(`${lines.join("\n")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600"
    }
  });
}
