import assert from "node:assert/strict";
const origin = process.env.SEO_TEST_ORIGIN || "http://localhost:3100";
const sitemapResponse = await fetch(`${origin}/sitemap.xml`);
assert.equal(sitemapResponse.status, 200);
const sitemap = await sitemapResponse.text();
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert.equal(urls.length, 104);
assert.equal(sitemap.includes("<lastmod>"), false);
const dramaGuides = [
  "micro-drama-ai-video-trends",
  "add-short-drama-to-ott-app",
  "short-drama-content-licensing",
  "micro-drama-marketing-strategy",
  "localize-micro-drama-app",
  "launch-app-like-netshort",
  "micro-drama-website-architecture",
  "micro-drama-backend-architecture",
  "white-label-micro-drama-app-builders",
  "launch-micro-drama-platform",
  "micro-drama-app-source-code",
  "publish-micro-drama-series",
  "micro-drama-app-launch-checklist",
  "short-drama-app-development",
  "build-app-like-reelshort",
  "build-app-like-dramabox",
  "short-drama-app-development-cost",
  "short-drama-monetization",
];
for (const slug of dramaGuides) {
  assert.ok(urls.some(url => new URL(url).pathname === `/blog/${slug}`), `Missing guide in sitemap: ${slug}`);
}
const ottGuides = ["build-scale-launch-ott-platform", "live-ott-streaming-checklist", "white-label-ott-platform-cost", "ott-monetization-svod-avod-tvod"];
for (const slug of ottGuides) {
  assert.ok(urls.some(url => new URL(url).pathname === `/blog/${slug}`), `Missing OTT guide in sitemap: ${slug}`);
}
const commerceGuides = ["build-scale-launch-ecommerce-platform", "ecommerce-cash-on-delivery", "move-to-white-label-ecommerce-platform", "multi-warehouse-ecommerce-inventory"];
const businessGuides = ["launch-white-label-taxi-booking-app", "white-label-food-delivery-platform-guide", "appointment-booking-software-staff-calendar", "real-estate-listing-website-lead-generation", "solar-crm-lead-to-installation-workflow"];
for (const slug of businessGuides) assert.ok(urls.some(url => new URL(url).pathname === `/blog/${slug}`), `Missing business guide: ${slug}`);
for (const slug of commerceGuides) {
  assert.ok(urls.some(url => new URL(url).pathname === `/blog/${slug}`), `Missing e-commerce guide in sitemap: ${slug}`);
}
const titles = new Set();
const descriptions = new Set();
const pages = [];
const movedRoutes = [
  ["short-drama", "launch-micro-drama-platform"],
  ["short-drama-app-development", "launch-micro-drama-app"],
  ["short-drama-website-development", "launch-micro-drama-website"],
  ["ott-streaming", "launch-ott-streaming-platform"],
  ["ott-app-development", "launch-ott-app"],
  ["ott-website-development", "launch-ott-website"],
  ["ott-video-streaming-development", "launch-ott-website"],
  ["ecommerce", "launch-ecommerce-platform"],
  ["ecommerce-app-development", "launch-ecommerce-app"],
  ["ecommerce-website-development", "launch-ecommerce-website"],
].map(([oldSlug, newSlug]) => [`/solutions/${oldSlug}`, `/solutions/${newSlug}`]);
movedRoutes.push(["/solutions/more-platforms", "/solutions"]);
const retiredPaths = new Set(movedRoutes.map(([oldPath]) => oldPath));
for (const url of urls) {
  const path = new URL(url).pathname;
  const response = await fetch(origin + path);
  assert.equal(response.status, 200, path);
  const html = await response.text();
  for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    const target = new URL(href, url);
    if (target.origin === new URL(url).origin) {
      const targetPath = target.pathname.replace(/^\/(?:en|es|de|fr|hi)(?=\/)/, "").replace(/\/$/, "");
      assert.equal(retiredPaths.has(targetPath), false, `Retired link on ${path}: ${href}`);
    }
  }
  const lang = path.match(/^\/(es|de|fr|hi)(\/|$)/)?.[1] || "en";
  const englishPath = path.replace(/^\/(es|de|fr|hi)(?=\/|$)/, "") || "/";
  assert.match(html, new RegExp(`<html[^>]*lang="${lang}"`), path);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, path);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  assert.ok(title && description, path);
  assert.equal(titles.has(title), false, `Duplicate title: ${path}`);
  assert.equal(descriptions.has(description), false, `Duplicate description: ${path}`);
  titles.add(title); descriptions.add(description);
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  assert.equal(canonical?.replace(/\/$/, ""), url.replace(/\/$/, ""), path);
  const nodes = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].flatMap(match => { const schema = JSON.parse(match[1]); return schema["@graph"] || schema; });
  assert.equal(nodes.some(node => node.aggregateRating), false, path);
  const products = nodes.filter(node => node["@type"] === "SoftwareApplication");
  assert.equal(products.length, path.includes("/solutions/") ? 1 : 0, path);
  const isPrimaryProduct = movedRoutes.some(([oldPath, newPath]) => newPath === englishPath && oldPath !== "/solutions/more-platforms");
  if (isPrimaryProduct || englishPath === "/") {
    for (const locale of ["en", "es", "de", "fr", "hi", "x-default"]) {
      const prefix = locale === "en" || locale === "x-default" ? "" : "/" + locale;
      const expected = new URL(url).origin + prefix + (englishPath === "/" && prefix ? "" : englishPath);
      const alternates = [...html.matchAll(/<link\b[^>]*rel="alternate"[^>]*>/g)].map(match => match[0]);
      assert.ok(alternates.some(tag => tag.toLowerCase().includes(`hreflang="${locale}"`) && tag.includes(`href="${expected}"`)), `Alternate ${locale}: ${path}`);
    }
  }
  if (isPrimaryProduct) {
    assert.equal(products[0].offers.priceCurrency, { en: "USD", es: "USD", de: "EUR", fr: "EUR", hi: "INR" }[lang], path);
    assert.equal(products[0].offers.url, url, path);
  }
  if (/\/solutions\/launch-(taxi-booking-platform|food-delivery-platform|appointment-booking-platform|real-estate-platform|solar-crm)$/.test(path)) {
    assert.equal(products[0].offers, undefined, `No invented price: ${path}`);
    assert.ok(html.includes("Price on request"), `Quote-based pricing: ${path}`);
    assert.ok(html.includes('id="live-demo"'), `Early examples: ${path}`);
    assert.ok(html.includes('href="/solutions#other-platforms"'), `Catalog discovery: ${path}`);
  }
  if (path === "/solutions") {
    const collection = nodes.find(node => node["@type"] === "CollectionPage");
    assert.equal(collection?.mainEntity.itemListElement.length, 14, "Combined platform collection");
    assert.ok(html.includes('id="other-platforms"'), "Additional platform section");
    for (const item of collection.mainEntity.itemListElement) {
      assert.ok(html.includes(`href="${new URL(item.url).pathname}"`), item.name);
    }
  }
  if (path === "/blog") {
    for (const slug of [...dramaGuides, ...ottGuides, ...commerceGuides, ...businessGuides]) assert.ok(html.includes(`href="/blog/${slug}"`), `Blog index link: ${slug}`);
  }
  if (businessGuides.some(slug => path === `/blog/${slug}`)) {
    assert.equal(nodes.filter(node => node["@type"] === "Article").length, 1, `Business guide Article schema: ${path}`);
    assert.ok(html.indexOf('id="live-demo"') < html.indexOf('aria-label="Article contents"'), `Early product examples: ${path}`);
    assert.ok(html.includes("Price on request"), path);
    assert.ok(html.includes('href="/solutions#other-platforms"'), path);
    assert.equal(html.includes("Launch within 2–4 weeks"), false, `No unconfirmed timeline: ${path}`);
  }
  if (commerceGuides.some(slug => path === `/blog/${slug}`)) {
    assert.equal(nodes.filter(node => node["@type"] === "Article").length, 1, `E-commerce article schema: ${path}`);
    const liveStart = html.indexOf('id="live-examples"');
    assert.ok(liveStart >= 0 && liveStart < html.indexOf('aria-label="Article contents"'), `Live stores before guide contents: ${path}`);
    assert.ok(html.includes('href="/solutions/launch-ecommerce-platform"'), `E-commerce commercial link: ${path}`);
  }
  if (ottGuides.some(slug => path === `/blog/${slug}`)) {
    assert.equal(nodes.filter(node => node["@type"] === "Article").length, 1, `OTT article schema: ${path}`);
    assert.ok(html.indexOf('id="live-demo"') < html.indexOf('aria-label="Article contents"'), `OTT reference demo before guide: ${path}`);
    assert.ok(html.includes('href="/solutions/launch-ott-streaming-platform"'), `OTT commercial link: ${path}`);
    assert.ok(html.includes("MicroDrama test builds"), `Reference demo identified: ${path}`);
  }
  if (path === "/blog/live-ott-streaming-checklist") {
    assert.ok(html.includes('href="/case-studies/ott-streaming-network"'), "Live OTT case study");
    assert.equal(html.includes("Launch within 2–4 weeks"), false, "Live delivery requires separate scoping");
  }
  if (dramaGuides.some(slug => path === `/blog/${slug}`)) {
    assert.equal(nodes.filter(node => node["@type"] === "Article").length, 1, `Article schema: ${path}`);
    const contactStart = html.indexOf('id="launch-cta"');
    const demoStart = html.indexOf('id="live-demo"');
    const contentsStart = html.indexOf('aria-label="Article contents"');
    assert.ok(contactStart >= 0 && contactStart < demoStart, `Launch contact before live examples: ${path}`);
    const contactSection = html.slice(contactStart, demoStart);
    assert.ok(contactSection.includes("Contact us about your launch"), `Launch contact button: ${path}`);
    assert.match(contactSection, /href="https:\/\/wa\.me\/[^"\s]+"/, `Launch WhatsApp link: ${path}`);
    assert.ok(demoStart >= 0 && demoStart < contentsStart, `Live demo before guide contents: ${path}`);
    assert.ok(html.includes('href="/solutions/launch-micro-drama-platform"'), `Commercial link: ${path}`);
    for (const slug of dramaGuides) {
      if (path !== `/blog/${slug}`) assert.ok(html.includes(`href="/blog/${slug}"`), `Related guide discovery: ${path}`);
    }
  }
  if (path === "/blog/micro-drama-website-architecture") {
    assert.ok(html.includes('href="/blog/micro-drama-backend-architecture#vip-playback-access"'), "Backend playback reference");
    assert.ok(html.includes('href="/solutions/launch-micro-drama-website"'), "Website package link");
    assert.match(html, /<meta property="og:image" content="[^"]+\/showcase\/microdrama-web-genres\.webp"/);
  }
  const costGuidePath = "/blog/white-label-vs-custom-app-development-cost";
  if (path === costGuidePath) {
    const articles = nodes.filter(node => node["@type"] === "Article");
    assert.equal(articles.length, 1);
    assert.equal(articles[0].mainEntityOfPage, url);
    assert.ok(html.includes('id="compare-quotes"'));
    assert.ok(html.includes('href="/blog/short-drama-app-development-cost"'));
    assert.ok(html.includes('href="/blog/ecommerce-website-development-cost"'));
    assert.ok(html.includes('href="/blog/white-label-ott-platform-cost"'));
  }
  if (["/blog", "/solutions", "/blog/short-drama-app-development-cost", "/blog/ecommerce-website-development-cost", "/blog/white-label-ott-platform-cost"].includes(path)) {
    assert.ok(html.includes(`href="${costGuidePath}`), `Missing cost comparison link on ${path}`);
  }
  if (path === "/blog/short-drama-app-development-cost") {
    assert.ok(html.includes('id="packages"'), `Package comparison: ${path}`);
    assert.ok(html.includes("$6,998"), `Catalog-derived suite plus license total: ${path}`);
    assert.ok(html.includes('href="/solutions/launch-micro-drama-platform#pricing"'), "Complete platform pricing link");
  }
  if (path === "/blog/white-label-micro-drama-app-builders") {
    assert.ok(html.includes('id="compare-providers"'), "Provider comparison");
    assert.ok(html.includes('id="packages"'), "Published package pricing");
    assert.ok(html.includes('href="/blog/launch-micro-drama-platform"'), "Web-first vs. app-first guide");
  }
  if (path === "/blog/launch-micro-drama-platform") {
    assert.ok(html.includes('href="/solutions/launch-micro-drama-app"'), "App package link");
    assert.ok(html.includes('href="/solutions/launch-micro-drama-website"'), "Website package link");
    assert.ok(html.includes('href="/blog/short-drama-app-development-cost#packages"'), "Package price link");
    assert.ok(html.includes("I+read+your+micro+drama+launch+guide"), "Guide-specific WhatsApp link");
  }
  if (lang !== "en") {
    assert.equal(html.includes("Production-Ready Platforms. Deployed Directly to Your Cloud."), false, path);
    assert.ok(html.includes(`href="/${lang}/solutions/launch-micro-drama-platform"`), path);
  }
  assert.equal(html.includes("http://localhost:3000"), false, path);
  pages.push({ path, lang, title, canonical,
    family: html.match(/data-page-family="([^"]+)"/)?.[1],
    englishPath,
    shared: html.includes('data-page-template="shared"'),
    imageCount: [...html.matchAll(/<img\b/g)].length,
    calculator: html.includes('type="range"'),
  });
}
for (const englishPath of ["/", ...new Set(movedRoutes.filter(([oldPath]) => oldPath !== "/solutions/more-platforms").map(([, newPath]) => newPath))]) {
  const equivalents = pages.filter(page => page.englishPath === englishPath);
  assert.equal(equivalents.length, 5, `Missing language version: ${englishPath}`);
  const english = equivalents.find(page => page.lang === "en");
  for (const page of equivalents) {
    assert.ok(page.shared, page.path);
    assert.equal(page.imageCount, english.imageCount, `Screenshot parity: ${page.path}`);
    assert.equal(page.calculator, english.calculator, `Calculator parity: ${page.path}`);
  }
}
for (const agent of ["Mozilla/5.0", "Googlebot"]) {
  const response = await fetch(`${origin}/en/solutions/launch-ecommerce-platform?campaign=test`, { redirect: "manual", headers: { "user-agent": agent } });
  assert.equal(response.status, 308);
  assert.ok(response.headers.get("location").endsWith("/solutions/launch-ecommerce-platform?campaign=test"));
  for (const path of ["/does-not-exist-seo-test", "/es/unknown-page", "/unknown-locale/solutions/ecommerce"]) {
    const missing = await fetch(origin + path, { headers: { "user-agent": agent } });
    assert.equal(missing.status, 404, path);
    assert.match(await missing.text(), /noindex/);
  }
  for (const path of ["/blog/null", "/solutions/null"]) {
    const missing = await fetch(origin + path, { redirect: "manual", headers: { "user-agent": agent } });
    assert.equal(missing.status, 404, path);
    const html = await missing.text();
    assert.match(html, /noindex/);
    assert.match(html, /<h1\b[^>]*>Page not found<\/h1>/);
    for (const destination of ["/", "/solutions", "/blog"]) {
      assert.ok(html.includes(`href="${destination}"`), `${path} links to ${destination}`);
    }
  }
}
for (const [oldPath, newPath] of movedRoutes) {
  assert.ok(urls.some(url => new URL(url).pathname === newPath), `Missing from sitemap: ${newPath}`);
  assert.ok(urls.every(url => new URL(url).pathname !== oldPath), `Old URL in sitemap: ${oldPath}`);
  const prefixes = oldPath === "/solutions/more-platforms" ? ["", "/en"] : ["", "/en", "/es", "/de", "/fr", "/hi"];
  for (const prefix of prefixes) {
    const response = await fetch(`${origin}${prefix}${oldPath}?campaign=test`, { redirect: "manual" });
    assert.equal(response.status, 308, prefix + oldPath);
    const target = new URL(response.headers.get("location"), origin);
    assert.equal(target.pathname + target.search, `${prefix === "/en" ? "" : prefix}${newPath}?campaign=test`);
  }
}
console.log(`Verified ${pages.length} canonical pages, localized server HTML, unique metadata, schema scope, 404s, and redirects.`);
