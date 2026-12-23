import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type ActiveNavPage = "home" | "products" | "oem" | "guides" | "about";

export function SiteHeader({ brandName, activePage }: { brandName: string; activePage: ActiveNavPage }) {
  const isHome = activePage === "home";
  const quoteHref = isHome ? "#inquiry" : "/#inquiry";
  const activeClass = "border-b-2 border-[#1d82ff] py-6 text-white";
  const linkClass = "py-6 transition hover:text-white";
  const brandParts = brandName.trim().split(/\s+/);
  const firstWord = brandParts[0] || "FitGear";
  const restWords = brandParts.slice(1).join(" ") || "OEM";

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#071016]/88 px-4 backdrop-blur-xl">
      <nav aria-label="Main navigation" className="mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between gap-5">
        <Link href="/" className="grid leading-none text-white">
          <span className="text-2xl font-black uppercase italic tracking-tight">
            {firstWord} <span className="text-[#1d82ff]">{restWords}</span>
          </span>
          <span className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-white/75">
            Fitness Equipment Manufacturer
          </span>
        </Link>

        <div className="hidden items-center gap-7 text-xs font-bold uppercase tracking-[0.04em] text-white/75 lg:flex">
          <Link href="/" aria-current={activePage === "home" ? "page" : undefined} className={activePage === "home" ? activeClass : linkClass}>
            Home
          </Link>
          <Link
            href="/products"
            aria-current={activePage === "products" ? "page" : undefined}
            className={activePage === "products" ? activeClass : linkClass}
          >
            Products
          </Link>
          <Link
            href="/oem"
            aria-current={activePage === "oem" ? "page" : undefined}
            className={activePage === "oem" ? activeClass : linkClass}
          >
            OEM / ODM
          </Link>
          <Link
            href="/guides"
            aria-current={activePage === "guides" ? "page" : undefined}
            className={activePage === "guides" ? activeClass : linkClass}
          >
            Buyer Guides
          </Link>
          <Link
            href="/about"
            aria-current={activePage === "about" ? "page" : undefined}
            className={activePage === "about" ? activeClass : linkClass}
          >
            About Us
          </Link>
          <a href={quoteHref} className={linkClass}>
            Contact Us
          </a>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={quoteHref}
            className="hidden h-10 items-center gap-2 rounded-[6px] bg-[#0d7cff] px-4 text-xs font-bold uppercase text-white shadow-[0_10px_24px_rgba(13,124,255,0.25)] transition hover:bg-[#006be6] sm:inline-flex"
          >
            Get Factory Quote
          </a>
          <Link
            href="/oem"
            className="hidden h-10 items-center gap-2 rounded-[6px] border border-white/28 px-4 text-xs font-bold uppercase text-white transition hover:border-white sm:inline-flex"
          >
            OEM Programs
          </Link>
          <a
            href={quoteHref}
            className="inline-flex h-10 items-center gap-1 rounded-[6px] bg-[#0d7cff] px-3 text-xs font-bold uppercase text-white sm:hidden"
          >
            Quote
            <ChevronRight size={16} />
          </a>
        </div>
      </nav>
    </header>
  );
}
