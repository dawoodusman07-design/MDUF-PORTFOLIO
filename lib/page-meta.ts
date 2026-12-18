import type { Metadata } from "next";

/*
  Metadata for pages rebuilt from the old static HTML. legacy/pages/<page>.json
  holds the old page's head exactly as it was (title, description, canonical,
  Open Graph, Twitter, JSON-LD), so the move to React changes none of it.
*/
export type LegacyHead = {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  ogType?: "website" | "article";
  ogTitle: string;
  ogDescription: string;
  ogUrl: string;
  twitterTitle: string;
  twitterDescription: string;
  jsonld: object[];
};

export const SITE = "https://dawood-portfolio.dawoodusman07.workers.dev";
export const OG_IMAGE = `${SITE}/images/og-image.png`;
const OG_ALT = "Muhammad Dawood Usman Farooq, Product Designer (UI/UX)";

export function legacyMetadata(h: LegacyHead): Metadata {
  return {
    title: h.title,
    description: h.description,
    robots: { index: true, follow: true, "max-image-preview": "large" },
    alternates: { canonical: h.canonical },
    openGraph: {
      type: h.ogType ?? "website",
      siteName: "Muhammad Dawood Usman Farooq",
      title: h.ogTitle,
      description: h.ogDescription,
      url: h.ogUrl,
      locale: "en_US",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: OG_ALT }],
    },
    twitter: { card: "summary_large_image", title: h.twitterTitle, description: h.twitterDescription, images: [OG_IMAGE] },
  };
}
