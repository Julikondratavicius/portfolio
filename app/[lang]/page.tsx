import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { href } from "@/lib/href";
import { cardProjects, projects, stageProjects, years } from "@/lib/projects";
import { experience, process } from "@/content/site";
import { homeSchema, JsonLd } from "@/lib/schema";
import { Split } from "@/components/split";
import { ProjectCard, ProjectStage } from "@/components/project";
import { Scene } from "@/components/scene";
import { Waitlist } from "@/components/waitlist";

const words = {
  es: {
    title: ["AI Product", "Builder"],
    intro: "De una idea suelta a un producto que la gente usa. Estrategia, diseño y código en las mismas manos.",
    zero: "Idea", one: "Producto", line: "Línea de idea a producto", hint: "Arrastrá",
    work: "Proyectos",
    soon: "Próximamente", next: "El próximo es el tuyo", nextText: "Un creador de CVs y portfolios para diseñadores que no quieren verse como todos.",
    method: ["Construir se volvió fácil.", "Elegir qué construir, no."],
    exp: "Experiencia", expText: "Más de 5 años diseñando productos de salud, finanzas, movilidad y deporte.", about: "Más sobre mí",
  },
  en: {
    title: ["AI Product", "Builder"],
    intro: "From a loose idea to a product people use. Strategy, design and code in the same hands.",
    zero: "Idea", one: "Product", line: "Line from idea to product", hint: "Drag",
    work: "Projects",
    soon: "Coming soon", next: "The next one is yours", nextText: "A résumé and portfolio creator for designers who don’t want to look like everyone else.",
    method: ["Building got easy.", "Choosing what to build didn’t."],
    exp: "Experience", expText: "5+ years designing products in health, finance, mobility and sports.", about: "More about me",
  },
} as const;

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale: Locale = lang;
  const c = words[locale];
  const axis = <div className="axis" aria-hidden="true"><span><b>0</b>{c.zero}</span><span>{c.one}<b>1</b></span></div>;

  return (
    <main className="home">
      <JsonLd data={homeSchema(locale, projects)} />

      <Split
        rest={0.58} className="hero" label={c.line} hint={c.hint}
        zero={<div className="hero-in"><p className="mega wire">{c.title.map((l) => <span key={l}>{l}</span>)}</p><p className="hero-text">{c.intro}</p>{axis}</div>}
        one={<div className="hero-in"><h1 className="mega">{c.title.map((l) => <span key={l}>{l} </span>)}</h1><p className="hero-text">{c.intro}</p>{axis}</div>}
      />

      <section id="work" aria-labelledby="work-title">
        <h2 id="work-title" className="sr">{c.work}</h2>
        {stageProjects.map((p, i) => <ProjectStage key={p.slug} project={p} locale={locale} index={i} />)}
        <div className="cards-wrap">
          <ul className="cards">
            {cardProjects.map((p) => <ProjectCard key={p.slug} project={p} locale={locale} />)}
            <Scene as="li" className="card card-next">
              <p className="tag">{c.soon}</p>
              <h3>{c.next}</h3>
              <div><p>{c.nextText}</p><Waitlist locale={locale} /></div>
            </Scene>
          </ul>
        </div>
      </section>

      <div className="light last">
        <section id="method" className="method">
          <h2 className="big">{c.method.map((l) => <span key={l}>{l} </span>)}</h2>
          <ol>
            {process.map((s) => <li key={s.title.es}><h3>{s.title[locale]}</h3><p>{s.text[locale]}</p></li>)}
          </ol>
        </section>

        <section id="experience" className="exp">
          <header><h2 className="mid">{c.exp}</h2><p className="lead">{c.expText}</p></header>
          <ul>
            {experience.map((j) => {
              const row = <><strong>{j.company}</strong><span>{j.title[locale]}</span><span>{j.what[locale]}</span><span className="exp-when">{years(j.period, locale)}</span></>;
              return <li key={j.company}>{j.slug ? <Link href={href(`/work/${j.slug}`, locale)}>{row}</Link> : <div>{row}</div>}</li>;
            })}
          </ul>
          <Link className="btn" href={href("/about", locale)}>{c.about}</Link>
        </section>
      </div>
    </main>
  );
}
