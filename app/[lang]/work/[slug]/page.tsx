import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { href } from "@/lib/href";
import { getProject, moreProjects, projects, years } from "@/lib/projects";
import { pageMeta } from "@/lib/seo";
import { caseSchema, JsonLd } from "@/lib/schema";
import { fit, ProjectCard, Shot, toneStyle } from "@/components/project";
import { Scene } from "@/components/scene";
import { Walk } from "@/components/walk";

type Params = { params: Promise<{ lang: string; slug: string }> };

const words = {
  es: { role: "Mi rol", when: "Cuándo", where: "Dónde", live: "Abrir el sitio", play: "Jugar", problem: "El problema", did: "Qué hice", result: "El resultado", more: "Más proyectos", all: "Ver todos", again: "Las pantallas son una recreación mía, con datos de ejemplo." },
  en: { role: "My role", when: "When", where: "Where", live: "Open the site", play: "Play", problem: "The problem", did: "What I did", result: "The result", more: "More projects", all: "See all", again: "Screens are my own recreation, with sample data." },
} as const;

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!p || !isLocale(lang)) return {};
  return pageMeta({
    locale: lang, path: `/work/${slug}`, og: slug, type: "article",
    title: `${p.name}: ${p.line[lang].replace(/\.$/, "")}`,
    description: `${p.intro[lang]} ${p.problem[lang]}`,
    keywords: [p.name, p.industry[lang], "AI Product Builder", lang === "es" ? "caso de diseño de producto" : "product design case study"],
  });
}

export default async function CasePage({ params }: Params) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const p = getProject(slug);
  if (!p) notFound();
  const locale: Locale = lang;
  const c = words[locale];
  const game = p.slug === "ecos-del-vacio";

  return (
    <main className="case" style={toneStyle(p.slug)}>
      <JsonLd data={caseSchema(p, locale)} />

      <header className="case-head" style={fit(p.name)}>
        <h1>{p.name}</h1>
        <p className="case-intro">{p.intro[locale]}</p>
        <div className="case-facts">
        <dl>
          <div><dt>{c.role}</dt><dd>{p.role[locale]}</dd></div>
          <div><dt>{c.when}</dt><dd>{years(p.year, locale)}</dd></div>
          <div><dt>{c.where}</dt><dd>{p.where[locale]}</dd></div>
        </dl>
        {p.url && <a className="btn btn-fill" href={p.url} target="_blank" rel="noreferrer">{game ? c.play : c.live}</a>}
        </div>
      </header>

      <Scene className={`case-cover cover-${p.frame}`}>
        {(p.frame === "wide" ? [p.cover] : [...new Set(p.steps.map((s) => s.shot))]).map((n) => <Shot key={n} project={p} n={n} locale={locale} eager />)}
      </Scene>

      <section className="say">
        <h2>{p.problemLabel?.[locale] ?? c.problem}</h2>
        <p>{p.problem[locale]}</p>
      </section>

      <h2 className="walk-title">{c.did}</h2>
      <Walk project={p} locale={locale} />

      {game && p.url && <section className="game"><a href={p.url} target="_blank" rel="noreferrer" aria-label={`${c.play}: ${p.name}`}><Shot project={p} n={1} locale={locale} decorative /><span className="btn btn-fill">{c.play}</span></a></section>}

      <section className="say say-end">
        <h2>{c.result}</h2>
        <p>{p.result[locale]}</p>
        {p.recreated && <small>{c.again}</small>}
      </section>

      <section className="more last">
        <header><h2 className="mid">{c.more}</h2><Link className="btn" href={href("/#work", locale)}>{c.all}</Link></header>
        <ul className="cards">{moreProjects(p.slug).map((x) => <ProjectCard key={x.slug} project={x} locale={locale} />)}</ul>
      </section>
    </main>
  );
}
