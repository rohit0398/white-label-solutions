export const CHRISTMAS_OFFER_PACKAGE = "christmas-suite-license";
export const CHRISTMAS_OFFER_END_DATE = "2027-01-07";
export const CHRISTMAS_OFFER_DELAY_MS = 15_000;
export const CHRISTMAS_OFFER_COOLDOWN_MS = 6 * 60 * 60 * 1000;

export function canShowChristmasOffer(lastShown: number, now: number, requested = false): boolean {
  return requested || !Number.isFinite(lastShown) || lastShown <= 0 || now - lastShown >= CHRISTMAS_OFFER_COOLDOWN_MS;
}
