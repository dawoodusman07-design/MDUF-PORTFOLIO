/*
  Experience copy: today's live roles, word for word, with the brief's changes
  (myAlfred "From 2024", "Product Designer (UI/UX)"). Changes Dawood asked for:
  no em dashes (NeeoPal now has a comma; the Gather Labs bullet is reworded),
  every bullet ends with a full stop, and the training line no longer names
  myAlfred or a date (CLAUDE.md: no "2026" near myAlfred).
*/
export type Role = {
  org: string;
  dates: string;
  place: string;
  title: string;
  products?: string;
  links?: { label: string; href: string; sr?: string }[];
  summary: string;
  bullets: string[];
  means: string;
};

export const EXP_INTRO =
  "I have designed digital products since 2019: a crypto wallet and messenger at NeeoPal, live-streaming and social features at Gather Labs, and from 2024, insurance, travel and lending journeys for the Alfred Holdings group's online marketplaces. Motion and animation run through all of it, from Lottie in product UI to the prototypes I build today.";

export const ROLES: Role[] = [
  {
    org: "myAlfred L.L.C.",
    dates: "From 2024",
    place: "Remote (UAE)",
    title: "Product Designer (UI/UX)",
    products: "InsuranceMarket.ae, HolidayMarket.ae, CreditMarket.ae, myAlfred app",
    summary:
      "UI/UX design for the Alfred Holdings group's online marketplaces in the UAE (insurance, travel, and loans and credit cards) and the myAlfred mobile app, working remotely with the product, marketing and technology leads.",
    bullets: [
      "InsuranceMarket.ae (online insurance marketplace): designed the business, car, travel, savings and cyber insurance journeys.",
      "myAlfred app: designed the whole app, now live on Google Play and the App Store, working alongside junior designers.",
      "HolidayMarket.ae (travel packages): designed the home page and the Trending now, packages, UAE staycations and visa services journeys.",
      "CreditMarket.ae (loans and credit cards): designed the home page and the credit card, car loan and personal loan journeys.",
      "Built and maintain a Figma design system and style guide used as a shared reference by product, engineering and marketing.",
      "Take new features from idea to developer handoff: user flows, wireframes, high-fidelity mockups and working HTML prototypes built with Claude to test interactions before development.",
      "Delivered Lottie animations, micro-interactions and email templates integrated into live product builds and insurance workflows.",
    ],
    means: "Battle-tested judgement on regulated multi-step financial checkouts and enterprise design tokens.",
  },
  {
    org: "Gather Labs",
    dates: "Sep 2022 – Jun 2024",
    place: "Lahore, Pakistan",
    title: "UI/UX Designer | Animator",
    summary: "Social and live streaming app ecosystem.",
    bullets: [
      "Designed features of a social and live platform for MENA and SEA users: live streaming, calls, chat and nearby connections.",
      "Shipped Lottie animations to production.",
    ],
    means: "Real-time mobile interaction design paired with lightweight production motion.",
  },
  {
    org: "Ingenious Concepts",
    dates: "Jun – Aug 2022",
    place: "Lahore, Pakistan",
    title: "Video Animator | Editor",
    summary: "Creative agency and gaming production.",
    bullets: ["Created game logo animations, launch teasers and promotional video content for gaming projects."],
    means: "Sharp visual storytelling and motion pacing.",
  },
  {
    org: "Mahir Company",
    dates: "Feb – Apr 2022",
    place: "Lahore, Pakistan",
    title: "Motion Graphic Designer | UX/UI Designer",
    summary: "On-demand home services platform.",
    bullets: ["Designed an e-commerce ordering UI and produced product demo videos, animations and ad content."],
    means: "Conversion-focused mobile ordering flows for everyday consumers.",
  },
  {
    org: "NeeoPal",
    dates: "Oct 2019 – Feb 2022",
    place: "Lahore, Pakistan",
    title: "UI/UX Designer | Video Animator",
    summary: "Multilingual messaging and cryptocurrency ecosystem.",
    bullets: [
      "Designed Neeo Messenger from scratch: chat with real-time translation, voice and group calls, stickers and nearby users.",
      "Designed the Neeo Wallet crypto app end to end: wallets, adding tokens and an in-app exchange.",
      "Made wireframes and clickable prototypes to test flows before development.",
      "Designed the company website, social media posts and ads.",
      "Produced motion content: logo animations, intros and outros, feature teasers, GIFs and explainer videos.",
    ],
    links: [
      { label: "neeopal.com", href: "https://neeopal.com/" },
      { label: "App Store", href: "https://apps.apple.com/us/app/neeo-messenger-with-translator/id629518300", sr: "Neeo Messenger on the App Store" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.neeo.chatmessenger.ui", sr: "Neeo Messenger on Google Play" },
    ],
    means: "Experience simplifying high-anxiety crypto and cross-border messaging workflows.",
  },
];

export const TRAINING = [
  "Certified AI Practitioner, VJAL Institute, Sep 2025.",
  "Internal product and compliance courses (insurance, AML/KYC, cybersecurity).",
];
