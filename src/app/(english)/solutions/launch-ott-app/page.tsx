import Page from "@/components/pages/streaming-offer";
import { landingMetadata } from "@/lib/localized-metadata";

export const metadata = landingMetadata("en", "ott-streaming", "app");

export default function StreamingOfferPageRoute() {
  return <Page family="ott-streaming" offer="app" />;
}
