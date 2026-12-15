"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { canShowChristmasOffer, CHRISTMAS_OFFER_DELAY_MS } from "@/lib/christmas-offer";

const ChristmasOfferDialog = dynamic(() => import("./ChristmasOfferDialog"), { ssr: false });
const storageKey = "christmas_offer_last_shown";
let lastShownInMemory = 0;

function readLastShown(): number {
  try {
    return Math.max(Number(window.localStorage.getItem(storageKey)) || 0, lastShownInMemory);
  } catch {
    return lastShownInMemory;
  }
}

async function showIfEligible(show: () => boolean, requested: boolean): Promise<boolean> {
  const attempt = () => {
    const now = Date.now();
    if (!canShowChristmasOffer(readLastShown(), now, requested) || !show()) return false;
    lastShownInMemory = now;
    try {
      window.localStorage.setItem(storageKey, String(now));
    } catch {
      // Keep the cooldown for this page if browser storage is unavailable.
    }
    return true;
  };
  if (navigator.locks) {
    try {
      return await navigator.locks.request(storageKey, attempt);
    } catch {
      // Older or restricted browsers can still check the timestamp before opening.
    }
  }
  return attempt();
}

export function ChristmasOfferGate({
  blocked,
  requested,
  onClearRequest,
}: {
  blocked: boolean;
  requested: boolean;
  onClearRequest: () => void;
}) {
  const [ready, setReady] = useState(false);
  const [finished, setFinished] = useState(false);
  const dismiss = useCallback(() => {
    setFinished(true);
    onClearRequest();
  }, [onClearRequest]);

  useEffect(() => {
    if (!canShowChristmasOffer(readLastShown(), Date.now())) return;
    let timer: number | undefined;
    let elapsed = false;
    const reveal = () => {
      if (elapsed && document.visibilityState === "visible") setReady(true);
    };
    const start = () => {
      timer = window.setTimeout(() => {
        elapsed = true;
        reveal();
      }, CHRISTMAS_OFFER_DELAY_MS);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    document.addEventListener("visibilitychange", reveal);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", start);
      document.removeEventListener("visibilitychange", reveal);
    };
  }, []);

  if (blocked || (!requested && (!ready || finished))) return null;
  return <ChristmasOfferDialog manual={requested} onDismiss={dismiss} showIfEligible={showIfEligible} />;
}
