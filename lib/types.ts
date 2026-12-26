import type { Localized } from "./i18n";

/** Un paso del recorrido: qué se ve en la pantalla y por qué está así. */
export interface Step {
  title: Localized<string>;
  text: Localized<string>;
  /** Número de captura en /public/images/screens/<slug>-<n>.webp */
  shot: number;
  /** Dónde mira la cámara: x%, y% y cuánto se acerca. Sin esto, se ve entera. */
  focus?: [x: number, y: number, zoom: number];
}

export interface Project {
  slug: string;
  /** Menor = más arriba. */
  order: number;
  /** stage = escena a pantalla completa en la home; card = tarjeta. */
  tier: "stage" | "card";
  /** wide = pantalla de computadora; phone = teléfono con su marco. */
  frame: "wide" | "phone";
  /** Captura que lo presenta. */
  cover: number;
  /** De qué lado se recorta la portada en el teléfono. Por defecto, izquierda. */
  crop?: "center";
  /** Sitio o producto en vivo. */
  url?: string;
  /** Las pantallas son una reconstrucción, no capturas del producto. */
  recreated?: boolean;

  name: string;
  /** "2023 — " (sin cierre) significa que sigue. */
  year: string;
  industry: Localized<string>;
  role: Localized<string>;
  where: Localized<string>;

  /** Qué es, en una línea que entienda cualquiera. Home, tarjetas y buscadores. */
  line: Localized<string>;
  /** Qué es, con un poco más de detalle. Abre el caso. */
  intro: Localized<string>;
  problem: Localized<string>;
  /** Cuando el proyecto no nació de un problema. Por defecto, "El problema". */
  problemLabel?: Localized<string>;
  steps: [Step, Step, Step];
  result: Localized<string>;
}
