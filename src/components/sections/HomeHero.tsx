"use client";
import type { ReactNode } from "react";
import Image from "next/image";
import { englishMessage } from "@/lib/messages";
import { useMessages } from "@/components/site/useMessages";
import { displayPackagePrice, FAMILY_PACKAGE } from "@/lib/pricing-catalog";
import Link from "@/components/ui/LocalizedLink";
import { useSite } from "@/components/site/SiteProvider";
import { useContactWhatsApp } from "@/components/site/useContactWhatsApp";
import { trackEvent, trackWhatsAppClick } from "@/lib/analytics";
import { Button } from "@/components/ui/Button";
import { FloatingHeadingBadge } from "@/components/ui/FloatingHeadingBadge";
import { LaunchTimeline } from "@/components/ui/LaunchTimeline";
import { AnimatedHeadline } from "@/components/ui/AnimatedHeadline";
import { ArrowRight, MessageSquare } from "lucide-react";
import { homePlatforms } from "@/components/sections/home-platforms";

export function HomeHero({ decoration }: { decoration?: ReactNode }) {
  const translateCopy = useMessages();
  const { currency, language, openDemo } = useSite();
  const whatsappUrl = useContactWhatsApp();

  return (
    <section id="hero" className="relative isolate bg-paper pb-16 pt-16 sm:pb-20 sm:pt-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[min(100%,30rem)] overflow-hidden md:h-full lg:h-[40rem] [[data-theme=light]_&]:opacity-25"
      >
        <Image
          src="/showcase/home-hero-devices-v2.webp"
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="low"
          className="home-hero-art object-cover object-right-top lg:translate-x-[3%] lg:-translate-y-6"
        />
        <div className="absolute inset-0 bg-black/5 md:bg-black/15" />
        <div className="absolute inset-0 bg-linear-to-r from-paper/90 via-paper/72 to-paper/55 md:from-paper md:from-25% md:via-paper/75 md:via-52% md:to-paper/15" />
        <div className="absolute inset-0 bg-linear-to-b from-paper/10 via-transparent to-paper" />
      </div>
      <div className="wrap-wide relative">
        <FloatingHeadingBadge className="relative top-auto right-auto mb-6 ml-auto w-fit max-w-full sm:right-auto lg:absolute lg:top-2 lg:right-6 lg:mb-0 lg:ml-0">
          {translateCopy(englishMessage("HomeChooser.badge"))}
        </FloatingHeadingBadge>
        <div className="max-w-xl space-y-6 lg:max-w-[34rem]">
          <AnimatedHeadline
            as="h1"
            variant="default"
            className="text-[2.4rem] sm:text-[3.7rem] font-semibold tracking-[-0.035em] leading-[1.05] max-w-4xl text-ink"
          >
            {englishMessage("HomeChooser.title")}
          </AnimatedHeadline>

          <p className="text-lg sm:text-xl text-ink/90 md:text-ink-2 leading-relaxed max-w-lg">
            {translateCopy(englishMessage("HomeChooser.intro"))}
          </p>

          <LaunchTimeline />

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Button
              size="md"
              onClick={() => openDemo()}
              className="animate-pulse-ink hover:shadow-lg hover:-translate-y-0.5 hover:scale-[1.02] active:translate-y-0 active:scale-[0.96] transition-all duration-200"
            >
              <span>{translateCopy(englishMessage("HomeHero.book.a.platform.walkthrough.b209190"))}</span>
              <span className="text-paper/70 font-mono text-xs">→</span>
            </Button>

            <a
              href={whatsappUrl}
              onClick={() => trackWhatsAppClick("HomeHero")}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 px-4 h-11 rounded-md border border-accent/40 bg-accent/5 hover:bg-accent/15 hover:border-accent text-accent font-medium text-[15px] hover:-translate-y-0.5 hover:scale-[1.02] hover:shadow-md active:translate-y-0 active:scale-[0.96] transition-all duration-200 animate-pulse-glow"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-radar-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-80" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <MessageSquare className="h-4 w-4 transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110" />
              <span>{translateCopy(englishMessage("Hero.chat.on.whatsapp.8eb8a88"))}</span>
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-xs">↗</span>
            </a>
          </div>

          <p className="text-sm leading-relaxed text-ink-3">{translateCopy(englishMessage("HomeChooser.terms"))}</p>
        </div>
      </div>

      <div className="wrap-wide mt-8 grid gap-3 md:mt-10 md:grid-cols-3 md:gap-4">
        {homePlatforms.map(({ family, href, title, desc, action, proof, icon: Icon }) => (
          <article
            key={family}
            className="flex min-w-0 flex-col rounded-2xl border border-line bg-wash/85 transition-colors hover:border-accent/60 hover:bg-paper"
          >
            <Link
              href={href}
              onClick={() => trackEvent("select_platform", { platform: family, placement: "HomeHero" })}
              className="group flex flex-1 flex-col gap-3 rounded-t-2xl p-4 focus-visible:outline-2 focus-visible:outline-accent md:p-5"
            >
              <div className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <h2 className="font-semibold leading-snug text-ink">{translateCopy(title)}</h2>
              </div>
              <p className="flex-1 text-sm leading-relaxed text-ink-2">{translateCopy(desc)}</p>
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-line pt-3 text-sm">
                <span className="font-medium text-ink">
                  {translateCopy.format("EcommerceHero.setupPrice", { value0: displayPackagePrice(FAMILY_PACKAGE[family], language, currency) })}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-accent underline-offset-4 group-hover:underline">
                  {translateCopy(action)}
                  <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
                </span>
              </div>
            </Link>
            <Link
              href={proof.href}
              onClick={() => trackEvent("view_product_example", { platform: family, placement: "HomeHero" })}
              className="mx-4 mb-4 self-start text-sm text-ink-2 underline decoration-line underline-offset-4 hover:text-ink md:mx-5"
            >
              {proof.label}
            </Link>
          </article>
        ))}
      </div>
      {decoration}
    </section>
  );
}
