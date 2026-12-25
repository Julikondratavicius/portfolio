import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/href";
import { projects } from "@/lib/projects";
import { site } from "@/content/site";
import { CopyEmail } from "./chrome";

const words = {
  es: { title: ["¿Construimos algo", "que escale?"], write: "Escribime", work: "Proyectos", site: "Sitio", home: "Inicio", about: "Sobre mí", find: "Contacto", place: "Rosario, Argentina. Trabajo en remoto.", top: "Volver arriba" },
  en: { title: ["Shall we build", "something that scales?"], write: "Email me", work: "Projects", site: "Site", home: "Home", about: "About", find: "Contact", place: "Rosario, Argentina. Working remotely.", top: "Back to top" },
} as const;

export function Footer({ locale }: { locale: Locale }) {
  const c = words[locale];
  return (
    <footer className="foot" id="contact">
      <div className="foot-main">
        <h2>{c.title[0]} <span>{c.title[1]}</span></h2>
        <div className="actions">
          <a className="btn btn-fill" href={`mailto:${site.email}`}>{c.write}</a>
          <CopyEmail locale={locale} />
          <a className="btn" href={site.linkedin} target="_blank" rel="me noreferrer">LinkedIn</a>
        </div>
      </div>
      <div className="foot-map">
        <nav aria-label={c.work}>
          <h3>{c.work}</h3>
          <ul className="foot-work">{projects.map((p) => <li key={p.slug}><Link href={href(`/work/${p.slug}`, locale)}>{p.name}</Link></li>)}</ul>
        </nav>
        <nav aria-label={c.site}>
          <h3>{c.site}</h3>
          <ul>
            <li><Link href={href("/", locale)}>{c.home}</Link></li>
            <li><Link href={href("/about", locale)}>{c.about}</Link></li>
            <li><a href={locale === "es" ? "/en" : "/es"} hrefLang={locale === "es" ? "en" : "es"} lang={locale === "es" ? "en" : "es"}>{locale === "es" ? "English" : "Español"}</a></li>
          </ul>
        </nav>
      </div>
      <div className="foot-end">
        <span>© {site.updated.slice(0, 4)} {site.name}</span>
        <span>{c.place}</span>
        <a href="#main">{c.top}</a>
      </div>
    </footer>
  );
}
