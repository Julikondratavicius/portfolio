"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

/**
 * Conecta un bloque con el scroll. Escribe en el elemento:
 *   --in   0 → 1 mientras el bloque sube desde el borde de abajo hasta arriba.
 *   --p    0 → 1 mientras está fijado (sólo si es más alto que la pantalla).
 *   --out  0 → 1 mientras el siguiente lo tapa (sólo con `covered`).
 *   data-step  qué paso toca, si hay `steps`.
 * La forma de moverse se decide en el CSS. Sin JavaScript, todo queda en su lugar.
 */
export function Scene({ as: Tag = "div", className, style, steps = 1, covered = false, children }: {
  as?: ElementType; className?: string; style?: CSSProperties; steps?: number; covered?: boolean; children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    const now = { in: 0, p: 0, out: 0 };
    let raf = 0, visible = false, first = true;

    const read = () => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const pinned = r.height - vh * (covered ? 2 : 1);
      return {
        in: clamp(1 - r.top / vh),
        p: pinned > 1 ? clamp(-r.top / pinned) : 0,
        out: covered ? clamp((-r.top - pinned) / vh) : 0,
      };
    };
    const tick = () => {
      raf = 0;
      const to = read();
      let moving = false;
      for (const k of ["in", "p", "out"] as const) {
        const d = to[k] - now[k];
        now[k] = first || Math.abs(d) < 0.0006 ? to[k] : now[k] + d * 0.2;
        if (now[k] !== to[k]) moving = true;
        el.style.setProperty(`--${k}`, now[k].toFixed(4));
      }
      first = false;
      el.dataset.step = String(Math.min(steps - 1, Math.floor(to.p * steps)));
      if (moving && visible) raf = requestAnimationFrame(tick);
    };
    const wake = () => { if (visible && !raf) raf = requestAnimationFrame(tick); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); }, { rootMargin: "20% 0px" });
    io.observe(el);
    tick();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [steps, covered]);
  return <Tag ref={ref} className={className} style={style}>{children}</Tag>;
}
