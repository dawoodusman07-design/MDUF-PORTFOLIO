import { ArrowRight } from "lucide-react";
import { WORK_CARDS } from "@/components/home/work-data";

/*
  "Next case study" card, shown between a case study and the "Get in touch" band.
  Title, summary (first sentence of the card text) and link label come from the
  Selected work cards, so the copy has one source.
*/
const CASES = WORK_CARDS.flatMap((c) => {
  if (c.kind === "case") return [{ id: c.id, title: c.title, body: c.body, href: c.href, cta: c.cta }];
  if (c.kind === "concept" && c.caseHref && c.caseCta) return [{ id: c.id, title: c.title, body: c.body, href: c.caseHref, cta: c.caseCta }];
  return [];
});

export function NextCase({ id }: { id: "tilo" | "neeo-wallet" }) {
  const c = CASES.find((x) => x.id === id);
  if (!c) throw new Error(`No case study card for "${id}"`);
  return (
    <section className="hp-panel hp-panel--navy900 pg-next on-navy" aria-labelledby="next-case">
      <div className="hp-wrap">
        <article className="hp-card pg-next-card" data-rv>
          <div>
            <p className="hp-eyebrow">Next case study</p>
            <h2 id="next-case" className="t-medium hp-card-title">
              {c.title}
            </h2>
            <p className="hp-card-text">{c.body.split(/(?<=\.)\s/)[0]}</p>
          </div>
          <a className="hp-card-main hp-link" href={c.href}>
            {c.cta}
            <span className="sr-only">: {c.title}</span>
            <ArrowRight aria-hidden="true" />
          </a>
        </article>
      </div>
    </section>
  );
}
