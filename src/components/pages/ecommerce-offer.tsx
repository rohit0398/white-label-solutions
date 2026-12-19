import type { Language } from "@/types";
import { englishMessage } from "@/lib/messages";
import { productCopy, productPageSchemas } from "@/lib/localized-metadata";
import { offerPageCopy, type ChildOffer } from "@/lib/offer-page-copy";
import { ECOMMERCE_APP_PRICING_TIERS, ECOMMERCE_WEB_PRICING_TIERS } from "@/lib/constants";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TechStackStrip } from "@/components/sections/TechStackStrip";
import { EcommerceArchitecture } from "@/components/sections/EcommerceArchitecture";
import { EcommerceProof } from "@/components/sections/EcommerceProof";
import { EcommerceRollout } from "@/components/sections/EcommerceRollout";
import { CompleteStoreCallout } from "@/components/sections/CompleteStoreCallout";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { Closing } from "@/components/sections/Closing";
import Link from "@/components/ui/LocalizedLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { ECOMMERCE_PACKAGES } from "@/lib/ecommerce-offers";

export default function EcommerceOfferPage({ language = "en", offer }: { language?: Language; offer: ChildOffer }) {
  const app = offer === "app";
  const copy = productCopy(language, "ecommerce", offer);
  const { pricingTitle, faqs } = offerPageCopy("ecommerce", offer);
  const { breadcrumbSchema, faqSchema, softwareSchema } = productPageSchemas(language, "ecommerce", offer, faqs);
  const badge = app ? englishMessage("EcommerceHero.app.badge") : englishMessage("EcommerceHero.web.badge");
  const pricingIntro = app ? englishMessage("Offer.ecommerce.app.pricingIntro") : englishMessage("Offer.ecommerce.web.pricingIntro");

  return (
    <div data-page-family="ecommerce" data-page-offer={offer} data-page-template="shared" className="min-h-screen flex flex-col bg-paper text-ink">
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={faqSchema} />
      <JsonLd schema={softwareSchema} />
      <Navbar />
      <main className="flex-1">
        <Hero
          category="ecommerce"
          mode={offer}
          breadcrumbs={[
            { label: englishMessage("ecommerce.home.70f8bb9"), href: "/" },
            { label: englishMessage("ecommerce.solutions.05b004a"), href: "/solutions" },
            { label: copy.heading },
          ]}
          badge={badge}
          headline={copy.heading}
          subtitle={copy.description}
          anchors={[
            { label: app ? englishMessage("EcommerceProof.appTitle") : englishMessage("EcommerceProof.title"), href: "#work" },
            { label: englishMessage("ShortDrama.top.included"), href: "#architecture" },
            { label: englishMessage("ShortDrama.top.pricing"), href: "#pricing" },
          ]}
        />
        <EcommerceProof offer={offer} />
        <TechStackStrip mode={offer} wide headline={englishMessage("EcommerceArchitecture.techTitle")} subheadline={englishMessage("constants.deployment.to.your.aws.google.cloud.or.azure.98716f6")} />
        <EcommerceArchitecture offer={offer} />
        <EcommerceRollout offer={offer} />
        <CompleteStoreCallout />
        <Pricing title={pricingTitle} intro={pricingIntro} hideCalculator tiers={app ? ECOMMERCE_APP_PRICING_TIERS : ECOMMERCE_WEB_PRICING_TIERS}>
          {!app && <Link href="/blog/ecommerce-website-development-cost" className="text-sm font-medium underline underline-offset-4">{englishMessage("Offer.ecommerce.web.costGuide")}</Link>}
        </Pricing>
        <Faq items={faqs} />
        <Closing tierId={ECOMMERCE_PACKAGES[offer]} headline={englishMessage("EcommerceClosing.title")} description={englishMessage("EcommerceClosing.description")} />
      </main>
      <Footer />
    </div>
  );
}
