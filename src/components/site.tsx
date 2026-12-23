import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Footprints, ShoppingBag, Users, CalendarDays, Coffee, HeartHandshake, ShieldCheck, Route as RouteIcon } from "lucide-react";
import { Navigation, Brand } from "./navigation";
import { BookingForm } from "./booking-form";
import { ContactOptions } from "./contact-options";
import { contactCopy } from "@/i18n/contact";
import { dictionary } from "@/i18n";
import { href, type Language, type Route } from "@/lib/routes";
import { services, steps, faqs } from "@/lib/content";
import { business } from "@/lib/config";

type Props = { lang: Language; route: Route };
const icons = [Footprints, ShoppingBag, Users, CalendarDays, Coffee];
const colors = ["blue","rose","sand","sage","blue"];
function Action({ lang, route, children, secondary = false }: { lang: Language; route: Route; children: React.ReactNode; secondary?: boolean }) {
  return <Link href={href(lang,route)} className={"button "+(secondary ? "secondary" : "primary")}>{children}<ArrowUpRight size={19} aria-hidden="true"/></Link>;
}
function Label({ children }: { children: React.ReactNode }) { return <p className="eyebrow"><span className="label-line"/>{children}</p>; }
function Heading({ label, title, description }: { label?: string; title: string; description?: string }) {
  return <div className="section-heading">{label && <Label>{label}</Label>}<h2>{title}</h2>{description && <p>{description}</p>}</div>;
}
function Hero({ lang }: { lang: Language }) {
  const d = dictionary[lang];
  return <>
    <section className="hero">
      <div className="hero-lines" aria-hidden="true"><svg viewBox="0 0 500 500" fill="none">{[90,120,150,180,210,240].map(r => <circle key={r} cx="250" cy="250" r={r} stroke="currentColor"/>)}</svg></div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <Label>{d["hero.label"]}</Label>
          <h1>{d["hero.title"]}</h1>
          <p className="hero-subtitle">{d["hero.subtitle"]}</p>
          <div className="actions">
            <Action lang={lang} route="book-assistance">{d["page.book-assistance"]}</Action>
            <Action lang={lang} route="services" secondary>{d["hero.explore"]}</Action>
          </div>
        </div>
        <figure className="hero-photo">
          <div className="photo-frame"><Image src="/images/indian-couple.jpg" alt={d["hero.alt"]} width={800} height={900} priority sizes="(max-width: 767px) 90vw, 45vw"/></div>
          <figcaption><span className="caption-mark" aria-hidden="true">✳</span><span>{d["hero.caption"]}</span></figcaption>
        </figure>
      </div>
    </section>
    <div className="service-strip"><div className="strip-track">
      {[0,1].map(copy => <div className="strip-inner" key={copy} aria-hidden={copy === 1 ? true : undefined}>
        {["walk","errand","social","company"].map(k => <span key={k}><i aria-hidden="true"/> {d["strip."+k]}</span>)}
      </div>)}
    </div></div>
  </>;
}
function ServicePanels({ lang, full = false }: { lang: Language; full?: boolean }) {
  const d = dictionary[lang];
  return <section className="section wrap" id="services">
    <Heading label={d["page.services"]} title={d["section.services"]} description={d["section.services.desc"]}/>
    <div className="service-list">{services.map((s,i) => {
      const Icon = icons[i];
      return <article key={s} className={"service-panel "+colors[i]}>
        <div><p className="panel-index">0{i+1} <span> / {business.name}</span></p><Icon className="panel-icon" size={35} strokeWidth={1.6}/>
          <h3>{d["service."+s+".title"]}</h3><p>{d["service."+s+".desc"]}</p>
        </div>
        <div className="panel-detail"><h4>{d["service.included"]}</h4><p>{d["service."+s+".include"]}</p>
          <h4>{d["service.audience"]}</h4><p>{d["service."+s+".audience"]}</p>
          {full && <p className="boundary-small">{d["service.excluded"]}</p>}
        </div>
        <div className="panel-bottom"><Link className="button primary small" href={href(lang,"book-assistance")+"?service="+s}>{d["action.enquire"]}<ArrowUpRight size={17}/></Link></div>
      </article>;
    })}</div>
    {!full && <div className="section-action"><Action lang={lang} route="services" secondary>{d["action.all"]}</Action></div>}
  </section>;
}
function Process({ lang }: { lang: Language }) {
  const d = dictionary[lang];
  return <section className="section tinted"><div className="wrap">
    <Heading label={d["page.how-it-works"]} title={d["section.process"]}/>
    <div className="steps-grid">{steps.map(n => <article className="step-card" key={n}><span className="step-number">0{n}</span><h3>{d["step."+n]}</h3><p>{d["step."+n+"d"]}</p></article>)}</div>
  </div></section>;
}
function Area({ lang }: { lang: Language }) {
  const d = dictionary[lang];
  return <section className="section wrap">
    <Heading label={d["page.service-areas"]} title={d["section.area"]} description={d["area.desc"]}/>
    <div className="area-grid">{["west","central"].map(k => <article className={"area-card "+(k==="west"?"sand":"sage")} key={k}>
      <RouteIcon size={28} aria-hidden="true"/><h3>{d["area."+k]}</h3><p>{d["area."+k+".ends"]}</p><div className="rail-line" aria-hidden="true"><i/><i/></div>
    </article>)}</div>
  </section>;
}
function FAQ({ lang, short = false }: { lang: Language; short?: boolean }) {
  const d = dictionary[lang];
  return <section className="section wrap"><Heading label={d["page.faq"]} title={d["section.faq"]}/>
    <div className="faq-list">{(short ? faqs.slice(0,5) : faqs).map(n => <details key={n}><summary>{d["faq."+n+"q"]}<span className="plus" aria-hidden="true"/></summary><p>{d["faq."+n+"a"]}</p></details>)}</div>
    {short && <div className="section-action"><Action lang={lang} route="faq" secondary>{d["page.faq"]}</Action></div>}
  </section>;
}
function Values({ lang, audience = false }: { lang: Language; audience?: boolean }) {
  const d = dictionary[lang], key = audience ? "audience" : "why";
  return <section className="section wrap"><Heading title={d["section."+key]}/>
    <div className="values-grid">{(audience ? [1,2] : [1,2,3]).map(n => <article className="value-card" key={n}>
      {audience ? <Users size={28}/> : <HeartHandshake size={28}/>}<h3>{d[key+"."+n]}</h3><p>{d[key+"."+n+"d"]}</p>
    </article>)}</div>
  </section>;
}
function Boundaries({ lang }: { lang: Language }) {
  const d = dictionary[lang];
  return <section className="wrap boundary"><ShieldCheck size={34} aria-hidden="true"/><div><h2>{d["section.boundary"]}</h2><p>{d["boundary.desc"]}</p></div></section>;
}
function CTA({ lang }: { lang: Language }) {
  const d = dictionary[lang];
  return <section className="wrap cta-wrap"><div className="cta"><Label>{business.name}</Label><h2>{d["section.cta"]}</h2><p>{d["section.cta.desc"]}</p><Action lang={lang} route="book-assistance">{d["page.book-assistance"]}</Action></div></section>;
}
function Footer({ lang }: { lang: Language }) {
  const d = dictionary[lang];
  return <footer className="footer"><div className="wrap">
    <div className="footer-grid"><div><Brand lang={lang}/><p>{d["brandline"]}</p><div className="footer-contacts"><a href={business.phoneUrl}>{business.phone}</a><a href={business.emailUrl}>{business.email}</a><a href={business.whatsappUrl} target="_blank" rel="noreferrer">{d["contact.whatsapp"]} · {business.whatsapp}</a></div></div>
      <div><h3>{d["footer.links"]}</h3>{(["about","services","how-it-works","service-areas","book-assistance"] as Route[]).map(r => <Link key={r} href={href(lang,r)}>{d["page."+r]}</Link>)}</div>
      <div><h3>{d["footer.info"]}</h3>{(["contact","faq","privacy-policy","terms-and-conditions","cancellation-policy"] as Route[]).map(r => <Link key={r} href={href(lang,r)}>{d["page."+r]}</Link>)}</div>
    </div><div className="footer-bottom"><span>© {new Date().getFullYear()} {business.name} · {d["footer.rights"]}</span>
    <a href="https://www.pexels.com/photo/portrait-of-elderly-couple-in-traditional-clothing-19811308/" target="_blank" rel="noreferrer">{d["footer.credit"]} · Pexels</a></div>
  </div></footer>;
}
function PageIntro({ lang, route }: Props) {
  const d = dictionary[lang];
  return <div className="page-intro wrap"><Label>{business.name}</Label><h1>{d["page."+route]}</h1></div>;
}
function Contact({ lang }: { lang: Language }) {
  return <section className="wrap contact-page">
    <p className="contact-intro">{contactCopy[lang].intro}</p>
    <ContactOptions lang={lang}/>
    <p className="contact-email">{contactCopy[lang].emailLabel} <a href={business.emailUrl}>{business.email}</a></p>
  </section>;
}
function Content({ lang, route }: Props) {
  const d = dictionary[lang];
  if (route === "home") return <><Hero lang={lang}/>
    <section className="wrap intro section"><div><Label>{d["brandline"]}</Label><h2>{d["intro.title"]}</h2></div><p>{d.intro}</p></section>
    <ServicePanels lang={lang}/><Process lang={lang}/><Values lang={lang}/><Values lang={lang} audience/>
    <Area lang={lang}/><Boundaries lang={lang}/><FAQ lang={lang} short/><CTA lang={lang}/></>;
  return <><PageIntro lang={lang} route={route}/>
    {route === "services" && <ServicePanels lang={lang} full/>}
    {route === "how-it-works" && <><Process lang={lang}/><p className="wrap notice">{d["form.notice"]}</p><CTA lang={lang}/></>}
    {route === "service-areas" && <><Area lang={lang}/><CTA lang={lang}/></>}
    {route === "faq" && <FAQ lang={lang}/>}
    {route === "contact" && <><Contact lang={lang}/><Area lang={lang}/></>}
    {route === "book-assistance" && <><section className="wrap booking-contact"><h2>{contactCopy[lang].options}</h2><ContactOptions lang={lang} compact/></section>{business.fieldMap ? <BookingForm lang={lang}/> : <p className="wrap notice">{contactCopy[lang].bookingNote}</p>}</>}
    {route === "about" && <><section className="wrap prose section"><h2>{d["about.approach"]}</h2><p>{d["about.story"]}</p><p>{d["about.approachd"]}</p></section>
      <div className="wrap values-grid">{["mission","vision"].map(k => <article className="value-card sage" key={k}><h3>{d["about."+k]}</h3><p>{d["about."+k+"d"]}</p></article>)}</div><Values lang={lang}/><CTA lang={lang}/></>}
    {["privacy-policy","terms-and-conditions","cancellation-policy"].includes(route) && <section className="wrap prose section"><p className="notice">{d["legal.notice"]}</p><p>{d[route==="privacy-policy"?"legal.privacy":route==="terms-and-conditions"?"legal.terms":"legal.cancel"]}</p></section>}
  </>;
}
export function SitePage({ lang, route }: Props) {
  return <><Navigation lang={lang} route={route}/><main id="main"><Content lang={lang} route={route}/></main><Footer lang={lang}/></>;
}
