import Page from "@/components/pages/ecommerce-offer";
import { landingMetadata } from "@/lib/localized-metadata";

export const metadata = landingMetadata("en", "ecommerce", "app");

export default function EcommerceOfferPageRoute() {
  return <Page offer="app" />;
}
