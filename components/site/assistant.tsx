"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import "./assistant.css";

/*
  "Ask about my work" (stage 3.11): a small dialog that posts a question to
  /api/ask (worker/index.js). Ported from the old site's public/js/assistant.js
  and its markup in public/index.html (branch ai-assistant, PR #7): same text,
  classes and behaviour. No keys, no third-party scripts.

  Loaded by assistant-loader.tsx only after the page has loaded and the browser
  is idle, so it never competes with the page for bandwidth (no LCP or CLS
  change: the launcher and panel are position:fixed).

  Accessibility: real button and form, aria-expanded, role="dialog" with
  aria-modal and a label, focus moved in and trapped, Esc closes and returns
  focus, answers announced in a polite live region, 44 px targets, logical CSS
  properties (RTL-safe). Motion: assistant.css only animates when
  prefers-reduced-motion allows it and <html data-motion> is not "paused"
  (lib/motion.ts). The panel and its input carry data-clarity-mask, so
  Microsoft Clarity does not record what visitors type.
*/

const MAX = 500;
const STARTERS = ["What is your experience?", "What did you do at myAlfred?", "What tools do you design with?"];

type Turn = { id: number; kind: "q" | "a" | "wait"; text: string };

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [busy, setBusy] = useState(false);
  const [value, setValue] = useState("");
  const [startersHidden, setStartersHidden] = useState(false);

  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const nextId = useRef(0);
  const focusAfterOpen = useRef(false);

  const close = useCallback((returnFocus = true) => {
    setOpen(false);
    if (returnFocus) launcher.current?.focus();
  }, []);

  const openPanel = () => {
    focusAfterOpen.current = true;
    setOpen(true);
  };

  /* Focus moves into the panel once it is shown. */
  useEffect(() => {
    if (open && focusAfterOpen.current) {
      focusAfterOpen.current = false;
      input.current?.focus();
    }
  }, [open]);

  /* Esc closes; Tab stays inside the panel while it is open. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      const p = panel.current;
      if (!p) return;
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const items = [...p.querySelectorAll<HTMLElement>('button,[href],textarea,input,select,[tabindex]:not([tabindex="-1"])')].filter(
        (el) => !(el as HTMLButtonElement).disabled && el.offsetParent !== null,
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      } else if (!p.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  /* Keep the newest turn in view. */
  useEffect(() => {
    if (body.current) body.current.scrollTop = body.current.scrollHeight;
  }, [turns]);

  /* The textarea grows with its text, up to 120 px. */
  useEffect(() => {
    const el = input.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 120) + "px";
  }, [value, open]);

  const ask = async (question: string) => {
    if (busy) return;
    setBusy(true);
    setStartersHidden(true);
    const qId = nextId.current++;
    const aId = nextId.current++;
    setTurns((t) => [...t, { id: qId, kind: "q", text: question }, { id: aId, kind: "wait", text: "Thinking…" }]);

    let message = "";
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ question }),
      });
      const data = await res.json().catch(() => ({}));
      message = data.answer || data.error || "I cannot answer right now. Please email Dawoodusman07@gmail.com.";
    } catch {
      message = "I could not reach the assistant. Please email Dawoodusman07@gmail.com or use the WhatsApp link.";
    }

    setTurns((t) => t.map((x) => (x.id === aId ? { ...x, kind: "a", text: message } : x)));
    setBusy(false);
    input.current?.focus();
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = value.trim();
    if (!q) {
      input.current?.focus();
      return;
    }
    setValue("");
    ask(q.slice(0, MAX));
  };

  const onInputKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      form.current?.requestSubmit();
    }
  };

  const left = MAX - value.length;

  return (
    <>
      <button
        ref={launcher}
        type="button"
        className="ask-launcher"
        id="ask-launcher"
        aria-expanded={open}
        aria-controls="ask-panel"
        onClick={() => (open ? close() : openPanel())}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.3-.6L3 21l1.8-5.1A8.4 8.4 0 0 1 12 3.1a8.4 8.4 0 0 1 9 8.4Z" />
        </svg>
        <span>Ask about my work</span>
      </button>

      <div
        ref={panel}
        className="ask-panel"
        id="ask-panel"
        role="dialog"
        aria-modal="true"
        aria-label="Ask about my work"
        data-open={open ? "true" : "false"}
        data-clarity-mask="true"
      >
        <div className="ask-head">
          <h2 className="ask-title">Ask about my work</h2>
          <button type="button" className="ask-close" onClick={() => close()}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" focusable="false">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
            <span className="sr-only">Close</span>
          </button>
        </div>

        <div className="ask-body" ref={body}>
          <p className="ask-intro">
            Short answers about Dawood&apos;s experience, tools and process, from what is published on this site. For anything else, <a href="mailto:Dawoodusman07@gmail.com">email Dawood</a>.
          </p>

          <div className="ask-starters" hidden={startersHidden}>
            <p className="ask-starters-label" id="ask-starters-label">
              Try one of these
            </p>
            <ul role="list" aria-labelledby="ask-starters-label">
              {STARTERS.map((s) => (
                <li key={s}>
                  <button type="button" className="ask-chip" onClick={() => ask(s)}>
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="ask-log" role="log" aria-live="polite" aria-label="Questions and answers" tabIndex={0}>
            {turns.map((t) => (
              <p key={t.id} className={`ask-turn ${t.kind === "q" ? "ask-q" : t.kind === "wait" ? "ask-a ask-a--wait" : "ask-a"}`}>
                {t.text}
              </p>
            ))}
          </div>
        </div>

        <form className="ask-form" ref={form} onSubmit={onSubmit}>
          <label className="sr-only" htmlFor="ask-input">
            Your question
          </label>
          <textarea
            ref={input}
            className="ask-input"
            id="ask-input"
            name="question"
            rows={1}
            maxLength={MAX}
            autoComplete="off"
            data-clarity-mask="true"
            placeholder="Ask a short question…"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={onInputKey}
          />
          <button type="submit" className="ask-send" disabled={busy}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
              <path d="M4 12h14M13 6l6 6-6 6" />
            </svg>
            <span className="sr-only">Send question</span>
          </button>
        </form>
        <p className="ask-count" aria-live="polite">
          {left <= 80 ? left + " characters left" : ""}
        </p>
      </div>
    </>
  );
}
