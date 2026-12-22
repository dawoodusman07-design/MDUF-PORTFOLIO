"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

/* Copies the email address; the result is announced to screen readers. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setStatus("Email address copied.");
    } catch {
      setStatus(`Couldn't copy. The address is ${email}.`);
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setCopied(false);
      setStatus("");
    }, 2000);
  };
  return (
    <>
      <button className="btn btn-ghost" type="button" onClick={copy}>
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
        <span>{copied ? "Copied" : "Copy email address"}</span>
      </button>
      <p className="sr-only" role="status" aria-live="polite">
        {status}
      </p>
    </>
  );
}
