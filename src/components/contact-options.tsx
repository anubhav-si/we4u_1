import { ClipboardList, Phone } from "lucide-react";
import { business } from "@/lib/config";
import { contactCopy } from "@/i18n/contact";
import type { Language } from "@/lib/routes";

function WhatsAppIcon({ size = 28 }: { size?: number; "aria-hidden"?: boolean }) {
  return <svg viewBox="0 0 24 24" width={size} height={size} fill="none" aria-hidden="true">
    <path d="M20.6 11.6a8.7 8.7 0 0 1-12.9 7.6L3 20.5l1.3-4.6A8.7 8.7 0 1 1 20.6 11.6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
    <path d="m8.1 7.5 1.7-.3 1.3 2.8-1.2 1.3a8.1 8.1 0 0 0 3 3l1.3-1.2 2.8 1.3-.3 1.7c-3.8 1.1-9.6-4.8-8.6-8.6Z" fill="currentColor"/>
  </svg>;
}

export function ContactOptions({ lang, compact = false }: { lang: Language; compact?: boolean }) {
  const t = contactCopy[lang];
  const methods = [
    { key: "whatsapp", Icon: WhatsAppIcon, url: business.whatsappUrl, external: true },
    { key: "phone", Icon: Phone, url: business.phoneUrl, external: false },
    { key: "form", Icon: ClipboardList, url: business.formUrl, external: true },
  ];
  if (compact) return <nav className="contact-quick" aria-label={t.options}>
    {methods.map(({key, Icon, url, external}) => <a key={key} className="button secondary" href={url}
      target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
      <Icon size={20} aria-hidden={true}/>{t[key+"Action"]}{external && <span className="sr-only"> ({t.newTab})</span>}
    </a>)}
  </nav>;
  return <div className="contact-grid">
    {methods.map(({key, Icon, url, external}) => <a key={key} className={"contact-card contact-"+key} href={url}
      target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
      <span className="contact-icon"><Icon size={28} aria-hidden={true}/></span>
      <h2>{t[key+"Title"]}</h2>
      <p>{t[key+"Desc"]}</p>
      {key === "phone" && <span className="contact-number">{business.phone}</span>}
      <span className="button primary contact-action">{t[key+"Action"]}{external && <span className="sr-only"> ({t.newTab})</span>}</span>
    </a>)}
  </div>;
}
