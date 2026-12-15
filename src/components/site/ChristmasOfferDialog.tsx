"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { ChristmasSnowman, ChristmasTree } from "@/components/sections/ChristmasCharacters";
import { useSite } from "@/components/site/SiteProvider";
import { useMessages } from "@/components/site/useMessages";
import { Button } from "@/components/ui/Button";
import { CHRISTMAS_OFFER_END_DATE, CHRISTMAS_OFFER_PACKAGE } from "@/lib/christmas-offer";
import { englishMessage } from "@/lib/messages";

type ChristmasOfferDialogProps = {
  manual: boolean;
  onDismiss: () => void;
  showIfEligible: (show: () => boolean, manual: boolean) => Promise<boolean>;
};

export default function ChristmasOfferDialog({ manual, onDismiss, showIfEligible }: ChristmasOfferDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const translate = useMessages();
  const { language, openDemo } = useSite();
  const endDate = new Intl.DateTimeFormat(language === "en" ? "en-GB" : language, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(CHRISTMAS_OFFER_END_DATE));

  useEffect(() => {
    const element = dialog.current;
    if (!element || typeof element.showModal !== "function") return;
    let mounted = true;
    let requested = false;

    const request = () => {
      if (requested || document.visibilityState !== "visible") return;
      requested = true;
      void Promise.resolve().then(() => showIfEligible(() => {
        if (!mounted) return false;
        element.showModal();
        return true;
      }, manual)).then(shown => {
        if (mounted && !shown) onDismiss();
      }).catch(() => {
        if (mounted) onDismiss();
      });
    };
    request();
    document.addEventListener("visibilitychange", request);

    return () => {
      mounted = false;
      document.removeEventListener("visibilitychange", request);
      if (element.open) element.close();
    };
  }, [manual, onDismiss, showIfEligible]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="christmas-offer-label christmas-offer-title"
      aria-describedby="christmas-offer-description christmas-offer-end-date"
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto overscroll-contain rounded-2xl border border-line bg-paper p-0 text-ink shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-sm"
      onClose={onDismiss}
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div>
        <div className="relative isolate overflow-hidden bg-[#102a22] px-6 pb-6 pt-5 text-[#f4fff9] sm:px-8 sm:pb-8 sm:pt-7">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,#356652_0%,transparent_58%)]" />
          <Sparkles aria-hidden="true" className="pointer-events-none absolute -right-3 bottom-0 -z-10 size-36 rotate-12 text-emerald-200/15" />
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            aria-label={translate(englishMessage("ChristmasOffer.close"))}
            className="absolute right-3 top-3 grid size-9 cursor-pointer place-items-center rounded-full text-white/85 hover:bg-white/15 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
          >
            <X aria-hidden="true" className="size-4.5" />
          </button>
          <div className="mb-4 flex items-center gap-2 pr-8">
            <div className="flex shrink-0 items-end -space-x-1">
              <ChristmasSnowman className="size-10" />
              <ChristmasTree className="size-8" lit />
            </div>
            <p id="christmas-offer-label" className="text-sm font-medium text-[#f1d69f]">
              {translate(englishMessage("ChristmasOffer.title"))}
            </p>
          </div>
          <h2 id="christmas-offer-title" className="text-xl font-semibold leading-tight sm:text-2xl">
            <span className="block">{translate(englishMessage("ChristmasOffer.discount"))}</span>
            <span className="mt-1 block text-[clamp(2.625rem,12vw,4.5rem)] font-semibold leading-none tracking-tight text-[#f8dfaa]">
              {translate(englishMessage("ChristmasOffer.amount"))}
            </span>
          </h2>
        </div>
        <div className="space-y-4 px-6 py-5 sm:px-8">
          <div className="space-y-1.5">
            <p id="christmas-offer-description" className="text-sm leading-relaxed text-ink-2 sm:text-[15px]">
              {translate(englishMessage("ChristmasOffer.description"))}
            </p>
            <p id="christmas-offer-end-date" className="text-xs text-ink-3">
              {translate.format("ChristmasOffer.endDate", { value0: endDate })}
            </p>
          </div>
          <Button className="w-full justify-between" onClick={() => {
            dialog.current?.close();
            onDismiss();
            openDemo(CHRISTMAS_OFFER_PACKAGE);
          }}>
            {translate(englishMessage("ChristmasOffer.cta"))}
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </Button>
        </div>
      </div>
    </dialog>
  );
}
