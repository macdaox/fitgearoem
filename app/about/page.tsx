import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Mail,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Truck
} from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd } from "@/lib/seo";
import { getSiteContent, type SiteContent } from "@/lib/site-content";
import { getWhatsAppHref } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us | Direct Fitness Equipment OEM & ODM Manufacturer",
  description:
    "Learn about FitGear OEM's factory capabilities across jump ropes, massage guns, yoga mats, yoga blocks & resistance bands for global wholesale buyers outside China.",
  alternates: { canonical: "/about" }
};

export default async function AboutPage() {
  const content = await getSiteContent();

  return (
    <main className="overflow-hidden bg-white">
      <JsonLd
        data={[
          buildOrganizationJsonLd(content),
          buildBreadcrumbJsonLd([
            { name: "Home", pathname: "/" },
            { name: "About Us", pathname: "/about" }
          ])
        ]}
      />
      <SiteHeader brandName={content.brand.name} activePage="about" />
      <AboutHero content={content} />
      <AboutIntro content={content} />
      <Capabilities content={content} />
      <FactorySection content={content} />
      <ValuesSection content={content} />
      <AboutCta content={content} />
      <SiteFooter content={content} locationPrefix="about_footer" />
    </main>
  );
}

function AboutHero({ content }: { content: SiteContent }) {
  return (
    <section className="relative min-h-screen bg-[#071016] text-white">
      <Image
        src={content.about.heroImage}
        width={1672}
        height={941}
        priority
        alt="Fitness OEM product supply and wholesale manufacturing service"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: content.about.imagePosition }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,16,22,0.96),rgba(7,16,22,0.76)_44%,rgba(7,16,22,0.16)_78%,rgba(7,16,22,0.32))]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_36%,rgba(13,124,255,0.13),transparent_34%)]" />
      <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#071016] via-[#071016]/70 to-transparent" />

      <div className="section-shell relative z-10 flex min-h-screen items-center pb-24 pt-28 lg:pt-24">
        <div className="max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#48a5ff]">{content.about.eyebrow}</p>
          <h1 className="mt-5 max-w-5xl text-4xl font-black uppercase leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {content.about.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg font-medium leading-8 text-white/80">{content.about.description}</p>
          <div className="mt-6 grid max-w-xl grid-cols-2 gap-3 text-sm font-semibold text-white/80 sm:grid-cols-3">
            {content.about.stats.map((stat) => (
              <span key={`${stat.value}-${stat.label}`} className="inline-flex items-start gap-2">
                <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-[#1d82ff]" />
                <span>
                  <strong className="block text-white">{stat.value}</strong>
                  {stat.label}
                </span>
              </span>
            ))}
          </div>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#inquiry"
              className="inline-flex h-[52px] items-center justify-center gap-3 rounded-[6px] bg-[#0d7cff] px-7 text-sm font-bold uppercase text-white shadow-[0_12px_30px_rgba(13,124,255,0.28)] transition hover:bg-[#006be6]"
            >
              <Mail size={18} />
              {content.about.primaryCta}
            </Link>
            <a
              href={getWhatsAppHref(undefined, content.brand.whatsapp)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-[52px] items-center justify-center gap-3 rounded-[6px] border border-white/30 bg-white/5 px-7 text-sm font-bold uppercase text-white backdrop-blur transition hover:border-white hover:bg-white/10"
            >
              <MessageCircle size={18} />
              {content.about.secondaryCta}
            </a>
            <Link
              href="/oem"
              className="inline-flex h-[52px] items-center justify-center gap-3 rounded-[6px] border border-white/30 bg-white/5 px-7 text-sm font-bold uppercase text-white backdrop-blur transition hover:border-white hover:bg-white/10"
            >
              OEM Programs
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutIntro({ content }: { content: SiteContent }) {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="section-shell grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-end">
        <div>
          <p className="eyebrow">{content.about.introEyebrow}</p>
          <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight text-ink sm:text-5xl">
            {content.about.introTitle}
          </h2>
          <p className="mt-6 max-w-3xl text-base leading-8 text-graphite">{content.about.introText}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
          {content.about.stats.map((stat) => (
            <div key={`${stat.value}-${stat.label}`} className="rounded-[8px] border border-line bg-mist p-5">
              <p className="text-3xl font-semibold text-ink">{stat.value}</p>
              <p className="mt-2 text-sm leading-6 text-graphite">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities({ content }: { content: SiteContent }) {
  const icons = [PackageCheck, Sparkles, Truck];

  return (
    <section className="bg-mist py-20 sm:py-28">
      <div className="section-shell">
        <div className="max-w-3xl">
          <p className="eyebrow">{content.about.capabilitiesEyebrow}</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight text-ink sm:text-5xl">{content.about.capabilitiesTitle}</h2>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {content.about.capabilities.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <article key={item.title} className="rounded-[8px] border border-line bg-white p-6 shadow-soft">
                <Icon size={26} className="text-ocean" />
                <h3 className="mt-5 text-xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-graphite">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FactorySection({ content }: { content: SiteContent }) {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="section-shell grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="overflow-hidden rounded-[8px] bg-mist">
          <Image
            src={content.about.factoryImage}
            width={1672}
            height={941}
            alt="OEM fitness products and packaging options"
            className="aspect-[4/3] h-full w-full object-cover"
          />
        </div>
        <div>
          <p className="eyebrow">{content.about.factoryEyebrow}</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight text-ink sm:text-5xl">{content.about.factoryTitle}</h2>
          <p className="mt-6 text-base leading-8 text-graphite">{content.about.factoryText}</p>
          <div className="mt-8 grid gap-3">
            {content.about.processSteps.map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-[8px] border border-line bg-white px-4 py-3 shadow-soft">
                <BadgeCheck size={19} className="text-ocean" />
                <span className="text-sm font-semibold text-ink">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ValuesSection({ content }: { content: SiteContent }) {
  return (
    <section className="bg-ink py-20 text-white sm:py-28">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-volt">{content.about.valuesEyebrow}</p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">{content.about.valuesTitle}</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {content.about.values.map((value) => (
            <div key={value} className="rounded-[8px] border border-white/12 bg-white/8 px-5 py-4">
              <ShieldCheck size={20} className="text-volt" />
              <p className="mt-3 text-sm font-semibold leading-6 text-white/86">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutCta({ content }: { content: SiteContent }) {
  return (
    <section className="bg-mist py-20 sm:py-28">
      <div className="section-shell">
        <div className="grid gap-8 rounded-[8px] border border-line bg-white p-7 shadow-soft sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="eyebrow">{content.about.ctaEyebrow}</p>
            <h2 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight text-ink sm:text-5xl">{content.about.ctaTitle}</h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-graphite">{content.about.ctaDescription}</p>
          </div>
          <Link
            href="/#inquiry"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-ink px-6 text-sm font-semibold text-white transition hover:bg-graphite"
          >
            {content.about.ctaButton}
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
