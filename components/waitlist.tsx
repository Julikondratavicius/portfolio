"use client";

import { useId, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { site } from "@/content/site";

const words = {
  es: {
    open: "Avisame cuando salga", title: "Te aviso apenas salga", text: "Dejá tu mail. Un solo mensaje, el día que abra.",
    label: "Tu mail", send: "Avisame", sending: "Enviando", close: "Cerrar", bad: "Revisá el mail: le falta algo.",
    ok: "Listo, te escribo ese día.", mail: "Se abrió tu correo con el mensaje escrito. Mandalo y quedás anotado.",
    fail: "No se pudo enviar. Probá de nuevo o escribime a", subject: "Avisame cuando salga el creador de portfolios", body: "Quiero que me avises cuando salga. Mi mail es",
  },
  en: {
    open: "Tell me when it’s out", title: "I’ll tell you the day it opens", text: "Leave your email. One message, on launch day.",
    label: "Your email", send: "Tell me", sending: "Sending", close: "Close", bad: "Check the email: something is missing.",
    ok: "Done. I’ll write to you that day.", mail: "Your mail app opened with the message ready. Send it and you’re on the list.",
    fail: "It couldn’t be sent. Try again or write to", subject: "Tell me when the portfolio creator is out", body: "Please let me know when it’s out. My email is",
  },
} as const;

type State = "idle" | "bad" | "sending" | "ok" | "mail" | "fail";

export function Waitlist({ locale }: { locale: Locale }) {
  const c = words[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");
  const done = state === "ok" || state === "mail";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) { setState("bad"); return; }
    if (!site.waitlist) {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(c.subject)}&body=${encodeURIComponent(`${c.body} ${value}`)}`;
      setState("mail");
      return;
    }
    setState("sending");
    try {
      const r = await fetch(site.waitlist, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ email: value }) });
      setState(r.ok ? "ok" : "fail");
    } catch { setState("fail"); }
  };

  return (
    <>
      <button type="button" className="btn btn-fill" onClick={() => { if (done) setState("idle"); dialog.current?.showModal(); }}>{c.open}</button>
      <dialog ref={dialog} className="modal" aria-labelledby={`${id}t`} onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        <div className="modal-in">
          <button type="button" className="modal-x" aria-label={c.close} onClick={() => dialog.current?.close()}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19" /></svg>
          </button>
          <h2 id={`${id}t`}>{state === "ok" ? c.ok : c.title}</h2>
          {state !== "ok" && <p>{state === "mail" ? c.mail : c.text}</p>}
          {!done && (
            <form onSubmit={submit} noValidate>
              <label htmlFor={id}>{c.label}</label>
              <input
                id={id} type="email" name="email" autoComplete="email" inputMode="email" autoFocus required value={email}
                onChange={(e) => { setEmail(e.target.value); if (state === "bad" || state === "fail") setState("idle"); }}
                aria-invalid={state === "bad"} aria-describedby={`${id}e`}
              />
              <p id={`${id}e`} className="modal-error" role="alert">
                {state === "bad" && c.bad}
                {state === "fail" && <>{c.fail} <a href={`mailto:${site.email}`}>{site.email}</a></>}
              </p>
              <button type="submit" className="btn btn-fill" disabled={state === "sending"}>{state === "sending" ? c.sending : c.send}</button>
            </form>
          )}
          {done && <button type="button" className="btn btn-fill" onClick={() => dialog.current?.close()}>{c.close}</button>}
        </div>
      </dialog>
    </>
  );
}
