"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, LoaderCircle } from "lucide-react";

/*
  Contact form: the same Web3Forms form as before (fields, honeypot, redirect to
  /thanks/, data-clarity-mask on what people type). Without JavaScript it posts
  straight to Web3Forms, the browser checks the required fields, and Web3Forms
  sends the visitor to /thanks/. With JavaScript: inline error messages under
  each field, a loading state while it sends, then /thanks/ on success.
  The access key is public by design (it only lets this form send to the owner's inbox).
*/
const ACCESS_KEY = "1156e188-ba8e-4d42-905c-3f4de2565f3c";
const REDIRECT = "https://dawood-portfolio.dawoodusman07.workers.dev/thanks/";
const FAIL = "Sorry, your message didn't send. Please email me at dawoodusman07@gmail.com or message me on WhatsApp.";

type Field = "name" | "email" | "message";
const MESSAGES: Record<Field, (el: HTMLInputElement | HTMLTextAreaElement) => string> = {
  name: () => "Enter your name.",
  email: (el) => (el.validity.valueMissing ? "Enter your email address." : "Enter an email address like name@example.com."),
  message: () => "Write a short message.",
};

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  // Browser checks stay on until the script runs; from then on the inline messages take over.
  useEffect(() => {
    if (form.current) form.current.noValidate = true;
  }, []);

  const check = (el: HTMLInputElement | HTMLTextAreaElement) => {
    const f = el.name as Field;
    const msg = el.checkValidity() ? "" : MESSAGES[f](el);
    setErrors((e) => ({ ...e, [f]: msg }));
    return msg;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    let first: HTMLElement | null = null;
    for (const name of ["name", "email", "message"] as Field[]) {
      const el = f.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement;
      if (check(el) && !first) first = el;
    }
    if (first) {
      setStatus("");
      first.focus();
      return;
    }
    setSending(true);
    setStatus("Sending your message…");
    try {
      const res = await fetch(f.action, { method: "POST", body: new FormData(f), headers: { Accept: "application/json" } });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setStatus("Sent. Taking you to the confirmation page…");
        window.location.assign("/thanks/");
        return;
      }
      setStatus(FAIL);
    } catch {
      setStatus(FAIL);
    }
    setSending(false);
  };

  const err = (f: Field) =>
    errors[f] ? (
      <p className="hp-field-error" id={`contact-${f}-error`}>
        {errors[f]}
      </p>
    ) : null;
  const a11y = (f: Field) => ({
    "aria-invalid": errors[f] ? true : undefined,
    "aria-describedby": errors[f] ? `contact-${f}-error` : undefined,
    onBlur: (e: { currentTarget: HTMLInputElement | HTMLTextAreaElement }) => {
      if (errors[f] !== undefined) check(e.currentTarget);
    },
  });

  return (
    <form
      ref={form}
      className="hp-form"
      action="https://api.web3forms.com/submit"
      method="POST"
      data-clarity-mask="true"
      onSubmit={onSubmit}
      aria-busy={sending || undefined}
    >
      <input type="hidden" name="access_key" value={ACCESS_KEY} />
      <input type="hidden" name="subject" value="New message from the portfolio" />
      <input type="hidden" name="from_name" value="Portfolio contact form" />
      <input type="hidden" name="redirect" value={REDIRECT} />
      <div className="hp-trap" aria-hidden="true">
        <label htmlFor="contact-botcheck">Leave this empty</label>
        <input type="checkbox" id="contact-botcheck" name="botcheck" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="hp-form-row">
        <div className="hp-field">
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" data-clarity-mask="true" name="name" type="text" required autoComplete="name" {...a11y("name")} />
          {err("name")}
        </div>
        <div className="hp-field">
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" data-clarity-mask="true" name="email" type="email" required autoComplete="email" inputMode="email" {...a11y("email")} />
          {err("email")}
        </div>
      </div>
      <div className="hp-form-row">
        <div className="hp-field">
          <label htmlFor="contact-company">
            Company <span className="hp-opt">(optional)</span>
          </label>
          <input id="contact-company" data-clarity-mask="true" name="company" type="text" autoComplete="organization" />
        </div>
        <div className="hp-field">
          <label htmlFor="contact-whatsapp">
            WhatsApp number <span className="hp-opt">(optional)</span>
          </label>
          <input id="contact-whatsapp" data-clarity-mask="true" name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" />
        </div>
      </div>
      <div className="hp-field">
        <label htmlFor="contact-reason">I&apos;m reaching out about</label>
        <select id="contact-reason" name="reason" required defaultValue="A full-time or remote role">
          <option value="A full-time or remote role">A full-time or remote role</option>
          <option value="A consulting project">A consulting project</option>
          <option value="A UX or conversion audit">A UX or conversion audit</option>
          <option value="Something else">Something else</option>
        </select>
      </div>
      <div className="hp-field">
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" data-clarity-mask="true" name="message" rows={5} required {...a11y("message")} />
        {err("message")}
      </div>
      <div className="hp-form-foot">
        <button className="hp-btn hp-btn--submit" type="submit" disabled={sending}>
          <span>{sending ? "Sending…" : "Send message"}</span>
          {sending ? <LoaderCircle className="hp-spin" aria-hidden="true" /> : <ArrowUpRight aria-hidden="true" />}
        </button>
        <p className="hp-form-status" role="status" aria-live="polite">
          {status}
        </p>
      </div>
      <p className="hp-form-note">This site uses Microsoft Clarity to understand how visitors use it. Form inputs are masked.</p>
    </form>
  );
}
