import { ArrowUpRight } from "lucide-react";
import { ContactForm } from "./contact-form";
import { CopyEmail } from "./copy-email";

export const EMAIL = "dawoodusman07@gmail.com";
type ConnectLink = { label: string; value: string; href: string; external: boolean; name?: string };
const LINKS: ConnectLink[] = [
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, external: false },
  { label: "WhatsApp", value: "+92 321 8876265", href: "https://wa.me/923218876265", external: true },
  // Profiles show "View profile"; the link keeps the full URL and a clear name.
  { label: "LinkedIn", value: "View profile", href: "https://www.linkedin.com/in/muhammad-dawood-usman-farooq", external: true, name: "LinkedIn profile" },
  { label: "Behance", value: "View profile", href: "https://www.behance.net/dawoodusman", external: true, name: "Behance profile" },
];

/* Contact (id="contact", navy): today's copy, the Web3Forms form and the direct links. */
export function Contact() {
  return (
    <section className="hp-panel hp-panel--navy on-navy" id="contact" aria-labelledby="contact-heading">
      <div className="hp-wrap hp-contact">
        <div className="hp-contact-main">
          <header className="hp-contact-head" data-rv>
            <p className="hp-eyebrow">Happy to talk product design</p>
            <h2 id="contact-heading" className="hp-title">
              Get in <span className="hp-title-accent">touch</span>
            </h2>
            <p className="hp-intro">
              Hiring for a product design role, or need help with a fintech or insurance product? Email is quickest, and WhatsApp works too.
            </p>
          </header>
          <ContactForm />
        </div>

        <aside className="hp-connect" aria-labelledby="connect-heading" data-rv>
          <h3 id="connect-heading" className="hp-connect-title">
            Connect with Muhammad Dawood
          </h3>
          <ul className="hp-connect-list" role="list">
            {LINKS.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  {...(l.name ? { "aria-label": `${l.name} (opens in a new tab)` } : {})}
                >
                  <span className="hp-connect-label">{l.label}</span>
                  <span className="hp-connect-val">
                    {/* Break an email before the @, never inside a word */}
                    {l.value.includes("@") ? (
                      <>
                        {l.value.split("@")[0]}
                        <wbr />@{l.value.split("@")[1]}
                      </>
                    ) : (
                      l.value
                    )}
                  </span>
                  {l.external && <span className="sr-only"> (opens in a new tab)</span>}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <CopyEmail email={EMAIL} />
        </aside>
      </div>
    </section>
  );
}
