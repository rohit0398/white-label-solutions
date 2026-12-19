import { notFound } from "next/navigation";
import { PRODUCT_ROUTES } from "@/lib/product-routes";
import { TRANSLATED_LANGUAGES, type LandingLocale } from "@/lib/site-config";
import { landingMetadata } from "@/lib/localized-metadata";
import ShortDramaPlatform from "@/components/pages/short-drama";
import OttPlatform from "@/components/pages/ott-streaming";
import EcommercePlatform from "@/components/pages/ecommerce";
import StreamingOfferPage from "@/components/pages/streaming-offer";
import EcommerceOfferPage from "@/components/pages/ecommerce-offer";

type Params = Promise<{ locale: string; slug: string }>;

export function generateStaticParams() {
  return TRANSLATED_LANGUAGES.flatMap(locale => PRODUCT_ROUTES.map(({ slug }) => ({ locale, slug })));
}

export const dynamicParams = false;

async function resolvePage(params: Params) {
  const { locale, slug } = await params;
  const route = PRODUCT_ROUTES.find(product => product.slug === slug);
  if (!route || !TRANSLATED_LANGUAGES.includes(locale as LandingLocale)) notFound();
  return { ...route, language: locale as LandingLocale };
}

export async function generateMetadata({ params }: { params: Params }) {
  const { language, family, offer } = await resolvePage(params);
  return landingMetadata(language, family, offer);
}

export default async function Page({ params }: { params: Params }) {
  const { language, family, offer } = await resolvePage(params);
  if (offer === "platform") {
    if (family === "short-drama") return <ShortDramaPlatform language={language} />;
    if (family === "ott-streaming") return <OttPlatform language={language} />;
    return <EcommercePlatform language={language} />;
  }
  if (family === "ecommerce") return <EcommerceOfferPage language={language} offer={offer} />;
  return <StreamingOfferPage language={language} family={family} offer={offer} />;
}
