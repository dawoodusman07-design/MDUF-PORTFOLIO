import type { Metadata } from "next";
import head from "@/legacy/pages/work.json";
import { legacyMetadata, type LegacyHead } from "@/lib/page-meta";
import { SiteShell } from "@/components/site/site-shell";
import { JsonLd } from "@/components/site/json-ld";
import { PageHero, CtaBand } from "@/components/site/page-parts";
import { WorkCardView } from "@/components/home/work";
import { WORK_CARDS, WORK_INTRO, type WorkCard } from "@/components/home/work-data";
import { MoreScreens } from "@/components/work/more-screens";
import { MORE_SCREENS, SCREENS_NOTE } from "@/components/work/screens-data";
import { HomeReveal } from "@/components/home/reveal";
import "../site-base.css";
import "@/components/home/home.css";

/*
  /work/ (Stage 3.3). The same cards and wording as the home Selected work
  section (brief: "apply the same product cards and wording as home section 4"),
  shown as a grid instead of a carousel, with a "More screens" gallery under each
  Alfred Holdings product (components/work/). Head and JSON-LD: legacy/pages/work.json.
*/
export const metadata: Metadata = legacyMetadata(head as LegacyHead);

/* The Alfred Holdings products come first in WORK_CARDS; the rights line closes that group. */
const ALFRED = WORK_CARDS.filter((c) => MORE_SCREENS[c.id]);
const OTHERS = WORK_CARDS.filter((c) => !MORE_SCREENS[c.id]);

function CardGrid({ cards, from }: { cards: WorkCard[]; from: number }) {
  return (
    <ul className="hp-wrap pg-work-grid" role="list">
      {cards.map((c, i) => (
        <li key={c.id} className={MORE_SCREENS[c.id] && "has-screens"} data-rv style={{ "--i": i % 2 } as React.CSSProperties}>
          <WorkCardView c={c} index={from + i} level={2} />
          {MORE_SCREENS[c.id] && <MoreScreens id={c.id} set={MORE_SCREENS[c.id]} />}
        </li>
      ))}
    </ul>
  );
}

export default function WorkPage() {
  return (
    <>
      <JsonLd data={(head as LegacyHead).jsonld} />
      <SiteShell current="/work/">
        <div className="hp-stage pg-stage">
          <PageHero eyebrow="Work" lead="Selected" accent="work" intro={WORK_INTRO} />
          <section className="hp-panel hp-panel--navy900 pg-section on-navy" aria-label="Products and case studies">
            <CardGrid cards={ALFRED} from={0} />
            <p className="hp-wrap ms-note">{SCREENS_NOTE}</p>
            <CardGrid cards={OTHERS} from={ALFRED.length} />
          </section>
          <CtaBand />
        </div>
      </SiteShell>
      <HomeReveal />
    </>
  );
}
