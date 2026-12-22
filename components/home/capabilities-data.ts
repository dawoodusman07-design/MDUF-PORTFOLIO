/*
  Copy for Capabilities (id="services"). Card, step-line and paragraph
  text is the brief's; the tools in the five stages and the stack map are
  today's live copy. "Specialisations & skills" merges the brief's nine
  specialisations with the hero ring's eight skills, each item once.
*/

export const CAP_CARDS = [
  {
    title: "Product & UX/UI design",
    body: "Turn a complicated product into screens your customers understand and your developers can build. Research, user flows, wireframes, high-fidelity UI, clickable prototypes and design systems for web and mobile apps. Deepest in fintech, insurance and SaaS.",
    link: { href: "/services/product-design/", label: "See how I work" },
  },
  {
    title: "Design systems",
    body: "Figma component libraries and design tokens that keep product, engineering and marketing working from one source.",
    link: { href: "/process/#design", label: "See the design steps" },
  },
  {
    title: "Front-end prototyping",
    body: "Working HTML prototypes built with Claude from design-system components, so people review something that behaves like the product.",
    link: { href: "#prototype-stack", label: "See how I choose a stack" },
  },
  {
    title: "Conversion optimisation (CRO)",
    body: "Heatmaps in Microsoft Clarity, behaviour data in Google Analytics and page variants built in VWO, to find where people drop off and design the changes that fix it.",
    link: { href: "#tools-measure", label: "See my CRO tools" },
  },
] as const;

export const TOOLS_INTRO =
  "Screens are designed in Figma on a token-based design system. Claude turns the frames and tokens into a working, accessible HTML prototype that runs on a real phone, so people review something that behaves like the product. After launch, heatmaps and analytics show where people struggle, and that feeds the next round.";
export const TOOLS_INTRO_END = "The design decisions stay with me.";

export const TOOL_STAGES = [
  {
    stage: "Design",
    icon: "design",
    step: "01 Figma: UI & design systems",
    tools: [{ name: "Figma", line: "UI, prototypes and token-based design systems." }],
  },
  {
    stage: "Build with AI",
    icon: "build-ai",
    step: "02 Claude / Claude Code: prototypes & production HTML",
    tools: [
      { name: "Claude / Claude Code", line: "Turns Figma frames and tokens into working, accessible HTML prototypes." },
      { name: "ChatGPT", line: "Copy and ideation." },
      { name: "Gemini", line: "Research, images and video." },
    ],
  },
  {
    stage: "Ship prototypes",
    icon: "ship",
    step: "03 Working HTML prototype",
    tools: [
      { name: "GitHub", line: "Version control for every prototype and for this site." },
      { name: "Vercel", line: "Quick preview links for prototypes." },
      { name: "Cloudflare", line: "Hosting for this site." },
      { name: "Supabase", line: "Real data and sign-in when a prototype needs them." },
    ],
  },
  {
    id: "tools-measure",
    stage: "Measure and improve",
    icon: "measure",
    tools: [
      { name: "Microsoft Clarity", line: "Heatmaps and session recordings." },
      { name: "Google Analytics", line: "Behaviour data after launch." },
      { name: "VWO", line: "Page variants and A/B tests." },
    ],
  },
  {
    stage: "Motion",
    icon: "motion",
    tools: [
      { name: "After Effects", line: "Motion design and product animation." },
      { name: "Premiere Pro", line: "Video editing for product and promo videos." },
      { name: "Lottie", line: "Lightweight animations that ship inside apps and websites." },
      { name: "Framer", line: "Interactive prototypes." },
    ],
  },
] as const;

/* full: the complete stack as text, for screen readers. base, optional and own: what the map draws. */
export const STACK_CLOSED_LINE = "Plain HTML, React, Next.js, React Native";
export const STACK_ROWS = [
  {
    kind: "page",
    what: "Portfolio or a simple landing page",
    full: "Plain HTML, CSS and JavaScript, with Tailwind when it helps",
    base: "Plain HTML, CSS and JavaScript",
    optional: "when it helps",
  },
  { kind: "dashboard", what: "Interactive dashboard or web app", full: "React with Tailwind", base: "React" },
  { kind: "shop", what: "SaaS, e-commerce or an SEO-led site", full: "Next.js with Tailwind", base: "Next.js" },
  { kind: "mobile", what: "Mobile app", full: "React Native with Expo", base: "React Native", own: "Expo" },
] as const;

/*
  Merged list. Brief (9): Dashboards & admin panels, Fintech & insurtech apps,
  SaaS platforms, Design systems, Mobile apps, Clickable prototypes, Working HTML
  prototypes, CRO & UX audits, Lottie & motion. Ring (8): Design System, Claude AI,
  Fintech & Insurtech, Design Tokens, Lottie Motion, AI-assisted workflow, Working
  HTML prototypes, CRO. Five overlap, so 12 items; the ring's short lines stay
  where the ring had the item.
*/
export const SPECIALISATIONS: { name: string; line?: string }[] = [
  { name: "Dashboards & admin panels" },
  { name: "Fintech & insurtech apps", line: "Insurance & lending journeys" },
  { name: "SaaS platforms" },
  { name: "Mobile apps" },
  { name: "Design systems", line: "Figma components & tokens" },
  { name: "Design tokens", line: "Primitive → semantic → component" },
  { name: "Clickable prototypes" },
  { name: "Working HTML prototypes", line: "Figma → Claude → real phone" },
  { name: "Claude AI", line: "Design decisions stay mine" },
  { name: "AI-assisted workflow", line: "Faster drafts, my judgement" },
  { name: "CRO & UX audits", line: "Clarity, GA & VWO" },
  { name: "Lottie & motion", line: "Micro-interactions that guide" },
];
