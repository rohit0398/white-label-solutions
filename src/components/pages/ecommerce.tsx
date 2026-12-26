import { createLocalizer, englishMessage } from "@/lib/messages";
import { getLocaleMessages } from "@/lib/locale-messages";
import type { Language } from "@/types";
import { FAQS } from "@/lib/constants";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StreamingFeatures } from "@/components/sections/StreamingFeatures";
import { Hero } from "@/components/sections/Hero";
import { TechStackStrip } from "@/components/sections/TechStackStrip";
import { EcommerceArchitecture } from "@/components/sections/EcommerceArchitecture";
import { EcommerceProof } from "@/components/sections/EcommerceProof";
import { EcommerceRollout } from "@/components/sections/EcommerceRollout";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { Closing } from "@/components/sections/Closing";
import Link from "@/components/ui/LocalizedLink";
import { JsonLd } from "@/components/seo/JsonLd";
import { landingMetadata, productPageSchemas } from "@/lib/localized-metadata";

export const metadata = landingMetadata("en", "ecommerce");

export default function EcommerceSolutionPillarPage({ language = "en" }: { language?: Language }) {
  const translateCopy = createLocalizer(language, getLocaleMessages(language));

  const { breadcrumbSchema, faqSchema, softwareSchema } = productPageSchemas(language, "ecommerce", "platform", FAQS);


  return (
    <div data-page-family="ecommerce" data-page-template="shared" className="min-h-screen flex flex-col bg-paper text-ink">
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={faqSchema} />
      <JsonLd schema={softwareSchema} />

      <Navbar />

      <main className="flex-1">
        <Hero
          category="ecommerce"
          mode="all"
          breadcrumbs={[
            { label: translateCopy(englishMessage("ecommerce.home.70f8bb9")), href: "/" },
            { label: translateCopy(englishMessage("ecommerce.solutions.05b004a")), href: "/solutions" },
            { label: translateCopy(englishMessage("ecommerce.complete.e.commerce.store.513e59f")) },
          ]}
          badge={translateCopy(translateCopy(englishMessage("ecommerce.pre.built.ready.to.launch.2.4.week.deploymen.3636217")))}
          headline={translateCopy(englishMessage("ecommerce.pre.built.e.commerce.store.mobile.apps.ready.f9105e8"))}
          subtitle={translateCopy(englishMessage("EcommerceHero.platformIntro"))}
          anchors={[
            { label: englishMessage("ShortDrama.top.production"), href: "#architecture" },
            { label: englishMessage("CommerceHero.live"), href: "#work" },
          ]}
        />
        <EcommerceProof />
        <TechStackStrip
          mode="all"
          wide
          headline={englishMessage("EcommerceArchitecture.techTitle")}
          subheadline={englishMessage("constants.deployment.to.your.aws.google.cloud.or.azure.98716f6")}
        />
        <EcommerceArchitecture />
        <StreamingFeatures family="ecommerce" offer={"platform"} />
        <EcommerceRollout offer="all" />
        <Pricing index="" intro={englishMessage("EcommercePricing.intro")} hideCalculator>
          <Link href="/compare/shopify-alternative" className="text-sm font-medium underline underline-offset-4">
            {englishMessage("EcommercePricing.compare")}
          </Link>
        </Pricing>
        <Faq index="" items={FAQS} />
        <Closing headline={englishMessage("EcommerceClosing.title")} description={englishMessage("EcommerceClosing.description")} />
      </main>

      <Footer />
    </div>
  );
}
