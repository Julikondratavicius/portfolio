import type { Project, Step } from "@/lib/types";
import type { Locale } from "@/lib/i18n";
import { Scene } from "./scene";
import { Shot } from "./project";

/** La cámara: acerca la captura hasta la parte de la que habla el texto. */
const camera = (s: Step) => {
  const [x, y, z] = s.focus ?? [50, 50, 1];
  return { ["--fx" as string]: `${x}%`, ["--fy" as string]: `${y}%`, ["--fz" as string]: z };
};

/**
 * Recorrido por el producto. En pantallas anchas la captura queda fija y se
 * acerca a lo que cuenta cada paso; en el teléfono, cada paso trae la suya.
 */
export function Walk({ project: p, locale }: { project: Project; locale: Locale }) {
  return (
    <Scene as="section" className={`walk walk-${p.frame}`} steps={3}>
      <div className="walk-view" aria-hidden="true">
        {p.steps.map((s, i) => (
          <div key={i} className="walk-shot" data-i={i} style={camera(s)}><Shot project={p} n={s.shot} locale={locale} decorative /></div>
        ))}
      </div>
      <ol className="walk-steps">
        {p.steps.map((s, i) => (
          <li key={i} data-i={i}>
            <div className="walk-inline" style={camera(s)}><Shot project={p} n={s.shot} locale={locale} /></div>
            <h3>{s.title[locale]}</h3>
            <p>{s.text[locale]}</p>
          </li>
        ))}
      </ol>
    </Scene>
  );
}
