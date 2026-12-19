import Page from "@/components/pages/streaming-offer";
import { landingMetadata } from "@/lib/localized-metadata";

export const metadata = landingMetadata("en", "short-drama", "web");

export default function StreamingOfferPageRoute() {
  return <Page family="short-drama" offer="web" />;
}
