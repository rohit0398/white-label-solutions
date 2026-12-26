import { getDemoSchedule } from "@/lib/lead-validation";

/** Customer time zones are optional display metadata, never part of slot authorization. */
export function readDemoTimeZone(value: unknown): string | undefined {
  if (typeof value !== "string" || value.length > 100 || !/^[A-Za-z][A-Za-z0-9_+/-]*$/.test(value)) return undefined;
  try {
    new Intl.DateTimeFormat("en", { timeZone: value });
    return value;
  } catch {
    return undefined;
  }
}

/** Regroup the canonical UTC slots by the customer's calendar date. */
export function getLocalDemoSchedule(now: number, timeZone: string) {
  const dateFormat = new Intl.DateTimeFormat("en-CA", {
    timeZone, year: "numeric", month: "2-digit", day: "2-digit",
  });
  const days = new Map<string, string[]>();

  for (const { slots } of getDemoSchedule(now)) {
    for (const slot of slots) {
      const day = dateFormat.format(new Date(slot));
      const daySlots = days.get(day);
      if (daySlots) daySlots.push(slot);
      else days.set(day, [slot]);
    }
  }

  return Array.from(days, ([date, slots]) => ({ date, slots }));
}

/** Include the offset of this specific appointment, including daylight saving time. */
export function formatDemoTimeForNotification(slot: string, timeZone: string): string {
  const dateTime = new Intl.DateTimeFormat("en-GB", {
    timeZone, year: "numeric", month: "short", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZoneName: "shortOffset",
  });
  return `${dateTime.format(new Date(slot))} (${timeZone})`;
}
