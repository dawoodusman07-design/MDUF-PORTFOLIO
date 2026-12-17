/*
  Cards in the Selected work carousel, in order. To add a card (for example a
  concept case study), add one entry: kind "case" with label "Concept · Case study"
  and an image, or kind "product" with a visual. Nothing else needs to change.

  Alfred Holdings products show no screenshots or logos: only their name, my role,
  the approved copy and an abstract visual. Only Neeo Wallet uses real screens.
*/

export type WorkLink = { label: string; href: string; srLabel: string };

export type ProductVisual = "insurance" | "alfred" | "holiday" | "credit";

export type WorkCard =
  | {
      id: string;
      kind: "product";
      title: string;
      role: string;
      body: string[];
      visual: ProductVisual;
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
      image: { avif: string; webp: string; src: string; width: number; height: number; alt: string };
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

export const WORK_CARDS: WorkCard[] = [
  {
    id: "insurancemarket",
    kind: "product",
    title: "InsuranceMarket.ae",
    role: ROLE,
    visual: "insurance",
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
    visual: "alfred",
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
    visual: "holiday",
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
    visual: "credit",
    body: [
      "A UAE platform for comparing credit cards and loans. I have designed its home page and the credit card, car loan and personal loan journeys.",
    ],
    links: [{ label: "Visit CreditMarket.ae", href: "https://www.creditmarket.ae/", srLabel: ext("Visit CreditMarket.ae") }],
  },
  {
    id: "neeo-wallet",
    kind: "case",
    label: "Neeo Messenger & Crypto Ecosystem (NeeoPal) · Case study",
    title: "Neeo Wallet Multi-Currency Crypto App",
    body: "End-to-end UX/UI for multi-chain wallet, token transfers, and decentralized exchange",
    scope: "Scope: User Research, Wireframing, Visual UI, Wallet Flow Architecture, Micro-interactions",
    href: "/case-study/neeo-wallet/",
    cta: "Read case study",
    image: {
      avif: "/images/optimized/images-neeo-wallet-cover-320.avif 320w, /images/optimized/images-neeo-wallet-cover-640.avif 640w, /images/optimized/images-neeo-wallet-cover-960.avif 960w",
      webp: "/images/optimized/images-neeo-wallet-cover-320.webp 320w, /images/optimized/images-neeo-wallet-cover-640.webp 640w, /images/optimized/images-neeo-wallet-cover-960.webp 960w",
      src: "/images/neeo-wallet-cover.webp",
      width: 960,
      height: 480,
      alt: "Neeo Wallet portfolio and asset balance screen in a phone frame",
    },
  },
  {
    id: "motion",
    kind: "motion",
    label: "Motion & video",
    title: "Also: motion design & product videos",
    body: "Commercial animations, 3D product cycles, and documentary video projects.",
    href: "/motion/",
    cta: "View motion work",
  },
];
