"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Image from "next/image";
import { HeadingBadge, type BadgeCategory } from "@/components/ui/HeadingBadge";
import { cn } from "@/lib/utils";

const CYCLE_DURATION = 13_000;
const INITIAL_DELAY = 1_200;

export function FloatingHeadingBadge({ children, category = "default", className, placement = "overlay" }: { children: ReactNode; category?: BadgeCategory; className?: string; placement?: "overlay" | "inline" }) {
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const badge = badgeRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!badge) return;
    if (!badge.animate) {
      badge.dataset.motionActive = "true";
      return;
    }

    let animation: Animation | undefined;
    let inView = !("IntersectionObserver" in window);

    const updateMotion = () => {
      if (reducedMotion.matches) {
        animation?.cancel();
        animation = undefined;
        badge.dataset.motionActive = "false";
        return;
      }

      if (!inView || document.hidden) {
        animation?.pause();
        badge.dataset.motionActive = "false";
        return;
      }

      badge.dataset.motionActive = "true";
      if (animation) {
        animation.play();
        return;
      }

      const distance = placement === "inline" ? 24 : window.matchMedia("(min-width: 1024px)").matches
        ? Math.min(180, Math.max(48, badge.getBoundingClientRect().top - 80)) : 36;

      animation = badge.animate([
        { transform: `translateY(-${distance}px)`, opacity: 0, offset: 0, easing: "cubic-bezier(0.22, 0.65, 0.35, 1)" },
        { transform: "translateY(5px)", opacity: 1, offset: 700 / CYCLE_DURATION, easing: "ease-out" },
        { transform: "translateY(-2px)", opacity: 1, offset: 870 / CYCLE_DURATION, easing: "ease-in-out" },
        { transform: "translate(0, 0)", opacity: 1, offset: 1000 / CYCLE_DURATION, easing: "ease-in-out" },
        { transform: "translateX(-14px)", opacity: 1, offset: 3200 / CYCLE_DURATION, easing: "ease-in-out" },
        { transform: "translateX(4px)", opacity: 1, offset: 5400 / CYCLE_DURATION, easing: "ease-in-out" },
        { transform: "translate(0, 0)", opacity: 1, offset: 7500 / CYCLE_DURATION, easing: "ease-in-out" },
        { transform: "translateY(-8px)", opacity: 0, offset: 8000 / CYCLE_DURATION },
        { transform: `translateY(-${distance}px)`, opacity: 0, offset: 1 },
      ], { delay: INITIAL_DELAY, duration: CYCLE_DURATION, iterations: Infinity, fill: "backwards" });
    };

    // Observe the available display area rather than the moving badge itself.
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
          inView = entry.intersectionRatio >= 0.35;
          updateMotion();
        }, { threshold: 0.35 })
      : undefined;

    reducedMotion.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateMotion);
    if (observer) observer.observe(badge.parentElement ?? badge);
    else updateMotion();

    return () => {
      observer?.disconnect();
      animation?.cancel();
      reducedMotion.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateMotion);
    };
  }, [placement]);

  return (
    <div ref={badgeRef} data-motion-active="false" className={cn(
      "floating-heading-badge pointer-events-none z-10 rounded-full bg-paper shadow-lg",
      placement === "inline" ? "relative w-fit max-w-full" : cn("absolute right-3 max-w-[calc(100%-1.5rem)] sm:right-5", category === "default" ? "-top-4" : "-top-6"),
      className
    )}>
      <HeadingBadge
        category={category}
        showBeacon={false}
        icon={category === "default" ? <Image src="/brand/favicon.png" alt="" width={22} height={22} sizes="22px" className="floating-heading-badge-logo size-[22px] shrink-0 object-contain" /> : undefined}
        className={category === "default" ? "border-accent/35 text-ink" : undefined}
      >
        {children}
      </HeadingBadge>
    </div>
  );
}
