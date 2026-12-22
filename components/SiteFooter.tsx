import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { FooterSubscribeForm } from "@/components/FooterSubscribeForm";
import { TrackedLink } from "@/components/TrackedLink";
import { CORE_PRODUCT_LINES, normalizeSocialUrl } from "@/lib/seo";
import type { SiteContent } from "@/lib/site-content";
import { getWhatsAppHref } from "@/lib/site-data";

export function SiteFooter({ content, locationPrefix = "footer" }: { content: SiteContent; locationPrefix?: string }) {
  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Product Catalog", href: "/products" },
    { label: "OEM / ODM Service", href: "/oem" },
    { label: "B2B Buyer Guides", href: "/guides" },
    { label: "About Us", href: "/about" },
    { label: "Request Quote", href: "/#inquiry" }
  ];

  const tiktokUrl = normalizeSocialUrl(content.brand.tiktok, "tiktok");
  const instagramUrl = normalizeSocialUrl(content.brand.instagram, "instagram");
  const facebookUrl = normalizeSocialUrl(content.brand.facebook, "facebook");

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <Image
        src="/images/training-set.jpg"
        width={1600}
        height={900}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.18]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#071016]/96 via-[#071016]/92 to-[#071016]/96" />
      <div className="absolute inset-x-0 top-0 h-px bg-white/12" />

      <div className="section-shell relative z-10 py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.45fr_0.9fr_1.1fr_1.45fr_1.3fr]">
          <div>
            <Link href="/" className="text-2xl font-black uppercase italic tracking-tight text-white sm:text-3xl">
              {content.brand.name}
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-7 text-white/70">
              {content.brand.name} is a factory-direct B2B OEM/ODM manufacturer of jump ropes, massage guns, yoga mats,
              yoga blocks, and resistance bands serving global brands, importers, gyms, and Amazon sellers outside mainland China.
            </p>
            <div className="mt-7 flex items-center gap-3">
              <FooterSocialLink href={facebookUrl} label="Facebook" location={locationPrefix}>
                <FacebookIcon />
              </FooterSocialLink>
              <FooterSocialLink href={instagramUrl} label="Instagram" location={locationPrefix}>
                <InstagramIcon />
              </FooterSocialLink>
              <FooterSocialLink href={tiktokUrl} label="TikTok" location={locationPrefix}>
                <TikTokIcon />
              </FooterSocialLink>
            </div>
          </div>

          <FooterColumn title="Quick Links">
            {quickLinks.map((link) => (
              <Link key={link.label} href={link.href} className="footer-link">
                {link.label}
              </Link>
            ))}
          </FooterColumn>

          <FooterColumn title="OEM Product Lines">
            {CORE_PRODUCT_LINES.map((line) => (
              <Link key={line.slug} href={`/oem/${line.slug}`} className="footer-link">
                {line.name}
              </Link>
            ))}
          </FooterColumn>

          <FooterColumn title="Contact Us">
            <div className="grid gap-3 text-sm leading-6 text-white/70">
              <TrackedLink
                href={`mailto:${content.brand.email}`}
                eventProperties={{ contact_method: "email", location: locationPrefix }}
                className="transition hover:text-white"
              >
                Email: {content.brand.email}
              </TrackedLink>
              <TrackedLink
                href={getWhatsAppHref(undefined, content.brand.whatsapp)}
                target="_blank"
                rel="noreferrer"
                eventProperties={{ contact_method: "whatsapp", location: locationPrefix }}
                className="transition hover:text-white"
              >
                WhatsApp: {content.brand.whatsapp}
              </TrackedLink>
              <p>OEM / ODM: Custom logo, Pantone colors, retail boxes, Amazon FBA labels &amp; bulk production.</p>
              <p>Export Terms: EXW, FOB, CIF &amp; Global DDP Air/Sea Shipping.</p>
            </div>
          </FooterColumn>

          <FooterColumn title="Newsletter">
            <p className="text-sm leading-6 text-white/70">Subscribe to get new catalog releases and B2B OEM sourcing notes.</p>
            <FooterSubscribeForm />
          </FooterColumn>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-center text-sm text-white/60 sm:flex-row">
          <p>© 2026 {content.brand.name}. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-white/55">
            <Link href="/oem" className="transition hover:text-white">OEM/ODM Service</Link>
            <Link href="/guides" className="transition hover:text-white">Sourcing Guides</Link>
            <a href="/sitemap.xml" className="transition hover:text-white">Sitemap</a>
            <a href="/llms.txt" className="transition hover:text-white">llms.txt</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-sm font-bold uppercase tracking-[0.08em] text-white">{title}</p>
      <div className="mt-6 grid gap-3 text-sm text-white/70">{children}</div>
    </div>
  );
}

function FooterSocialLink({
  href,
  label,
  location,
  children
}: {
  href: string;
  label: string;
  location: string;
  children: ReactNode;
}) {
  if (!href) return null;

  return (
    <TrackedLink
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      eventProperties={{ contact_method: label.toLowerCase(), location }}
      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/80 transition hover:-translate-y-0.5 hover:border-[#0d7cff] hover:bg-[#0d7cff] hover:text-white"
    >
      {children}
    </TrackedLink>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
      <path d="M16.7 3c.3 2.2 1.6 3.8 3.8 4v3.1a7.4 7.4 0 0 1-3.7-1.1v5.7c0 3.7-2.5 6.3-6 6.3A5.8 5.8 0 0 1 5 15.2c0-3.3 2.6-5.8 5.9-5.8.4 0 .8 0 1.1.1v3.3a3 3 0 0 0-1.2-.2 2.5 2.5 0 0 0-2.6 2.6 2.5 2.5 0 0 0 2.5 2.5c1.6 0 2.6-1 2.6-2.9V3h3.4Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <circle cx="12" cy="12" r="3.5" />
      <path d="M17.4 6.6h.01" strokeLinecap="round" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
      <path d="M14.3 8.4V6.9c0-.7.5-.9 1-.9h1.8V3.1c-.3 0-1.5-.1-2.8-.1-2.8 0-4.7 1.7-4.7 4.8v.6H6.9v3.2h2.7V21h3.5v-9.4h2.9l.5-3.2h-3.4Z" />
    </svg>
  );
}
