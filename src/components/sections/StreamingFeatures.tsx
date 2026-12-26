"use client";

import { useId, useState } from "react";
import {
  ArrowRight, Check, Clapperboard, Coins, CreditCard, MonitorPlay, ShieldCheck, Ticket, Users,
} from "lucide-react";
import { useMessages } from "@/components/site/useMessages";
import { Section } from "@/components/ui/Section";
import { englishMessage, type MessageId } from "@/lib/messages";
import type { OttOffer } from "@/lib/ott-offers";
import type { ShortDramaOffer } from "@/lib/short-drama-offers";

function dramaGroups(offer: ShortDramaOffer) {
  return [
    { id: "watch", icon: MonitorPlay, items: [offer === "web" ? "browser" : "swipe", "next", "browse", "resume"] },
    { id: "payments", icon: CreditCard, items: ["preview", "vip", offer, "ads", "coins", "episode"] },
    { id: "publish", icon: Clapperboard, items: ["catalog", "upload", "artwork", "home"] },
    { id: "engage", icon: Users, items: ["saved", offer === "web" ? "links" : "alerts", "account", "reports", ...(offer === "web" ? [] : mobileIntegrations)] },
    { id: "stream", icon: ShieldCheck, items: ["encode", "quality", "access", "cloud"] },
  ] as const;
}

const mobileIntegrations = ["MoEngage", "Adjust"] as const;

function ottGroups(offer: OttOffer) {
  const viewing = {
    platform: ["browser", "offline", "cast", "resume"],
    app: ["mobile", "offline", "cast", "pip"],
    web: ["browser", "genres", "tracks", "resume"],
  } as const;
  const payments = {
    platform: ["plans", "stripe", "stores", "ads"],
    app: ["plans", "stores", "ads", "fees"],
    web: ["plans", "stripe", "access", "fees"],
  } as const;
  return [
    { id: "watch", icon: MonitorPlay, items: viewing[offer] },
    { id: "payments", icon: CreditCard, items: payments[offer] },
    { id: "publish", icon: Clapperboard, items: ["catalog", "seasons", offer === "app" ? "artwork" : "pages", "publish"] },
    { id: "engage", icon: Users, items: ["reports", "retention", "subscribers", "revenue"] },
    { id: "stream", icon: ShieldCheck, items: ["hls", "delivery", "cloud", "drm"] },
  ] as const;
}

type FeatureItem = {
  key: string;
  title?: MessageId;
  body: MessageId;
  optional: boolean;
  icon: typeof Check;
};

function ottItem(item: ReturnType<typeof ottGroups>[number]["items"][number]): FeatureItem {
  return {
    key: item,
    title: `OttFeatures.${item}.title`,
    body: `OttFeatures.${item}.body`,
    optional: item === "drm",
    icon: Check,
  };
}

function dramaItem(item: ReturnType<typeof dramaGroups>[number]["items"][number]): FeatureItem {
  const integration = item === "MoEngage" || item === "Adjust";
  return {
    key: item,
    title: integration ? undefined : `ShortDrama.features.${item}.title`,
    body: integration
      ? `ShortDrama.features.analytics.${item}`
      : `ShortDrama.features.${item}.body`,
    optional: item === "coins" || item === "episode",
    icon: item === "coins" ? Coins : item === "episode" ? Ticket : Check,
  };
}

function commerceGroups(offer: ShortDramaOffer) {
  return [
    { id: "watch", icon: MonitorPlay, items: ["browse", "details", "sync", "brand"] },
    { id: "payments", icon: CreditCard, items: ["checkout", "gateways", offer === "app" ? "sync" : "invoices", "regional"] },
    { id: "publish", icon: Clapperboard, items: ["orders", "tracking", "updates", "reorder"] },
    { id: "engage", icon: Users, items: offer === "app" ? ["account", "push", "biometric", "developer"] as const : ["products", "stock", "warehouses", "admin"] as const },
    { id: "stream", icon: ShieldCheck, items: ["connection", "erp", "b2b", "license"] },
  ] as const;
}

function commerceItem(item: ReturnType<typeof commerceGroups>[number]["items"][number]): FeatureItem {
  return { key: item, title: `CommerceFeatures.${item}.title`, body: `CommerceFeatures.${item}.body`,
    optional: ["connection", "erp", "b2b", "license"].includes(item), icon: Check };
}

type StreamingFeaturesProps =
  | { family: "ecommerce"; offer: ShortDramaOffer }
  | { family: "ott-streaming"; offer: OttOffer }
  | { family: "short-drama"; offer: ShortDramaOffer };

export function StreamingFeatures({ family, offer }: StreamingFeaturesProps) {
  const translateCopy = useMessages();
  const id = useId();
  const ott = family === "ott-streaming";
  const commerce = family === "ecommerce";
  const heading = commerce ? `CommerceFeatures.${offer}.heading` as const : ott ? `OttFeatures.${offer}.heading` as const : `ShortDrama.features.${offer}.heading` as const;
  const groups = commerce
    ? commerceGroups(offer).map(group => ({ ...group, items: group.items.map(commerceItem) }))
    : ott
    ? ottGroups(offer).map(group => ({ ...group, items: group.items.map(ottItem) }))
    : dramaGroups(offer).map(group => ({ ...group, items: group.items.map(dramaItem) }));
  const [active, setActive] = useState(0);

  return (
    <Section id={commerce ? "ecommerce-features" : ott ? "ott-features" : "micro-drama-features"} wide title={englishMessage(heading)}>
      <div
        role="tablist"
        aria-label={translateCopy.format(heading)}
        className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-wash p-1.5 lg:grid-cols-5"
      >
        {groups.map(({ id: group, icon: Icon }, index) => (
          <button
            key={group}
            type="button"
            id={`${id}-tab-${group}`}
            role="tab"
            aria-selected={active === index}
            aria-controls={`${id}-panel-${group}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={event => {
              const last = groups.length - 1;
              let target: number;
              switch (event.key) {
                case "ArrowRight": target = index === last ? 0 : index + 1; break;
                case "ArrowLeft": target = index === 0 ? last : index - 1; break;
                case "Home": target = 0; break;
                case "End": target = last; break;
                default: return;
              }
              event.preventDefault();
              setActive(target);
              document.getElementById(`${id}-tab-${groups[target].id}`)?.focus();
            }}
            className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-xl px-2 py-2.5 text-sm font-semibold leading-snug text-ink-2 transition-colors last:col-span-2 hover:bg-paper hover:text-ink aria-selected:bg-ink aria-selected:text-paper motion-reduce:transition-none lg:min-h-14 lg:last:col-span-1"
          >
            <Icon aria-hidden="true" className="size-[18px] shrink-0" />
            <span className="min-w-0 [overflow-wrap:anywhere]">{translateCopy.format(commerce ? (group === "engage" && offer === "app" ? "CommerceFeatures.tab.accounts" : `CommerceFeatures.tab.${group}`) : ott ? `OttFeatures.tab.${group}` : `ShortDrama.features.tab.${group}`)}</span>
          </button>
        ))}
      </div>
      {groups.map(({ id: group, items }, index) => (
        <div
          key={group}
          id={`${id}-panel-${group}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${group}`}
          hidden={active !== index}
          tabIndex={0}
          className="py-7 sm:py-10"
        >
          <ul className="grid gap-x-12 gap-y-6 sm:grid-cols-2 sm:gap-y-9">
            {items.map(({ key, title, body, optional, icon: Icon }) => (
              <li key={key} className="flex items-start gap-3">
                <span className={`mt-0.5 grid size-6 shrink-0 place-items-center rounded-full ${optional ? "bg-wash text-ink-2" : "bg-accent/10 text-accent"}`}>
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">
                    {title ? translateCopy.format(title) : key}
                    {optional && (
                      <span className="ms-2 inline-block rounded border border-line px-1.5 py-0.5 align-middle text-xs font-medium tracking-normal text-ink-2">
                        {translateCopy.format("ShortDrama.features.extras")}
                      </span>
                    )}
                  </h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-2">
                    {translateCopy.format(body)}
                  </p>
                  {key === "reports" && (
                    <a href="#video-cms" className="mt-1 inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-accent hover:underline">
                      {translateCopy.format("ShortDrama.features.analytics.link")}
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Section>
  );
}
