"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";

/** El juego, dentro de la página. Recién carga cuando se lo piden. */
export function Game({ src, locale, children }: { src: string; locale: Locale; children: React.ReactNode }) {
  const [on, setOn] = useState(false);
  const es = locale === "es";
  return (
    <section className="game">
      {on ? (
        <iframe src={src} title="Ecos del Vacío" allow="autoplay; fullscreen; gamepad" autoFocus />
      ) : (
        <button type="button" onClick={() => setOn(true)}>{children}<span className="btn btn-fill">{es ? "Jugar acá" : "Play here"}</span></button>
      )}
    </section>
  );
}
