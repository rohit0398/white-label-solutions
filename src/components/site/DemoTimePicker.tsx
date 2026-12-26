"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CalendarDays, ChevronDown } from "lucide-react";
import { LeadFieldWarning } from "@/components/site/LeadFormWarnings";
import { useSite } from "@/components/site/SiteProvider";
import { useMessages } from "@/components/site/useMessages";
import { DEMO_SLOT_INTERVAL_MS, isDemoTimeAvailable, type LeadFieldErrors } from "@/lib/lead-validation";
import { getLocalDemoSchedule } from "@/lib/demo-timezone";
import { englishMessage } from "@/lib/messages";

type DemoTimePickerProps = {
  value: string;
  timeZone: string;
  onChange: (value: string) => void;
  optionalLabel: string;
  disabled: boolean;
  error?: LeadFieldErrors["preferredDemoTime"];
};

export function DemoTimePicker({ value, timeZone, onChange, optionalLabel, disabled, error }: DemoTimePickerProps) {
  const translate = useMessages();
  const { language } = useSite();
  const [open, setOpen] = useState(false);
  const [date, setDate] = useState("");
  const [now, setNow] = useState(Date.now);
  const picker = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const expanded = open && !disabled;
  const schedule = expanded ? getLocalDemoSchedule(now, timeZone) : [];
  const activeDay = schedule.find(day => day.date === date) ?? schedule.find(day => day.slots.includes(value)) ?? schedule[0];
  const shortDate = new Intl.DateTimeFormat(language, { day: "numeric", month: "short", timeZone });
  const fullDate = new Intl.DateTimeFormat(language, { dateStyle: "full", timeZone });
  const timeOptions = { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone } as const;
  const time = new Intl.DateTimeFormat(language, timeOptions);
  const timeWithOffset = new Intl.DateTimeFormat(language, { ...timeOptions, timeZoneName: "shortOffset" });
  const selected = value ? `${shortDate.format(new Date(value))} · ${timeWithOffset.format(new Date(value))}` : "";
  const zoneLabel = translate.format("LeadModal.preferredTimeZone", { value0: timeZone.replaceAll("_", " ") });
  const times = activeDay?.slots.map(slot => ({ slot, label: time.format(new Date(slot)) })) ?? [];
  const repeatedTimes = new Set(times.filter((entry, index) => times.findIndex(other => other.label === entry.label) !== index).map(entry => entry.label));
  const chooseDate = translate(englishMessage("LeadModal.chooseDemoDate"));
  const chooseTime = translate(englishMessage("LeadModal.chooseDemoTime"));

  useEffect(() => {
    if (!expanded) return;
    let timer: number;
    const refresh = () => {
      window.clearTimeout(timer);
      const current = Date.now();
      setNow(current);
      // At the exact cutoff a slot still qualifies. Remove it as soon as that cutoff passes.
      const elapsed = current % DEMO_SLOT_INTERVAL_MS;
      const remaining = elapsed ? DEMO_SLOT_INTERVAL_MS - elapsed : 0;
      timer = window.setTimeout(refresh, remaining + 1);
    };
    refresh();
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [expanded]);

  useLayoutEffect(() => {
    const anchor = trigger.current;
    const dropdown = panel.current;
    if (!expanded || !anchor || !dropdown) return;

    const viewport = window.visualViewport;
    const position = () => {
      const { top, bottom, left, width } = anchor.getBoundingClientRect();
      const viewportTop = viewport?.offsetTop ?? 0;
      const viewportBottom = viewportTop + (viewport?.height ?? window.innerHeight);
      const gap = 6;
      const margin = 8;
      const above = top - viewportTop - gap - margin;
      const below = viewportBottom - bottom - gap - margin;
      const placeBelow = below >= Math.min(360, above);
      if (bottom <= viewportTop || top >= viewportBottom) {
        setOpen(false);
        return;
      }
      dropdown.style.left = `${left}px`;
      dropdown.style.width = `${width}px`;
      dropdown.style.maxHeight = `${Math.max(0, placeBelow ? below : above)}px`;
      dropdown.style.top = placeBelow ? `${bottom + gap}px` : "auto";
      dropdown.style.bottom = placeBelow ? "auto" : `${window.innerHeight - top + gap}px`;
    };
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !picker.current?.contains(event.target)) setOpen(false);
    };

    position();
    dropdown.showPopover?.();
    document.addEventListener("pointerdown", outside);
    document.addEventListener("scroll", position, true);
    window.addEventListener("resize", position);
    viewport?.addEventListener("resize", position);
    viewport?.addEventListener("scroll", position);
    return () => {
      dropdown.hidePopover?.();
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("scroll", position, true);
      window.removeEventListener("resize", position);
      viewport?.removeEventListener("resize", position);
      viewport?.removeEventListener("scroll", position);
    };
  }, [expanded]);

  const close = () => {
    setOpen(false);
    trigger.current?.focus();
  };

  return (
    <div
      ref={picker}
      onKeyDown={event => {
        if (expanded && event.key === "Escape") {
          event.stopPropagation();
          close();
        }
      }}
      onBlur={event => {
        if (expanded && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <div className="mb-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <label id="lead-demo-time-label" htmlFor="lead-preferredDemoTime" className="text-sm font-medium text-ink-2">
          {translate(englishMessage("LeadModal.preferredTime"))}{" "}
          <span className="text-xs font-normal text-ink-3">{optionalLabel}</span>
        </label>
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          {value && (
            <button type="button" disabled={disabled} onClick={() => { onChange(""); close(); }} className="rounded px-1 text-xs text-ink-2 underline underline-offset-2 hover:text-ink disabled:opacity-50">
              {translate(englishMessage("LeadModal.clearDemoTime"))}
            </button>
          )}
          <span id="lead-demo-time-zone" className="max-w-full rounded-md border border-line bg-wash px-2 py-0.5 text-[11px] text-ink-2 [overflow-wrap:anywhere]">
            {zoneLabel}
          </span>
        </div>
      </div>
      <button
        ref={trigger}
        id="lead-preferredDemoTime"
        type="button"
        disabled={disabled}
        aria-expanded={expanded}
        aria-controls="lead-demo-time-panel"
        data-invalid={error ? true : undefined}
        aria-labelledby="lead-demo-time-label lead-demo-time-value lead-demo-time-zone"
        aria-describedby={error ? "lead-preferred-time-help lead-preferred-time-error" : "lead-preferred-time-help"}
        onClick={() => {
          if (!open) {
            setNow(Date.now());
            setDate("");
          }
          setOpen(!open);
        }}
        className="flex min-h-11 w-full items-center gap-2.5 rounded-md border border-line bg-paper px-3 text-start text-[15px] text-ink hover:border-ink focus-visible:outline-2 focus-visible:outline-accent disabled:opacity-50 data-invalid:border-warning"
      >
        <CalendarDays aria-hidden="true" className="size-4 shrink-0 text-ink-2" />
        <span id="lead-demo-time-value" className={selected ? "flex-1" : "flex-1 text-ink-3"}>
          {selected || translate(englishMessage("LeadModal.chooseDemoDateTime"))}
        </span>
        <ChevronDown aria-hidden="true" className={`size-4 shrink-0 text-ink-3 transition-transform ${expanded ? "rotate-180" : ""}`} />
      </button>

      <div
        ref={panel}
        id="lead-demo-time-panel"
        popover="manual"
        hidden={!expanded}
        className="fixed inset-auto z-10 m-0 overflow-y-auto overscroll-contain rounded-xl border border-line bg-wash text-ink shadow-xl"
      >
        {activeDay && (
          <fieldset className="min-w-0 space-y-3 p-3">
            <div role="group" aria-label={chooseDate}>
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
                <p className="text-xs font-medium text-ink-2">{chooseDate}</p>
                <p className="text-[11px] text-ink-3 [overflow-wrap:anywhere]">{zoneLabel}</p>
              </div>
              <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-7">
                {schedule.map(({ date: day, slots }) => (
                  <button
                    key={day}
                    type="button"
                    aria-label={fullDate.format(new Date(slots[0]))}
                    aria-pressed={day === activeDay.date}
                    onClick={() => { setDate(day); setNow(Date.now()); }}
                    className="min-h-9 rounded-md border border-line bg-paper px-1 text-xs text-ink hover:border-accent focus-visible:outline-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:bg-accent/10 aria-pressed:text-accent"
                  >
                    {shortDate.format(new Date(slots[0]))}
                  </button>
                ))}
              </div>
            </div>
            <div role="group" aria-label={chooseTime}>
              <p className="mb-2 text-xs font-medium text-ink-2">{fullDate.format(new Date(activeDay.slots[0]))}</p>
              <div className="grid grid-cols-4 gap-1.5">
                {times.map(({ slot, label }) => (
                  <button
                    key={slot}
                    type="button"
                    aria-pressed={slot === value}
                    aria-label={timeWithOffset.format(new Date(slot))}
                    onClick={() => {
                      const timestamp = Date.now();
                      if (isDemoTimeAvailable(slot, timestamp)) {
                        onChange(slot);
                        close();
                      } else {
                        setNow(timestamp);
                      }
                    }}
                    className="min-h-9 rounded-md border border-line bg-paper px-1 font-mono text-xs text-ink hover:border-accent focus-visible:outline-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:bg-accent/10 aria-pressed:text-accent"
                  >
                    {repeatedTimes.has(label) ? timeWithOffset.format(new Date(slot)) : label}
                  </button>
                ))}
              </div>
            </div>
          </fieldset>
        )}
      </div>
      <p id="lead-preferred-time-help" className="mt-1.5 text-xs text-ink-3">
        {translate(englishMessage("LeadModal.preferredTimeHelp"))}
      </p>
      <LeadFieldWarning id="lead-preferred-time-error" code={error} />
    </div>
  );
}
