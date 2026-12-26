import type { Metadata } from "next";
import type { Language } from "@/types";
import { languageAlternates, localizedPath, SITE_URL, type LandingFamily } from "@/lib/site-config";
import { PRODUCT_PATHS, type ProductFamily, type ProductOffer } from "@/lib/product-routes";
import { createLocalizer, englishMessage, type MessageId } from "@/lib/messages";
import { getLocaleMessages } from "@/lib/locale-messages";
import { LOCALIZED_SEO, STREAMING_KEYWORDS } from "@/lib/translations/seo";
import { FAMILY_PACKAGE, schemaPrice, type PackageId } from "@/lib/pricing-catalog";
import { defaultCurrency } from "@/lib/currency-preferences";
import { generateBreadcrumbSchema, generateFaqSchema, generateSoftwareSchema } from "@/lib/schema";

interface ProductCopy {
  title: MessageId;
  heading: MessageId;
  description: MessageId;
  image: string;
  packageId: PackageId;
  operatingSystem: string;
  applicationCategory: string;
}

const products: Record<ProductFamily, Record<ProductOffer, ProductCopy>> = {
  "short-drama": {
    platform: {
      title: "Seo.microDrama.platform",
      heading: "ShortDrama.top.platform.heading",
      description: "Seo.microDrama.platformDescription",
      image: "/showcase/ott-drama-app.jpg",
      packageId: FAMILY_PACKAGE["short-drama"],
      operatingSystem: "iOS, Android, Web, Cloud",
      applicationCategory: "MultimediaApplication",
    },
    app: {
      title: "Seo.microDrama.app",
      heading: "ShortDrama.top.app.heading",
      description: "Seo.microDrama.appDescription",
      image: "/showcase/ott-drama-app.jpg",
      packageId: "short-drama-app-launch",
      operatingSystem: "iOS, Android",
      applicationCategory: "EntertainmentApplication",
    },
    web: {
      title: "Seo.microDrama.web",
      heading: "ShortDrama.top.web.heading",
      description: "Seo.microDrama.webDescription",
      image: "/showcase/microdrama-web-player.webp",
      packageId: "short-drama-web-launch",
      operatingSystem: "Web, Mobile Safari, Mobile Chrome",
      applicationCategory: "MultimediaApplication",
    },
  },
  "ott-streaming": {
    platform: {
      title: "Seo.ott.platform",
      heading: "OttOverview.platform.heading",
      description: "Seo.ott.platformDescription",
      image: "/showcase/microdrama-catalog.webp",
      packageId: FAMILY_PACKAGE["ott-streaming"],
      operatingSystem: "Web, iOS, Android, Cloud",
      applicationCategory: "MultimediaApplication",
    },
    app: {
      title: "Seo.ott.app",
      heading: "OttOverview.app.heading",
      description: "Seo.ott.appDescription",
      image: "/showcase/microdrama-catalog.webp",
      packageId: "cinematic-app-launch",
      operatingSystem: "iOS, Android",
      applicationCategory: "MultimediaApplication",
    },
    web: {
      title: "Seo.ott.web",
      heading: "OttOverview.web.heading",
      description: "Seo.ott.webDescription",
      image: "/showcase/microdrama-web-genres.webp",
      packageId: "cinematic-web-launch",
      operatingSystem: "Web, macOS, Windows, Linux",
      applicationCategory: "MultimediaApplication",
    },
  },
  ecommerce: {
    platform: {
      title: "Seo.ecommerce.platform",
      heading: "ecommerce.pre.built.e.commerce.store.mobile.apps.ready.f9105e8",
      description: "Seo.ecommerce.platformDescription",
      image: "/og-image.png",
      packageId: FAMILY_PACKAGE.ecommerce,
      operatingSystem: "Web, iOS, Android, Cloud",
      applicationCategory: "BusinessApplication",
    },
    app: {
      title: "Seo.ecommerce.app",
      heading: "EcommerceHero.app.heading",
      description: "Seo.ecommerce.appDescription",
      image: "/og-image.png",
      packageId: "app-launch",
      operatingSystem: "iOS, Android",
      applicationCategory: "ShoppingApplication",
    },
    web: {
      title: "Seo.ecommerce.web",
      heading: "EcommerceHero.web.heading",
      description: "Seo.ecommerce.webDescription",
      image: "/og-image.png",
      packageId: "web-launch",
      operatingSystem: "Web, Cloud",
      applicationCategory: "BusinessApplication",
    },
  },
};

export function productCopy(language: Language, family: ProductFamily, offer: ProductOffer = "platform") {
  const product = products[family][offer];
  const t = createLocalizer(language, getLocaleMessages(language));
  return {
    ...product,
    title: t.format(product.title),
    heading: t.format(product.heading),
    description: t.format(product.description),
    path: localizedPath(PRODUCT_PATHS[family][offer], language),
  };
}

export function landingMetadata(language: Language, family: LandingFamily, offer: ProductOffer = "platform"): Metadata {
  const seo = LOCALIZED_SEO[language];
  const product = family === "home" ? undefined : productCopy(language, family, offer);
  const { title, description } = product ?? seo;
  const path = product?.path ?? localizedPath("/", language);
  const image = product?.image ?? "/og-image.png";
  const keywords = !product ? seo.keywords :
    family === "short-drama" || family === "ott-streaming" ? [product.heading, ...STREAMING_KEYWORDS[family][language]] :
    [product.heading, product.title];
  return {
    title, description, keywords,
    alternates: { canonical: path, languages: languageAlternates(path) },
    openGraph: { type: "website", locale: seo.ogLocale, title, description, url: path, siteName: "Mechatron Lab Solutions", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** Match structured data to the localized metadata and the offer's default currency. */
export function productPageSchemas(language: Language, family: ProductFamily, offer: ProductOffer, faqs: { q: string; a: string }[]) {
  const product = productCopy(language, family, offer);
  const t = createLocalizer(language, getLocaleMessages(language));
  const currency = defaultCurrency(language);
  return {
    breadcrumbSchema: generateBreadcrumbSchema(SITE_URL, [
      { name: t(englishMessage("ecommerce.home.70f8bb9")), item: localizedPath("/", language) },
      { name: t(englishMessage("ecommerce.solutions.05b004a")), item: "/solutions" },
      { name: product.heading, item: product.path },
    ]),
    faqSchema: generateFaqSchema(t(faqs)),
    softwareSchema: generateSoftwareSchema({
      name: product.heading,
      description: product.description,
      price: schemaPrice(product.packageId, currency),
      priceCurrency: currency,
      url: product.path,
      operatingSystem: product.operatingSystem,
      applicationCategory: product.applicationCategory,
    }),
  };
}

