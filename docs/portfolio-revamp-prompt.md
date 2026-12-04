I want to completely redesign my portfolio website into a premium, modern, visually immersive web experience, and move its hosting from Netlify to Cloudflare. This is not a reskin: the goal is a significantly more sophisticated experience, with the same brand and the content listed below.

## Where things are
- Live site today: https://mdawoodportfolio.netlify.app (Netlify). It stays live, untouched, until I switch over myself.
- New repository: https://github.com/dawoodusman07-design/Dawood_Portfolio. This is where all new work goes. It already has CLAUDE.md, this brief (docs/portfolio-revamp-prompt.md) and my approved hero direction (docs/hero-direction.html).
- Old source on my computer: D:\MDUF Portfolio\deploy-6afc36c3cc7993b9c96e36b5. It's a git repo (also on GitHub as dawoodanimation-creator/Dawood-MDUF) with three branches:
  - main: a copy of the live Netlify deploy, the true "before" state;
  - portfolio-revamp: an earlier run of this redesign, with a Phase 0 proposal, a /cv/ page and a full home page built on an older hero ("Concept D");
  - portfolio-revamp-old: an even earlier attempt. Ignore it.
- New hosting: Cloudflare Workers with static assets (Cloudflare's recommended platform for new static sites; don't use Pages).

What we already know about the old site: the live site is a single-page app, so every URL, including the service pages, returns the same home page shell. There are no real Privacy, Terms or 404 pages. There are /faq/ and /motion/ pages. The old `_redirects` ends with a catch-all `/* /index.html 200`. The new site replaces the single-page app with real static HTML pages, one per URL.

## Before anything else (setup, no design work)
1. Work on my computer, in the folder "D:\Dawood 04dec2026 portfolio". If it is empty, clone the new repository into it; if it already holds this repository, pull the latest main. If it holds anything else, stop and tell me. Then read CLAUDE.md.
2. Import the old site without its git history. Read the old repo's branches with git (for example `git -C "<old folder>" archive <branch>`), never by checking them out in the old folder, and don't change the old folder in any way:
   - On main, copy the files of the old repo's main branch into a `public/` folder and commit them as "Import live Netlify site as baseline", and push main. That is the only time you push to main. Everything that gets served lives in `public/`; docs/, CLAUDE.md and config files stay outside it so they are never published.
   - Create the branch portfolio-revamp from main. Copy the files of the old repo's portfolio-revamp branch into `public/`, and its docs/redesign-proposal.md into docs/, and commit them as "Import earlier revamp work".
   - Don't change the old repo or the old folder in any way.
3. Set up Cloudflare on the portfolio-revamp branch:
   - Add a wrangler.jsonc for a static-assets-only Worker named "dawood-portfolio": assets directory "./public", not_found_handling "404-page", preview_urls on. No Worker script unless the contact form needs one (see Contact below). Set compatibility_date to today's date.
   - Remove Netlify-only files and attributes (netlify.toml, data-netlify, netlify-honeypot and similar), and list each one you removed.
   - Rewrite `_redirects` in Cloudflare's format. Never use a `/* /index.html 200` catch-all; missing pages must return the 404 page.
   - Add a `.gitignore` for node_modules, .wrangler and .dev.vars.
   - Check that the site runs locally with `npx wrangler dev`, and tell me the local URL.
4. The mobile Lighthouse baseline of the live Netlify home page is already done: it's in docs/lighthouse-baseline.md. Don't run it again; use those scores for every comparison.
5. Tell me what you did, and stop. Wait for my "go ahead" before Phase 0.

## Cloudflare rules
- main is the production branch. Never push to it, merge into it or run `wrangler deploy` after step 2 above. I'll connect the repo to Cloudflare and deploy production myself.
- For previews, push the portfolio-revamp branch (once I've connected the repo to Workers Builds with non-production branch builds on, each push gets a preview URL), or run `npx wrangler versions upload`, which uploads a version with a preview URL without deploying it. If neither works yet, run `npx wrangler dev` and give me the local URL.
- Never put secrets, API keys or tokens in the repository. Use `wrangler secret put` or .dev.vars (which is git-ignored), and tell me which secrets I need to add.
- The final address isn't decided yet: it will be dawood-portfolio.<my-subdomain>.workers.dev or a custom domain. Keep the site's own URL in one place (canonical tags, Open Graph URLs, sitemap, robots.txt and JSON-LD all use it), set to https://mdawoodportfolio.netlify.app for now, and ask me for the final address before stage 3 ends.

## Who the site is for
The site is no longer selling services. It exists to help me land a full-time or remote product design role, and consulting work as a product designer. Its readers are recruiters, hiring managers, design leads and founders. They will skim it quickly, often on a phone, from a link I sent them or from LinkedIn. They should leave with one impression: this person designs complex financial products with real craft, takes a design all the way to a working prototype, and keeps improving it after launch with real data.

## What's being removed
I no longer offer website development, media production or growth marketing. Remove them completely:
- Don't create pages for /services/web-development/, /services/media-production/ or /services/growth-marketing/. On the live site they are only routes of the single-page app, so remove them from its routing, content and data.
- Add permanent (301) redirects in `public/_redirects`: /services/web-development/ and /services/growth-marketing/ to /services/product-design/, and /services/media-production/ to /motion/.
- Remove those three pages from the sitemap, the navigation, the footer, every internal link, and any JSON-LD that describes them as services.
- The video and motion work stays on the existing /motion/ page. Keep its videos and copy, but remove any wording that offers video production as a service.
- Keep /services/product-design/. It becomes the page that describes my consulting work (see "Product design page" below).

## How we'll work: one proposal, then three build stages, with my approval between each
- Phase 0: analysis and creative direction. No code changes.
- Stage 1: the hero.
- Stage 2: the full home page.
- Stage 3: the rest of the website, including the removals and redirects above, then the final checks.
At the end of each phase or stage, stop, show me the result, and wait. Don't start the next one until I reply "go ahead". If I ask for changes, make them, show me again, and keep waiting. Never deploy to production; I'll do that myself after stage 3 (see "Cloudflare rules").

## Phase 0: analysis and creative direction (no code changes)

### The approved hero direction
I have already approved a visual direction for the hero: docs/hero-direction.html. It replaces the earlier "Concept D" hero. Its concept is "Ledger: navy depth, signal orange, stacked plates". Build on it rather than inventing a new direction: the layered plates behind the portrait, the faint grid, the navy-to-orange glow, the pill styles, the button styles, the type scale and the colour tokens.
Treat these parts of that file as placeholders, not as approved content:
- The "Example card" in its style tile ("Car insurance quote journey…") is invented. Never put it, or any case study about an Alfred Holdings product, on the site. Use only its visual style.
- The nav anchor #capabilities (the site keeps #services), the CV link "cv.pdf" (follow the Download CV rule below), the "DAWOOD." wordmark (keep my existing logo and DUF monogram), and the portrait placeholder (use my real portrait).
- The pill list: keep my portrait's existing skill pills and add the three new ones listed under the hero, in this file's pill styles.
- Its fonts (Urbanist and Inter) and hex values: compare them with the live site's fonts and CSS variables. If they match, use the existing variables. If they differ, list the differences in the proposal and wait for my decision; don't switch fonts on your own.
Also check it at 390 px: the pills sit partly outside the portrait and may get clipped on narrow screens. Fix that in the build.

Don't modify any site code in this phase. The only file you may change is docs/redesign-proposal.md, on the portfolio-revamp branch. It already exists from the earlier run: update it rather than starting from nothing. Then summarise the proposal in your reply.

Do this:
1. Inspect the codebase: framework or build setup, folder structure, components and templates, the styling system and CSS variables, existing scripts and animations, fonts and images. Then audit the earlier revamp work you imported (the proposal and the built home page) against this brief: list what can be kept, what breaks a rule here (for example service content, old wording or the old hero), and what is missing. My plan is to build on it rather than start again; tell me if you think starting again from main would be better, and why.
2. Review the existing home page section by section, and /process/, /services/product-design/, /work/ and the case study. For each, note what works, what's weak, and what content must be kept (see "Content requirements" below; that content is approved).
3. Analyse the three references in detail. If you can open them in a browser, scroll through them and watch how they move:
   - https://prypco.com/ (Dubai fintech: video-led hero, product ecosystem cards, count-up figures, a word-by-word founder quote, testimonials)
   - https://cred.club/ (premium credit fintech: dark, statement-led sections, product reveals that unfold as you scroll)
   - https://miguelrecio.es/ (designer portfolio: split-text headings, text shuffle on links, arrow micro-interactions, a cursor label over cards, marquees, a "Pause all motion" control)
4. For each reference, identify its visual patterns, layouts, typography scale, animation styles, section transitions, use of depth, lighting and shadow, 3D elements and interaction patterns. Say which ideas are worth borrowing as principles, which aren't, and why.
5. Identify where my current page can improve, using the references as creative inspiration only.
6. Extend the approved hero direction (above) into one visual language for the whole site, using the references only for ideas about sections, transitions and motion.
7. Identify where 3D visuals, GSAP animation, scroll-triggered interactions, layered compositions and interactive elements would add real value, and where they would only add noise.

The proposal (docs/redesign-proposal.md) must contain:
- Creative direction: a short concept name and a one-paragraph idea; mood; how the navy-and-orange palette, my existing fonts and the DUF monogram are used; the language of light, depth, shadow and layering; and five to seven motion principles.
- Hero: how you will build the approved hero direction, what you would refine and why, and whether it needs any library beyond CSS and a little JavaScript. Don't propose alternative hero concepts.
- A section-by-section plan for every home section listed below and the footer, and for /process/, /services/product-design/, /work/ and the case study. For each: the layout, what's in the foreground and what's layered behind, the motion and its trigger, any 3D element, how it adapts on a phone, and any content change, with its justification.
- Section transitions: how each section hands over to the next (for example colour or light shifts, pinned scenes, masks, depth changes).
- Animation strategy: every animated element, its trigger (load, scroll, hover, focus), its duration and easing, and what it does with reduced motion on.
- Recommended technologies, each with its weight, why it's needed, and a lighter alternative.
- Performance and accessibility plan: how the hero stays fast to load, how motion meets WCAG 2.2, and the Lighthouse targets.
- Implementation priorities mapped to stages 1, 2 and 3, with risks, including how you will turn the single-page app into one static HTML file per URL.
- Every content change you propose, before and after, with the reason. If there are none, say so.

## Creative expectations
- Premium, contemporary and visually distinctive, at the standard of the references, but recognisably mine.
- Strong visual storytelling: the page reads as one narrative, from who I am, to what I've designed, to how I work, to how to reach me.
- Sophisticated depth, lighting, shadows and layered compositions.
- An impressive hero with one memorable visual element.
- Creative transitions between sections.
- Purposeful motion: every animation explains, guides or rewards. Nothing moves just to move.
- One consistent visual language across the whole site.

## Constraints
- Don't copy any reference site: no code, text, images, layouts, illustrations or brand elements. Borrow principles, not parts.
- Avoid generic AI-generated design patterns, for example: purple-to-blue gradients, glassmorphism cards everywhere, floating abstract blobs, a centred hero with two buttons over three icon feature cards, emoji icons, stock 3D characters, and "sparkle" icons for AI.
- Don't replace my brand assets (logo and DUF monogram, palette, fonts, portrait, existing images) or rewrite approved content without a stated reason that I approve in Phase 0.
- Don't modify code before I approve the Phase 0 proposal.

## Ground rules for the build (stages 1 to 3)
- This prompt is the only source for copy about my work. Don't pull anything from other files, chat exports or documents in the project, even if you find them.
- Copy is professional English, first person, plain and confident. Keep sentences short. Use em dashes rarely. Never use "passionate". Where this prompt gives copy, use it exactly.
- The site may name the tools I use (Claude, Claude Code, Gemini, ChatGPT, Microsoft Clarity, VWO, Google Analytics). Always pair AI with the fact that the design decisions are mine. Never promise a speed, saving, conversion lift or any other result as a number.
- Don't invent anything: no numbers, clients, testimonials, awards or results that aren't on the site today or in this prompt. That rules out count-up statistics unless the number is already on the site.
- myAlfred wording must not mark a start or an end beyond "From 2024". Don't use "present", "currently", "until", "former", "previously", "I work on", "contract" or "2026" near any myAlfred brand.
- For the Alfred Holdings products (InsuranceMarket.ae, InvestmentMarket.ae, myAlfred, HolidayMarket.ae, CreditMarket.ae), describe only what anyone can see on their live public sites and released apps. Never describe unreleased products or features. Don't add screenshots of them, heatmaps or analytics data from them, colleagues' names, internal project names, or staging, preview or internal links.
- Keep the navy-and-orange palette, the existing CSS variables and the existing fonts. Dark navy and light cream sections can alternate, as they do now.
- Build a static site: one HTML file per URL in public/, with all content in the HTML before JavaScript runs. A build step is fine if it outputs plain files into public/; say in Phase 0 if you want one.
- Apart from the three removed service pages, keep every existing page, URL, form, link, meta tag, canonical tag, sitemap entry and piece of JSON-LD working. That covers the home page, /services/product-design/, /process/, /work/, the Neeo Wallet case study, /cv/, /faq/, /motion/, /brand-guidelines.html, the contact form and the WhatsApp links. Each must load as its own HTML page at the same URL as today. Keep the Person JSON-LD jobTitle as "Product Designer (UI/UX)".
- Images and video: give every image width and height attributes so nothing shifts as it loads, use srcset where there are several sizes, lazy-load everything below the fold, and write meaningful alt text. Any video must be muted, with a poster image and a pause control, and must not autoplay with reduced motion on.

## Content requirements
This is the approved content. The Phase 0 proposal decides how it looks and moves. Any change to it must be listed and justified in the proposal. The "Motion" notes are starting ideas; the proposal may replace them.

### Page title and description (stage 1)
- Title: Muhammad Dawood Usman Farooq | Product Designer (UI/UX), Fintech & Insurance
- Meta description: Product designer (UI/UX) in Lahore, Pakistan, with 6+ years designing web and mobile journeys, design systems and conversion improvements for fintech and insurance. Working remotely with teams worldwide.
- Use the same title and description for the Open Graph and Twitter tags. If the existing Open Graph image shows old text about services, tell me rather than redrawing it.
- Update the Person JSON-LD description to match, and remove any service or offer entries.

### Navigation
Capabilities (#services) · Work (/work/) · Process (/process/) · About (#about) · Contact (#contact), plus the WhatsApp button and the "Pause all motion" button. Keep the section anchor id "services" so old links still land in the right place.

### Home page, in this order

1. Hero (stage 1)
- Eyebrow: Muhammad Dawood Usman Farooq · Lahore, Pakistan
- H1, set on two lines: "Muhammad Dawood Usman Farooq" / "Product Designer (UI/UX) | Fintech & Insurance"
- Text: UI/UX designer with 6+ years designing web and mobile journeys and design systems, including insurance and investment products for InsuranceMarket.ae and InvestmentMarket.ae.
- Status line, with a blinking dot: Working remotely with teams worldwide (this replaces "Taking new projects")
- Buttons: View case studies (#work) · Download CV · Email me (mailto:dawoodusman07@gmail.com) · Message on WhatsApp (the existing link)
- Download CV: link it to /cv/ if that page exists. If it doesn't, link the existing PDF (/dawood-usman-farooq-cv-2026.pdf), but only after checking it doesn't say "present" for myAlfred. If it does, leave the button out and tell me.
- Keep my portrait and its existing skill pills, and add three pills: "AI-assisted workflow", "Working HTML prototypes" and "CRO".
- Motion: a soft 3D tilt toward the pointer, and a slow navy-to-orange glow behind the portrait that stops after 5 seconds.

2. Marquee strip
Two rows moving in opposite directions. Row one: Dashboards & admin panels · Fintech & insurtech apps · SaaS platforms · Design systems · Mobile apps · Clickable prototypes · Conversion optimisation. Row two: Figma · Claude · Claude Code · Gemini · ChatGPT · Microsoft Clarity · VWO · Google Analytics · Framer · Lottie · After Effects · React · HTML. Pause on hover and on focus.

3. Services & Capabilities (anchor id: services)
- Eyebrow: Services & Capabilities
- Heading: Product design & front-end prototyping.
- Lead: I design fintech and insurance products end to end, from the first journey map to a working prototype developers can build from, and keep improving them after launch.
- Four capability cards (these replace the old four service cards and the five-step strip, which both go):
  1. Product & UX/UI design — Turn a complicated product into screens your customers understand and your developers can build. Research, user flows, wireframes, high-fidelity UI, clickable prototypes and design systems for web and mobile apps. Deepest in fintech, insurance and SaaS. Link: "See how I work" to /services/product-design/
  2. Design systems — Figma component libraries and design tokens that keep product, engineering and marketing working from one source.
  3. Front-end prototyping — Working HTML prototypes built with Claude from design-system components, so people review something that behaves like the product.
  4. Conversion optimisation (CRO) — Heatmaps in Microsoft Clarity, behaviour data in Google Analytics and page variants built in VWO, to find where people drop off and design the changes that fix it.
- Motion: cards reveal in a stagger and tilt slightly toward the pointer. The link uses the arrow effect.

4. Selected work (anchor id: work)
- Eyebrow: Selected work
- Heading: Live products I have designed for
- Intro: These are live products of the Alfred Holdings group that I have designed for with myAlfred L.L.C. They are shown here as experience, not as client projects.
- Five product cards, each labelled "UI/UX DESIGNER", in this order. For the cards that exist today, keep their current copy but change the verbs to present perfect ("I design…" becomes "I have designed…", "I work on…" becomes "I have worked on…"). Sentences that explain a principle stay as they are. Then add the extra sentences below.
  1. InsuranceMarket.ae — keep today's copy. Add: "I have also worked on conversion for its landing pages: heatmap analysis in Microsoft Clarity, behaviour data in Google Analytics, and page variants in VWO." Link: Visit InsuranceMarket.ae (https://insurancemarket.ae/)
  2. InvestmentMarket.ae (new card) — "A UAE investing platform. I have designed the InvestmentMarket.ae website, including its About, Contact and legal pages." Link: Visit InvestmentMarket.ae (https://www.investmentmarket.ae/). The InvestmentMarket.ae mobile app is not public yet: don't mention it anywhere on the site.
  3. myAlfred: website and mobile app — keep today's copy about the customer portal and Insurance Wallet. Add: "On the myAlfred mobile app, I have designed a full revamp and worked on features across the app, including splash, login and sign-up, home screens for different types of user, bill payments, mobile top-ups, payment history and profile." Links, as three small text links with the ↗ arrow effect (not the official store badges): Visit myAlfred (https://www.myalfred.com/) · Google Play (https://play.google.com/store/apps/details?id=com.myalfred.app) · App Store (https://apps.apple.com/ae/app/myalfred-insurance-rewards/id6443714956)
  4. HolidayMarket.ae — keep today's copy. Link: Visit HolidayMarket.ae (https://www.holidaymarket.ae/)
  5. CreditMarket.ae — keep today's copy. Link: Visit CreditMarket.ae (https://www.creditmarket.ae/)
- Check that each "Visit" link loads before you add it, and leave out any that don't.
- Below the product cards, keep the Neeo Wallet case study card and the video and motion card, with the video card linking to /motion/.
- Motion: a cursor label, "View case" over case-study cards and "Visit" over product cards; the cards fan out slightly on hover.

5. My Product Design Process
- Eyebrow: Process
- Heading: My Product Design Process.
- Intro: AI speeds up the repetitive parts. The design decisions, research judgement and stakeholder alignment stay with me.
- Show the four phases from /process/ as four large cards, each with its step range and step titles taken exactly from /process/: Discover (01–03), Design in Figma (04–08), Build with Claude (09–12), Ship (13–14).
- Link: "See all 14 steps" to /process/
- Motion: a connecting line draws across the four phases as they scroll into view.

6. Tools I design with
- Eyebrow: Tools I design with
- Heading: From design to working prototypes.
- A three-step pipeline:
  01 · Figma — UI & design systems
  02 · Claude / Claude Code — prototypes & production HTML
  03 · Working HTML prototype — Figma → Claude → working prototype
- Supporting tools, as three smaller cards: Gemini — research, images & video. ChatGPT — copy & ideation. Microsoft Clarity, VWO & Google Analytics — heatmaps, behaviour data and page variants after launch.
- Text: Screens are designed in Figma on a token-based design system. Claude turns the frames and tokens into a working, accessible HTML prototype that runs on a real phone, so people review something that behaves like the product. After launch, heatmaps and analytics show where people struggle, and that feeds the next round. The design decisions stay with me.
- Motion: a 3D stack (a Figma frame, a code panel, a phone) that separates in depth as the section scrolls. Use no screenshots of Alfred Holdings products.

7. Designed for every screen
- Eyebrow: Responsive
- Heading: Designed for every screen.
- Text: Every layout is designed at phone, tablet and desktop sizes and built mobile-first, with fluid type, readable line lengths and tap targets sized for thumbs.
- Three device frames (phone, tablet, laptop), filled with existing Neeo Wallet images from the site, or neutral placeholder UI if those don't fit. Motion: the devices rotate into place in 3D as the section scrolls.

8. Specializations & deliverables
- Eyebrow: Specializations & deliverables
- Heading: Interfaces, systems and interaction.
- A grid of nine items, each with a ✓: Dashboards & admin panels · Fintech & insurtech apps · SaaS platforms · Design systems · Mobile apps · Clickable prototypes · Working HTML prototypes · CRO & UX audits · Lottie & motion

9. Experience
- Eyebrow: Background
- Heading: Six years of design, systems & execution.
- Keep today's intro and all five roles from "Where the experience comes from", including the "What it means for you" lines. Change "myAlfred L.L.C. 2024 – present" to "myAlfred L.L.C. · From 2024" and "UI/UX Designer, contract" to "UI/UX Designer".
- Present it as a timeline whose line fills as you scroll.

10. About (anchor id: about)
- Heading: I'm Dawood.
- Replace today's text (which describes services) with: "I'm Muhammad Dawood Usman Farooq, a product designer (UI/UX) based in Lahore, Pakistan, working remotely with teams worldwide. I have designed digital products since 2019: a crypto wallet at NeeoPal, live-streaming and social features at Gather Labs, and from 2024, insurance and investment journeys for myAlfred in the UAE. I work best on products where a confusing step costs money or trust. I map the journey before drawing a screen, build on design systems, turn designs into working HTML prototypes so decisions get made on something real, and use heatmaps and analytics after launch to see what to improve next. I care about plain language, accessible design and interfaces that load fast on a phone."
- Replace the fact list with: Based in — Lahore, Pakistan · Works — Remotely, worldwide · Designing since — 2019 · Focus — Fintech, insurance and SaaS

11. Ways to work with me (this replaces the old nine-step client process and its small print, which both go)
- Eyebrow: Working together
- Heading: Ways to work with me.
- Three cards:
  1. Full-time or remote role — Product designer for fintech, insurance or SaaS teams.
  2. Consulting — A defined piece of work: a journey redesign, a design system, or a working prototype.
  3. UX and conversion audit — A review of one product or journey using heatmaps, analytics and usability heuristics, with prioritised fixes.
- Button: Get in touch (#contact)

12. FAQ
Replace the seven service questions with these four, and update the FAQPage JSON-LD to match:
- Do you use AI? — Yes. Claude, Gemini and ChatGPT speed up research, drafts, prototypes and routine production work, so you see progress sooner. Every decision, every design choice and everything you receive is reviewed and owned by me.
- Are you open to remote and Dubai-based roles? — Yes. I work remotely from Lahore, Pakistan, with teams worldwide, and I'm open to roles based in Dubai.
- What consulting work do you take on? — Product and UX/UI design for fintech, insurance and SaaS: journey redesigns, design systems, UX and conversion audits with Microsoft Clarity, VWO and Google Analytics, and working HTML prototypes.
- What time zone do you work in? — Pakistan Standard Time (UTC+5), one hour ahead of the UAE. I'm used to working with UAE-based teams and can overlap with Europe.

13. Contact (anchor id: contact)
- Heading: Get in touch
- Text: Hiring for a product design role, or need help with a fintech or insurance product? Email is quickest, and WhatsApp works too.
- Netlify Forms won't work on Cloudflare, so the form needs a new way to deliver submissions to dawoodusman07@gmail.com. In Phase 0, propose one and wait for my decision. Options to compare: (a) a small Worker route (for example POST /api/contact) that checks a Cloudflare Turnstile token and sends the message by email; this needs a domain on Cloudflare DNS with Email Routing, so tell me exactly what I'd have to set up; (b) a form service with a free tier, such as Formspree or Web3Forms. Whichever we choose: the form works without JavaScript (a normal POST with a thank-you page), shows clear success and error states, and keeps the spam protection. Fields: Name · Email · Company (optional) · WhatsApp number (optional) · "I'm reaching out about" (select: A full-time or remote role / A consulting project / A UX or conversion audit / Something else) · Message. Keep a hidden spam-trap field. Remove the old service select, the budget field and the timeline field, and remove the hidden static copy of the form that Netlify needed.
- Below the form:
  - Heading: Connect with Muhammad Dawood
  - Links: Email · WhatsApp · LinkedIn (https://www.linkedin.com/in/muhammad-dawood-usman-farooq) · Behance (https://www.behance.net/dawoodusman)
  - An email button that copies the address and shows "Copied" for two seconds, announced to screen readers.

Footer: keep the copyright line. If the footer links to Privacy or Terms, tell me: those pages don't exist, and I'll decide whether to remove the links or write the pages. Don't write legal text yourself. Replace the service link lists with: Work · Process · Product design · CV (only if /cv/ exists) · Contact. Add the line "✱ Lahore — working worldwide ✱".

### /process/ page (stage 3)
Keep all 14 steps and their copy exactly. Redesign the page:
- A phase index (Discover, Design in Figma, Build with Claude, Ship) that shows the current phase as you scroll.
- Each step shows its number, title, what I do, what Claude does, and the output, with the Claude line visually separated.

### Product design page: /services/product-design/ (stage 3)
- Keep its existing copy, except: remove the "Joined up with the other three" section and any link to or mention of website development, media production or growth marketing, and point the page's final call to action to #contact on the home page.
- In "What you receive", add one item if it isn't there: "Conversion optimisation — heatmap analysis in Microsoft Clarity, behaviour data in Google Analytics and page variants in VWO, with the design changes that follow."
- Straight after "What you receive", add a process section: a connected workflow, four steps in an <ol>, each with a number, a title, one sentence, "WE NEED FROM YOU" and "YOU GET". Use this copy exactly:

Heading: My product design process
Intro: AI tools speed up research, exploration and prototyping. The judgement calls, the research conclusions and the conversations with your team stay with me.
1. Understand — I learn who uses the product, what the business needs from it, and what cannot change. We need from you: access to the product or the idea, and the person who makes decisions. You get: a short brief of the problem we agree to solve.
2. Map — I map the journey before drawing a screen, and cut the steps your users should never have to take. We need from you: feedback on the journey map. You get: approved user flows.
3. Design and prototype — Wireframes first, then high-fidelity screens at phone and desktop sizes. I use AI tools to explore more options and turn the chosen direction into a clickable prototype sooner. We need from you: one set of combined feedback per revision round. You get: approved designs and a prototype you can click through.
4. Test, hand off, improve — I check the prototype with real users where possible, prepare everything your developers need, and after launch use heatmaps and analytics to find what to improve next. We need from you: your developers' preferred handoff format, and access to analytics after launch. You get: developer-ready files, plus components and tokens if a design system is in scope.

### Other pages (stage 3)
- Give /work/, /motion/, /faq/, the case study and /cv/ the approved visual language and motion, and create a 404 page (public/404.html) in the same style with links back to the home page, Work and Contact. Don't change their copy, except where a rule above applies. On /work/, apply the same product cards and wording as home section 4.
- On /faq/, use the four questions and answers from home section 12, with FAQPage JSON-LD to match. If /faq/ has other questions that still apply, list them and I'll decide.
- /brand-guidelines.html uses an older charcoal-and-gold palette that no longer matches the site. Don't change it. Note it in your stage 3 report and I'll decide.

## Motion, 3D and technology
Allowed, if the Phase 0 proposal justifies them:
- GSAP with ScrollTrigger and SplitText, for scroll-triggered timelines, pinned scenes, split-text reveals and section transitions.
- One 3D option for the hero or a key section: Three.js (or a lighter WebGL library such as OGL), loaded after the first paint, with a static image fallback.
- Optionally, a smooth-scroll library such as Lenis. It must keep native scrolling, keyboard scrolling and find-in-page working, and switch off with reduced motion.
- CSS 3D transforms, cross-document View Transitions and the native video element.
Prefer the lightest option that achieves the effect, and state each library's weight in the proposal.

Patterns already on the table (keep, adapt or drop them in the proposal, with reasons): split-text heading reveals; text shuffle on nav links and buttons; arrow micro-interactions (↗ nudges diagonally, → rotates to ↗, pill buttons whose label rolls while the arrow slides through); a cursor label over cards on fine pointers; hover-peek previews; card tilt with soft glare; marquees; pixel-to-sharp image reveals; a scroll progress bar; an 8 pt grid overlay on Alt+G; and a "Pause all motion" button.

Rules for all motion and 3D, which are not up for change in the proposal:
- Animate only transform and opacity, or WebGL. Nothing may shift layout.
- The hero headline is visible at first paint. No animation, 3D scene or video delays it.
- A "Pause all motion" button is always reachable. Anything that loops either stops after 5 seconds or is covered by that button (WCAG 2.2.2). Nothing flashes more than three times a second (WCAG 2.3.1).
- With prefers-reduced-motion: reduce, turn off movement, 3D motion, scroll pinning, smooth scrolling, shuffle and pixel effects. Show static frames instead, at most with a plain fade.
- With JavaScript off, all content is visible. Reveal effects hide content only through a class that the script adds.
- Text shuffle never changes an element's accessible name.
- Cursor effects run only on fine pointers, and never hide the system cursor.
- Effects never lower text contrast below WCAG 2.2 AA.
- Skip WebGL and autoplay video when Save-Data is on or the device reports low memory.

## Layout and accessibility
- Mobile first, on an 8 pt spacing grid. Check every page at 390, 768, 1024, 1440 and 1536 px. The desktop layout is designed at 1536.
- One H1 per page, headings in order, landmarks in place, and a skip link.
- Tap targets at least 24×24 px, visible keyboard focus everywhere, WCAG 2.2 AA contrast throughout.

## What to show me at each stop
After Phase 0: the summary of docs/redesign-proposal.md, and the path to the file.
After stages 1, 2 and 3:
- A Cloudflare preview URL (see "Cloudflare rules"). If none is available yet, run `npx wrangler dev` and tell me the local URL.
- Screenshots at 390, 1024 and 1536 px wide, plus one at 390 px with reduced motion on.
- A short list of what you built, what you changed in the copy (before and after), and anything you weren't sure about.
- The mobile Lighthouse scores, next to the starting scores.
Commit each stage separately on the portfolio-revamp branch and push it to GitHub. Never push to main.

## Final checks (end of stage 3)
- Run a mobile Lighthouse report on the home page of the Cloudflare preview. Performance must not drop by more than 5 points from the starting score, and Accessibility must stay at 95 or above. If either fails, reduce the effects until both pass, starting with 3D and video.
- Test with reduced motion on, with JavaScript off, with the pause button on, and using only the keyboard.
- Search the built site for "present", "currently", "I work on", "contract", "2026" (near Alfred Holdings brands), "Taking new projects", "web development", "media production", "growth marketing", "camera team", "video team", "budget", "email campaign", "staging", "preview", "vercel.app", "testing.", "Aquanow", "Expert Advisory", "EAM", "netlify" and "data-netlify". Report every hit. (The site's own URL, still set to the Netlify address, is the one expected "netlify" hit until I give you the final address.)
- Confirm that the three removed URLs redirect (301) to the right pages, every other page that existed before still loads at the same URL, all five product "Visit" links and both myAlfred app store links work, and nothing on the site mentions the InvestmentMarket.ae app, the contact form submits on the preview and the message reaches my inbox, a missing URL returns the 404 page with a 404 status, the JSON-LD on each page parses, and the sitemap lists every public page and none of the removed ones.
- Finish with: the before and after Lighthouse scores; a table of every wording change, with the before and after text; the list of effects you built, and any you dropped and why; and anything you couldn't do or weren't sure about. Then list the steps I need to take to go live on Cloudflare: connecting the repo, any secrets, the final address, and how to send visitors from the old Netlify address to the new one.
