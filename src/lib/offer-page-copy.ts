import { englishMessage } from "@/lib/messages";
import type { ProductFamily, ProductOffer } from "@/lib/product-routes";

export type ChildOffer = Exclude<ProductOffer, "platform">;
const familyKeys = { "short-drama": "microDrama", "ott-streaming": "ott", ecommerce: "ecommerce" } as const;

export function offerPageCopy(family: ProductFamily, offer: ChildOffer) {
  const prefix = `Offer.${familyKeys[family]}.${offer}` as const;
  return {
    pricingTitle: englishMessage(`${prefix}.pricing`),
    faqs: [
      { q: englishMessage(`${prefix}.q1`), a: englishMessage(`${prefix}.a1`) },
      { q: englishMessage(`${prefix}.q2`), a: englishMessage(`${prefix}.a2`) },
      { q: englishMessage(`${prefix}.q3`), a: englishMessage(`${prefix}.a3`) },
    ],
  };
}
