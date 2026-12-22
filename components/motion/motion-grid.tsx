import { ArrowUpRight, Play } from "lucide-react";
import { SHOWN } from "./motion-data";

/*
  Every shown project as a plain card: art, label, title, line and the YouTube
  link (the whole card is clickable through the link). Server-rendered, so it is
  all there without JavaScript. Placeholder art until approved stills exist;
  a still would load lazily as AVIF/WebP in its place.
*/
export function MotionGrid() {
  return (
    <section className="hp-panel hp-panel--navy900 pg-section on-navy mv-section" aria-label="Videos">
      <ul className="hp-wrap mv-grid" role="list">
        {SHOWN.map((m, i) => (
          <li key={m.id} data-rv style={{ "--i": i % 3 } as React.CSSProperties}>
            <article className="hp-card mv-card">
              <div className="hp-card-art">
                {m.still ? (
                  <picture>
                    <source type="image/avif" srcSet={`${m.still.base}-640.avif`} />
                    <img src={`${m.still.base}-640.webp`} width={640} height={800} loading="lazy" decoding="async" alt={m.still.alt} />
                  </picture>
                ) : (
                  <span className="mg-art mv-art" aria-hidden="true">
                    <span className="mg-play">
                      <Play />
                    </span>
                  </span>
                )}
              </div>
              <div className="hp-card-body">
                <p className="hp-card-label">{m.label}</p>
                <h2 className="t-medium hp-card-title">{m.title}</h2>
                <p className="hp-card-text">{m.body}</p>
              </div>
              <p className="hp-card-links">
                <a className="hp-card-main hp-link" href={m.href} target="_blank" rel="noopener noreferrer">
                  Watch on YouTube
                  <ArrowUpRight aria-hidden="true" />
                  <span className="sr-only">: {m.title} (opens in a new tab)</span>
                </a>
              </p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
