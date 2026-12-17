/* The four FAQs from the brief. The visible accordion and the FAQPage JSON-LD are both built from this list, so they always match. */
export const FAQS: { q: string; a: string }[] = [
  {
    q: "Do you use AI?",
    a: "Yes. Claude, Gemini and ChatGPT speed up research, drafts, prototypes and routine production work, so you see progress sooner. Every decision, every design choice and everything you receive is reviewed and owned by me.",
  },
  {
    q: "Are you open to remote and Dubai-based roles?",
    a: "Yes. I work remotely from Lahore, Pakistan, with teams worldwide, and I'm open to roles based in Dubai.",
  },
  {
    q: "What consulting work do you take on?",
    a: "Product and UX/UI design for fintech, insurance and SaaS: journey redesigns, design systems, UX and conversion audits with Microsoft Clarity, VWO and Google Analytics, and working HTML prototypes.",
  },
  {
    q: "What time zone do you work in?",
    a: "Pakistan Standard Time (UTC+5), one hour ahead of the UAE. I'm used to working with UAE-based teams and can overlap with Europe.",
  },
];

export const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};
