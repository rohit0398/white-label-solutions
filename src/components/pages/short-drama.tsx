import { createLocalizer, englishMessage } from "@/lib/messages";
import { getLocaleMessages } from "@/lib/locale-messages";

import type { Language } from "@/types";
import { SHORT_DRAMA_PATHS } from "@/lib/short-drama-paths";
import { SHORT_DRAMA_FAQS, SHORT_DRAMA_BASE_PRICING_TIERS } from "@/lib/constants";
import { ShortDramaOverview } from "@/components/sections/ShortDramaOverview";
import { StreamingFeatures } from "@/components/sections/StreamingFeatures";
import { shortDramaAnalyticsScreen } from "@/components/sections/streaming-architecture";
import { SHORT_DRAMA_PACKAGES } from "@/lib/short-drama-offers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { StreamingRollout } from "@/components/sections/StreamingRollout";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { Closing } from "@/components/sections/Closing";
import { Section } from "@/components/ui/Section";
import { ArchitectureModule } from "@/components/sections/ArchitectureModule";
import { JsonLd } from "@/components/seo/JsonLd";
import { landingMetadata, productPageSchemas } from "@/lib/localized-metadata";


export const metadata = landingMetadata("en", "short-drama");

export default function ShortDramaPlatformPage({ language = "en" }: { language?: Language }) {
  const translateCopy = createLocalizer(language, getLocaleMessages(language));

  const { breadcrumbSchema, faqSchema, softwareSchema } = productPageSchemas(language, "short-drama", "platform", SHORT_DRAMA_FAQS);


  const modules = [
    {
      id: "architecture-apps",
      title: englishMessage("ShortDrama.architecture.app.title"),
      intro: englishMessage("ShortDrama.architecture.app.intro"),
      points: [
        englishMessage("ShortDrama.top.app.playback"),
        englishMessage("ShortDrama.architecture.app.vip"),
        englishMessage("ShortDrama.architecture.app.publish"),
      ],
      link: { href: SHORT_DRAMA_PATHS.app, label: englishMessage("ShortDrama.architecture.app.link") },
      portrait: true,
      galleryLabel: englishMessage("ShortDrama.top.app.previewCaption"),
      images: [
        { src: "/showcase/microdrama-mobile-feed.webp", alt: englishMessage("ShortDrama.top.app.feedImage") },
        { src: "/showcase/microdrama-mobile-catalog.webp", alt: englishMessage("ShortDrama.top.app.catalogImage") },
        { src: "/showcase/microdrama-mobile-player.webp", alt: englishMessage("ShortDrama.media.mobilePlayer") },
      ],
    },
    {
      id: "architecture-web",
      title: englishMessage("ShortDrama.architecture.web.title"),
      intro: englishMessage("ShortDrama.architecture.web.intro"),
      points: [
        englishMessage("ShortDrama.top.web.sharing"),
        englishMessage("ShortDrama.architecture.web.browse"),
        englishMessage("ShortDrama.top.web.checkout"),
      ],
      link: { href: SHORT_DRAMA_PATHS.web, label: englishMessage("ShortDrama.architecture.web.link") },
      images: [
        { src: "/showcase/microdrama-web-player.webp", alt: englishMessage("ShortDrama.top.web.image") },
        { src: "/showcase/microdrama-catalog.webp", alt: englishMessage("ShortDrama.top.platform.image") },
        { src: "/showcase/microdrama-web-ranked.webp", alt: englishMessage("ShortDrama.media.webRanked") },
        { src: "/showcase/microdrama-web-genres.webp", alt: englishMessage("OttOverview.web.genresImage") },
        { src: "/showcase/microdrama-web-discovery.webp", alt: englishMessage("ShortDrama.media.webDiscovery") },
        { src: "/showcase/microdrama-web-sign-in.webp", alt: englishMessage("ShortDrama.media.webSignIn") },
        { src: "/showcase/microdrama-web-vip-pass.webp", alt: englishMessage("ShortDrama.media.webVip") },
        { src: "/showcase/microdrama-web-account.webp", alt: englishMessage("ShortDrama.media.webAccount") },
      ],
    },
    {
      id: "video-cms",
      title: englishMessage("ShortDrama.top.platform.admin"),
      intro: englishMessage("ShortDrama.architecture.admin.intro"),
      points: [
        englishMessage("ShortDrama.architecture.admin.publish"),
        englishMessage("ShortDrama.architecture.admin.access"),
        englishMessage("ShortDrama.top.platform.analytics"),
      ],
      images: [
        { src: "/showcase/microdrama-admin-series.webp", alt: englishMessage("ShortDrama.media.series") },
        { src: "/showcase/microdrama-admin-episodes.webp", alt: englishMessage("ShortDrama.media.episodes") },
        { src: "/showcase/microdrama-admin-home-sections.webp", alt: englishMessage("ShortDrama.media.adminHomeSections") },
        { src: "/showcase/microdrama-admin-ranked-series.webp", alt: englishMessage("ShortDrama.media.adminRankedSeries") },
        { src: "/showcase/microdrama-admin-overview.webp", alt: englishMessage("ShortDrama.media.adminOverview") },
        shortDramaAnalyticsScreen,
        { src: "/showcase/microdrama-admin-sign-in.webp", alt: englishMessage("ShortDrama.media.adminSignIn") },
      ],
    },
  ];

  return (
    <div data-page-family="short-drama" data-page-template="shared" className="min-h-screen flex flex-col bg-paper text-ink">
      <JsonLd schema={breadcrumbSchema} />
      <JsonLd schema={faqSchema} />
      <JsonLd schema={softwareSchema} />

      <Navbar />

      <main className="short-drama-page flex-1">
        {/* Unified Hero */}
        <ShortDramaOverview offer="platform" />

        {/* Architecture & Modules Breakout */}
        <Section
          id="architecture"
          title={englishMessage("ShortDrama.architecture.title")}
          intro={englishMessage("ShortDrama.architecture.intro")}
          wide
        >
          <div className="space-y-24 sm:space-y-32">
            {modules.map((module) => (
              <ArchitectureModule key={module.id} {...module} />
            ))}
          </div>
        </Section>

        <StreamingFeatures family="short-drama" offer="platform" />
        <StreamingRollout family="short-drama" offer="platform" />

        {/* Dedicated Base Pricing ($4,999 / $1,999 / $20/hr) */}
        <Pricing
          id="pricing"
          title={translateCopy(englishMessage("short-drama.transparent.short.drama.platform.pricing.0495389"))}
          intro={translateCopy(englishMessage("short-drama.flat.one.time.fee.no.recurring.monthly.saas.3151fdf"))}
          tiers={SHORT_DRAMA_BASE_PRICING_TIERS}
          hideCalculator
        />

        {/* FAQ */}
        <Faq
          id="faq"
          title={translateCopy(englishMessage("short-drama.short.drama.platform.questions.cf6373c"))}
          intro={translateCopy(translateCopy(englishMessage("short-drama.everything.you.need.to.know.about.app.publis.9d4992b")))}
          items={SHORT_DRAMA_FAQS}
        />

        {/* Closing Conversion Banner */}
        <Closing
          headline={translateCopy(englishMessage("short-drama.ready.to.launch.your.9.16.short.drama.stream.18b3f55"))}
          description={translateCopy(translateCopy(englishMessage("short-drama.talk.directly.with.our.solutions.engineering.53b8b46")))}
          ctaDemo={translateCopy(translateCopy(englishMessage("short-drama.book.short.drama.walkthrough.ec513d3")))}
          tierId={SHORT_DRAMA_PACKAGES.platform}
        />
      </main>

      <Footer />
    </div>
  );
}
