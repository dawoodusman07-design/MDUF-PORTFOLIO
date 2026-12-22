"use client";

import { Printer } from "lucide-react";

/* Opens the browser's print dialog (print styles: components/cv/cv-sheet.css). */
export function PrintButton() {
  return (
    <button type="button" className="btn btn-ghost btn-ghost--cream" onClick={() => window.print()}>
      <Printer aria-hidden="true" />
      Print
    </button>
  );
}
