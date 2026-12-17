/*
  /process/ copy, generated once from the old public/process/index.html so every
  word is unchanged (14 steps, 4 phases). The HowTo JSON-LD lives in
  legacy/pages/process.json.
*/
export type Step = { n: string; title: string; doing: string; output: string; ai: string };
export type Phase = { id: string; kicker: string; name: string; label: string; range: string; steps: Step[] };

export const PROCESS_KEY = { strong: "14 steps in 4 phases.", rest: "Each step says what I do, what it produces and where AI helps.", ai: "AI tools speed up the work; the design decisions are mine." };

export const PHASES: Phase[] = [
  {
    "id": "discover",
    "kicker": "Phase 01 · Steps 01–03",
    "name": "Discover",
    "label": "Understand the problem",
    "steps": [
      {
        "n": "01",
        "title": "Brief and goals",
        "doing": "I agree the problem, goals and constraints with stakeholders.",
        "output": "A one-page brief.",
        "ai": "Claude turns raw notes into a draft problem statement and open questions; I decide what the brief says."
      },
      {
        "n": "02",
        "title": "Research",
        "doing": "I gather user feedback, analytics and competitor journeys.",
        "output": "An insights board.",
        "ai": "Claude clusters the feedback into themes; I decide which themes matter."
      },
      {
        "n": "03",
        "title": "User flows and IA",
        "doing": "I map the journey and its key decision points.",
        "output": "A flow diagram.",
        "ai": "Claude suggests edge cases, empty and error states; I decide which ones the flow handles."
      }
    ],
    "range": "01–03"
  },
  {
    "id": "design",
    "kicker": "Phase 02 · Steps 04–08",
    "name": "Design in Figma",
    "label": "Shape the screens and the system",
    "steps": [
      {
        "n": "04",
        "title": "Wireframes",
        "doing": "I lay out low-fidelity screens in Figma.",
        "output": "Lo-fi screens.",
        "ai": "Claude drafts UX copy and label variations; I choose the wording."
      },
      {
        "n": "05",
        "title": "Design tokens",
        "doing": "I build primitive, semantic and component tokens in Figma Variables.",
        "output": "A token library.",
        "ai": "Claude checks naming and WCAG contrast; I set the values."
      },
      {
        "n": "06",
        "title": "Components",
        "doing": "I build components with variants and auto layout.",
        "output": "A Figma component library.",
        "ai": "Claude drafts component docs and usage rules; I review and approve them."
      },
      {
        "n": "07",
        "title": "High-fidelity UI",
        "doing": "I design the final screens in light and dark, with micro-interactions and Lottie motion where needed.",
        "output": "Hi-fi screens.",
        "ai": "Claude polishes copy and flags accessibility issues; I make the design calls."
      },
      {
        "n": "08",
        "title": "Responsive layouts",
        "doing": "I design key screens at 1440, 768 and 375 px with auto layout and breakpoint modes.",
        "output": "Frames for three breakpoints.",
        "ai": "Claude suggests what stacks, collapses or hides; I decide the content priority."
      }
    ],
    "range": "04–08"
  },
  {
    "id": "build",
    "kicker": "Phase 03 · Steps 09–12",
    "name": "Build with Claude",
    "label": "Turn the design into a working prototype",
    "steps": [
      {
        "n": "09",
        "title": "Figma to Claude",
        "doing": "I hand Claude the Figma frames and tokens.",
        "output": "Structured design context.",
        "ai": "Claude reads the layout, tokens and components; I check it matches the design."
      },
      {
        "n": "10",
        "title": "HTML prototype",
        "doing": "I define the prototype's scope and interactions.",
        "output": "A clickable HTML prototype.",
        "ai": "Claude generates the HTML from my skill rules for tokens, components and accessibility; I review every screen."
      },
      {
        "n": "11",
        "title": "Device testing",
        "doing": "I test the prototype on real phones, a tablet and a desktop.",
        "output": "A prototype that works at every screen size.",
        "ai": "Claude fixes the issues I find at each breakpoint; I sign off each fix."
      },
      {
        "n": "12",
        "title": "Review and iterate",
        "doing": "I walk stakeholders through the live prototype and collect feedback.",
        "output": "An approved flow.",
        "ai": "Claude applies the agreed changes quickly; I decide which feedback to act on."
      }
    ],
    "range": "09–12"
  },
  {
    "id": "ship",
    "kicker": "Phase 04 · Steps 13–14",
    "name": "Ship",
    "label": "Hand off and keep improving",
    "steps": [
      {
        "n": "13",
        "title": "Developer handoff",
        "doing": "I share Figma Dev Mode specs and a QA checklist.",
        "output": "A handoff pack.",
        "ai": "Claude drafts handoff notes and acceptance criteria; I review them before they reach developers."
      },
      {
        "n": "14",
        "title": "QA and iterate",
        "doing": "I compare the build with the design and review analytics.",
        "output": "A QA list and the next round of changes.",
        "ai": "Claude drafts the visual QA list; I set the priorities."
      }
    ],
    "range": "13–14"
  }
];
