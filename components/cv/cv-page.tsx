import { Download } from "lucide-react";
import { PrintButton } from "./print-button";
import "./cv-sheet.css";

/*
  /cv/ (Stage 3.5). The CV sheet, word for word from the old static page, on a
  cream panel in the shared shell. scripts/build-cv-pdf.py prints this same
  <article class="cv-sheet"> from the built page (out/cv/index.html) with
  cv-sheet.css, so the page and the PDF never drift.
*/
export const CV_PDF = "/cv/Muhammad-Dawood-Usman-Farooq-CV.pdf";

export function CvPage() {
  return (
    <section className="hp-panel hp-panel--cream cv-panel" aria-label="Curriculum vitae">
      <div className="hp-wrap">
        <div className="cv-actions">
          <a className="btn btn-primary" href={CV_PDF} download>
            <Download aria-hidden="true" />
            Download CV (PDF)
          </a>
          <PrintButton />
        </div>
        <div>
          <article className="cv-sheet">
            <header>
              <h1 className="cv-name">Muhammad Dawood Usman Farooq</h1>
              <p className="cv-title">Product Designer (UI/UX) | Fintech &amp; Insurance | Design systems, working HTML prototypes &amp; CRO</p>
              <hr className="cv-name-rule" aria-hidden="true" />
            </header>

            <section aria-labelledby="cv-contact">
              <h2 id="cv-contact">Contact</h2>
              <ul className="cv-contact">
                <li>
                  <strong>Location:</strong> Lahore, Pakistan (remote, UAE-based teams)
                </li>
                <li>
                  <strong>Email:</strong> <a href="mailto:dawoodusman07@gmail.com">dawoodusman07@gmail.com</a>
                </li>
                <li>
                  <strong>Phone:</strong> <a href="tel:+923218876265">+92 321 8876265</a>
                </li>
                <li>
                  <strong>Portfolio:</strong> <a href="https://dawood-portfolio.dawoodusman07.workers.dev">https://dawood-portfolio.dawoodusman07.workers.dev</a>
                </li>
                <li>
                  <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/muhammad-dawood-usman-farooq">linkedin.com/in/muhammad-dawood-usman-farooq</a>
                </li>
                <li>
                  <strong>Behance:</strong> <a href="https://www.behance.net/dawoodusman">behance.net/dawoodusman</a>
                </li>
              </ul>
            </section>

            <section aria-labelledby="cv-summary">
              <h2 id="cv-summary">Summary</h2>
              <p>
                UI/UX designer with 7+ years designing web and mobile journeys and design systems for the Alfred Holdings group&apos;s online marketplaces, including InsuranceMarket.ae, CreditMarket.ae and
                the myAlfred mobile app. I design end-to-end journeys, design systems and working HTML prototypes, with attention to accessibility (WCAG 2.2) and conversion. I work remotely with UAE-based
                teams and guide junior designers. AI tools speed up the work; the design decisions are mine.
              </p>
            </section>

            <section aria-labelledby="cv-experience">
              <h2 id="cv-experience">Experience</h2>

              <article className="cv-role">
                <h3>Product Designer (UI/UX)</h3>
                <p className="cv-org">myAlfred / Alfred Holdings group (InsuranceMarket.ae, HolidayMarket.ae, CreditMarket.ae, myAlfred app)</p>
                <p className="cv-when">Remote | From 2024</p>
                <p>
                  UI/UX design for the Alfred Holdings group&apos;s online marketplaces in the UAE (insurance, travel, and loans and credit cards) and the myAlfred mobile app, working remotely with the
                  product, marketing and technology leads.
                </p>
                <ul>
                  <li>InsuranceMarket.ae (online insurance marketplace): designed the business, car, travel, savings and cyber insurance journeys.</li>
                  <li>myAlfred app: designed the whole app, now live on Google Play and the App Store, working alongside junior designers.</li>
                  <li>myAlfred website: designed the home page, the insurance product pages, and the Rewards and AlfredCoins pages.</li>
                  <li>HolidayMarket.ae (travel packages): designed the home page and the Trending now, packages, UAE staycations and visa services journeys.</li>
                  <li>CreditMarket.ae (loans and credit cards): designed the home page and the credit card, car loan and personal loan journeys.</li>
                  <li>Built and maintain a Figma design system and style guide used as a shared reference by product, engineering and marketing.</li>
                  <li>Take new features from idea to developer handoff: user flows, wireframes, high-fidelity mockups and working HTML prototypes built with Claude to test interactions before development.</li>
                  <li>Delivered Lottie animations, micro-interactions and email templates integrated into live product builds and insurance workflows.</li>
                </ul>
              </article>

              <article className="cv-role">
                <h3>UI/UX Designer | Animator</h3>
                <p className="cv-org">Gather Labs</p>
                <p className="cv-when">Lahore | Sep 2022 - Jun 2024</p>
                <ul>
                  <li>Designed the Gather Live app and produced Lottie animations.</li>
                </ul>
              </article>

              <article className="cv-role">
                <h3>Video Animator | Editor</h3>
                <p className="cv-org">Ingenious Concepts</p>
                <p className="cv-when">Lahore | Jun 2022 - Aug 2022</p>
                <ul>
                  <li>Created game logo animations, launch teasers and promotional videos.</li>
                </ul>
              </article>

              <article className="cv-role">
                <h3>Motion Graphic Designer | UX/UI Designer</h3>
                <p className="cv-org">Mahir Company</p>
                <p className="cv-when">Lahore | Feb 2022 - Apr 2022</p>
                <ul>
                  <li>Designed an e-commerce ordering UI and produced product demo videos and animations.</li>
                </ul>
              </article>

              <article className="cv-role">
                <h3>UI/UX Designer | Video Animator</h3>
                <p className="cv-org">NeeoPal</p>
                <p className="cv-when">Lahore | Oct 2019 - Feb 2022</p>
                <ul>
                  <li>Designed Neeo Wallet (crypto wallet), Neeo Messenger and the company website.</li>
                </ul>
              </article>
            </section>

            <section aria-labelledby="cv-skills">
              <h2 id="cv-skills">Skills</h2>
              <p>
                Figma, Framer, design systems, mobile app design, dashboards, email design, accessibility (WCAG 2.2), HTML prototyping, AI-assisted workflows (Claude, ChatGPT, Gemini, Lovable); working
                knowledge of GitHub, Vercel, Cloudflare, Supabase.
              </p>
            </section>

            <section aria-labelledby="cv-certification">
              <h2 id="cv-certification">Certification and training</h2>
              <p>Certified AI Practitioner, VJAL Institute, Sep 2025.</p>
              <p>myAlfred internal product and compliance courses.</p>
            </section>
          </article>
        </div>
      </div>
    </section>
  );
}
