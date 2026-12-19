import { SITE_URL } from "@/lib/site-config";
import type { Currency } from "@/types";

export interface BreadcrumbItem {
  name: string;
  item: string;
}

export function generateBreadcrumbSchema(siteUrl: string, items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: it.name,
      item: it.item.startsWith("http") ? it.item : `${siteUrl}${it.item}`,
    })),
  };
}

export function generateFaqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export interface SoftwareSchemaOptions {
  name: string;
  description: string;
  price: string;
  priceCurrency?: Currency;
  url: string;
  operatingSystem?: string;
  applicationCategory?: string;
  siteUrl?: string;
}

export function generateSoftwareSchema({
  name,
  description,
  price,
  priceCurrency = "USD",
  url,
  operatingSystem = "iOS, Android, Web, Cloud",
  applicationCategory = "BusinessApplication",
  siteUrl = SITE_URL,
}: SoftwareSchemaOptions) {
  const fullUrl = url.startsWith("http") ? url : `${siteUrl}${url}`;
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name,
    operatingSystem,
    applicationCategory,
    description,
    offers: {
      "@type": "Offer",
      price: price.replace(/[^0-9.]/g, ""),
      priceCurrency,
      availability: "https://schema.org/InStock",
      url: fullUrl,
    },
    provider: {
      "@type": ["Organization", "ProfessionalService"],
      name: "Mechatron Lab Solutions",
      url: siteUrl,
    },
  };
}
