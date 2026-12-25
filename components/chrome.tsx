"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { href, switchLocale } from "@/lib/href";
import { site } from "@/content/site";

const copy = {
  es: { work: "Proyectos", about: "Sobre mí", contact: "Hablemos", nav: "Principal", other: "EN, read in English" },
  en: { work: "Projects", about: "About", contact: "Let’s talk", nav: "Main", other: "ES, leer en español" },
} as const;

export function Nav({ locale }: { locale: Locale }) {
  const pathname = usePathname() || `/${locale}`;
  const c = copy[locale];
  const other = locale === "es" ? "en" : "es";
  return (
    <header className="nav">
      <Link href={href("/", locale)} className="nav-name">Julián Kondratavicius</Link>
      <nav aria-label={c.nav}>
        <Link href={href("/#work", locale)}>{c.work}</Link>
        <Link href={href("/about", locale)} aria-current={pathname.endsWith("/about") ? "page" : undefined}>{c.about}</Link>
        <Link href={switchLocale(pathname, other)} hrefLang={other} lang={other} scroll={false} aria-label={c.other}>{other.toUpperCase()}</Link>
        <a href={`mailto:${site.email}`} className="nav-cta">{c.contact}</a>
      </nav>
    </header>
  );
}

/**
 * Transición entre páginas: la misma línea barre la pantalla y la deja en 0.
 * Escucha los links internos en captura, antes que Next.
 */
export function Wipe() {
  const router = useRouter();
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hreflang || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname || !/^\/(es|en)(\/|$)/.test(url.pathname)) return;
      e.preventDefault();
      if (busy.current) return;
      busy.current = true;
      const to = url.pathname + url.search + url.hash;
      router.prefetch(to);
      el.dataset.on = "";
      window.setTimeout(() => router.push(to), 430);
      window.setTimeout(() => { delete el.dataset.on; busy.current = false; }, 4000);
    };
    window.addEventListener("click", click, true);
    return () => window.removeEventListener("click", click, true);
  }, [router]);

  useEffect(() => {
    if (!busy.current) return;
    const t = window.setTimeout(() => { if (ref.current) delete ref.current.dataset.on; busy.current = false; }, 90);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return <div ref={ref} className="wipe" aria-hidden="true"><i /></div>;
}

/** Copia el email con respuesta visible, en vez de abrir el correo a ciegas. */
export function CopyEmail({ locale }: { locale: Locale }) {
  const [done, setDone] = useState(false);
  const label = locale === "es" ? (done ? "Copiado" : "Copiar") : done ? "Copied" : "Copy";
  return (
    <button
      type="button" className="copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(site.email);
          setDone(true);
          window.setTimeout(() => setDone(false), 2200);
        } catch { window.location.href = `mailto:${site.email}`; }
      }}
    >
      <span>{site.email}</span><b aria-live="polite">{label}</b>
    </button>
  );
}
