import type { CommerceGuide } from "@/lib/content/ecommerce-guides";
import { CASE_STUDIES } from "@/lib/content/case-studies";
import { ECOMMERCE_PATHS } from "@/lib/solution-paths";

export const ECOMMERCE_LAUNCH_PLAYBOOK = {
  slug: "build-scale-launch-ecommerce-platform",
  title: "How to Build, Launch, and Scale an E-Commerce Platform",
  seoTitle: "How to Build, Launch & Scale an E-Commerce Platform",
  description: "Choose a white-label store, test checkout and fulfillment, and plan your first campaign. Includes examples for warehouse capacity and order margins.",
  intro: "A prebuilt white-label platform can speed up an e-commerce launch when its storefront, checkout, and admin tools fit the way you sell. The quickest way to evaluate it is to follow one product from its first campaign click through payment, dispatch, and a possible return. This guide uses that order to show where you can reuse software, where to test it, and when to scale.",
  datePublished: "2026-12-02",
  dateModified: "2026-12-02",
  showLiveExamples: true,
  liveExamplesIntro: "Browse the live storefronts and Android listings below. Bring one of your products, a sample delivery postcode, and your preferred payment method to a walkthrough so we can test the order flow with you.",
  image: {
    src: "/showcase/commerce-storefront.webp",
    alt: "Mechatron Lab electronics storefront showing product categories and listings",
    section: "build-the-storefront",
    example: { href: CASE_STUDIES.electronics.path, label: "See the electronics store case study" },
  },
  offer: { href: ECOMMERCE_PATHS.platform, label: "Explore the white-label e-commerce platform", tierId: "launch" },
  sections: [
    {
      id: "scope-the-first-store",
      title: "Plan the first store around one complete order",
      paragraphs: [
        "Start with one market, one small catalog, and the products you can reliably deliver. For example, a retailer launching a desk accessories range could start with one keyboard and two layout variants, each with its own SKU, photos, price, and quantity available. Agree how the buyer chooses the variant, checks shipping, pays, tracks dispatch, and asks for a return.",
        "A web store is a practical starting point when buyers discover products through search, social posts, or a shared link. Shopping apps can make sense when repeat ordering or mobile order tracking matters to customers. Decide which channels the first release needs and which can follow once you have evidence that buyers will use them.",
        "Write a short release brief for your team and suppliers. Include selling regions, payment and delivery methods, order volumes, catalog size, who updates stock, and who handles customer issues. For an existing brand, bring a sample catalog export and a few open orders to the walkthrough.",
      ],
      image: {
        src: "/showcase/commerce-app-checkout.webp",
        alt: "Product variant options and Buy now button in the Mechatron Lab Android shopping app",
        portrait: true,
      },
    },
    {
      id: "choose-what-to-buy-prebuilt",
      title: "Buy prebuilt workflows you can demonstrate",
      paragraphs: [
        "Use the same sample order to compare a hosted store, a white-label platform, and a custom build. White-label software can shorten the initial build when you can reuse the product pages, cart, checkout, and admin. Ask the supplier to change a variant price, take a test payment, show the order in the admin, and process a return so you can see what your staff would actually do.",
        "Scope separate work for the jobs that differ. For example, a retailer might reuse the customer-facing store and add a connection to its existing enterprise resource planning system for stock updates. If a supplier needs to replace the catalog model, checkout, and dispatch workflow to support your business, price the custom work against a full build before you commit.",
        "Compare quotes over the same period. List the launch fee, data migration, connectors, optional source code license, hosting, payment fees, and support. Confirm the scope of the storefront, apps, and admin and who controls the domain, developer accounts, cloud resources, and product data. A quick launch depends on being able to use the demonstrated workflows with your own catalog and operation.",
      ],
    },
    {
      id: "build-the-storefront",
      title: "Build the storefront and apps around a shared catalog",
      paragraphs: [
        "In our complete e-commerce package, Next.js powers the website, Flutter powers the iOS and Android apps, and one admin panel is used to manage products, orders, and inventory across warehouses. Keep each variant identifier stable so the storefront, apps, order records, and any product feed can refer to the same item.",
        "Keep public product pages fast with appropriately sized images and caching where it fits. At checkout, confirm current stock, the agreed item price, any discount, and shipping from the store’s order system. If availability or totals changed since the item went into the cart, show the buyer the updated order before payment.",
        "Write category and product pages around actual buying questions. The keyboard page could explain layout compatibility, dimensions, included accessories, delivery terms, and which variants are available. Link to it from the relevant category and use the correct product URL for each campaign or feed entry.",
      ],
    },
    {
      id: "confirm-payment-and-order-state",
      title: "Make payment and fulfillment states clear",
      paragraphs: [
        "Keep one order record with separate payment and fulfillment status. An order may be awaiting payment, paid, canceled, or refunded. Separately, staff may be preparing it, handing it to the courier, or receiving a return. For cash on delivery, an accepted order can leave the warehouse before the courier collects payment and settles it to the merchant.",
        "Confirm payment with the provider before releasing a prepaid order. Stripe’s fulfillment guide describes using server notifications so an order can still be processed when the buyer pays and closes the tab. Design the operation so a repeated notification does not create a second shipment. Rehearse the provider you’ll actually use and verify delayed, failed, and canceled payments as well as success.",
        "Give the warehouse and support team one way to find the order from the payment or tracking reference. Keep a clear process to investigate payments that arrive after a stock reservation expires. A staff member should know whether to offer an alternative, wait for stock, or refund according to the delivery promise.",
      ],
    },
    {
      id: "scale-inventory-and-dispatch",
      title: "Scale stock and dispatch together",
      paragraphs: [
        "Decide what counts as available to sell at each location, when a cart or order reserves a unit, and when that reservation expires. For the keyboard example, set both the website and app against the same last unit in a test environment. The final inventory and payments should agree, and the other buyer should get a clear next step.",
        "Forecast dispatch capacity before you promote a product. Suppose a campaign produces 400 orders, each requiring one parcel. Two staff packing 25 parcels per person per hour can handle 200 parcels in a four-hour window. That leaves 200 for later dispatch unless you arrange more capacity. Check the courier cutoff and what the product page promises before approving the campaign.",
        "For a second warehouse, agree when to split shipments, which location handles returns, and how transfers appear in stock. Inspect damaged or returned products before restoring them to sellable inventory. Test any carrier or ERP connection with a sample shipment and return before promising an automated workflow.",
      ],
    },
    {
      id: "rehearse-a-real-launch",
      title: "Rehearse the launch before sending traffic",
      paragraphs: [
        "Run the exact campaign link on a phone with a slow connection. View a variant, enter an address, pay in the test environment, and find the same order in the admin. Then repeat with a checkout retry, a duplicate or delayed payment notification, an unavailable variant, and a return. Have the people who will answer support and pack orders run their parts of the rehearsal.",
        "Load-test a production-like copy of the storefront with product browsing, cart writes, and checkout requests. Watch page speed, stock-update latency, checkout errors, and the backlog of notifications and fulfillment tasks. Test a burst for your first campaign separately from the average demand you expect during a normal day.",
        "Release to a small group first and decide who can slow or stop a promotion if payment, inventory, or dispatch falls behind. If you are replacing a store, rehearse the import and redirect map, confirm what happens to open orders, and assign an owner to reconcile transactions after the switch.",
      ],
    },
    {
      id: "market-the-store",
      title: "Give every campaign a product buyers can order",
      paragraphs: [
        "Start with one featured product and a clear destination. An email to an opted-in list, a partner mention, or a small paid campaign can link straight to the advertised variant. Make the price, availability, and delivery promise match the offer. Use campaign tags to tell the sources apart and keep a record of which creative ran.",
        "For search, link products from category pages and keep the public product information useful. If you use Google Merchant Center, check that prices and availability agree across the feed, product pages, and applicable structured data. Review eligibility and product issues before relying on Shopping exposure.",
        "With the appropriate consent, measure product views, cart adds, checkout starts, confirmed orders, and refunds. Use a stable order or transaction ID for reconciliation. Compare the analytics totals with the order system and report COD collections or failed deliveries separately where they matter. The order and payment records are what your team uses to investigate a missing sale.",
      ],
      bullets: [
        "Product views without cart adds — check whether buyers can choose a variant and understand delivery and returns.",
        "Checkout starts with few confirmed payments — test totals, payment choices, and error recovery on mobile.",
        "Confirmed orders with slow dispatch — reduce campaign traffic while your staff and courier catch up.",
      ],
    },
    {
      id: "measure-margin-before-scaling",
      title: "Measure what each order keeps before increasing spend",
      paragraphs: [
        "Use a sample unit-economics model. Suppose an average order brings in $80 in sales after discounts and excluding sales tax. It costs $30 in goods, $3 in payment fees, and $7 to pack and ship. Allocate another $8 per order for expected refunds and return handling after recovered stock value. That leaves $32 per order before acquisition and fixed overhead.",
        "If a $480 campaign produces 30 new confirmed orders, the example acquisition cost is $16 per order and the remaining contribution is $16 per order before fixed costs. Replace the assumptions with actual numbers over a period that captures returns. Include warehouse labor and support in your business budget where they are outside the per-order assumptions.",
        "Review the pilot alongside the team doing the work. Compare delivery time, cancellation rates, returns, and how many customers come back. Increase promotion for products that keep their margin and ship on time. Add more SKUs, new channels, or warehouse locations as demand and your operation justify them.",
      ],
    },
  ],
  checklist: [
    { title: "Load a representative catalog", text: "Prepare real variants, images, prices, stock, and delivery rules for one market." },
    { title: "Test orders through to fulfillment", text: "Check payment, last-unit availability, dispatch, cancellation, and returns across the launch channels." },
    { title: "Publish one campaign destination", text: "Verify product URLs, search discoverability, campaign tags, and which system confirms a sale." },
    { title: "Set the first scaling decision", text: "Review margin, dispatch capacity, and buyer issues before spending more or expanding the catalog." },
  ],
  links: [
    { href: "/blog/ecommerce-website-development-cost", label: "Compare store launch costs and ongoing fees" },
    { href: "/blog/move-to-white-label-ecommerce-platform", label: "Plan a white-label store migration" },
    { href: "/blog/multi-warehouse-ecommerce-inventory", label: "Plan multi-warehouse inventory and order routing" },
    { href: "/blog/ecommerce-cash-on-delivery", label: "Read the cash-on-delivery guide" },
    { href: CASE_STUDIES.electronics.path, label: "Read the electronics store case study" },
  ],
  sources: [
    { href: "https://docs.stripe.com/checkout/fulfillment?ui=full-page", label: "Stripe’s checkout fulfillment guide" },
    { href: "https://help.shopify.com/en/manual/inventory-and-locations/fundamentals/inventory-states", label: "Shopify’s inventory state reference" },
    { href: "https://docs.aws.amazon.com/wellarchitected/latest/framework/perf_process_culture_load_test.html", label: "AWS Well-Architected load testing guidance" },
    { href: "https://developers.google.com/search/docs/specialty/ecommerce/help-google-understand-your-ecommerce-site-structure", label: "Google’s e-commerce site structure guidance" },
    { href: "https://developers.google.com/search/docs/appearance/structured-data/product", label: "Google’s documentation for product structured data" },
    { href: "https://support.google.com/merchants/answer/7052112", label: "Google Merchant Center’s product data specification" },
    { href: "https://support.google.com/analytics/answer/10917952", label: "Google Analytics campaign URL tagging" },
    { href: "https://developers.google.com/analytics/devguides/collection/ga4/ecommerce", label: "Google Analytics e-commerce event measurement" },
  ],
} satisfies CommerceGuide;
