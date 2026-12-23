"use client";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { dictionary } from "@/i18n";
import { business } from "@/lib/config";
import { services, formFields, type FormField } from "@/lib/content";
import { validateBooking, prefilledFormUrl, localToday, type BookingValues, type Errors } from "@/lib/booking";
import { href, type Language } from "@/lib/routes";

const empty = Object.fromEntries(formFields.map(k => [k,""])) as Record<FormField,string>;
export function BookingForm({ lang }: { lang: Language }) {
  const d = dictionary[lang];
  const [values, setValues] = useState<BookingValues>({ ...empty, consent: false });
  const [errors, setErrors] = useState<Errors>({});
  const [failed, setFailed] = useState(false);
  const [today, setToday] = useState("");
  useEffect(() => {
    setToday(localToday());
    const s = new URLSearchParams(window.location.search).get("service");
    if (s && services.includes(s as typeof services[number])) setValues(v => ({ ...v, service: s }));
  }, []);
  function update(key: FormField, value: string) {
    setValues(v => ({ ...v, [key]: value }));
    setErrors(e => ({ ...e, [key]: undefined }));
    setFailed(false);
  }
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = validateBooking(values, localToday());
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) { document.getElementById("field-"+first)?.focus(); return; }
    const labels = { service: d["service."+values.service+".title"], corridor: d["area."+values.corridor] };
    const url = prefilledFormUrl(business.formUrl, business.fieldMap, values, labels);
    if (!url) { setFailed(true); return; }
    window.location.assign(url);
  }
  function field(k: FormField) {
    const error = !!errors[k];
    const common = { id: "field-"+k, name: k, value: values[k], "aria-invalid": error, "aria-describedby": error ? "error-"+k : k==="notes" ? "notes-hint" : undefined };
    const required = k !== "destination" && k !== "notes";
    return <div className={"field "+(k==="notes" ? "wide" : "")} key={k}>
      <label htmlFor={"field-"+k}>{d["form."+k]}{required && <span aria-hidden="true"> *</span>}</label>
      {k==="service" || k==="corridor" ? <select {...common} required={required} onChange={e => update(k,e.target.value)}>
        <option value="">{d["form.choose"]}</option>
        {(k==="service" ? services : ["west","central"]).map(s => <option key={s} value={s}>{d[k==="service" ? "service."+s+".title" : "area."+s]}</option>)}
      </select> : k==="notes" ? <textarea {...common} rows={4} onChange={e => update(k,e.target.value)}/> :
      <input {...common} required={required} type={k==="email"?"email":k==="phone"?"tel":k==="date"?"date":k==="time"?"time":k==="age"||k==="duration"?"number":"text"}
        min={k==="date"?today:k==="age"?1:k==="duration"?0.5:undefined} max={k==="age"?120:undefined} step={k==="duration"?0.5:undefined}
        autoComplete={k==="email"?"email":k==="phone"?"tel":k==="requester"?"name":"off"} onChange={e => update(k,e.target.value)}/>}
      {k==="notes" && <small id="notes-hint">{d["form.hint"]}</small>}
      {error && <small className="error" id={"error-"+k}>{d["form.invalid"]}</small>}
    </div>;
  }
  return <section className="wrap booking section"><p className="lead">{d["form.intro"]}</p>
    <p className="notice">{d["form.notice"]}</p><p>{d["form.required"]}</p>
    <form noValidate onSubmit={submit}>
      <fieldset><legend>{d["form.details"]}</legend><div className="form-grid">{(["requester","senior","phone","email","age"] as FormField[]).map(field)}</div></fieldset>
      <fieldset><legend>{d["form.plan"]}</legend><div className="form-grid">{(["service","date","time","duration","pickup","destination","corridor","notes"] as FormField[]).map(field)}</div></fieldset>
      <fieldset><legend>{d["form.consenttitle"]}</legend><label className="consent"><input id="field-consent" type="checkbox" checked={values.consent} aria-invalid={!!errors.consent} aria-describedby={errors.consent?"error-consent":undefined} onChange={e => { setValues(v=>({...v,consent:e.target.checked})); setErrors(v=>({...v,consent:undefined})); }}/><span>{d["form.consent"]}</span></label>
      {errors.consent && <small id="error-consent" className="error">{d["form.invalid"]}</small>}</fieldset>
      {Object.values(errors).some(Boolean) && <p role="alert" className="error">{d["form.error"]}</p>}
      {failed && <p role="alert" className="notice">{d["form.unavailable"]} <Link href={href(lang,"contact")}>{d["page.contact"]}</Link></p>}
      <button className="button primary" type="submit">{d["form.submit"]}<ArrowUpRight size={19}/></button>
    </form>
  </section>;
}
