import { formFields, services, type FormField } from "./content";
export type BookingValues = Record<FormField, string> & { consent: boolean };
export type Errors = Partial<Record<FormField | "consent", string>>;
export function validateBooking(v: BookingValues, today: string): Errors {
  const errors: Errors = {};
  const required: FormField[] = ["requester","senior","phone","email","age","service","date","time","duration","pickup","corridor"];
  for (const key of required) if (!v[key].trim()) errors[key] = "form.invalid";
  if (v.phone && !/^\+?[0-9 ()-]{10,20}$/.test(v.phone.trim())) errors.phone = "form.invalid";
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = "form.invalid";
  if (v.age && (!/^\d+$/.test(v.age) || +v.age < 1 || +v.age > 120)) errors.age = "form.invalid";
  if (v.duration && (!Number.isFinite(+v.duration) || +v.duration <= 0)) errors.duration = "form.invalid";
  if (v.date && v.date < today) errors.date = "form.invalid";
  if (v.service && !services.includes(v.service as typeof services[number])) errors.service = "form.invalid";
  if (v.corridor && !["west","central"].includes(v.corridor)) errors.corridor = "form.invalid";
  if (!v.consent) errors.consent = "form.invalid";
  return errors;
}
export function localToday() {
  const d = new Date();
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
}
export function prefilledFormUrl(base: string, mapping: string, values: BookingValues, labels: Partial<Record<FormField,string>> = {}): string | null {
  try {
    const url = new URL(base);
    if (url.protocol !== "https:" || url.hostname !== "docs.google.com" || !/^\/forms\/d\/(e\/)?[^/]+\/viewform$/.test(url.pathname)) return null;
    const map = JSON.parse(mapping) as Partial<Record<FormField,string>>;
    if (!map || typeof map !== "object" || !formFields.every(k => !values[k].trim() || /^entry\.\d+$/.test(map[k] || ""))) return null;
    for (const k of formFields) if (values[k].trim()) url.searchParams.set(map[k]!, labels[k] || values[k].trim());
    return url.toString();
  } catch { return null; }
}
