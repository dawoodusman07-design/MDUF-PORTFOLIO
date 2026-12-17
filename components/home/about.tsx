import { MonogramMark } from "@/components/site/monogram-mark";
import { ABOUT_PHOTO as P } from "./about-photo";

const set = (ext: string) => P.widths.map((w) => `${P.base}-${w}.${ext} ${w}w`).join(", ");
const SIZES = "(min-width: 1024px) 360px, 270px";

const FACTS: [string, string][] = [
  ["Based in", "Lahore, Pakistan"],
  ["Works", "Remotely, worldwide"],
  ["Designing since", "2019"],
  ["Focus", "Fintech, insurance and SaaS"],
];

/*
  About (id="about", navy). The brief's text, split into two paragraphs at a
  sentence break, and its four facts. Visual: the portrait (photo set in
  about-photo.ts) with a small MD / UF mark; portrait={false} shows the mark alone.
*/
export function About({ portrait = true }: { portrait?: boolean }) {
  return (
    <section className="hp-panel hp-panel--navy900 on-navy" id="about" aria-labelledby="about-heading">
      <div className="hp-wrap hp-about">
        <div className={`hp-about-visual${portrait ? " hp-about-visual--portrait" : ""}`} data-rv>
          {portrait ? (
            <>
              <picture>
                <source type="image/avif" srcSet={set("avif")} sizes={SIZES} />
                <img
                  src={`${P.base}-${P.widths[0]}.webp`}
                  srcSet={set("webp")}
                  sizes={SIZES}
                  width={P.width}
                  height={P.height}
                  alt={P.alt}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
              <MonogramMark className="hp-about-mark hp-about-mark--small" />
            </>
          ) : (
            <MonogramMark className="hp-about-mark" />
          )}
        </div>

        <div className="hp-about-copy" data-rv>
          <p className="hp-eyebrow">About</p>
          <h2 id="about-heading" className="hp-title">
            I&apos;m <span className="hp-title-accent">Dawood</span>
          </h2>
          <p className="hp-about-text">
            I&apos;m Muhammad Dawood Usman Farooq, a product designer (UI/UX) based in Lahore, Pakistan, working remotely with teams worldwide. I have designed digital products since 2019: a crypto wallet and a translation messenger at NeeoPal, live-streaming and social features at Gather Labs, and from 2024, insurance, travel and lending journeys for the Alfred Holdings group&apos;s online marketplaces.
          </p>
          <p className="hp-about-text">
            I work best on products where a confusing step costs money or trust. I map the journey before drawing a screen, build on design systems, turn designs into working HTML prototypes so decisions get made on something real, and use heatmaps and analytics after launch to see what to improve next. I care about plain language, accessible design and interfaces that load fast on a phone.
          </p>
          <dl className="hp-facts">
            {FACTS.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
