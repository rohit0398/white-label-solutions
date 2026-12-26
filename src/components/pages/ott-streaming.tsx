import { createLocalizer, englishMessage } from "@/lib/messages";
import { getLocaleMessages } from "@/lib/locale-messages";

import type { Language } from "@/types";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { StreamingFeatures } from "@/components/sections/StreamingFeatures";
import { OttOverview } from "@/components/sections/OttOverview";
import { OTT_PACKAGES } from "@/lib/ott-offers";
import { Closing } from "@/components/sections/Closing";
import { Section } from "@/components/ui/Section";
import { ArchitectureModule } from "@/components/sections/ArchitectureModule";
import { ottPlatformModules } from "@/components/sections/streaming-architecture";
import { StreamingRollout } from "@/components/sections/StreamingRollout";
import { JsonLd } from "@/components/seo/JsonLd";
import { landingMetadata, productPageSchemas } from "@/lib/localized-metadata";
import { CINEMATIC_OTT_BASE_PRICING_TIERS, CINEMATIC_OTT_FAQS } from "@/lib/constants";

export const metadata = landingMetadata("en", "ott-streaming");

export default function OttStreamingSolutionPage({ language = "en" }: { language?: Language }) {
  const translateCopy = createLocalizer(language, getLocaleMessages(language));

  const { breadcrumbSchema, faqSchema, softwareSchema } = productPageSchemas(language, "ott-streaming", "platform", CINEMATIC_OTT_FAQS);


  return (
    <div data-page-family="ott-streaming" data-page-template="shared" className="min-h-screen flex flex-col bg-paper text-ink">
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={faqSchema} />
      <JsonLd schema={softwareSchema} />

      <Navbar />

      <main className="ott-page flex-1">
        <OttOverview offer="platform" />

        <Section
          id="architecture"
          title={englishMessage("StreamingArchitecture.ott.title")}
          intro={englishMessage("StreamingArchitecture.ott.intro")}
          wide
        >
          <div className="space-y-24 sm:space-y-32">
            {ottPlatformModules.map((module) => (
              <ArchitectureModule key={module.title} {...module} />
            ))}
          </div>
        </Section>

        <StreamingFeatures family="ott-streaming" offer="platform" />
        <StreamingRollout family="ott" offer="platform" />

        {/* Dedicated Base Pricing ($4,999 / $1,999 / $20/hr) */}
        <Pricing
          id="pricing"
          title={translateCopy(englishMessage("ott-streaming.transparent.cinematic.ott.platform.pricing.48d84a9"))}
          intro={translateCopy(englishMessage("ott-streaming.flat.one.time.fee.no.recurring.monthly.saas.1216f31"))}
          tiers={CINEMATIC_OTT_BASE_PRICING_TIERS}
          hideCalculator
        />

        {/* FAQ */}
        <Faq
          id="faq"
          title={translateCopy(englishMessage("ott-streaming.cinematic.ott.platform.questions.c701da0"))}
          intro={translateCopy(translateCopy(englishMessage("ott-streaming.clear.answers.on.video.cdn.bandwidth.economi.ddbdeae")))}
          items={CINEMATIC_OTT_FAQS}
        />

        {/* Closing Conversion Banner */}
        <Closing
          headline={translateCopy(englishMessage("ott-streaming.ready.to.launch.your.cinematic.video.streami.6096be0"))}
          description={translateCopy(translateCopy(englishMessage("ott-streaming.talk.directly.with.our.solutions.engineering.be623db")))}
          ctaDemo={translateCopy(translateCopy(englishMessage("ott-streaming.book.ott.walkthrough.e7a0014")))}
          tierId={OTT_PACKAGES.platform}
        />
      </main>

      <Footer />
    </div>
  );
}
