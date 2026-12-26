import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { aboutSchema, JsonLd } from "@/lib/schema";
import { education, principles, site } from "@/content/site";
import { pageFaq } from "@/content/faq";

type Params = { params: Promise<{ lang: string }> };

const words = {
  es: { title: ["Vengo del diseño.", "Termino en producción."], meta: "Sobre mí: AI Product Builder", desc: "Quién es Julián Kondratavicius, qué es un AI Product Builder, qué productos construyó, con qué empresas trabajó y cómo contactarlo.", lead: "Estudié diseño industrial y pasé cinco años diseñando productos digitales. Hoy también los construyo y los pongo a andar.", ask: "Preguntas frecuentes", think: "En qué creo", study: "Formación" },
  en: { title: ["I come from design.", "I finish in production."], meta: "About: AI Product Builder", desc: "Who Julián Kondratavicius is, what an AI Product Builder is, which products he has built, which companies he has worked with and how to reach him.", lead: "I studied industrial design and spent five years designing digital products. Today I also build them and get them running.", ask: "Frequently asked questions", think: "What I believe", study: "Education" },
} as const;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "es";
  const w = words[locale];
  return pageMeta({ locale, path: "/about", og: "about", type: "profile", title: w.meta, description: w.desc, keywords: ["AI Product Builder", "Product Builder", "AI Product Designer", site.name] });
}

export default async function AboutPage({ params }: Params) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale: Locale = lang;
  const w = words[locale];
  return (
    <main className="about light last">
      <JsonLd data={aboutSchema(locale)} />
      <header>
        <h1 className="big">{w.title.map((l) => <span key={l}>{l} </span>)}</h1>
        <p className="about-lead">{w.lead}</p>
      </header>
      <section className="think">
        <h2 className="mid">{w.think}</h2>
        <ul>{principles.map((x) => <li key={x.n}><h3>{x.title[locale]}</h3><p>{x.body[locale]}</p></li>)}</ul>
      </section>
      <section className="qa">
        <h2 className="mid">{w.ask}</h2>
        {pageFaq.map((f) => <article key={f.q.es}><h3>{f.q[locale]}</h3><p>{f.a[locale]}</p></article>)}
      </section>
      <section className="study">
        <h2 className="mid">{w.study}</h2>
        <ul>{education.map((e) => <li key={e.title.es}><strong>{e.title[locale]}</strong><span>{e.sub?.[locale] ?? e.label[locale]}</span></li>)}</ul>
      </section>
    </main>
  );
}
