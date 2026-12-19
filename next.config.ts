import type { NextConfig } from "next";
import { PRODUCT_REDIRECTS } from "./src/lib/product-routes";
import { LANGUAGES } from "./src/lib/languages";

const nextConfig: NextConfig = {
  experimental: { globalNotFound: true },
  async redirects() {
    const prefixes = ["", ...LANGUAGES.map(language => `/${language}`)];
    const redirects = PRODUCT_REDIRECTS.flatMap(({ source, destination }) => prefixes.map(prefix => ({
      source: prefix + source,
      destination: (prefix === "/en" ? "" : prefix) + destination,
      permanent: true,
    })));
    for (const prefix of ["", "/en"]) {
      redirects.push({
        source: prefix + "/solutions/more-platforms",
        destination: "/solutions",
        permanent: true,
      });
    }
    return redirects;
  },
};

export default nextConfig;
