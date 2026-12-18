/* The four FAQs from the brief, plus the two from the old /faq/ page (now redirected to /#faq). The visible accordion and the FAQPage JSON-LD are both built from this list, so they always match. */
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
  {
    q: "How do you handle developer handoff and engineering collaboration?",
    a: "In Figma, with components, design tokens and annotated specs, plus a working HTML prototype that shows how each screen behaves. I stay available for developers' questions during the build and check the result against the design.",
  },
  {
    q: "What tools, design systems, and software do you use daily?",
    a: "Figma for design and design systems. Claude and Claude Code turn the designs into working HTML prototypes, with ChatGPT and Gemini for copy, research and images. GitHub, Vercel and Cloudflare put prototypes online, and Supabase adds real data when a prototype needs it. After launch, I use Microsoft Clarity, Google Analytics and VWO to see what to improve. The AI tools speed up the work; the design decisions are mine.",
  },
];

export const FAQ_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
};
