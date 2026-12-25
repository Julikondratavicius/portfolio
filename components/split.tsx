"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * La línea de 0 a 1.
 *
 * Dos capas con la misma geometría: `zero` (el trazo) y `one` (el producto).
 * Una cuerda elástica las separa: a la izquierda ya está construido, a la
 * derecha todavía es una idea. La cuerda tiene masa, así que se comba cuando
 * la tirás y vibra cuando la soltás.
 *
 * Vive sólo en la portada. Sin JavaScript o con movimiento reducido se ve sólo la capa `one`, completa.
 */
interface Props {
  zero: ReactNode;
  one: ReactNode;
  className?: string;
  /** Dónde descansa la línea cuando nadie la toca. */
  rest?: number;
  label?: string;
  /** Texto corto junto al agarre, hasta el primer arrastre. */
  hint?: string;
}

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));

/* Un solo requestAnimationFrame para todas las líneas de la página. */
type Tick = (dt: number) => boolean;
const running = new Set<Tick>();
let frame = 0;
let last = 0;
function loop(now: number) {
  const dt = Math.min(0.032, (now - last) / 1000 || 0.016);
  last = now;
  running.forEach((tick) => { if (!tick(dt)) running.delete(tick); });
  frame = running.size ? requestAnimationFrame(loop) : 0;
}
function wake(tick: Tick) {
  running.add(tick);
  if (!frame) { last = performance.now(); frame = requestAnimationFrame(loop); }
}

export function Split({ zero, one, className = "", rest = 0.6, label, hint }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const oneRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const gripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current, front = oneRef.current, path = pathRef.current;
    if (!el || !front || !path) return;
    const handle = gripRef.current;

    if (reduced()) { el.dataset.still = ""; return; }

    const s = { x: 0, v: 0, target: 0, bend: 0, vb: 0, w: 1, h: 1, gy: 0, t: 0.5 };
    let visible = false;
    let touched = false;
    let timer = 0;

    const measure = () => {
      s.w = el.clientWidth || 1;
      s.h = el.clientHeight || 1;
      s.gy = handle ? handle.offsetTop + handle.offsetHeight / 2 : s.h / 2;
      // Parámetro de la curva cuadrática a la altura del agarre.
      const a = s.h - 2 * s.gy, b = 2 * s.gy, c = -s.gy;
      s.t = Math.abs(a) < 1 ? 0.5 : (-b + Math.sqrt(Math.max(0, b * b - 4 * a * c))) / (2 * a);
    };

    const paint = () => {
      const px = -3 + s.x * (s.w + 6);
      const c = px + s.bend * 2;
      front.style.clipPath = s.x > 0.9995 && Math.abs(s.bend) < 0.3
        ? "none"
        : `path("M0 0L${px.toFixed(1)} 0Q${c.toFixed(1)} ${s.gy.toFixed(1)} ${px.toFixed(1)} ${s.h}L0 ${s.h}Z")`;
      path.setAttribute("d", `M${px.toFixed(1)} 0Q${c.toFixed(1)} ${s.gy.toFixed(1)} ${px.toFixed(1)} ${s.h}`);
      if (handle) {
        const at = px + 2 * s.bend * 2 * (1 - s.t) * s.t;
        const half = handle.offsetWidth / 2;
        const safe = half + 10;
        handle.style.transform = `translate3d(${(clamp(at, safe, s.w - safe) - half).toFixed(1)}px,0,0)`;
      }
      el.style.setProperty("--x", s.x.toFixed(4));
      el.dataset.at = s.x > 0.985 ? "1" : s.x < 0.015 ? "0" : "mid";
    };

    const tick: Tick = (dt) => {
      const before = s.x;
      s.x += (s.target - s.x) * (1 - Math.exp(-dt * 10));
      if (Math.abs(s.target - s.x) < 0.0004) s.x = s.target;
      s.v = ((s.x - before) * s.w) / dt;
      // La cuerda: tira hacia donde va la mano y rebota al frenar.
      const pull = clamp(s.v * 0.055, -s.w * 0.11, s.w * 0.11);
      s.vb += ((pull - s.bend) * 260 - s.vb * 11) * dt;
      s.bend += s.vb * dt;
      paint();
      const still = s.x === s.target && Math.abs(s.bend) < 0.15 && Math.abs(s.vb) < 2;
      if (still) { s.bend = 0; s.vb = 0; paint(); }
      return visible && !still;
    };
    const go = (to: number) => {
      const next = clamp(to);
      if (next === s.target && s.x === next) return;
      s.target = next;
      if (handle) handle.setAttribute("aria-valuenow", String(Math.round(next * 100)));
      if (visible) wake(tick);
    };

    const cleanups: (() => void)[] = [];
    const on = <K extends keyof HTMLElementEventMap>(node: HTMLElement | Window | Document, type: K | string, fn: (e: never) => void, opts?: AddEventListenerOptions) => {
      node.addEventListener(type, fn as unknown as EventListener, opts);
      cleanups.push(() => node.removeEventListener(type, fn as unknown as EventListener, opts));
    };

    measure();
    paint();
    const ro = new ResizeObserver(() => { measure(); paint(); });
    ro.observe(el);

    const start = () => {
      window.clearTimeout(timer);
      s.target = 0;
      timer = window.setTimeout(() => { if (!touched) go(rest); }, 350);
    };

    let begun = false;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) return;
      if (!begun) { begun = true; start(); }
      wake(tick);
    }, { threshold: 0 });
    io.observe(el);

    // Un control tapado por el lado 0 nunca queda con foco invisible.
    on(front, "focusin", () => go(1));

    on(el, "pointermove", (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || dragging) return;
      const r = el.getBoundingClientRect();
      touched = true;
      go((e.clientX - r.left) / r.width);
    });
    on(el, "pointerleave", (e: PointerEvent) => { if (e.pointerType === "mouse") go(rest); });

    // Arrastre: con el agarre en todos lados y, en táctil, desde cualquier punto.
    let dragging = false, originX = 0, originP = 0;
    if (handle) {
      const down = (e: PointerEvent) => {
        const onGrip = handle.contains(e.target as Node);
        if (!onGrip && (e.pointerType === "mouse" || (e.target as HTMLElement).closest("a,button,input,textarea,[data-play]"))) return;
        if (onGrip && e.pointerType === "mouse") e.preventDefault();
        dragging = true;
        originX = e.clientX;
        originP = clamp((s.x * s.w), 30, s.w - 30) / s.w;
        if (onGrip) handle.setPointerCapture(e.pointerId);
      };
      const move = (e: PointerEvent) => {
        if (!dragging) return;
        const dx = e.clientX - originX;
        if (Math.abs(dx) < 4 && !touched) return;
        touched = true;
        el.dataset.touched = "";
        go(originP + (dx * (e.pointerType === "mouse" ? 1 : 1.25)) / s.w);
      };
      const up = () => { dragging = false; };
      on(el, "pointerdown", down);
      on(el, "pointermove", move);
      on(window, "pointerup", up);
      on(window, "pointercancel", up);
      on(handle, "keydown", (e: KeyboardEvent) => {
        const step = e.key === "ArrowRight" || e.key === "ArrowUp" ? 0.08 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -0.08 : 0;
        const to = e.key === "Home" ? 0 : e.key === "End" ? 1 : step ? s.target + step : null;
        if (to === null) return;
        e.preventDefault();
        touched = true;
        el.dataset.touched = "";
        go(to);
      });
    }

    return () => {
      window.clearTimeout(timer);
      running.delete(tick);
      io.disconnect();
      ro.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, [rest]);

  return (
    <div ref={root} className={`split ${className}`}>
      <div className="split-zero" aria-hidden="true" inert>{zero}</div>
      <div className="split-one" ref={oneRef}>{one}</div>
      <svg className="split-line" aria-hidden="true"><path ref={pathRef} /></svg>
      <div ref={gripRef} className="grip" role="slider" tabIndex={0} aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(rest * 100)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5" />
        </svg>
        {hint && <span className="grip-hint" aria-hidden="true">{hint}</span>}
      </div>
    </div>
  );
}
