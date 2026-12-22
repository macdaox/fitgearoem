import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteContent } from "@/lib/site-content";

export const dynamic = "force-dynamic";

export default async function ProductsLayout({ children }: { children: ReactNode }) {
  const content = await getSiteContent();

  return (
    <>
      <SiteHeader brandName={content.brand.name} activePage="products" />
      <div className="pt-[72px]">{children}</div>
      <SiteFooter content={content} locationPrefix="products_footer" />
    </>
  );
}
