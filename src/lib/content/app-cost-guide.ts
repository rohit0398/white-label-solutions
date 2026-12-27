import type { DramaArticle } from "@/lib/content/short-drama-articles";
import { displayPackagePrice, packageAmount } from "@/lib/pricing-catalog";
import { SHORT_DRAMA_PATHS } from "@/lib/short-drama-paths";
import { ECOMMERCE_PATHS, OTT_PATHS } from "@/lib/solution-paths";

const setup = packageAmount("short-drama-base");
const source = packageAmount("short-drama-source-code");
const rate = packageAmount("short-drama-developer-time");
const dollars = (amount: number) => amount.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const launch = setup + source + 40 * rate;
const build = 15000;
const monthlyHosting = 300;
const monthlySupport = 100;
const running = 12 * monthlyHosting + 11 * monthlySupport;
const appPrice = displayPackagePrice("short-drama-app-launch", "en-US");

export const APP_COST_GUIDE = {
  slug: "white-label-vs-custom-app-development-cost",
  title: `Production-ready apps from ${appPrice}: White-label vs custom costs`,
  seoTitle: `White-Label Apps From ${appPrice} vs Custom Development Costs`,
  description: `Launch production-ready Micro Drama apps from ${appPrice} on a platform tested with 5M+ users. Compare setup, custom work and running costs with a custom build.`,
  datePublished: "2026-12-27",
  image: "/showcase/microdrama-web-player.webp",
  tags: ["App development cost", "White-label software", "Launch budget"],
  intro: `For ${appPrice}, you can launch branded iOS and Android apps with a dashboard for publishing episodes. Want a website too? The complete Micro Drama package costs ${dollars(setup)} and includes 30 days of support after launch.`,
  takeawayTitle: "Micro Drama · Tested with 5M+ users",
  takeaway: "You start with a working video player, paid episode access and publishing tools. Your team can spend its launch budget on the features that make your service different. For example, a studio can connect its existing membership system while keeping the existing player and checkout.",
  sections: [
    {
      id: "launch-budget",
      title: "What does a white-label app cost to launch?",
      paragraphs: [
        "With a white-label app, you pay to launch an existing product under your brand. A custom team builds around your requirements. Both can use the same payment provider and cloud services, so ask which parts of the app you’re paying someone to build.",
        "Suppose a studio wants to sell access to a series. A viewer opens a link, watches the free episodes, pays for the next one and comes back later. An editor needs to publish the next episode without calling a developer. That’s a useful first release to price.",
        `For the complete ${dollars(setup)} package, the optional source code licence adds ${dollars(source)}, bringing setup with source access to ${dollars(setup + source)}. Budget separately for hosting, video delivery, content, store accounts and changes to the product.`,
        "If your viewers mostly arrive through shared links, a smaller launch can leave room for the first streaming bill. Ask how much it will cost to add apps later and whether viewers will keep their purchases.",
      ],
      options: [
        { title: `Start on the web for ${displayPackagePrice("short-drama-web-launch", "en-US")}`, text: "Use the web player and publishing dashboard to release a series. Try the first episode on the same phone and network your audience uses.", href: SHORT_DRAMA_PATHS.web, linkLabel: "See the Micro Drama website demo" },
        { title: `Start on iOS and Android for ${appPrice}`, text: "Choose the apps if mobile purchases are essential. Check sign-in, access restoration and the store submission work included in the quote.", href: SHORT_DRAMA_PATHS.app, linkLabel: "Explore the mobile app package" },
      ],
      image: { src: "/showcase/microdrama-web-player.webp", alt: "Micro Drama demo showing the web player and episode selection" },
    },
    {
      id: "compare-quotes",
      title: "Two quotes for the same app",
      paragraphs: [
        `Imagine the studio also needs a link to its existing membership system. Our example allows 40 hours at the published ${dollars(rate)} hourly rate for that work. The hypothetical custom quote of ${dollars(build)} includes the integration, deployment, equivalent source access and the same initial support. Ask for those items in writing before comparing the two prices.`,
        `For the first 12 months after launch, assume both teams spend ${dollars(monthlyHosting)} a month on infrastructure and ${dollars(monthlySupport)} a month for the 11 months of paid support. That adds ${dollars(running)} to either proposal. We’ve left content, marketing, taxes and transaction fees out of both totals. Add them to your cash budget before committing.`,
      ],
      bullets: [
        `White-label launch: ${dollars(setup)} setup + ${dollars(source)} source licence + ${dollars(40 * rate)} integration = ${dollars(launch)}. Including running costs, the total is ${dollars(launch + running)}.`,
        `Custom launch: ${dollars(build)} including the integration. With the same running costs, the total is ${dollars(build + running)}.`,
        `In this example, the white-label proposal leaves ${dollars(build - launch)} more in the budget. Now suppose the membership system also controls regional rights, family accounts and refunds. At 450 hours of changes, the white-label total rises to ${dollars(setup + source + 450 * rate + running)}. If the custom proposal already covers those rules, it costs ${dollars(setup + source + 450 * rate - build)} less.`,
      ],
    },
    {
      id: "rework",
      title: "Which bugs will you pay to fix again?",
      paragraphs: [
        "With a custom build, your team designs the purchase flow and decides how to recover when something fails. A white-label product can save engineering time when the team has already solved those problems in the version you’re buying. Ask to see the recovery step during the demo.",
        "Pick one test that matters to your business. Ask who fixes a failed test, whether the price covers it and who repeats it before release.",
      ],
      options: [
        { title: "Micro Drama · A viewer pays and loses signal", text: "Complete a test purchase and close the app before the episode unlocks. Reopen it. Can the viewer resume without paying twice? Can support trace the original order?", href: "/case-studies/short-drama-platform", linkLabel: "Read the short drama platform case study" },
        { title: "E-commerce · Two shoppers want the last item", text: "Place two orders for the last unit. Check what the second shopper sees, whether payment went through and what the warehouse team sees.", href: ECOMMERCE_PATHS.platform, linkLabel: "Explore the e-commerce platform" },
        { title: "OTT · A subscriber cancels and switches devices", text: "Cancel during a paid period and sign in on another device. Check access against the expiry date, then repeat the test after the subscription ends.", href: OTT_PATHS.platform, linkLabel: "Explore the OTT streaming platform" },
      ],
    },
    {
      id: "scale",
      title: "What does “tested with 5M+ users” mean for your launch?",
      paragraphs: [
        "We tested Micro Drama with 5M+ users. A studio releasing a new episode at 8 pm also needs to know how many viewers can start watching and unlock it at the same time.",
        "Give the team your expected peak audience, top markets and upload schedule. Ask for a load test that matches those conditions. Look for time to first frame, failed purchases and how quickly the service recovers after the rush. Check who gets an alert if viewers pay but access stays locked.",
      ],
      bullets: [
        "Ask which version and hosting setup the team tested, how many viewers connected at once and how long the test ran.",
        "Request a monthly estimate for normal traffic and a separate estimate for a hit release. Video storage and delivery can change with watch time.",
        "Ask to see a backup restored and a release rolled back before handing over operations.",
      ],
    },
    {
      id: "delivery",
      title: "How soon can you launch?",
      paragraphs: [
        "An AI-assisted team can put a focused custom app in your hands quickly. Ask for three dates in each proposal. When can you try a working version with your own data? When will the team submit the apps? When can customers buy? Store review, account approval and payment integration can move the last date.",
        "For a white-label launch, ask the supplier to mark each feature as ready to use, configurable or priced separately. Give them your hardest requirement first. A new logo is easy to estimate. Syncing purchases with a legacy membership database takes a closer look.",
      ],
    },
    {
      id: "source-rights",
      title: "Do you need to buy the source code?",
      paragraphs: [
        "If your own engineers will maintain the app, ask for the licence terms and a handover checklist before paying. Can another team build and deploy the app? Which parts of the backend come with it? Who controls the store, cloud and payment accounts? Who can ship a fix after the support period ends?",
        "If the supplier will maintain the product, compare ongoing support fees, response times and the cost of moving away later. A source licence and exclusive ownership give you different rights. Get the rights your business needs in writing.",
      ],
      options: [
        { title: "Check the handover", text: "Use the Micro Drama licence guide to check repository access, deployment instructions and what your developers may change.", href: "/blog/micro-drama-app-source-code", linkLabel: "Review source code and licence terms" },
      ],
    },
    {
      id: "decision",
      title: "How to reduce app development costs on a tight budget",
      paragraphs: [
        "Start with one transaction a real customer will finish. If the existing product handles it from purchase through refund, buy the smallest package that covers it. Spend the balance on content, testing and support.",
        "A hybrid approach works when the standard product handles most of the job and one integration makes it yours. Ask for a capped estimate for that integration. If your advantage depends on changing how every order, payment or subscription works, ask a custom team to price that flow first.",
        "Before you sign, put both proposals side by side. Circle anything marked “later” or “as needed” and ask for a price and a person responsible for it. That is often where a low launch estimate starts to grow.",
      ],
    },
  ],
  sources: [
    { title: "Google Play billing test scenarios", url: "https://developer.android.com/google/play/billing/test", sectionId: "rework" },
    { title: "AWS guidance on load testing", url: "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel07-bp04.html", sectionId: "scale" },
    { title: "Cloudflare Stream storage and delivery pricing", url: "https://developers.cloudflare.com/stream/pricing/", sectionId: "scale" },
  ],
  nextStep: {
    title: "Bring your hardest requirement to a walkthrough",
    text: "Tell us which devices you need, what you can spend and what a customer must be able to do. We’ll show that flow and separate the package price from custom work and ongoing costs.",
    links: [{ href: SHORT_DRAMA_PATHS.platform, label: "See the complete Micro Drama platform" }, { href: "/solutions", label: "Explore all white-label solutions" }],
    whatsappMessage: "Hi, I read your app cost guide. I’d like to review my launch scope and get an itemised quote.",
  },
} satisfies DramaArticle;
