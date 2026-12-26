import type { Language } from "@/types";
import { englishMessage } from "@/lib/messages";
import { productPageSchemas } from "@/lib/localized-metadata";
import { offerPageCopy, type ChildOffer } from "@/lib/offer-page-copy";
import {
  SHORT_DRAMA_APP_PRICING_TIERS, SHORT_DRAMA_WEB_PRICING_TIERS,
  CINEMATIC_OTT_APP_PRICING_TIERS, CINEMATIC_OTT_WEB_PRICING_TIERS,
} from "@/lib/constants";
import { ShortDramaOverview } from "@/components/sections/ShortDramaOverview";
import { StreamingFeatures } from "@/components/sections/StreamingFeatures";
import { OttOverview } from "@/components/sections/OttOverview";
import { SHORT_DRAMA_PACKAGES } from "@/lib/short-drama-offers";
import { OTT_PACKAGES } from "@/lib/ott-offers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { Closing } from "@/components/sections/Closing";
import { Section } from "@/components/ui/Section";
import { ArchitectureModule } from "@/components/sections/ArchitectureModule";
import { shortDramaAppModule, shortDramaWebModule, ottAppModule, ottWebModule } from "@/components/sections/streaming-architecture";
import { OttCmsShowcase } from "@/components/sections/OttCmsShowcase";
import { StreamingRollout } from "@/components/sections/StreamingRollout";
import { CompleteShortDramaCallout } from "@/components/sections/CompleteShortDramaCallout";
import { CompleteOttCallout } from "@/components/sections/CompleteOttCallout";
import { JsonLd } from "@/components/seo/JsonLd";

type StreamingFamily = "short-drama" | "ott-streaming";

const content = {
  "short-drama": {
    app: {
      sectionId: "app-architecture", module: shortDramaAppModule, tiers: SHORT_DRAMA_APP_PRICING_TIERS,
      faqTitle: englishMessage("Offer.microDrama.app.faqTitle"), closingTitle: englishMessage("Offer.microDrama.app.closingTitle"),
      closingIntro: englishMessage("Offer.microDrama.app.closingIntro"), tierId: SHORT_DRAMA_PACKAGES.app,
    },
    web: {
      sectionId: "web-architecture", module: shortDramaWebModule, tiers: SHORT_DRAMA_WEB_PRICING_TIERS,
      faqTitle: englishMessage("Offer.microDrama.web.faqTitle"), closingTitle: englishMessage("Offer.microDrama.web.closingTitle"),
      closingIntro: englishMessage("Offer.microDrama.web.closingIntro"), tierId: SHORT_DRAMA_PACKAGES.web,
    },
  },
  "ott-streaming": {
    app: {
      sectionId: "app-features", module: ottAppModule, tiers: CINEMATIC_OTT_APP_PRICING_TIERS,
      faqTitle: englishMessage("Offer.ott.app.faqTitle"), closingTitle: englishMessage("Offer.ott.app.closingTitle"),
      closingIntro: englishMessage("Offer.ott.app.closingIntro"), tierId: OTT_PACKAGES.app,
    },
    web: {
      sectionId: "web-experience", module: ottWebModule, tiers: CINEMATIC_OTT_WEB_PRICING_TIERS,
      faqTitle: englishMessage("Offer.ott.web.faqTitle"), closingTitle: englishMessage("Offer.ott.web.closingTitle"),
      closingIntro: englishMessage("Offer.ott.web.closingIntro"), tierId: OTT_PACKAGES.web,
    },
  },
};

export default function StreamingOfferPage({ language = "en", family, offer }: {
  language?: Language;
  family: StreamingFamily;
  offer: ChildOffer;
}) {
  const microDrama = family === "short-drama";
  const page = content[family][offer];
  const { pricingTitle, faqs } = offerPageCopy(family, offer);
  const { breadcrumbSchema, faqSchema, softwareSchema } = productPageSchemas(language, family, offer, faqs);
  const pricingIntro = microDrama
    ? englishMessage("short-drama.flat.one.time.fee.no.recurring.monthly.saas.3151fdf")
    : englishMessage("ott-streaming.flat.one.time.fee.no.recurring.monthly.saas.1216f31");

  return (
    <div data-page-family={family} data-page-offer={offer} data-page-template="shared" className="min-h-screen flex flex-col bg-paper text-ink">
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={faqSchema} />
      <JsonLd schema={softwareSchema} />
      <Navbar />
      <main className={microDrama ? "short-drama-page flex-1" : "ott-page flex-1"}>
        {microDrama ? <ShortDramaOverview offer={offer} /> : <OttOverview offer={offer} />}
        <Section id={page.sectionId} wide>
          <ArchitectureModule heading="h2" {...page.module} />
        </Section>
        <OttCmsShowcase ott={!microDrama} />
        <StreamingFeatures family={family} offer={offer} />
        <StreamingRollout family={microDrama ? "short-drama" : "ott"} offer={offer} />
        {microDrama ? <CompleteShortDramaCallout /> : <CompleteOttCallout />}
        <Pricing title={pricingTitle} intro={pricingIntro} tiers={page.tiers} hideCalculator />
        <Faq title={page.faqTitle} intro="" items={faqs} />
        <Closing headline={page.closingTitle} description={page.closingIntro} ctaDemo={englishMessage("ShortDrama.top.walkthrough")} tierId={page.tierId} />
      </main>
      <Footer />
    </div>
  );
}
