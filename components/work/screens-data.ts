/*
  "More screens" galleries on /work/, keyed by the product card's id in
  components/home/work-data.ts. Public live pages only (logged out); sources and
  what is hidden in each capture: docs/image-sources.md. The home screens already
  shown in a product's card are not repeated here.

  Files: /images/work/<base>-<w>.avif|webp, desktop 400/800 and 1600 for the dialog (1440×900 capture at 2x),
  mobile 130/260/520 (390×844 capture).
*/
export type Screen = { base: string; kind: "desktop" | "mobile"; caption: string; alt: string };
export type ScreenSet = { product: string; screens: Screen[] };

const screen = (product: string, page: string, id: string, kind: Screen["kind"]): Screen => ({
  base: `/images/work/${id}-${kind}`,
  kind,
  caption: `${product}\u00a0– ${page}`,
  alt: `${page} page of ${product}, live public version${kind === "mobile" ? ", mobile layout" : ""}`,
});

/* `only`: one layout, when the other must not be shown (docs/image-sources.md says why). */
type Page = [page: string, slug: string, only?: Screen["kind"]];

const set = (product: string, id: string, pages: Page[]): ScreenSet => ({
  product,
  screens: pages.flatMap(([page, slug, only]) =>
    (only ? [only] : (["desktop", "mobile"] as const)).map((kind) => screen(product, page, `${id}-${slug}`, kind)),
  ),
});

const myAlfred = set("myAlfred", "myalfred", [["Rewards and AlfredCoins", "rewards"]]);

export const MORE_SCREENS: Record<string, ScreenSet> = {
  insurancemarket: set("InsuranceMarket.ae", "insurancemarket", [
    ["Car insurance", "car"],
    ["Travel insurance", "travel"],
    ["Business insurance", "business-section"],
    ["Business cover picker", "business-picker"],
    ["Group health insurance", "group-health"],
    ["Savings", "savings"],
    ["Cyber insurance", "cyber"],
  ]),
  // The card shows the App Store screenshot, so the mobile home page is new here.
  myalfred: { ...myAlfred, screens: [screen("myAlfred", "Home", "myalfred", "mobile"), ...myAlfred.screens] },
  holidaymarket: set("HolidayMarket.ae", "holidaymarket", [
    ["Holiday packages", "packages"],
    ["UAE staycations", "staycations"],
    ["Visas", "visas"],
  ]),
  creditmarket: set("CreditMarket.ae", "creditmarket", [
    ["Credit cards", "credit-cards", "mobile"],
    ["Car loan", "car-loan"],
    ["Personal loan", "personal-loan"],
  ]),
};

export const SCREENS_NOTE =
  "Public pages of live products I worked on for the Alfred Holdings group. All rights belong to their owners.";
