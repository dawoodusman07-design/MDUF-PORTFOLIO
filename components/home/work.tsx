import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionHead } from "./section-head";
import { WorkCarousel } from "./work-carousel";
import {
  WORK_CARDS,
  WORK_INTRO,
  type PhoneImage,
  type Shots,
  type WorkCard,
} from "./work-data";

const W = "/images/work/";
const srcset = (base: string, a: number, b: number, ext: string) =>
  `${base}-${a}.${ext} 1x, ${base}-${b}.${ext} 2x`;
/* Below 640 the phone is shown alone at about 60% of the card, so it gets a larger file. */
const phoneSet = (base: string, ext: string) =>
  `${base}-130.${ext} 130w, ${base}-260.${ext} 260w, ${base}-520.${ext} 520w`;
const PHONE_SIZES = "(max-width: 639px) 60vw, 130px";
/* On the home page the phone is smaller below 640, so each card fits one screen (home.css, "Home carousel"). */
const PHONE_SIZES_HOME = "130px";

/*
  Screenshot mockup drawn in CSS: a plain browser frame with the desktop home page,
  overlapped by a plain phone frame with the mobile page (or, for myAlfred, its
  App Store screenshot without a frame). Images are shown whole, never cropped.
  Only the first card loads eagerly; width and height are set, so nothing shifts.
*/
function Mockup({ s, eager, home }: { s: Shots; eager: boolean; home: boolean }) {
  const phoneSizes = home ? PHONE_SIZES_HOME : PHONE_SIZES;
  const loading = eager ? "eager" : "lazy";
  return (
    <figure className="hp-mock">
      <div className="hp-mock-stage">
        <div className="hp-mock-browser">
          <span className="hp-mock-bar" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <picture>
            <source
              type="image/avif"
              srcSet={srcset(W + s.desktop, 400, 800, "avif")}
            />
            <img
              src={`${W}${s.desktop}-400.webp`}
              srcSet={srcset(W + s.desktop, 400, 800, "webp")}
              width={400}
              height={250}
              alt={`Home page of ${s.site}, live public version`}
              loading={loading}
              decoding="async"
              {...(eager ? { fetchPriority: "low" as const } : {})}
            />
          </picture>
        </div>
        <div
          className={
            s.phoneKind === "phone" ? "hp-mock-phone" : "hp-mock-listing"
          }
        >
          <picture>
            <source
              type="image/avif"
              srcSet={phoneSet(W + s.phone, "avif")}
              sizes={phoneSizes}
            />
            <img
              src={`${W}${s.phone}-130.webp`}
              srcSet={phoneSet(W + s.phone, "webp")}
              sizes={phoneSizes}
              width={130}
              height={s.phoneKind === "phone" ? 281 : 282}
              alt={s.phoneAlt}
              loading={loading}
              decoding="async"
            />
          </picture>
        </div>
      </div>
      <figcaption className="hp-mock-cap">{s.caption}</figcaption>
    </figure>
  );
}

/* Two screens in plain phone frames (Neeo Wallet; Neeo Messenger once its listing screens are approved). */
function Phones({
  phones,
  bare = false,
}: {
  phones: [PhoneImage, PhoneImage];
  bare?: boolean;
}) {
  const stage = (
    <div className="hp-mock-stage">
      {phones.map((p, i) => (
        <div
          key={p.base}
          className={`hp-mock-phone hp-mock-phone--${i ? "b" : "a"}`}
        >
          <picture>
            <source
              type="image/avif"
              srcSet={`${p.base}-${p.widths[0]}.avif 1x, ${p.base}-${p.widths[1]}.avif 2x`}
            />
            <img
              src={`${p.base}-${p.widths[0]}.webp`}
              srcSet={`${p.base}-${p.widths[0]}.webp 1x, ${p.base}-${p.widths[1]}.webp 2x`}
              width={p.width}
              height={p.height}
              alt={p.alt}
              loading="lazy"
              decoding="async"
            />
          </picture>
        </div>
      ))}
    </div>
  );
  return bare ? stage : <div className="hp-mock hp-mock--phones">{stage}</div>;
}

/* Neeo Messenger until approved listing screens exist: three plain chat bubbles, decorative only. */
function ChatArt() {
  // Decorative: shows translation in a chat. Hidden from screen readers (the
  // card text says the same); the bubbles carry real text, at least 12px.
  return (
    <div className="hp-chat-art" aria-hidden="true">
      <div className="hp-chat-msg">
        <span className="hp-chat-bubble hp-chat-bubble--in" lang="ar" dir="rtl">
          مرحبا، كيف حالك؟
        </span>
        <span className="hp-chat-cap">Translated: Hello, how are you?</span>
      </div>
      <span className="hp-chat-bubble hp-chat-bubble--out">I&apos;m good, thanks!</span>
    </div>
  );
}

function MotionArt() {
  return (
    <div className="hp-motion-art" aria-hidden="true">
      <span className="hp-motion-frame" />
      <span className="hp-motion-frame" />
      <span className="hp-motion-frame" />
      <span className="hp-motion-play">
        <svg viewBox="0 0 16 16" focusable="false">
          <path fill="currentColor" d="M5 3v10l8-5z" />
        </svg>
      </span>
    </div>
  );
}

/*
  One work card. Used by the home carousel (titles are h3 under the section's h2)
  and the /work/ page grid (h2 under the page's h1): pass `level`.
*/
export function WorkCardView({ c, index, level = 3 }: { c: WorkCard; index: number; level?: 2 | 3 }) {
  const H = level === 2 ? "h2" : "h3";
  if (c.kind === "product") {
    const [main, ...rest] = c.links;
    return (
      <article className="hp-card hp-card--product" data-card={c.id} data-cursor="Visit">
        <div className="hp-card-art hp-card-art--shots">
          <Mockup s={c.shots} eager={index === 0} home={level === 3} />
        </div>
        <div className="hp-card-body">
          <p className="hp-card-label">{c.role}</p>
          <H className="t-medium hp-card-title">{c.title}</H>
          {c.body.map((p, i) => (
            <p key={i} className="hp-card-text">
              {p}
            </p>
          ))}
        </div>
        <p className="hp-card-links">
          <a
            className="hp-card-main hp-link"
            href={main.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={main.srLabel}
          >
            {main.label}
            <ArrowUpRight aria-hidden="true" />
          </a>
          {rest.map((l) => (
            <a
              key={l.href}
              className="hp-link hp-link--quiet"
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={l.srLabel}
            >
              {l.label}
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </p>
      </article>
    );
  }
  if (c.kind === "app") {
    const [main, ...rest] = c.links;
    return (
      <article className="hp-card hp-card--product" data-card={c.id} data-cursor="Visit" data-pair="neeo">
        {c.listing ? (
          <div className="hp-card-art hp-card-art--shots">
            <figure className="hp-mock hp-mock--phones">
              <Phones
                phones={c.listing.phones as [PhoneImage, PhoneImage]}
                bare
              />
              <figcaption className="hp-mock-cap">
                {c.listing.caption}
              </figcaption>
            </figure>
          </div>
        ) : (
          <div className="hp-card-art hp-card-art--chat">
            <ChatArt />
          </div>
        )}
        <div className="hp-card-body">
          <p className="hp-card-label">{c.role}</p>
          <H className="t-medium hp-card-title">{c.title}</H>
          {c.body.map((p, i) => (
            <p key={i} className="hp-card-text">
              {p}
            </p>
          ))}
          {c.scope && <p className="hp-card-scope">{c.scope}</p>}
        </div>
        <p className="hp-card-links">
          <a
            className="hp-card-main hp-card-main--peer hp-link"
            href={main.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={main.srLabel}
          >
            {main.label}
            <ArrowUpRight aria-hidden="true" />
          </a>
          {rest.map((l) => (
            <a
              key={l.href}
              className="hp-link hp-link--quiet"
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={l.srLabel}
            >
              {l.label}
              <ArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </p>
      </article>
    );
  }
  if (c.kind === "case") {
    return (
      <article className="hp-card hp-card--case" data-card={c.id} data-cursor="View case" data-pair="neeo">
        <div className="hp-card-art hp-card-art--shots">
          <Phones phones={c.phones} />
        </div>
        <div className="hp-card-body">
          <p className="hp-card-label">{c.label}</p>
          <H className="t-medium hp-card-title">{c.title}</H>
          <p className="hp-card-text">{c.body}</p>
          {c.scope && <p className="hp-card-scope">{c.scope}</p>}
        </div>
        <p className="hp-card-links">
          <a className="hp-card-main btn btn-primary" href={c.href}>
            <span>{c.cta}</span>
            <span className="sr-only">: {c.title}</span>
            <ArrowRight aria-hidden="true" />
          </a>
        </p>
      </article>
    );
  }
  if (c.kind === "concept") {
    const { shot } = c;
    return (
      <article className="hp-card hp-card--concept" data-card={c.id} data-cursor={c.caseHref ? "View case" : "Open"}>
        <div className="hp-card-art hp-card-art--shots">
          <figure className="hp-mock hp-mock--browser">
            <div className="hp-mock-stage">
              <div className="hp-mock-browser">
                <span className="hp-mock-bar" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <img
                  src={`${shot.base}-${shot.widths[0]}.webp`}
                  srcSet={`${shot.base}-${shot.widths[0]}.webp ${shot.widths[0]}w, ${shot.base}-${shot.widths[1]}.webp ${shot.widths[1]}w`}
                  sizes="(min-width: 768px) 440px, 88vw"
                  width={shot.width}
                  height={shot.height}
                  alt={shot.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <figcaption className="hp-mock-cap">{shot.caption}</figcaption>
          </figure>
        </div>
        <div className="hp-card-body">
          <ul className="hp-card-tags" aria-label="Tags">
            {c.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <H className="t-medium hp-card-title">{c.title}</H>
          <p className="hp-card-text">{c.body}</p>
        </div>
        <p className="hp-card-links">
          {c.caseHref && (
            <a className="hp-card-main hp-link" href={c.caseHref}>
              {c.caseCta}
              <span className="sr-only">: {c.title}</span>
              <ArrowRight aria-hidden="true" />
            </a>
          )}
          <a
            className={c.caseHref ? "hp-link hp-link--quiet" : "hp-card-main hp-link"}
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {c.cta}
            <span className="sr-only"> (opens in a new tab)</span>
            <ArrowUpRight aria-hidden="true" />
          </a>
        </p>
      </article>
    );
  }
  return (
    <article className="hp-card hp-card--motion" data-card={c.id} data-cursor="View">
      <div className="hp-card-art">
        <MotionArt />
      </div>
      <div className="hp-card-body">
        <p className="hp-card-label">{c.label}</p>
        <H className="t-medium hp-card-title">{c.title}</H>
        <p className="hp-card-text">{c.body}</p>
      </div>
      <p className="hp-card-links">
        <a className="hp-card-main hp-link" href={c.href}>
          {c.cta}
          <ArrowRight aria-hidden="true" />
        </a>
      </p>
    </article>
  );
}

export function Work() {
  return (
    <section
      className="hp-panel hp-panel--navy900 hp-panel--work on-navy"
      id="work"
      aria-labelledby="work-heading"
    >
      <div className="hp-wrap">
        <SectionHead
          id="work-heading"
          eyebrow="Work"
          lead="Selected"
          accent="work"
          intro={WORK_INTRO}
        />
      </div>
      <WorkCarousel
        label="Selected work"
        titles={WORK_CARDS.map((c) => c.title)}
      >
        {WORK_CARDS.map((c, i) => (
          <WorkCardView key={c.id} c={c} index={i} />
        ))}
      </WorkCarousel>
    </section>
  );
}
