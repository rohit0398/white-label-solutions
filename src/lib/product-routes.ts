import { ECOMMERCE_PATHS, LEGACY_ECOMMERCE_PATHS, LEGACY_OTT_PATHS, OTT_PATHS } from "./solution-paths";
import { LEGACY_SHORT_DRAMA_PATHS, SHORT_DRAMA_PATHS } from "./short-drama-paths";

export const PRODUCT_PATHS = {
  ecommerce: ECOMMERCE_PATHS,
  "short-drama": SHORT_DRAMA_PATHS,
  "ott-streaming": OTT_PATHS,
} as const;

export const LEGACY_PRODUCT_PATHS = {
  ecommerce: LEGACY_ECOMMERCE_PATHS,
  "short-drama": LEGACY_SHORT_DRAMA_PATHS,
  "ott-streaming": LEGACY_OTT_PATHS,
} as const;

export const PRODUCT_FAMILIES = ["ecommerce", "short-drama", "ott-streaming"] as const;
export const PRODUCT_OFFERS = ["platform", "app", "web"] as const;
export type ProductFamily = typeof PRODUCT_FAMILIES[number];
export type ProductOffer = typeof PRODUCT_OFFERS[number];

export const PRODUCT_ROUTES = PRODUCT_FAMILIES.flatMap(family => PRODUCT_OFFERS.map(offer => ({
  family,
  offer,
  path: PRODUCT_PATHS[family][offer],
  legacyPath: LEGACY_PRODUCT_PATHS[family][offer],
  slug: PRODUCT_PATHS[family][offer].slice("/solutions/".length),
})));

export const PRODUCT_REDIRECTS = [
  ...PRODUCT_ROUTES.map(({ legacyPath, path }) => ({ source: legacyPath, destination: path })),
  { source: "/solutions/ott-video-streaming-development", destination: OTT_PATHS.web },
] as const;
