/*
  Cards in the Selected work carousel, in order. To add a card (for example a
  concept case study), add one entry: kind "case" with label "Concept · Case study"
  and an image, or kind "product" with a visual. Nothing else needs to change.

  Alfred Holdings products show screenshots of their public live home pages
  (logged out) and the public App Store listing only, never logged-in screens,
  staging, internal tools or analytics. Sources: docs/image-sources.md.
  Neeo Wallet uses its existing case-study screens. Neeo Messenger may only use
  public App Store listing screens that show no real person's name, photo or number.
*/

export type WorkLink = { label: string; href: string; srLabel: string };

/* Base names in /images/work/: <name>-<w>.avif|webp, desktop 400/800 (1440×900 capture), phone 130/260 (390×844). */
export type Shots = {
  site: string;
  desktop: string;
  phone: string;
  phoneKind: "phone" | "listing"; // "listing": an App Store screenshot, shown without a phone frame
  phoneAlt: string;
  caption: string;
};
const shots = (site: string, id: string): Shots => ({
  site,
  desktop: `${id}-desktop`,
  phone: `${id}-mobile`,
  phoneKind: "phone",
  phoneAlt: `Home page of ${site}, live public version, mobile layout`,
  caption: "Public site",
});

export type PhoneImage = { base: string; widths: [number, number]; width: number; height: number; alt: string };

export type WorkCard =
  | {
      id: string;
      kind: "product";
      title: string;
      role: string;
      body: string[];
      shots: Shots;
      links: WorkLink[]; // the first is the card's main link
    }
  | {
      id: string;
      kind: "case";
      label: string;
      title: string;
      body: string;
      scope?: string;
      href: string;
      cta: string;
      phones: [PhoneImage, PhoneImage];
    }
  | {
      id: string;
      kind: "app";
      title: string;
      role: string;
      body: string[];
      scope?: string;
      /* Screens from the app's public store listing, shown in phone frames. Until
         approved screens exist, the card shows a plain decorative chat visual. */
      listing?: { phones: PhoneImage[]; caption: string };
      links: WorkLink[]; // the first is the card's main link
    }
  | {
      /* A self-initiated concept (not client work): one screenshot of its live
         prototype in a browser frame, tags instead of a role, an external link. */
      id: string;
      kind: "concept";
      tags: string[];
      title: string;
      body: string;
      shot: { base: string; widths: [number, number]; width: number; height: number; alt: string; caption: string };
      href: string;
      cta: string;
      /* Optional case study on this site: becomes the card's main link; the prototype link stays beside it. */
      caseHref?: string;
      caseCta?: string;
    }
  | {
      id: string;
      kind: "motion";
      label: string;
      title: string;
      body: string;
      href: string;
      cta: string;
    };

const ROLE = "Product Designer (UI/UX)";
const ext = (name: string) => `${name} (opens in new tab)`;

/* The Selected work intro, shared by the home section and the /work/ page. */
export const WORK_INTRO =
  "Live products from my roles at NeeoPal and the Alfred Holdings group. The Alfred Holdings products are shown as experience through myAlfred L.L.C., not as client projects. Tilo is a self-initiated prototype for a fictional insurer, not client work.";

export const WORK_CARDS: WorkCard[] = [
  {
    id: "insurancemarket",
    kind: "product",
    title: "InsuranceMarket.ae",
    role: ROLE,
    shots: shots("InsuranceMarket.ae", "insurancemarket"),
    body: [
      "I have designed business, car, travel, savings and cyber insurance quote-to-checkout journeys across web and mobile, and I have maintained the shared Figma design system and style guide. I have also worked on conversion for its landing pages: heatmap analysis in Microsoft Clarity, behaviour data in Google Analytics, and page variants in VWO.",
    ],
    links: [{ label: "Visit InsuranceMarket.ae", href: "https://insurancemarket.ae/", srLabel: ext("Visit InsuranceMarket.ae") }],
  },
  {
    id: "myalfred",
    kind: "product",
    title: "myAlfred: website and mobile app",
    role: ROLE,
    shots: {
      site: "myAlfred",
      desktop: "myalfred-desktop",
      phone: "myalfred-app-store-1",
      phoneKind: "listing",
      phoneAlt: "myAlfred app screenshot from its public App Store listing",
      caption: "Public site and App Store listing",
    },
    body: [
      "On the myAlfred website, I have designed the home page, the insurance product pages, and the Rewards and AlfredCoins pages.",
      "On the myAlfred mobile app, I have designed the whole app: a full revamp, splash, sign-up and login, home screens for different types of user, Rewards and AlfredCoins, Credit Market, Events with RSVP and QR check-in, Refer & Earn, and profile.",
    ],
    links: [
      { label: "Visit myAlfred", href: "https://www.myalfred.com/", srLabel: ext("Visit myAlfred") },
      {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.myalfred.app",
        srLabel: "Google Play (myAlfred app, opens in new tab)",
      },
      {
        label: "App Store",
        href: "https://apps.apple.com/ae/app/myalfred-insurance-rewards/id6443714956",
        srLabel: "App Store (myAlfred app, opens in new tab)",
      },
    ],
  },
  {
    id: "holidaymarket",
    kind: "product",
    title: "HolidayMarket.ae",
    role: ROLE,
    shots: shots("HolidayMarket.ae", "holidaymarket"),
    body: [
      "A UAE travel platform. I have designed its home page and the journeys for Trending now, holiday packages, UAE staycations and visa services.",
    ],
    links: [{ label: "Visit HolidayMarket.ae", href: "https://www.holidaymarket.ae/", srLabel: ext("Visit HolidayMarket.ae") }],
  },
  {
    id: "creditmarket",
    kind: "product",
    title: "CreditMarket.ae",
    role: ROLE,
    shots: shots("CreditMarket.ae", "creditmarket"),
    body: [
      "A UAE platform for comparing credit cards and loans. I have designed its home page and the credit card, car loan and personal loan journeys.",
    ],
    links: [{ label: "Visit CreditMarket.ae", href: "https://www.creditmarket.ae/", srLabel: ext("Visit CreditMarket.ae") }],
  },
  {
    id: "neeo-wallet",
    kind: "case",
    label: "UI/UX Designer · NeeoPal · Case study",
    title: "Neeo Wallet multi-currency crypto app",
    body: "Crypto wallet app with multi-chain wallets, adding tokens and an in-app exchange.",
    scope: "Scope: user research, wireframes, visual UI, wallet flows and micro-interactions.",
    href: "/case-study/neeo-wallet/",
    cta: "Read case study",
    phones: [
      { base: "/images/optimized/case-study-neeo-wallet-img-wallets", widths: [320, 640], width: 675, height: 1462, alt: "Neeo Wallet wallets screen with stacked, colour-coded wallet cards" },
      { base: "/images/optimized/case-study-neeo-wallet-img-pair-chart", widths: [320, 640], width: 675, height: 1462, alt: "ETH to NEEO pair with a price chart and order lists" },
    ],
  },
  {
    id: "neeo-messenger",
    kind: "app",
    title: "Neeo Messenger",
    role: "UI/UX Designer · NeeoPal",
    body: ["Chat app with real-time translation, calls and nearby users. Designed from scratch at NeeoPal."],
    scope: "Scope: product design from scratch, chat and call flows, translation UI, stickers and nearby users.",
    // listing: { caption: "Public App Store listing", phones: [...] }  (see docs/image-sources.md)
    links: [
      { label: "App Store", href: "https://apps.apple.com/us/app/neeo-messenger-with-translator/id629518300", srLabel: ext("Neeo Messenger on the App Store") },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.neeo.chatmessenger.ui", srLabel: ext("Neeo Messenger on Google Play") },
    ],
  },
  {
    id: "tilo",
    kind: "concept",
    tags: ["Concept", "Prototype", "EN / AR"],
    title: "Tilo: car insurance quote concept",
    body: "A self-initiated concept for a fictional UAE car insurer. A five-step journey from quote to purchase, with a drawn car that changes as you answer, plan comparison, payment and documents, in English and Arabic.",
    shot: {
      base: "/images/work/tilo-step1",
      widths: [600, 1200],
      width: 1200,
      height: 750,
      alt: "Step 1 of the Tilo prototype, Your car, with a drawn 4x4 in a city scene beside the form",
      caption: "Live prototype · fictional brand",
    },
    href: "https://tilo-car-insurance.dawoodusman07.workers.dev/",
    cta: "Open prototype",
    caseHref: "/case-study/tilo/",
    caseCta: "Read case study",
  },
  {
    id: "motion",
    kind: "motion",
    label: "Motion & video",
    title: "Also: motion design & product videos",
    body: "Feature walkthroughs, 2D explainers and promotional videos.",
    href: "/motion/",
    cta: "View motion work",
  },
];
