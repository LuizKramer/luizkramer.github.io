import type { ReactNode } from "react";
import { ArrowDown, ArrowDownToLine, ArrowUp, ArrowUpRight, Globe2, Mail } from "lucide-react";
import Link from "next/link";
import type { Locale, Localized } from "@/data/portfolio";
import { profile } from "@/data/profile";
import { alternateLocale, catalogPaths, copy, homePaths, htmlLanguages } from "@/data/site";

export function Document({ children, locale }: { children: ReactNode; locale: Locale }) {
  return <html lang={htmlLanguages[locale]}><body>{children}</body></html>;
}

export function SiteFrame({ children, locale, paths }: { children: ReactNode; locale: Locale; paths: Localized<string> }) {
  const t = copy[locale];
  const other = alternateLocale[locale];
  return (
    <>
      <a className="skip-link" href="#main">{t.skip}</a>
      <header className="site-header" id="top">
        <div className="shell header-inner">
          <Link className="brand" href={homePaths[locale]} aria-label={`Luiz Kramer · ${t.home}`}>
            <span className="brand-mark" aria-hidden="true"><i /><i /></span>
            <span>Luiz Kramer</span>
          </Link>
          <nav className="main-nav" aria-label={t.navigation}>
            <a href={`${homePaths[locale]}#jornada`}>{t.journey}</a>
            <Link href={catalogPaths[locale]}>{t.projects}</Link>
            <a href={`${homePaths[locale]}#contato`}>{t.contact}</a>
          </nav>
          <a className="language" href={paths[other]} lang={htmlLanguages[other]} hrefLang={htmlLanguages[other]} aria-label={t.switchLanguage}>
            <Globe2 size={16} aria-hidden="true" />{other.toUpperCase()}
          </a>
        </div>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="site-footer" id="contato">
        <div className="shell">
          <div className="footer-contact">
            <div>
              <h2>{t.contactTitle}</h2>
              <a className="email-link" href={`mailto:${profile.email}`}><Mail size={17} aria-hidden="true" />{profile.email}</a>
            </div>
            <div className="footer-links">
              <a href={profile.links.linkedin}>LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a>
              <a href={profile.links.github}>GitHub <ArrowUpRight size={15} aria-hidden="true" /></a>
              <a href={profile.links.resume} download>{t.resume} <ArrowDownToLine size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="footer-base">
            <span>Luiz Kramer <span aria-hidden="true">·</span> Pato Branco, PR</span>
            <a href="#top">{t.top} <ArrowUp size={15} aria-hidden="true" /></a>
          </div>
        </div>
      </footer>
    </>
  );
}

export function JourneyLink({ locale }: { locale: Locale }) {
  return <a className="button button-primary" href="#jornada">{copy[locale].exploreJourney} <ArrowDown size={18} aria-hidden="true" /></a>;
}
