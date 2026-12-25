import Link from "next/link";
import type { CSSProperties } from "react";
import type { Project } from "@/lib/types";
import type { Locale } from "@/lib/i18n";
import { href } from "@/lib/href";
import { shotSrc } from "@/lib/projects";
import { toneFor } from "@/lib/palette";
import { Scene } from "./scene";

const words = {
  es: { open: "Ver el caso", screen: "Pantalla de", again: "Recreación" },
  en: { open: "See the case", screen: "Screen from", again: "Recreation" },
} as const;

export const toneStyle = (slug: string): CSSProperties => {
  const t = toneFor(slug);
  return { ["--bg" as string]: t.bg, ["--fg" as string]: t.fg, ["--accent" as string]: t.accent, ...(t.soft ? { ["--soft" as string]: t.soft } : {}) };
};

export function Shot({ project: p, n, locale, small, eager, decorative }: { project: Project; n: number; locale: Locale; small?: boolean; eager?: boolean; decorative?: boolean }) {
  const c = words[locale], wide = p.frame === "wide";
  const alt = decorative ? "" : `${p.recreated ? `${c.again}. ` : ""}${c.screen} ${p.name}: ${p.steps.find((s) => s.shot === n)?.title[locale] ?? p.line[locale]}`;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={shotSrc(p.slug, n, small)} alt={alt}
      srcSet={`${shotSrc(p.slug, n, true)} ${wide ? 800 : 440}w, ${shotSrc(p.slug, n)} ${wide ? 1600 : 800}w`}
      sizes={small ? "(max-width: 760px) 92vw, 46vw" : wide ? "(max-width: 760px) 100vw, 62vw" : "(max-width: 760px) 62vw, 34vw"}
      width={wide ? 1600 : 800} height={wide ? 1000 : 1620}
      loading={eager ? "eager" : "lazy"} decoding="async" fetchPriority={eager ? "high" : undefined}
    />
  );
}

/** Tamaño del nombre según su palabra más larga, para que siempre entre. */
export const fit = (name: string): CSSProperties => {
  const w = name.split(" ");
  return { ["--ch" as string]: Math.max(...w.map((x) => x.length)), ["--ln" as string]: w.length };
};

/** Portada a pantalla completa: llega como tarjeta, se abre y la siguiente la tapa. El detalle está en el caso. */
export function ProjectStage({ project: p, locale, index }: { project: Project; locale: Locale; index: number }) {
  return (
    <Scene as="article" className={`track track-${p.frame}${p.crop ? " track-center" : ""}`} covered style={{ ...toneStyle(p.slug), ...fit(p.name), zIndex: index + 1, ...(p.crop ? { ["--crop" as string]: p.crop } : {}) }}>
      <div className="stage">
        <h3 className="stage-name">{p.name}</h3>
        <div className="stage-foot">
          <p>{p.line[locale]}</p>
          <Link className="btn btn-fill cover" href={href(`/work/${p.slug}`, locale)} aria-label={`${words[locale].open}: ${p.name}`}>{words[locale].open}</Link>
        </div>
        <div className={`frame frame-${p.frame}`}>
          <Shot project={p} n={p.cover} locale={locale} />
        </div>
      </div>
    </Scene>
  );
}

export function ProjectCard({ project: p, locale, heading: H = "h3" }: { project: Project; locale: Locale; heading?: "h2" | "h3" }) {
  return (
    <Scene as="li" className={`card card-${p.frame}`} style={{ ...toneStyle(p.slug), ...fit(p.name) }}>
      <div className="card-text">
        <H>{p.name}</H>
        <p>{p.line[locale]}</p>
        <Link className="btn btn-fill cover" href={href(`/work/${p.slug}`, locale)} aria-label={`${words[locale].open}: ${p.name}`}>{words[locale].open}</Link>
      </div>
      <div className="card-shot"><Shot project={p} n={p.cover} locale={locale} small /></div>
    </Scene>
  );
}
