import { ECOMMERCE_PATHS, OTT_PATHS } from "@/lib/solution-paths";
import { ADDITIONAL_PLATFORM_PATHS, ADDITIONAL_PLATFORM_SUMMARIES, OTHER_PLATFORMS_HREF } from "@/lib/additional-platform-paths";
import { SHORT_DRAMA_PATHS } from "@/lib/short-drama-paths";
import { priceText } from "@/lib/pricing-catalog";
import { SITE_URL } from "@/lib/site-config";
import { APP_COST_GUIDE } from "@/lib/content/app-cost-guide";
import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { DemoButton } from "@/components/site/DemoButton";
import { buttonClass } from "@/components/ui/Button";
import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { FloatingHeadingBadge } from "@/components/ui/FloatingHeadingBadge";
import { LaunchTimeline } from "@/components/ui/LaunchTimeline";
import { PlatformCards } from "@/components/sections/MorePlatforms";
import { JsonLd } from "@/components/seo/JsonLd";
import { ShoppingBag, Globe, Smartphone, Clapperboard, Layers, ArrowRight, ShieldCheck, Zap } from "lucide-react";

const catalogDescription = "Explore white-label Micro Drama, e-commerce, OTT, taxi booking, food delivery, appointment, real estate, and solar CRM platforms. View demos and request a quote.";

export const metadata: Metadata = {
  title: "White-Label Software Solutions Catalog | Mechatron Lab",
  description:
    catalogDescription,
  keywords: [
    "white label software solutions",
    "white label ecommerce platform",
    "white label ott video streaming",
    "short drama app clone source code",
    "production ready software deployment",
  ],
  alternates: {
    canonical: "/solutions",
    languages: {},
  },
  openGraph: {
    title: "White-Label Software Solutions Catalog | Mechatron Lab",
    description:
      catalogDescription,
    url: "/solutions",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "White-Label Software Solutions Catalog | Mechatron Lab",
    description:
      catalogDescription,
    images: ["/og-image.png"],
  },
};

export default function SolutionsCatalogPage() {
  const siteUrl = SITE_URL;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Solutions",
        item: `${siteUrl}/solutions`,
      },
    ],
  };

  const solutions = [
    {
      id: "ecommerce",
      title: "Pre-Built E-Commerce Store & Mobile Apps",
      subtitle: "Ready-to-launch Next.js storefront, Flutter mobile apps & Admin CRM",
      badge: priceText("Complete ({price:launch})"),
      icon: ShoppingBag,
      href: ECOMMERCE_PATHS.platform,
      status: "Ready for Deployment",
      stats: [
        { label: "Deployment Speed", val: "2–4 Weeks" },
        { label: "Platform Take Rate", val: "0% Cut" },
        { label: "Mobile Apps", val: "iOS & Android" },
      ],
      points: [
        "Pre-built, production-ready architecture designed for rapid deployment in 2–4 weeks",
        "Branded storefront with product pages, checkout, and inventory sync",
        "Unified Flutter mobile app published directly to your Google Play & App Store accounts",
        "Payment options include Stripe, PayPal, UPI, and cash on delivery. Provider fees may apply.",
      ],
      cta: "Explore E-Commerce Store & Apps →",
    },
    {
      id: "ecommerce-website-development",
      title: "E-Commerce Website Development",
      subtitle: "Online storefront and admin panel for orders and inventory",
      badge: priceText("Web Only ({price:web-launch})"),
      icon: Globe,
      href: ECOMMERCE_PATHS.web,
      status: "Ready for Deployment",
      stats: [
        { label: "Page Speed", val: "< 0.9s Next.js" },
        { label: "Platform Cut", val: "0% Commission" },
        { label: "Deployment", val: "Your Cloud" },
      ],
      points: [
        "Responsive storefront with product pages and browser checkout",
        "Operations Admin CRM with multi-warehouse stock management and margin tracking",
        "Automated tax compliance generating GST, EU VAT, or US sales-tax invoices per order",
        "Pre-integrated payment gateways (Stripe, PayPal, Apple Pay, Google Pay, UPI, COD)",
      ],
      cta: "Explore Web Development →",
    },
    {
      id: "ecommerce-app-development",
      title: "E-Commerce Mobile App Development",
      subtitle: "Native iOS & Android mobile shopping apps built with Flutter",
      badge: "Mobile Apps",
      icon: Smartphone,
      href: ECOMMERCE_PATHS.app,
      status: "Ready for Deployment",
      stats: [
        { label: "Rendering Speed", val: "60 FPS Flutter" },
        { label: "Checkout", val: "Physical goods" },
        { label: "Platforms", val: "iOS & Android" },
      ],
      points: [
        "Unified Flutter 3.x codebase compiling directly to native iOS and Android machine code",
        "Submission support through your Apple and Google developer accounts",
        "Free unlimited push notifications (FCM & APNs) for abandoned cart recovery and order tracking",
        "1-tap fast checkout with Apple Pay, Google Pay, Stripe, PayPal, Razorpay & biometric sign-in",
      ],
      cta: "Explore Mobile App Development →",
    },
    // --- Short-Drama Solutions ---
    {
      id: "short-drama",
      title: "Short Drama Streaming Platform",
      subtitle: "Complete mobile apps, mobile-web player & central Video CMS",
      badge: priceText("Complete ({price:short-drama-base})"),
      icon: Clapperboard,
      href: SHORT_DRAMA_PATHS.platform,
      status: "Complete Short Drama Platform",
      stats: [
        { label: "Formats", val: "iOS + Android + Web" },
        { label: "Monetization", val: "SVOD + Rewarded Ads" },
        { label: "Bandwidth Egress", val: "$0 (Cloudflare)" },
      ],
      points: [
        "Complete 9:16 vertical drama platform: Flutter iOS & Android apps and mobile-first web player",
        "Swipe through vertical episodes and continue watching from the episode list",
        "Weekly, monthly & annual VIP subscription passes via Stripe, Apple StoreKit & Google Play",
        "Video CMS with automated Cloudflare Stream encoding and episode paywall rule controls",
      ],
      cta: "Explore the short drama platform →",
    },
    {
      id: "short-drama-app-development",
      title: "Short Drama App Development",
      subtitle: "Native 9:16 iOS & Android vertical drama apps + Video CMS",
      badge: priceText("Mobile Apps ({price:short-drama-app-launch})"),
      icon: Smartphone,
      href: SHORT_DRAMA_PATHS.app,
      status: "Ready for Deployment",
      stats: [
        { label: "Playback", val: "Vertical episodes" },
        { label: "Monetization", val: "VIP + Video Ads" },
        { label: "Estimated setup", val: "2–4 weeks" },
      ],
      points: [
        "Branded iOS and Android apps with swipe playback for vertical episodes",
        "In-App Purchase VIP subscriptions via Apple StoreKit and Google Play Billing",
        "Rewarded video ads (Google AdMob / Unity Ads) to unlock cliffhanger episodes for free",
        "Cloudflare Stream raw ingest integration with 0% platform revenue cut",
      ],
      cta: "Explore Short Drama apps →",
    },
    {
      id: "short-drama-website-development",
      title: "Short Drama Website Development",
      subtitle: "Mobile-first 9:16 vertical web streaming portal + Video CMS",
      badge: priceText("Web Only ({price:short-drama-web-launch})"),
      icon: Globe,
      href: SHORT_DRAMA_PATHS.web,
      status: "Ready for Deployment",
      stats: [
        { label: "Format", val: "9:16 Mobile-Web" },
        { label: "Monetization", val: "Stripe VIP Passes" },
        { label: "Playback", val: "Adaptive HLS" },
      ],
      points: [
        "Vertical browser playback and shareable episode links",
        "Stripe checkout for recurring VIP subscriptions on the website",
        "Admin panel for episode access rules and viewer analytics",
        "Series and episode pages with their own titles and descriptions",
      ],
      cta: "Explore the Short Drama website →",
    },

    // --- Cinematic OTT Solutions ---
    {
      id: "ott-streaming",
      title: "OTT Video Streaming Platform",
      subtitle: "16:9 widescreen Next.js web portal, native mobile apps & Video CMS",
      badge: priceText("Complete ({price:cinematic-base})"),
      icon: Clapperboard,
      href: OTT_PATHS.platform,
      status: "Flagship Streaming",
      stats: [
        { label: "Platforms", val: "Web + iOS + Android" },
        { label: "Monetization", val: "SVOD + Video Ads" },
        { label: "Playback", val: "Adaptive HLS" },
      ],
      points: [
        "Complete 16:9 video platform: Next.js widescreen web portal and Flutter iOS & Android apps",
        "Adaptive video quality based on the viewer’s connection",
        "Recurring SVOD subscription passes (monthly/annual) and Google AdMob / VAST video ads",
        "Admin panel for publishing, viewing analytics, and access controls",
      ],
      cta: "Explore Complete OTT Platform →",
    },
    {
      id: "ott-app-development",
      title: "OTT App Development",
      subtitle: "Native 16:9 widescreen iOS & Android streaming apps + Video CMS",
      badge: priceText("Mobile Apps ({price:cinematic-app-launch})"),
      icon: Smartphone,
      href: OTT_PATHS.app,
      status: "Ready for Deployment",
      stats: [
        { label: "Platforms", val: "iOS & Android" },
        { label: "Features", val: "AirPlay + Chromecast" },
        { label: "Offline", val: "Encrypted Downloads" },
      ],
      points: [
        "Widescreen video playback that adapts to connection speed",
        "Cast to compatible TVs via Chromecast or AirPlay",
        "Encrypted local video downloads for offline playback during flights and road trips",
        "Apple StoreKit & Google Play Billing integration for recurring monthly/annual VIP passes",
      ],
      cta: "Explore OTT apps →",
    },
    {
      id: "ott-website-development",
      title: "OTT Website Development",
      subtitle: "16:9 widescreen streaming website & adaptive HLS bitrates",
      badge: priceText("Web Only ({price:cinematic-web-launch})"),
      icon: Globe,
      href: OTT_PATHS.web,
      status: "Ready for Deployment",
      stats: [
        { label: "Format", val: "Widescreen video" },
        { label: "Monetization", val: "Stripe SVOD" },
        { label: "Bitrates", val: "Adaptive HLS" },
      ],
      points: [
        "Next.js 16 responsive widescreen web portal for movies, documentaries, and full seasons",
        "Adaptive playback in the browser",
        "Stripe recurring billing for monthly, quarterly, and annual VIP streaming passes",
        "Browsable movie and series pages with their own titles and descriptions",
      ],
      cta: "Explore the OTT website →",
    },
  ];

  const orderedSolutions = [
    ...solutions.filter(solution => solution.id.startsWith("short-drama")),
    ...solutions.filter(solution => solution.id.startsWith("ecommerce")),
    ...solutions.filter(solution => solution.id.startsWith("ott")),
  ];
  const catalogItems = [
    ...orderedSolutions.map(solution => ({ name: solution.title, url: siteUrl + solution.href })),
    ...ADDITIONAL_PLATFORM_SUMMARIES.map(platform => ({ name: platform.title, url: siteUrl + ADDITIONAL_PLATFORM_PATHS[platform.id] })),
  ];
  const upcomingSolutions = [
    {
      title: "EdTech & Learning Management (LMS)",
      desc: "Course video streaming, student progress tracking, quizzes, and recurring certificates.",
      eta: "Q4 2026",
    },
    {
      title: "Multi-Vendor B2B Marketplace",
      desc: "Wholesale ordering, quotation workflows, tiered merchant commission splits, and net-30 terms.",
      eta: "Custom Inquiry",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <JsonLd schema={{
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "White-Label Software Solutions Catalog",
        description: catalogDescription,
        url: `${siteUrl}/solutions`,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: catalogItems.length,
          itemListElement: catalogItems.map((item, index) => ({ "@type": "ListItem", position: index + 1, ...item })),
        },
      }} />

      <Navbar />

      <main className="flex-1 pt-9 pb-16 sm:pt-12 sm:pb-24 space-y-20">
        {/* Header */}
        <div className="wrap-wide flex flex-col items-center gap-5 text-center">
          <nav className="flex items-center justify-center gap-2 text-xs font-mono text-ink-3">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span>/</span>
            <span className="text-ink">Solutions</span>
          </nav>

          <FloatingHeadingBadge placement="inline">
            Production Architectures · 100% Cloud Ownership
          </FloatingHeadingBadge>
          <AnimatedHeadline
            as="h1"
            className="max-w-3xl text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-[-0.035em] leading-[1.08]"
          >
            Production-Ready White-Label Software Architectures.
          </AnimatedHeadline>

          <p className="max-w-2xl text-base sm:text-lg text-ink-2 leading-relaxed">
            Explore Micro Drama, e-commerce, and OTT platforms, plus booking, delivery, real estate, and solar business software. See the product details and available demos, then discuss the launch scope and quote.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <DemoButton size="md">
              Schedule solutions consultation →
            </DemoButton>
            <Link href="/compare/shopify-alternative" className={buttonClass("secondary", "md")}>
              Compare vs SaaS subscriptions
            </Link>
          </div>
        </div>

        {/* Live Flagship Solutions Grid */}
        <div id="primary-platforms" className="wrap-wide space-y-10">
          <div className="border-t border-line pt-10 text-center">
            <span className="font-mono text-xs text-ink-3 uppercase block mb-1">Flagship Solutions</span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Ready-to-Deploy Platforms
            </h2>
            <LaunchTimeline className="justify-center" />
            <Link href={OTHER_PLATFORMS_HREF} className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm underline underline-offset-4">Explore booking, delivery, property, and solar platforms<ArrowRight aria-hidden="true" className="size-4" /></Link>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {orderedSolutions.map((sol) => {
              const Icon = sol.icon;
              return (
                <div
                  key={sol.id}
                  className="rounded-2xl border border-line bg-paper p-7 sm:p-9 flex flex-col justify-between space-y-8 hover:border-ink/50 hover:shadow-md transition-all duration-300 group"
                >
                  <div className="space-y-6">
                    <div className="flex items-center justify-between gap-3">
                      <div className="h-12 w-12 rounded-xl bg-wash border border-line flex items-center justify-center text-ink group-hover:scale-105 transition-transform">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono px-2.5 py-1 rounded bg-wash border border-line text-ink-2">
                          {sol.badge}
                        </span>
                        <span className="text-xs font-mono px-2.5 py-1 rounded bg-accent/10 border border-accent/20 text-accent font-medium">
                          {sol.status}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-2xl font-semibold tracking-tight text-ink group-hover:text-accent transition-colors">
                        {sol.title}
                      </h3>
                      <p className="text-xs font-mono text-ink-3 mt-1">
                        {sol.subtitle}
                      </p>
                    </div>

                    {/* Stats Strip */}
                    <div className="grid grid-cols-3 gap-3 p-3 rounded-lg bg-wash/60 border border-line text-xs font-mono">
                      {sol.stats.map((st) => (
                        <div key={st.label}>
                          <span className="text-[11px] text-ink-3 block">{st.label}</span>
                          <span className="font-semibold text-ink text-xs">{st.val}</span>
                        </div>
                      ))}
                    </div>

                    {/* Feature Points */}
                    <ul className="space-y-2.5 text-xs text-ink-2 leading-relaxed">
                      {sol.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="text-accent font-bold select-none">✓</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-line flex items-center justify-between">
                    <Link
                      href={sol.href}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-ink group-hover:text-accent transition-colors underline underline-offset-4 decoration-line group-hover:decoration-accent"
                    >
                      <span>{sol.cta}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <section id="other-platforms" className="wrap-wide scroll-mt-24" aria-labelledby="other-platforms-heading">
          <div className="mb-10 border-t border-line pt-10">
            <h2 id="other-platforms-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">Other business platforms</h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-ink-2">Explore taxi booking, food delivery, appointment booking, real estate, and solar CRM software. Review the screens and available demos on each product page. Price on request; scope and delivery dates are agreed for each project.</p>
          </div>
          <PlatformCards screenshots />
          <DemoButton tierId="more-platforms" trackingPlacement="solutions-other-platforms" variant="secondary" className="mt-6">Discuss a platform</DemoButton>
        </section>

        {/* Why White-Label Architecture */}
        <div className="wrap-wide">
          <div className="rounded-2xl border border-line bg-wash p-8 sm:p-10 space-y-6">
            <span className="font-mono text-xs text-accent uppercase font-semibold">The Architectural Philosophy</span>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
              Why Companies Choose Production-Ready Cloud Deployments
            </h3>
            <p className="text-sm text-ink-2 max-w-3xl leading-relaxed">
              When software powers your core revenue, compare subscription costs, integration options, and infrastructure access for your specific requirements. We bridge the gap: you receive mature, enterprise-tested architectures, customized and deployed directly into your AWS, Cloudflare, or GCP accounts with full source code ownership available through the source code license add-on.
            </p>

            <div className="grid sm:grid-cols-3 gap-6 pt-4 border-t border-line">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-accent" />
                  <h4 className="font-semibold text-sm text-ink">Complete Code Custody</h4>
                </div>
                <p className="text-xs text-ink-2 leading-relaxed">
                  Git repositories delivered into your GitHub or GitLab organization with no hidden obfuscation or encrypted binaries.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-accent" />
                  <h4 className="font-semibold text-sm text-ink">Zero Revenue Tax</h4>
                </div>
                <p className="text-xs text-ink-2 leading-relaxed">
                  Payment processors (Stripe, PayPal, UPI) deposit directly into your bank account. We take 0% of transaction or subscription fees.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-accent" />
                  <h4 className="font-semibold text-sm text-ink">Private Cloud Hosting</h4>
                </div>
                <p className="text-xs text-ink-2 leading-relaxed">
                  Customer data, video assets, and user catalogs remain stored strictly in your own cloud infrastructure, fully compliant with GDPR and data sovereignty laws.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Pipeline */}
        <div className="wrap-wide space-y-8">
          <div className="border-t border-line pt-10">
            <span className="font-mono text-xs text-ink-3 uppercase block mb-1">Roadmap &amp; Custom Inquiries</span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Upcoming Software Architectures
            </h2>
            <p className="mt-2 text-sm text-ink-2 max-w-2xl">
              We also design and deploy custom enterprise platforms. Have a specialized industry requirement? Speak with our principal architects.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {upcomingSolutions.map((item) => (
              <div key={item.title} className="p-6 rounded-xl border border-line bg-paper space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold text-sm text-ink">{item.title}</h4>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-wash border border-line text-ink-3">
                    {item.eta}
                  </span>
                </div>
                <p className="text-xs text-ink-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="wrap-wide border-t border-line pt-16">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                Ready to review a live architecture?
              </h2>
              <p className="mt-2 text-sm text-ink-2">
                Schedule a 30-minute private walkthrough of the codebase, admin panels, and mobile apps.
              </p>
              <p className="mt-3 text-sm">
                <Link className="underline underline-offset-4" href={`/blog/${APP_COST_GUIDE.slug}`}>Compare white-label and custom app development costs</Link>
              </p>
            </div>
            <div className="shrink-0">
              <DemoButton size="md">
                Book private walkthrough →
              </DemoButton>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
