import type { SiteContent } from "@/lib/site-content";

export const DEFAULT_SITE_URL = "https://www.fitgearoem.com";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return DEFAULT_SITE_URL;
  try {
    const parsed = new URL(raw);
    if (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") {
      return DEFAULT_SITE_URL;
    }
    return parsed.origin.replace(/\/$/, "");
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export function absoluteUrl(pathname: string): string {
  const base = getSiteUrl();
  if (!pathname || pathname === "/") return base;
  if (/^https?:\/\//i.test(pathname)) return pathname;
  return `${base}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

export function normalizeSocialUrl(url: string, platform: "tiktok" | "instagram" | "facebook"): string {
  const trimmed = url.trim();
  if (!trimmed) return "";

  if (platform === "tiktok") {
    const match = trimmed.match(/^https?:\/\/(?:www\.)?tiktok\.com\/([a-zA-Z0-9._-]+)\/?$/i);
    if (match && !match[1].startsWith("@")) {
      return `https://www.tiktok.com/@${match[1]}`;
    }
  }

  return trimmed;
}

export function cleanDisplayText(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

export const CORE_CATEGORY_LABELS = [
  "Jump Ropes",
  "Massage Guns",
  "Yoga Mats",
  "Yoga Blocks",
  "Resistance Bands & Pullers"
] as const;

export function mergeInquiryCategories(cmsCategories: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];

  for (const raw of [...CORE_CATEGORY_LABELS, ...cmsCategories]) {
    const label = cleanDisplayText(raw);
    if (!label) continue;
    const key = label.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(label);
  }

  return result;
}

export type FaqItem = {
  question: string;
  answer: string;
};

export type CoreProductLine = {
  slug: "jump-ropes" | "massage-guns" | "yoga-mats" | "yoga-blocks" | "resistance-bands";
  name: string;
  shortName: string;
  categoryLabel: string;
  tagline: string;
  heroImage: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string;
  moqSummary: string;
  sampleLeadTime: string;
  productionLeadTime: string;
  certifications: string[];
  keywords: string[];
  matchTerms: string[];
  subTypes: Array<{
    name: string;
    highlight: string;
    specs: string;
  }>;
  specs: Array<[string, string]>;
  moqTiers: Array<{
    tier: string;
    moq: string;
    scope: string;
    leadTime: string;
  }>;
  faqs: FaqItem[];
};

export const CORE_PRODUCT_LINES: CoreProductLine[] = [
  {
    slug: "jump-ropes",
    name: "OEM / ODM Jump Ropes",
    shortName: "Jump Ropes",
    categoryLabel: "Jump Ropes",
    tagline: "Speed ropes, smart digital counters, weighted ropes, boxing ropes & kids fitness ropes.",
    heroImage: "/images/hero-jump-rope.jpg",
    seoTitle: "Wholesale Jump Rope Manufacturer | Custom Speed & Smart Jump Rope OEM",
    seoDescription:
      "Factory-direct OEM/ODM jump rope manufacturer for global fitness brands, gyms & Amazon sellers. Speed, digital, weighted & kids jump ropes with low MOQ & custom packaging.",
    h1: "Wholesale Jump Rope OEM & Private Label Manufacturer",
    intro:
      "We manufacture speed jump ropes, digital counter & smart Bluetooth jump ropes, weighted conditioning ropes, boxing PVC ropes, and kids training ropes for global brands, importers, schools, and Amazon FBA sellers outside mainland China.",
    moqSummary: "100–300 pcs (Logo OEM) / 500–1,000 pcs (Custom Color)",
    sampleLeadTime: "5–7 days",
    productionLeadTime: "15–25 days",
    certifications: ["ISO 9001", "BSCI", "CE", "RoHS", "EN71 / CPSIA (Kids)"],
    keywords: [
      "wholesale jump rope manufacturer",
      "custom speed jump rope OEM",
      "private label digital jump rope",
      "weighted jump rope factory",
      "kids jump rope supplier"
    ],
    matchTerms: ["rope", "jump"],
    subTypes: [
      {
        name: "Speed & Cross-Training Ropes",
        highlight: "360° dual ball bearings for double-unders and boxing footwork",
        specs: "CNC aluminum / PP anti-slip handles, 2.5mm–3.5mm PVC-coated steel wire cable, tool-free adjustment."
      },
      {
        name: "Digital & Smart Jump Ropes",
        highlight: "LCD counter, calorie & timer tracking, ropeless weighted ball option",
        specs: "Hall-effect magnetic sensor, cordless + wired dual mode, custom boot screen & retail box."
      },
      {
        name: "Weighted & Conditioning Ropes",
        highlight: "Heavy-duty grip and weighted handles/cables for HIIT brands",
        specs: "Removable metal weight blocks (160g–500g), thickened 5mm–9mm PVC or braided cord."
      },
      {
        name: "Kids & School Jump Ropes",
        highlight: "Safe non-toxic materials with playful colors and animal/cartoon handles",
        specs: "BPA-free TPE/PVC, beaded & soft-cord styles, custom school/retail display packaging."
      }
    ],
    specs: [
      ["Handle Materials", "CNC Aluminum Alloy, ABS/PP, Memory Foam, Silicone Sleeve"],
      ["Cable Options", "Steel Wire (PVC/TPU Coated), Solid PVC, Beaded Segments, Cordless Balls"],
      ["Bearing System", "Dual High-Speed Steel Ball Bearings (100,000+ rotation tested)"],
      ["Branding & Logo", "Laser Engraving, Silk-Screen Printing, Heat Transfer, Molded Logo"],
      ["Packaging Options", "EVA Zipper Case, Drawstring Pouch, Retail Color Box, Amazon FBA Polybag + FNSKU"],
      ["Sample / Bulk Lead Time", "5–7 Days Sampling | 15–25 Days Mass Production"],
      ["Shipping Terms", "EXW, FOB, CIF, Global DDP Air & Sea Freight (US, EU, UK, AU, Middle East, LatAm)"]
    ],
    moqTiers: [
      {
        tier: "Stock Model + Custom Logo",
        moq: "100 – 300 pcs",
        scope: "Laser/silk-screen logo on handles + custom insert card or pouch",
        leadTime: "10 – 15 days"
      },
      {
        tier: "Custom Pantone Colors & Retail Box",
        moq: "500 – 1,000 pcs",
        scope: "Custom handle/cable Pantone colors, printed color box, manual & barcode labels",
        leadTime: "18 – 25 days"
      },
      {
        tier: "Full ODM / Private Mold",
        moq: "3,000+ pcs",
        scope: "Exclusive handle industrial design, custom bearing housing or smart PCB customization",
        leadTime: "30 – 45 days"
      }
    ],
    faqs: [
      {
        question: "What is your MOQ for private label custom logo jump ropes?",
        answer:
          "For existing factory molds with custom laser-engraved or silk-screen printed logos, our MOQ starts at 100–300 pieces depending on the model. Custom Pantone handle colors and full retail color boxes typically start at 500–1,000 pieces."
      },
      {
        question: "Can you supply both wired and cordless (ropeless) digital jump ropes?",
        answer:
          "Yes. Our digital and smart jump rope models support dual-mode kits that include both a 3m adjustable steel cable and weighted cordless balls in one branded EVA case or retail gift box."
      },
      {
        question: "Do your kids jump ropes meet US and EU safety regulations?",
        answer:
          "Yes. We use phthalate-free PVC, TPE, and food-grade silicone options that can support EN71, REACH, and CPSIA testing requirements for European and North American importers."
      },
      {
        question: "Do you provide Amazon FBA packaging, FNSKU labels, and DDP shipping?",
        answer:
          "Yes. We apply FNSKU barcodes, carton labels, suffocation warnings, and ship directly via DDP air or sea freight to Amazon fulfillment centers and overseas warehouses worldwide."
      }
    ]
  },
  {
    slug: "massage-guns",
    name: "OEM / ODM Massage Guns",
    shortName: "Massage Guns",
    categoryLabel: "Massage Guns",
    tagline: "Deep-tissue brushless percussion massagers, mini travel guns & heated attachment kits.",
    heroImage: "/images/Massage gun.png",
    seoTitle: "Wholesale Massage Gun Manufacturer | OEM ODM Percussion Massager Supplier",
    seoDescription:
      "Direct OEM/ODM massage gun factory with CE, FCC, RoHS & UN38.3 export support. Brushless deep-tissue & mini massage guns with custom logo, color & EVA case packaging.",
    h1: "Wholesale Massage Gun OEM & ODM Manufacturer",
    intro:
      "Factory-direct deep-tissue and mini percussion massage guns engineered with quiet high-torque brushless motors, 100% battery aging QC, and full CE, FCC, RoHS, and UN38.3 export documentation for North American, European, UK, Australian, and global B2B buyers.",
    moqSummary: "100–300 pcs (Logo OEM) / 500–1,000 pcs (Custom Color)",
    sampleLeadTime: "5–10 days",
    productionLeadTime: "20–30 days",
    certifications: ["ISO 9001", "BSCI", "CE", "FCC", "RoHS", "UN38.3 / MSDS"],
    keywords: [
      "massage gun OEM manufacturer",
      "wholesale percussion massager factory",
      "private label massage gun CE FCC RoHS",
      "mini massage gun ODM supplier",
      "deep tissue massage gun bulk"
    ],
    matchTerms: ["massage", "recovery", "gun", "percussion"],
    subTypes: [
      {
        name: "Pro Deep-Tissue Massage Guns",
        highlight: "10mm–16mm amplitude with high stall force for gyms & physical therapy",
        specs: "High-torque brushless motor (24W–60W), 20–30 speed levels, 2000–2600mAh Li-ion battery, 4–8 massage heads."
      },
      {
        name: "Mini & Pocket Travel Massage Guns",
        highlight: "Ultra-compact aluminum or soft-touch ABS body under 500g",
        specs: "USB-C fast charging, <45dB quiet operation, 4–6 speed modes, ideal for e-commerce & corporate gifting."
      },
      {
        name: "Hot & Cold / Heated Head Massage Guns",
        highlight: "High-margin differentiation with Peltier thermal heads",
        specs: "Fast 3-second heating/cooling attachment, LED pressure/battery display, custom EVA carry case."
      }
    ],
    specs: [
      ["Motor Technology", "High-Torque Brushless DC Motor (1800–3200 RPM, <45dB low-noise design)"],
      ["Amplitude / Stroke", "6mm–8mm (Mini Travel) | 10mm–16mm (Deep Tissue Pro)"],
      ["Battery & Charging", "1500mAh–2600mAh 18650/21700 Lithium Pack, Type-C Charging, UN38.3 Air-Safe"],
      ["Shell & Finish", "Anodized Aluminum Alloy, Matte Soft-Touch ABS, Metallic Electroplated Accents"],
      ["Export Certifications", "CE, FCC, RoHS, UKCA, UN38.3, MSDS (PSE/KC support available)"],
      ["Branding & Packaging", "Logo on Body & EVA Case, Custom Retail Gift Box, Multi-Language User Manual"],
      ["Quality Control", "100% Battery Aging Test, Noise/Torque Inspection, Pre-Shipment AQL QC"]
    ],
    moqTiers: [
      {
        tier: "Private Label Stock Models",
        moq: "100 – 300 pcs",
        scope: "Custom logo on massage gun & carry case + custom sleeve or user manual",
        leadTime: "12 – 18 days"
      },
      {
        tier: "Custom Colorways & Retail Box",
        moq: "500 – 1,000 pcs",
        scope: "Pantone shell color, custom gift box, tailored attachment head set & regional plug/USB-C",
        leadTime: "20 – 30 days"
      },
      {
        tier: "Full ODM / Custom Industrial Design",
        moq: "2,000 – 5,000 pcs",
        scope: "New shell tooling, custom PCB/UI screen, proprietary attachment engineering",
        leadTime: "35 – 55 days"
      }
    ],
    faqs: [
      {
        question: "What certifications do your massage guns support for US and European imports?",
        answer:
          "Our massage gun lineup supports CE, RoHS, and UKCA for Europe/UK, FCC for the United States, plus UN38.3 and MSDS battery safety reports required for international air freight, sea freight, and Amazon FBA Hazmat review."
      },
      {
        question: "What is the minimum order quantity for custom branded massage guns?",
        answer:
          "Standard catalog models with custom silk-screen or laser logo printing start from 100–300 units. Custom Pantone body colors and custom printed retail gift boxes generally start at 500–1,000 units."
      },
      {
        question: "Can we customize the massage head combinations and carrying case?",
        answer:
          "Yes. You can choose 4, 6, or 8 attachment heads (ball, fork, bullet, flat, air-cushion, or heated head) and customize the EVA zipper case with an embossed or rubber-patch brand logo."
      },
      {
        question: "How do you control battery safety and motor quality before shipment?",
        answer:
          "Every massage gun undergoes battery charge/discharge aging tests, vibration & noise checks, stall-force verification, and final AQL inspection before export carton packing."
      }
    ]
  },
  {
    slug: "yoga-mats",
    name: "OEM / ODM Yoga Mats",
    shortName: "Yoga Mats",
    categoryLabel: "Yoga Mats",
    tagline: "Eco-friendly TPE, PU + natural rubber, natural cork & high-cushion NBR yoga mats.",
    heroImage: "/images/training-set.jpg",
    seoTitle: "Custom Yoga Mat Manufacturer | Wholesale Private Label TPE, PU & Cork OEM",
    seoDescription:
      "Factory-direct custom yoga mat OEM manufacturer for global brands & studios. TPE, PU natural rubber, cork & NBR mats with laser alignment lines, custom logo & REACH/SGS compliance.",
    h1: "Custom Yoga Mat OEM & Wholesale Manufacturer",
    intro:
      "We supply private-label yoga mats in TPE, PU + Natural Rubber, Natural Cork, Suede, and NBR for international yoga brands, fitness studios, distributors, and Amazon sellers. Full support for custom thickness, laser-engraved alignment guides, woven carry straps, and retail-ready packaging.",
    moqSummary: "100–300 pcs (Logo OEM) / 500 pcs (Custom Color/Print)",
    sampleLeadTime: "5–10 days",
    productionLeadTime: "18–28 days",
    certifications: ["ISO 9001", "BSCI", "REACH", "RoHS", "SGS Non-Toxic"],
    keywords: [
      "custom yoga mat manufacturer",
      "wholesale private label yoga mat OEM",
      "PU natural rubber yoga mat factory",
      "eco-friendly TPE yoga mat bulk supplier",
      "custom cork yoga mat wholesale"
    ],
    matchTerms: ["yoga mat", "mat", "yoga"],
    subTypes: [
      {
        name: "PU + Natural Rubber Pro Yoga Mats",
        highlight: "Ultra wet/dry grip for hot yoga & premium boutique brands",
        specs: "4mm–5mm thickness, 185×68cm oversized studio standard, laser-etched alignment lines & logo."
      },
      {
        name: "Eco-Friendly TPE Yoga Mats",
        highlight: "Lightweight, dual-color, recyclable bestseller for Amazon & retail",
        specs: "6mm–8mm cushioning, closed-cell sweat-resistant surface, custom dual-tone textures & carry strap."
      },
      {
        name: "Natural Cork + Rubber Yoga Mats",
        highlight: "Antimicrobial sustainable cork surface for eco-conscious EU/US buyers",
        specs: "4mm–6mm natural Portuguese-style cork top + tree rubber base, thermal/laser custom branding."
      },
      {
        name: "Thick NBR Fitness & Pilates Mats",
        highlight: "10mm–15mm high-cushion support for home workouts & gym floors",
        specs: "High-rebound closed-cell NBR foam, custom carry bag/strap, high-value bulk wholesale pricing."
      }
    ],
    specs: [
      ["Material Options", "PU + Natural Tree Rubber, Eco TPE, Natural Cork + Rubber, Microfiber Suede, NBR"],
      ["Standard Dimensions", "183×61cm (72\"×24\") | 185×68cm (73\"×27\") | Custom Studio Sizes"],
      ["Thickness Range", "1.5mm Travel | 4mm–5mm PU/Cork | 6mm–8mm TPE | 10mm–15mm NBR"],
      ["Logo & Alignment Craft", "Laser Engraving (PU/Cork), Silk-Screen, Heat Transfer, Embossed / Debossed"],
      ["Accessories & Bundles", "Cotton Carry Strap, Mesh/Canvas Bag, Matching Yoga Blocks & Resistance Bands"],
      ["Material Safety", "PVC-Free & Phthalate-Free options supporting REACH, RoHS & SGS non-toxic testing"],
      ["Packaging", "Custom Paper Belly Band, Shrink Film, Printed Gift Box, Master Export Carton"]
    ],
    moqTiers: [
      {
        tier: "Stock Colors + Custom Logo",
        moq: "100 – 300 pcs",
        scope: "Laser/printed brand logo + custom belly band and carry strap on stocked material colors",
        leadTime: "12 – 18 days"
      },
      {
        tier: "Custom Pantone & Alignment Print",
        moq: "500 – 1,000 pcs",
        scope: "Custom dual-color TPE or custom Pantone PU/Rubber with bespoke alignment lines & box",
        leadTime: "20 – 28 days"
      },
      {
        tier: "Full Custom Texture / Kit Program",
        moq: "1,500+ pcs",
        scope: "Exclusive embossed pattern roller, custom dimensions, bundled mat + blocks + bands set",
        leadTime: "28 – 38 days"
      }
    ],
    faqs: [
      {
        question: "Which yoga mat material is best for Amazon vs. boutique studio brands?",
        answer:
          "Dual-color 6mm TPE mats offer the best lightweight shipping cost and margin for Amazon FBA and mass retail, while 4mm–5mm PU + Natural Rubber or Cork mats command premium retail prices for boutique yoga brands and hot-yoga studios."
      },
      {
        question: "Can you laser-engrave custom alignment lines and our logo without fading?",
        answer:
          "Yes. On PU natural rubber and cork yoga mats, precision laser engraving creates permanent alignment guides and crisp brand logos that never peel or rub off during sweaty sessions."
      },
      {
        question: "Are your yoga mats free of phthalates and compliant with EU REACH standards?",
        answer:
          "Yes. Our TPE, PU + Natural Rubber, and Cork mats are PVC-free and formulated to meet EU REACH and US non-toxic material standards."
      },
      {
        question: "Can you pack a yoga mat together with yoga blocks and resistance bands in one branded kit?",
        answer:
          "Yes. Because we supply yoga mats, yoga blocks, resistance bands, and recovery tools under one roof, we can color-match and assemble complete retail-ready yoga kits to lower your sourcing and freight cost."
      }
    ]
  },
  {
    slug: "yoga-blocks",
    name: "OEM / ODM Yoga Blocks",
    shortName: "Yoga Blocks",
    categoryLabel: "Yoga Blocks",
    tagline: "High-density EVA foam & natural cork yoga blocks with beveled edges & custom logos.",
    heroImage: "/images/product-pack.jpg",
    seoTitle: "Wholesale Yoga Block Manufacturer | Custom EVA Foam & Cork Yoga Block OEM",
    seoDescription:
      "Direct OEM yoga block supplier for global fitness brands, studios & retailers. High-density EVA foam (Shore C 40–55) and natural cork yoga blocks with debossed logo & 2-pack sets.",
    h1: "Wholesale Yoga Block OEM & Private Label Manufacturer",
    intro:
      "Factory-direct high-density EVA foam and sustainable natural cork yoga blocks engineered with comfortable beveled edges, slip-resistant grip, and custom Pantone colors. Available as single blocks, 2-pack retail sets, or bundled with matching yoga straps and mats.",
    moqSummary: "200–500 pcs (Logo OEM) / 1,000 pcs (Custom Pantone Color)",
    sampleLeadTime: "5–7 days",
    productionLeadTime: "15–22 days",
    certifications: ["ISO 9001", "BSCI", "REACH", "RoHS", "SGS"],
    keywords: [
      "wholesale yoga block manufacturer",
      "custom logo EVA yoga block OEM",
      "natural cork yoga block supplier",
      "high density yoga brick bulk",
      "private label yoga block 2 pack"
    ],
    matchTerms: ["yoga block", "block", "brick", "cork"],
    subTypes: [
      {
        name: "High-Density EVA Foam Yoga Blocks",
        highlight: "Lightweight, firm support (120g–300g) in solid or marbled Pantone colors",
        specs: "Standard 9\"×6\"×4\" (23×15×10cm) or 9\"×6\"×3\", Shore C 40–55 density options, beveled edges."
      },
      {
        name: "Natural Cork Yoga Blocks",
        highlight: "Heavy, ultra-stable eco-friendly cork blocks for studios & premium brands",
        specs: "650g–950g fine-grain high-density cork, laser-etched or hot-stamped logo, natural grip."
      },
      {
        name: "Retail 2-Pack & Yoga Starter Kits",
        highlight: "Color-matched 2 blocks + D-ring cotton yoga strap in one retail box",
        specs: "Custom shrink wrap, printed color sleeve, or kraft gift box optimized for Amazon FBA dimensions."
      }
    ],
    specs: [
      ["Materials", "Closed-Cell High-Density EVA Foam (Solid / Marble) | 100% Natural Fine-Grain Cork"],
      ["Standard Sizes", "9\"×6\"×4\" (23×15×10cm) | 9\"×6\"×3\" (23×15×7.5cm) | Custom Dimensions"],
      ["EVA Density / Weight", "120g / 180g / 220g / 300g (Shore C 35° to 55° firmness options)"],
      ["Cork Weight", "650g – 950g fine-grain compressed cork (no crumbling edges)"],
      ["Logo Techniques", "Hot-Stamping / Debossing, Silk-Screen Printing, Heat Transfer, Laser Engraving (Cork)"],
      ["Packaging", "Single Shrink Wrap, 2-Pack Band/Box, Custom Kit with 8ft/10ft Cotton Yoga Strap"],
      ["Export & Compliance", "REACH & RoHS compliant odorless EVA; EXW, FOB, and Global DDP Delivery"]
    ],
    moqTiers: [
      {
        tier: "Stock Colors + Custom Logo",
        moq: "200 – 500 pcs",
        scope: "Silk-screen or laser logo on stocked EVA or cork blocks + custom insert/label",
        leadTime: "10 – 15 days"
      },
      {
        tier: "Custom Pantone EVA & 2-Pack Box",
        moq: "1,000 pcs (500 sets)",
        scope: "Custom Pantone solid or marbled EVA foam, debossed logo & printed 2-pack retail box",
        leadTime: "15 – 22 days"
      },
      {
        tier: "Custom Mold / Branded Yoga Bundle",
        moq: "2,000+ pcs",
        scope: "Custom shape/radius mold or matched yoga mat + 2 blocks + strap + resistance band kit",
        leadTime: "22 – 30 days"
      }
    ],
    faqs: [
      {
        question: "What EVA density and weight should I choose for B2B retail yoga blocks?",
        answer:
          "For general retail and Amazon 2-packs, 180g–220g high-density EVA (Shore C 45–50) provides firm wrist/back support without feeling spongy while keeping shipping weight economical. Studios often choose 250g–300g EVA or 750g+ cork blocks."
      },
      {
        question: "Which logo method looks most durable on EVA vs. cork yoga blocks?",
        answer:
          "Hot-stamped debossing or clean heat-transfer printing works best on EVA foam, while deep laser engraving gives natural cork yoga blocks a permanent, chemical-free premium finish."
      },
      {
        question: "Can you color-match yoga blocks to our custom yoga mats and resistance bands?",
        answer:
          "Yes. Provide your Pantone codes and we can match your yoga mats, EVA yoga blocks, cotton straps, and fabric resistance bands into one cohesive seasonal collection."
      },
      {
        question: "How are yoga blocks packed to reduce sea and air freight volume?",
        answer:
          "We optimize master carton dimensions for palletization and Amazon FBA box limits, and can combine lightweight EVA blocks with denser items like massage guns or jump ropes in mixed container shipments to lower landed freight cost."
      }
    ]
  },
  {
    slug: "resistance-bands",
    name: "OEM / ODM Resistance Bands & Pullers",
    shortName: "Resistance Bands",
    categoryLabel: "Resistance Bands & Pullers",
    tagline: "Fabric glute bands, natural latex/TPE loops, resistance tube sets & chest expanders.",
    heroImage: "/images/oem-colors.jpg",
    seoTitle: "Resistance Bands & Puller OEM Manufacturer | Custom Wholesale Fitness Bands",
    seoDescription:
      "Factory-direct OEM/ODM resistance bands, fabric booty bands, latex/TPE loop bands, resistance tube sets & chest expanders. Custom resistance levels, woven labels & Amazon FBA packaging.",
    h1: "Wholesale Resistance Bands & Puller OEM Manufacturer",
    intro:
      "Direct factory supply of non-slip fabric booty bands, 100% natural Malaysian latex and latex-free TPE loop bands, 11-piece resistance tube sets with handles/door anchors, figure-8 pullers, and adjustable chest expanders for global fitness brands and importers.",
    moqSummary: "100–300 sets (Logo OEM) / 500–1,000 sets (Custom Color/Weave)",
    sampleLeadTime: "5–7 days",
    productionLeadTime: "15–22 days",
    certifications: ["ISO 9001", "BSCI", "REACH", "RoHS", "SGS Tensile Tested"],
    keywords: [
      "resistance bands OEM manufacturer",
      "custom fabric booty bands wholesale",
      "private label resistance tube set factory",
      "chest expander puller supplier",
      "TPE latex pull up assist bands bulk"
    ],
    matchTerms: ["band", "resistance", "puller", "expander", "tube", "home fitness"],
    subTypes: [
      {
        name: "Fabric Glute / Booty Resistance Bands",
        highlight: "Non-slip woven cotton-polyester with inner grip strips (3-pack sets)",
        specs: "Light / Medium / Heavy tension (15–60 lbs), woven Jacquard or silicone-patch brand logo + mesh bag."
      },
      {
        name: "Latex & Latex-Free TPE Loop / Pull-Up Bands",
        highlight: "Snappy rebound with multi-layer dipping & tensile fatigue testing",
        specs: "Mini loops (600×50mm) & 2080mm pull-up assist bands (5–175 lbs), custom thickness & Pantone sets."
      },
      {
        name: "Resistance Tube Sets & Chest Expanders",
        highlight: "Complete home-gym puller kits with foam handles, ankle straps & door anchor",
        specs: "5-tube stackable sets up to 150 lbs, TPE/TPR figure-8 pullers, 5-spring/5-tube chest expanders."
      }
    ],
    specs: [
      ["Product Range", "Fabric Booty Bands, Latex/TPE Mini Loops, Pull-Up Assist Bands, Resistance Tube Sets, Chest Expanders"],
      ["Materials", "Polyester-Cotton + Latex Silk (Fabric), 100% Natural Latex, Odorless Latex-Free TPE, TPR"],
      ["Resistance Tiers", "Custom 3-Pack or 5-Pack Sets (X-Light to XX-Heavy, 5 lbs – 175 lbs)"],
      ["Branding Methods", "Woven Logo / Rubber Patch (Fabric), Silk-Screen Printing (Latex/TPE), Handle/Bag Logo"],
      ["Accessories", "Mesh/Canvas Drawstring Bag, Door Anchor, Cushioned Foam Handles, Ankle Straps, Exercise Guide"],
      ["Quality Testing", "300% Stretch Elongation & Snap-Back Tensile Test, Colorfastness & Odor Check"],
      ["Packaging", "Branded Mesh Bag, Color Gift Box, Polybag with FNSKU Barcode, Master Export Cartons"]
    ],
    moqTiers: [
      {
        tier: "Stock Colors + Custom Logo Set",
        moq: "100 – 300 sets",
        scope: "Custom logo on bands & carry pouch + custom workout manual using stocked colors",
        leadTime: "10 – 15 days"
      },
      {
        tier: "Custom Pantone / Jacquard Weave",
        moq: "500 – 1,000 sets",
        scope: "Custom Pantone dyed fabric or latex, woven brand logo, custom printed retail gift box",
        leadTime: "15 – 22 days"
      },
      {
        tier: "Full Custom Puller / Home Gym Kit",
        moq: "1,500+ sets",
        scope: "Custom handle/carabiner colors, proprietary chest expander or multi-item home fitness kit",
        leadTime: "22 – 32 days"
      }
    ],
    faqs: [
      {
        question: "Do you offer latex-free TPE resistance bands for allergy-sensitive EU and US markets?",
        answer:
          "Yes. Alongside 100% natural latex, we manufacture odorless, hypoallergenic TPE loop bands and resistance tubes that are popular with physical therapy clinics, European distributors, and sensitive-skin fitness brands."
      },
      {
        question: "What is the MOQ for custom woven logo fabric booty band 3-packs?",
        answer:
          "Applying a custom rubber patch or sewn label on stocked fabric colors starts at 100–300 sets. Fully custom Pantone fabric colors with Jacquard woven brand logos typically start at 500 sets."
      },
      {
        question: "How do you prevent fabric bands from rolling up and latex bands from snapping?",
        answer:
          "Our fabric bands use double inner anti-slip latex grip threads and reinforced box-stitching, while our latex/TPE bands and tubes pass batch elongation and cycle-fatigue tensile tests before packing."
      },
      {
        question: "Can you assemble custom 11-piece resistance tube sets with our brand manual?",
        answer:
          "Yes. We assemble complete tube puller sets including 5 stackable color-coded tubes, cushioned handles, ankle straps, door anchor, printed workout chart, branded carry bag, and retail gift box."
      }
    ]
  }
];

export function getCoreProductLine(slug: string): CoreProductLine | undefined {
  return CORE_PRODUCT_LINES.find((line) => line.slug === slug);
}

export const HOME_FAQS: FaqItem[] = [
  {
    question: "What products does FitGear OEM manufacture for overseas B2B buyers?",
    answer:
      "FitGear OEM specializes in five core factory-direct fitness categories: OEM/ODM jump ropes (speed, digital, weighted, kids), deep-tissue & mini massage guns, custom yoga mats (TPE, PU natural rubber, cork, NBR), high-density EVA & cork yoga blocks, and resistance bands & chest pullers."
  },
  {
    question: "What is your typical MOQ for private label fitness equipment?",
    answer:
      "For stocked models with custom logo printing and private-label packaging, our MOQ starts from 100–300 pieces/sets. Custom Pantone colors and full retail color boxes typically start at 500–1,000 units, while full ODM private tooling starts at 2,000–3,000+ units."
  },
  {
    question: "Which countries and buyer types do you serve?",
    answer:
      "We exclusively serve global B2B buyers outside mainland China—including North America (US, Canada), Europe (UK, Germany, France, Spain, Nordic), Australia, Middle East, Latin America, and APAC—working with fitness brands, Amazon FBA sellers, importers, gym chains, and distributors."
  },
  {
    question: "What quality certifications and export documents can you provide?",
    answer:
      "Our production aligns with ISO 9001 and BSCI quality standards. Electronic products like massage guns support CE, FCC, RoHS, UKCA, and UN38.3/MSDS air-shipping reports; yoga mats, blocks, jump ropes, and bands support REACH, RoHS, SGS, and EN71/CPSIA (kids) compliance."
  },
  {
    question: "How fast can you ship custom samples and bulk orders?",
    answer:
      "Standard samples ship within 3–5 days and custom-logo samples take 5–10 days via DHL/FedEx/UPS. Mass production typically takes 15–25 days for accessories (jump ropes, yoga mats, blocks, bands) and 20–30 days for electronic massage guns."
  },
  {
    question: "Can we consolidate jump ropes, massage guns, yoga mats, blocks, and bands in one shipment?",
    answer:
      "Yes. Combining heavy compact goods (massage guns, steel-cable jump ropes) with higher-volume items (yoga mats, EVA yoga blocks, resistance bands) lets you build a full brand collection while optimizing sea/air freight cost under FOB, EXW, or door-to-door DDP terms."
  }
];

export type BuyerGuide = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  relatedLineSlug: CoreProductLine["slug"];
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  description: string;
  keyTakeaways: string[];
  comparisonTable?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  sections: Array<{
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }>;
  faqs: FaqItem[];
};

export const BUYER_GUIDES: BuyerGuide[] = [
  {
    slug: "private-label-yoga-mat-oem-guide",
    title: "TPE vs. PU Natural Rubber vs. Cork Yoga Mats: B2B OEM Material, MOQ & Cost Guide",
    shortTitle: "Private Label Yoga Mat OEM Guide (TPE vs. PU vs. Cork)",
    category: "Yoga Mats OEM",
    relatedLineSlug: "yoga-mats",
    publishedAt: "2026-10-15",
    updatedAt: "2026-12-20",
    readTime: "6 min read",
    description:
      "Compare TPE, PU natural rubber, natural cork, and NBR yoga mats for private label sourcing—covering grip, weight, REACH compliance, logo crafts, MOQ tiers, and landed freight costs.",
    keyTakeaways: [
      "6mm eco-friendly TPE mats offer the best lightweight shipping margin for Amazon FBA and mass retail (typical MOQ: 100–300 pcs logo OEM; 500 pcs custom dual-color).",
      "4mm–5mm PU + Natural Rubber mats deliver elite wet/dry grip and permanent laser-engraved alignment lines for boutique studio brands retailing at $65–$120+.",
      "Natural Cork + Rubber mats appeal strongly to sustainability-driven EU and US buyers with antimicrobial surfaces and laser-etched branding.",
      "Bundling a yoga mat with 2 color-matched EVA/cork yoga blocks and a 3-pack fabric resistance band set raises average order value while consolidating supplier QC."
    ],
    comparisonTable: {
      caption: "B2B Yoga Mat OEM Material Comparison",
      headers: ["Material", "Best Thickness", "Unit Weight", "Best Logo Craft", "Typical Positioning"],
      rows: [
        ["Eco TPE", "6mm – 8mm", "0.9 – 1.2 kg", "Silk-screen / Heat transfer / Laser", "Amazon FBA, Mass Retail, Starter Kits"],
        ["PU + Natural Rubber", "4mm – 5mm", "2.6 – 3.2 kg", "Precision Laser Engraving", "Premium Brands, Hot Yoga Studios"],
        ["Natural Cork + Rubber", "4mm – 6mm", "2.4 – 3.0 kg", "Laser Engraving / Heat Stamp", "Eco-Friendly & European Wellness Brands"],
        ["High-Cushion NBR", "10mm – 15mm", "0.8 – 1.3 kg", "Silk-screen / Belly Band", "Home Fitness, Pilates, Promotional Wholesale"]
      ]
    },
    sections: [
      {
        heading: "1. Choosing the Right Yoga Mat Material for Your Target Market",
        paragraphs: [
          "Selecting the right base polymer directly determines your landed shipping cost, customer review rating, and retail price ceiling. Lightweight closed-cell TPE dominates online marketplaces because a 6mm mat weighs around 1kg—keeping air/DDP and FBA fulfillment fees low while still offering PVC-free, odorless performance.",
          "For DTC fitness brands and yoga studios targeting higher margins, 4mm–5mm polyurethane (PU) bonded to natural tree rubber provides unmatched wet grip during hot yoga and supports razor-sharp laser-etched body alignment markings."
        ]
      },
      {
        heading: "2. Private Label Logo & Packaging Options That Convert",
        paragraphs: [
          "Overseas retail buyers judge private-label quality before unrolling the mat. Pairing permanent laser engraving (on PU/cork) or crisp tone-on-tone heat transfer (on TPE) with a custom printed paper belly band and cotton carry strap elevates perceived value at minimal unit cost."
        ],
        bullets: [
          "Low-MOQ launch (100–300 pcs): Stocked mat color + custom logo + custom belly band + FNSKU label.",
          "Custom Pantone program (500–1,000 pcs): Exclusive dual-color TPE or custom dyed PU/rubber + full-color retail box.",
          "Complete brand bundle: Color-matched yoga mat + 2 EVA/cork yoga blocks + fabric resistance band set in one shipment."
        ]
      },
      {
        heading: "3. Compliance & Pre-Shipment Quality Checks",
        paragraphs: [
          "Always verify that your yoga mat manufacturer supplies PVC-free, phthalate-free formulations aligned with EU REACH and US non-toxic expectations. Before balance payment, confirm thickness tolerance (±0.3mm), edge-cut straightness, odor check, and roll flatness."
        ]
      }
    ],
    faqs: [
      {
        question: "What is the MOQ for custom logo yoga mats?",
        answer: "Logo OEM on stocked TPE, PU rubber, or cork colors starts at 100–300 pieces. Custom Pantone colors and custom alignment artwork start at 500 pieces."
      },
      {
        question: "How long does custom yoga mat sampling and bulk production take?",
        answer: "Logo samples take 5–10 days, and mass production typically requires 18–28 days depending on material curing and custom packaging."
      }
    ]
  },
  {
    slug: "importing-oem-massage-guns-certifications-guide",
    title: "Importing OEM/ODM Massage Guns to the US & EU: CE, FCC, RoHS, UN38.3 & MOQ Checklist",
    shortTitle: "Importing OEM Massage Guns: CE, FCC, RoHS & MOQ Guide",
    category: "Massage Guns OEM",
    relatedLineSlug: "massage-guns",
    publishedAt: "2026-10-22",
    updatedAt: "2026-12-20",
    readTime: "7 min read",
    description:
      "Everything B2B importers and fitness brands need to know before sourcing private label massage guns: brushless motor specs, mandatory CE/FCC/RoHS/UN38.3 compliance, battery QC, and MOQ tiers.",
    keyTakeaways: [
      "Never import electronic percussion massagers without verifiable CE & RoHS (EU), UKCA (UK), FCC (US), and UN38.3/MSDS lithium battery shipping reports.",
      "Brushless high-torque motors under 45dB with 10mm–16mm amplitude (deep tissue) or <500g aluminum shells (mini travel) drive the highest repeat wholesale reorder rates.",
      "Private-label logo OEM on proven catalog molds starts at 100–300 units (12–18 days); custom Pantone colors & gift boxes start at 500–1,000 units.",
      "Always verify 100% battery aging tests, Type-C charging safety, and stall-force calibration during factory QC."
    ],
    comparisonTable: {
      caption: "Target Market Certification Matrix for OEM Massage Guns",
      headers: ["Target Market", "Mandatory Compliance", "Battery / Shipping Docs", "Recommended Charging"],
      rows: [
        ["United States & Canada", "FCC (Part 15B / SDoC)", "UN38.3, MSDS, Drop Test", "USB-C 5V/2A or UL-Listed Adapter"],
        ["European Union", "CE (EMC / LVD), RoHS, WEEE", "UN38.3, MSDS", "USB-C Cable (EU Common Charger Ready)"],
        ["United Kingdom", "UKCA / CE, RoHS", "UN38.3, MSDS", "USB-C or UK BS1363 Adapter"],
        ["Australia / Japan / Korea", "RCM (AU), PSE (JP), KC (KR)", "UN38.3, MSDS", "USB-C Fast Charging (Simplifies Compliance)"]
      ]
    },
    sections: [
      {
        heading: "1. Why USB-C Brushless Designs Simplify Global Export",
        paragraphs: [
          "Switching from bulky regional wall chargers to USB-C rechargeable brushless massage guns eliminates multi-country plug SKU fragmentation and lowers certification overhead across North America, Europe, Australia, and the Middle East.",
          "Look for brushless motors rated below 45dB with intelligent pressure sensors and auto-shutoff timers (10–15 minutes) to prevent overheating and reduce warranty returns."
        ]
      },
      {
        heading: "2. Choosing Between Mini Travel vs. Deep-Tissue Pro Models",
        paragraphs: [
          "Most successful wholesale fitness brands launch a two-SKU lineup: a pocket-sized mini aluminum massage gun (6–8mm amplitude, ideal for gifting, travel, and impulse e-commerce) alongside a full-size deep-tissue pro gun (12–16mm amplitude, 6–8 attachments, EVA carry case) for athletes and gyms."
        ]
      },
      {
        heading: "3. RFQ Checklist for Your Massage Gun Factory",
        paragraphs: ["Include these five points in your initial inquiry to get an accurate FOB/DDP quotation within 24 hours:"],
        bullets: [
          "Destination country and required certifications (CE, FCC, RoHS, UN38.3).",
          "Target model tier (Mini Travel vs. Deep Tissue Pro vs. Heated Head).",
          "Order quantity (100–300 logo OEM vs. 500–1,000 custom Pantone color).",
          "Attachment head count (4, 6, or 8 heads) and EVA case / gift box preference.",
          "Target shipping mode (DDP air express for fast launch vs. DDP sea freight for maximum margin)."
        ]
      }
    ],
    faqs: [
      {
        question: "Why is UN38.3 mandatory when shipping massage guns internationally?",
        answer:
          "Because massage guns contain rechargeable lithium-ion battery packs, airlines, couriers (DHL/FedEx/UPS), ocean carriers, and Amazon FBA require UN38.3 test summaries and MSDS sheets to clear dangerous-goods transport checks."
      },
      {
        question: "Can FitGear OEM customize both the massage gun body and the EVA storage case?",
        answer:
          "Yes. We support laser/silk-screen branding on the device housing, embossed or PVC-patch logos on the EVA zipper case, and localized user manuals."
      }
    ]
  },
  {
    slug: "custom-jump-rope-factory-moq-packaging-guide",
    title: "Custom Jump Rope Manufacturer Guide: Bearings, Cables, Packaging & Private Label MOQ",
    shortTitle: "Custom Jump Rope OEM Guide: Bearings, Cables & MOQ",
    category: "Jump Ropes OEM",
    relatedLineSlug: "jump-ropes",
    publishedAt: "2026-11-02",
    updatedAt: "2026-12-20",
    readTime: "5 min read",
    description:
      "How fitness brands, boxing gyms, and Amazon sellers specify custom jump ropes—comparing CNC aluminum vs. PP handles, steel vs. PVC cables, dual-mode digital counters, and MOQ tiers.",
    keyTakeaways: [
      "Dual 360° steel ball bearings + 2.5–3.0mm PVC-coated steel wire is the gold standard for CrossFit, boxing, and speed rope brands.",
      "Dual-mode smart/digital jump ropes (wired cable + cordless weighted balls) solve indoor low-ceiling workouts and command higher retail prices.",
      "Stock-mold private label jump ropes start at 100–300 pcs with 5–7 day sampling and 15–25 day mass production."
    ],
    comparisonTable: {
      caption: "Jump Rope OEM Configuration Matrix",
      headers: ["Rope Type", "Recommended Handle", "Cable Specification", "Ideal Buyer Segment"],
      rows: [
        ["Speed / Cross-Training", "CNC Knurled Aluminum + Dual Bearings", "2.5mm–3.0mm Coated Steel Wire", "CrossFit Brands, Boxing Clubs, Amazon"],
        ["Digital / Smart Counter", "Ergonomic ABS + Silicone Grip + LCD", "Dual-Mode Wire + Cordless Balls", "Home Fitness Brands, E-Commerce Sellers"],
        ["Weighted Conditioning", "Foam / Weighted Aluminum Core", "5mm–9mm Heavy PVC / Steel Core", "HIIT Studios, Retail Sporting Goods"],
        ["Kids Training Rope", "Non-Toxic PP / Cartoon Silicone", "Soft PVC / Colorful Beaded Segments", "Schools, Youth Sports, Gift Importers"]
      ]
    },
    sections: [
      {
        heading: "1. Hardware Specs That Separate Pro Ropes from Cheap Returns",
        paragraphs: [
          "The top two causes of 1-star jump rope reviews are sticky bearings and cables that kink permanently out of the box. Specifying sealed 360° ball bearings, kink-resistant TPU/PVC-coated steel cables, and smooth tool-free length adjusters protects your brand reputation."
        ]
      },
      {
        heading: "2. Retail & Amazon FBA Packaging Upgrades",
        paragraphs: [
          "Adding a spare cable, mini screwdriver/adjuster cap, branded drawstring pouch or molded EVA case, and a clean retail sleeve adds less than $0.60–$1.50 FOB while lifting retail conversion and giftability."
        ]
      }
    ],
    faqs: [
      {
        question: "Can we order mixed colors to meet the jump rope MOQ?",
        answer:
          "Yes. For stocked handle colors with your custom logo, we can split a 300-piece trial order across 2–3 popular colors so you can test market demand faster."
      }
    ]
  },
  {
    slug: "wholesale-yoga-blocks-resistance-bands-bundle-guide",
    title: "How Brands Bundle Yoga Mats, Yoga Blocks & Resistance Bands for Higher Amazon FBA & Retail Margin",
    shortTitle: "Bundling Yoga Mats, Yoga Blocks & Resistance Bands Guide",
    category: "Yoga & Fitness Kits",
    relatedLineSlug: "yoga-blocks",
    publishedAt: "2026-11-18",
    updatedAt: "2026-12-20",
    readTime: "6 min read",
    description:
      "Learn how overseas fitness brands and Amazon sellers bundle custom yoga mats, high-density EVA/cork yoga blocks, and fabric/latex resistance bands into high-margin private label kits.",
    keyTakeaways: [
      "Single commodity accessories face fierce price wars; color-matched 4-in-1 or 6-in-1 kits (mat + 2 blocks + strap + 3 resistance bands) lift retail AOV by 2x–3x.",
      "Sourcing yoga mats, yoga blocks, resistance bands, jump ropes, and massage guns from one consolidated OEM supplier guarantees exact Pantone matching and cuts LCL freight fees.",
      "EVA blocks (180g–220g, Shore C 45–50) paired with non-slip cotton-polyester fabric booty bands create durable, gift-ready retail sets with low return rates."
    ],
    comparisonTable: {
      caption: "High-Converting B2B Fitness Bundle Architectures",
      headers: ["Bundle Concept", "Included Items", "Packaging Format", "Target Channel"],
      rows: [
        ["Yoga Starter Kit", "1× 6mm TPE Mat + 2× EVA Blocks + 1× Cotton Strap", "Branded Carry Bag / Color Box", "Amazon FBA, Big-Box Retail"],
        ["Studio Pro Eco Set", "1× PU Rubber or Cork Mat + 2× Cork Blocks", "Minimalist Kraft Gift Box", "Boutique Studios, DTC Brands"],
        ["Glute & Home Sculpt Kit", "3× Fabric Booty Bands + 5× TPE Loops + Speed Jump Rope", "Custom Zip Pouch + Retail Sleeve", "TikTok Shop, Instagram Fitness Brands"],
        ["Active Recovery Bundle", "1× Mini Massage Gun + 1× Foam Roller / Stick + Bands", "Custom Molded Gift Carton", "Gyms, Corporate Wellness, Distributors"]
      ]
    },
    sections: [
      {
        heading: "1. Why Consolidated Multi-SKU Sourcing Beats Buying Piece-by-Piece",
        paragraphs: [
          "Managing four separate factories for mats, EVA blocks, fabric bands, and jump ropes creates mismatched shade variations, four separate inspection trips, and higher minimum shipping charges. Consolidating your line with one integrated OEM supplier ensures uniform Pantone colors, synchronized production schedules, and one master export shipment."
        ]
      },
      {
        heading: "2. Optimizing Carton Dimensions for FBA & Pallet Efficiency",
        paragraphs: [
          "Lightweight EVA yoga blocks and rolled yoga mats are volumetric-weight products. Nesting resistance band pouches or jump ropes inside bundled retail boxes or mixing cartons with compact massage guns maximizes container utilization and lowers landed cost per unit."
        ]
      }
    ],
    faqs: [
      {
        question: "What is the MOQ for a custom color-matched yoga mat, block, and resistance band bundle?",
        answer:
          "Using stocked cohesive colors with your private label logo and custom bundle box starts around 200–300 kits; fully custom Pantone dye-lots across all components start at 500 kits."
      }
    ]
  },
  {
    slug: "how-to-choose-fitness-equipment-oem-odm-factory",
    title: "How to Vet a Direct Fitness Equipment OEM/ODM Manufacturer: QC, Samples, DDP & RFQ Checklist",
    shortTitle: "How to Vet a Fitness OEM Factory & Write an RFQ",
    category: "B2B Sourcing Guide",
    relatedLineSlug: "resistance-bands",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-20",
    readTime: "6 min read",
    description:
      "A practical B2B procurement framework for overseas importers vetting fitness equipment factories—covering MOQ negotiation, sample evaluation, AQL QC, and FOB vs. DDP shipping.",
    keyTakeaways: [
      "A transparent RFQ specifying target market, product specs, quantity tier, logo/packaging needs, and Incoterms (EXW/FOB/DDP) gets accurate factory pricing 3x faster.",
      "Always approve a pre-production golden sample (materials, Pantone match, logo clarity, packaging drop test) before releasing mass production deposit.",
      "Choose DDP (Delivered Duty Paid) for streamlined doorstep/FBA delivery if you lack a local customs broker, or FOB for full control over your own freight forwarder."
    ],
    sections: [
      {
        heading: "1. Five Signals of a Reliable Export-Ready Fitness Factory",
        paragraphs: [
          "Serious overseas buyers evaluate suppliers beyond headline unit price. Reliable OEM partners demonstrate real production lines, structured IQC/IPQC/OQC workflows, verifiable export compliance (ISO, BSCI, CE, FCC, RoHS, REACH), realistic lead times, and proactive packaging engineering."
        ]
      },
      {
        heading: "2. Standard 5-Step OEM Production Timeline",
        paragraphs: ["From initial brief to global delivery, well-managed B2B orders follow five transparent milestones:"],
        bullets: [
          "Step 1 — Inquiry & Spec Alignment (24 hours): Confirm models, material grades, certifications, and target price.",
          "Step 2 — Quotation & Artwork Proof (1–2 days): Receive tiered EXW/FOB/DDP pricing and digital logo mockups.",
          "Step 3 — Physical Sample Confirmation (5–10 days): Test grip, motor torque, stretch fatigue, and box print quality.",
          "Step 4 — Mass Production & AQL Inspection (15–30 days): Inline QC, battery/tensile tests, and pre-shipment photo/video report.",
          "Step 5 — Export Shipping & After-Sales Support: Sea, air, or DDP delivery with tracking and reorder consistency."
        ]
      }
    ],
    faqs: [
      {
        question: "What Incoterms does FitGear OEM support for global buyers?",
        answer:
          "We support EXW, FOB, CIF, and door-to-door DDP (air freight, sea freight, and express courier) to the US, Canada, UK, EU, Australia, Middle East, Latin America, and other global markets outside mainland China."
      }
    ]
  }
];

export function getBuyerGuide(slug: string): BuyerGuide | undefined {
  return BUYER_GUIDES.find((guide) => guide.slug === slug);
}

export function buildOrganizationJsonLd(content: SiteContent) {
  const siteUrl = getSiteUrl();
  const sameAs = [
    normalizeSocialUrl(content.brand.instagram, "instagram"),
    normalizeSocialUrl(content.brand.tiktok, "tiktok"),
    normalizeSocialUrl(content.brand.facebook, "facebook")
  ].filter((url) => /^https?:\/\//i.test(url) && !/\/$/.test(url.replace(/^https?:\/\/[^/]+/, "")));

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: content.brand.name || "FitGear OEM",
    url: siteUrl,
    logo: absoluteUrl("/images/hero-jump-rope.jpg"),
    description:
      "Factory-direct B2B OEM/ODM fitness equipment manufacturer supplying wholesale jump ropes, massage guns, yoga mats, yoga blocks, and resistance bands to global brands, importers, gyms, and Amazon sellers outside mainland China.",
    email: content.brand.email,
    telephone: content.brand.whatsapp ? `+${content.brand.whatsapp.replace(/\D/g, "")}` : undefined,
    sameAs,
    areaServed: ["North America", "Europe", "United Kingdom", "Australia", "Middle East", "Latin America", "Asia-Pacific"],
    knowsAbout: [
      "OEM Jump Rope Manufacturing",
      "ODM Massage Gun Manufacturing",
      "Custom Private Label Yoga Mats",
      "Wholesale EVA and Cork Yoga Blocks",
      "Custom Resistance Bands and Chest Pullers",
      "Private Label Fitness Equipment Packaging",
      "Amazon FBA Prep and Global DDP Shipping"
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: content.brand.email,
        telephone: content.brand.whatsapp ? `+${content.brand.whatsapp.replace(/\D/g, "")}` : undefined,
        availableLanguage: ["English"]
      }
    ]
  };
}

export function buildWebsiteJsonLd(content: SiteContent) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: content.brand.name || "FitGear OEM",
    url: siteUrl,
    publisher: { "@id": `${siteUrl}/#organization` }
  };
}

export function buildBreadcrumbJsonLd(items: Array<{ name: string; pathname: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.pathname)
    }))
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer
      }
    }))
  };
}

export function buildProductJsonLd({
  name,
  description,
  image,
  pathname,
  sku,
  category,
  brandName
}: {
  name: string;
  description: string;
  image: string;
  pathname: string;
  sku?: string;
  category?: string;
  brandName: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: absoluteUrl(image),
    url: absoluteUrl(pathname),
    sku: sku || undefined,
    category: category || "Fitness Equipment",
    brand: {
      "@type": "Brand",
      name: brandName || "FitGear OEM"
    },
    manufacturer: {
      "@type": "Organization",
      name: brandName || "FitGear OEM",
      url: getSiteUrl()
    },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(pathname),
      availability: "https://schema.org/InStock",
      businessFunction: "http://purl.org/goodrelations/v1#Sell",
      eligibleCustomerType: "http://purl.org/goodrelations/v1#Business"
    }
  };
}

export function buildArticleJsonLd(guide: BuyerGuide, brandName: string) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    mainEntityOfPage: absoluteUrl(`/guides/${guide.slug}`),
    author: {
      "@type": "Organization",
      name: brandName || "FitGear OEM",
      url: siteUrl
    },
    publisher: {
      "@type": "Organization",
      name: brandName || "FitGear OEM",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/images/hero-jump-rope.jpg")
      }
    }
  };
}
