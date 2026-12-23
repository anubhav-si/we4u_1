"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { dictionary } from "@/i18n";
import { href, languages, type Language, type Route } from "@/lib/routes";
import { business } from "@/lib/config";

export function Brand({ lang }: { lang: Language }) {
  return <Link className="brand" href={href(lang)} aria-label={business.name}>
    <svg viewBox="0 0 44 44" width="42" height="42" aria-hidden="true" fill="none">
      <rect x="3" y="9" width="25" height="25" rx="12.5" stroke="currentColor" strokeWidth="3.4"/>
      <rect x="16" y="9" width="25" height="25" rx="12.5" stroke="currentColor" strokeWidth="3.4"/>
      <circle cx="35" cy="8" r="4" fill="var(--accent)"/>
    </svg><span>{business.name}<span className="brand-dot">.</span></span>
  </Link>;
}
export function Navigation({ lang, route }: { lang: Language; route: Route }) {
  const d = dictionary[lang];
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      const saved = localStorage.getItem("we4u-language");
      if (pathname === "/" && languages.includes(saved as Language) && saved !== "en") router.replace(href(saved as Language));
      else localStorage.setItem("we4u-language", lang);
    } catch { /* Storage may be unavailable. */ }
  }, [lang, pathname, router]);
  function switchLanguage(next: Language) {
    try { localStorage.setItem("we4u-language", next); } catch { /* Storage may be unavailable. */ }
    router.push(href(next, route));
  }
  const links: Route[] = ["home", "about", "services", "how-it-works", "service-areas", "contact"];
  return <>
    <a className="skip" href="#main">{d["nav.skip"]}</a>
    <header className="site-header">
      <div className="header-inner wrap">
        <Brand lang={lang}/>
        <nav className="desktop-nav" aria-label={d["nav.menu"]}>
          {links.map(r => <Link key={r} href={href(lang, r)} aria-current={route === r ? "page" : undefined}>{d["page."+r]}</Link>)}
        </nav>
        <div className="header-actions">
          <div className="languages" role="group" aria-label={d["nav.language"]}>
            {languages.map((l, i) => <button key={l} type="button" lang={l} aria-pressed={lang === l} onClick={() => switchLanguage(l)}>{["EN","हिन्दी","मराठी"][i]}</button>)}
          </div>
          <Link className="button primary header-book" href={href(lang,"book-assistance")}>{d["page.book-assistance"]}<ArrowUpRight size={18}/></Link>
          <button className="menu-toggle" type="button" aria-label={d["nav.menu"]} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
        </div>
      </div>
      {open && <nav id="mobile-nav" className="mobile-nav" aria-label={d["nav.menu"]}>
        {[...links,"faq","book-assistance"].map(r => <Link key={r} href={href(lang,r as Route)} aria-current={route === r ? "page" : undefined} onClick={() => setOpen(false)}>{d["page."+r]}<ArrowUpRight size={17}/></Link>)}
      </nav>}
    </header>
  </>;
}
