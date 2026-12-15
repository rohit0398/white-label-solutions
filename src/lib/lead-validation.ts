export const LEAD_LIMITS = { name: 200, email: 254, message: 8000 } as const;

const fieldCodes = {
  name: ["name_required", "name_too_long"],
  email: ["email_required", "email_invalid", "email_too_long"],
  message: ["notes_too_long"],
  preferredDemoTime: ["preferred_demo_time_invalid"],
} as const;

export type LeadField = keyof typeof fieldCodes;
export type LeadFieldCode = (typeof fieldCodes)[LeadField][number];
export type LeadFieldErrors = Partial<Record<LeadField, LeadFieldCode>>;

const localPart = /^[\p{L}\p{N}\p{M}!#$%&'*+/=?^_\x60{|}~-]+(?:\.[\p{L}\p{N}\p{M}!#$%&'*+/=?^_\x60{|}~-]+)*$/u;
const domainLabel = /^[\p{L}\p{N}](?:[\p{L}\p{N}\p{M}-]{0,61}[\p{L}\p{N}\p{M}])?$/u;

export const DEMO_SLOT_INTERVAL_MS = 30 * 60 * 1000;
const hourLength = 60 * 60 * 1000;
const dayLength = 24 * hourLength;

function getDemoWindow(now: number) {
  return {
    start: Math.ceil((now + hourLength) / DEMO_SLOT_INTERVAL_MS) * DEMO_SLOT_INTERVAL_MS,
    end: now + 15 * dayLength,
  };
}

function getDemoSlotsForDate(day: number, { start, end }: ReturnType<typeof getDemoWindow>): string[] {
  const weekday = new Date(day).getUTCDay();
  const weekend = weekday === 0 || weekday === 6;
  const opening = day + (weekend ? 18 : 14.5) * hourLength;
  const closing = day + (weekend ? 19 : 22) * hourLength;
  const slots: string[] = [];
  for (let time = Math.max(opening, start); time <= Math.min(closing, end); time += DEMO_SLOT_INTERVAL_MS) {
    slots.push(new Date(time).toISOString());
  }
  return slots;
}

export function getDemoSchedule(now: number) {
  const window = getDemoWindow(now);
  const first = Math.floor(window.start / dayLength) * dayLength;
  const schedule: { date: string; slots: string[] }[] = [];
  for (let day = first; day <= window.end; day += dayLength) {
    const slots = getDemoSlotsForDate(day, window);
    if (slots.length) schedule.push({ date: new Date(day).toISOString().slice(0, 10), slots });
  }
  return schedule;
}

export function isDemoTimeAvailable(time: unknown, now: number): boolean {
  if (typeof time !== "string" || time.length !== 24) return false;
  const day = Date.parse(`${time.slice(0, 10)}T00:00:00Z`);
  return getDemoSlotsForDate(day, getDemoWindow(now)).includes(time);
}

function hasValidEmailFormat(email: string): boolean {
  const [local, domain, extra] = email.split("@");
  if (!local || !domain || extra !== undefined || local.length > 64 || !localPart.test(local)) return false;
  const labels = domain.split(".");
  return labels.length > 1 && labels.every(label => domainLabel.test(label));
}

export function validateLeadFields(values: Record<string, unknown>, now = Date.now()): LeadFieldErrors {
  const result: LeadFieldErrors = {};
  const name = typeof values.name === "string" ? values.name.trim() : "";
  const email = typeof values.email === "string" ? values.email.trim() : "";
  if (!name) result.name = "name_required";
  else if (name.length > LEAD_LIMITS.name) result.name = "name_too_long";
  if (!email) result.email = "email_required";
  else if (email.length > LEAD_LIMITS.email) result.email = "email_too_long";
  else if (!hasValidEmailFormat(email)) result.email = "email_invalid";
  if (typeof values.message === "string" && values.message.trim().length > LEAD_LIMITS.message) result.message = "notes_too_long";
  const preferredTime = values.preferredDemoTime;
  if (preferredTime != null && preferredTime !== "" && !isDemoTimeAvailable(preferredTime, now)) {
    result.preferredDemoTime = "preferred_demo_time_invalid";
  }
  return result;
}

export function readLeadFieldErrors(value: unknown): LeadFieldErrors {
  const result: LeadFieldErrors = {};
  if (!value || typeof value !== "object") return result;
  const source = value as Record<string, unknown>;
  for (const field of Object.keys(fieldCodes) as LeadField[]) {
    const code = source[field];
    if (fieldCodes[field].some(known => known === code)) result[field] = code as LeadFieldCode;
  }
  return result;
}
