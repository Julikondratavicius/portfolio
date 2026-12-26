import { site } from "@/content/site";
import { faq, pageFaq } from "@/content/faq";
import { htmlLang, type Locale } from "./i18n";
import type { Project } from "./types";

/** Datos estructurados. Todo cuelga de una sola entidad: la persona. */
const PERSON = { "@id": `${site.url}/#person` };
const SITE = { "@id": `${site.url}/#website` };
const page = (locale: Locale, path = "") => `${site.url}/${locale}${path}`;

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function globalSchema(locale: Locale) {
  const es = locale === "es";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        ...PERSON,
        name: site.name,
        alternateName: "Julian Kondratavicius",
        jobTitle: site.role,
        description: faq[0].a[locale],
        email: `mailto:${site.email}`,
        url: page(locale),
        address: { "@type": "PostalAddress", addressLocality: "Rosario", addressRegion: "Santa Fe", addressCountry: "AR" },
        sameAs: [site.linkedin, site.github],
        knowsLanguage: ["es", "en"],
        knowsAbout: ["AI product development", "Product Design", "Experience Design", "Product Strategy", "Design Systems", "AI prototyping", "Figma", "SaaS", "HealthTech", "Fintech"],
        worksFor: { "@type": "Organization", name: "doc24", url: "https://doc24.com.ar/" },
        hasOccupation: {
          "@type": "Occupation",
          name: site.role,
          description: faq[1].a[locale],
          occupationLocation: { "@type": "Country", name: "Argentina" },
          skills: es ? "Estrategia de producto, diseño de experiencia, design systems, prototipado con IA, desarrollo con IA" : "Product strategy, experience design, design systems, AI prototyping, AI-assisted development",
        },
      },
      {
        "@type": "WebSite",
        ...SITE,
        url: site.url,
        name: site.name,
        inLanguage: ["es-AR", "en-US"],
        publisher: PERSON,
      },
    ],
  };
}

export function homeSchema(locale: Locale, projects: Project[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "ProfilePage", "@id": `${page(locale)}#page`, url: page(locale), name: `${site.name}, ${site.role}`, inLanguage: htmlLang[locale], mainEntity: PERSON, isPartOf: SITE, dateModified: site.updated },
      {
        "@type": "ItemList",
        name: locale === "es" ? "Trabajo" : "Work",
        numberOfItems: projects.length,
        itemListElement: projects.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: page(locale, `/work/${p.slug}`), name: `${p.name}: ${p.line[locale]}` })),
      },
    ],
  };
}

const crumbs = (locale: Locale, items: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [[locale === "es" ? "Inicio" : "Home", ""] as [string, string], ...items].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: page(locale, path) })),
});

/** Qué es cada proyecto para una máquina: una app, un juego o un sitio. */
function subject(p: Project, locale: Locale) {
  const base = { name: p.name, description: p.intro[locale], ...(p.url ? { url: p.url } : {}), creator: PERSON };
  if (p.slug === "ecos-del-vacio") return { "@type": "VideoGame", ...base, gamePlatform: "Web browser", playMode: "SinglePlayer", genre: "Action", inLanguage: "es" };
  if (p.slug === "content-os") return { "@type": "WebApplication", ...base, applicationCategory: "DesignApplication", operatingSystem: "Web" };
  return { "@type": "CreativeWork", ...base };
}

export function caseSchema(p: Project, locale: Locale) {
  const path = `/work/${p.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${page(locale, path)}#case`,
        headline: `${p.name}: ${p.line[locale]}`,
        abstract: [p.problem[locale], ...p.steps.map((s) => `${s.title[locale]}. ${s.text[locale]}`), p.result[locale]].join(" "),
        description: p.intro[locale],
        url: page(locale, path),
        image: `${site.url}/og/${p.slug}-${locale}.png`,
        inLanguage: htmlLang[locale],
        articleSection: p.industry[locale],
        author: PERSON,
        publisher: PERSON,
        dateModified: site.updated,
        isPartOf: SITE,
        about: subject(p, locale),
      },
      crumbs(locale, [[p.name, path]]),
    ],
  };
}

export function aboutSchema(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "AboutPage", "@id": `${page(locale, "/about")}#page`, url: page(locale, "/about"), inLanguage: htmlLang[locale], about: PERSON, mainEntity: { "@id": `${page(locale, "/about")}#faq` }, isPartOf: SITE, dateModified: site.updated },
      { "@type": "FAQPage", "@id": `${page(locale, "/about")}#faq`, inLanguage: htmlLang[locale], mainEntity: pageFaq.map((f) => ({ "@type": "Question", name: f.q[locale], acceptedAnswer: { "@type": "Answer", text: f.a[locale] } })) },
      crumbs(locale, [[locale === "es" ? "Sobre mí" : "About", "/about"]]),
    ],
  };
}
