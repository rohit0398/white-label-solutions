import type { Language } from "@/types";
import { PRODUCT_REDIRECTS, PRODUCT_ROUTES, type ProductFamily } from "@/lib/product-routes";
import { LANGUAGES } from "@/lib/languages";
export { LANGUAGES } from "@/lib/languages";

const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://solutions.mechatronlab.com");
const parsedUrl = new URL(configuredUrl);
if (!["https:", "http:"].includes(parsedUrl.protocol) || parsedUrl.pathname !== "/" || parsedUrl.search || parsedUrl.hash) {
  throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTP(S) origin without a path, query, or fragment.");
}
export const SITE_URL = parsedUrl.origin;
export const LOCALIZED_PATHS = ["/", ...PRODUCT_ROUTES.map(route => route.path)] as const;
export type LocalizedPath = typeof LOCALIZED_PATHS[number];
export function isLanguage(value: string): value is Language {
  return LANGUAGES.includes(value as Language);
}
export function basePath(pathname: string) {
  const segments = pathname.split(/[?#]/, 1)[0].split("/").filter(Boolean);
  if (segments[0] && isLanguage(segments[0])) segments.shift();
  const path = "/" + segments.join("/");
  return PRODUCT_REDIRECTS.find(redirect => redirect.source === path)?.destination ?? path;
}
export function localizedPath(pathname: string, language: Language) {
  const path = basePath(pathname);
  const suffix = pathname.slice(pathname.split(/[?#]/, 1)[0].length);
  if (!LOCALIZED_PATHS.includes(path as LocalizedPath) || language === "en") return path + suffix;
  return `/${language}${path === "/" ? "" : path}${suffix}`;
}
export function languageAlternates(pathname: string) {
  const path = basePath(pathname);
  if (!LOCALIZED_PATHS.includes(path as LocalizedPath)) return { en: path, "x-default": path };
  return Object.fromEntries([
    ...LANGUAGES.map(language => [language, localizedPath(path, language)]),
    ["x-default", path],
  ]);
}

export type LandingLocale = Exclude<Language, "en">;
export type LandingFamily = "home" | ProductFamily;
export const TRANSLATED_LANGUAGES = LANGUAGES.filter((language): language is LandingLocale => language !== "en");
