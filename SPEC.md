# Spec: Developer Portfolio Page — V1

Status: approved 2026-12-18 — V1 built

## Objective
Build a one-page portfolio site for Leo, a developer, that shows past projects and personal
details, and turns visiting prospective clients into inquiries.

**Primary user:** a potential client (founder, small-business owner, hiring manager) who lands
on the page from a link, skims for under a minute, and decides whether to get in touch.

**Design direction (from research):** client-winning developer portfolios share the same simple
pattern: a hero that says who you help and what you build in one line, a clear call to action
above the fold, a small set of curated projects framed as outcomes (problem → what I built →
result), proof (testimonials / numbers), and a contact section that is impossible to miss.
Minimal, fast, mobile-first, lots of whitespace, one accent color. Sources:
- https://webflow.com/blog/freelance-portfolio
- https://www.twine.net/blog/best-freelance-developer-portfolio-examples/
- https://www.freecodecamp.org/news/13-awesome-freelance-developer-portfolios/
- https://www.twine.net/blog/portfolio-checklist-what-to-include-to-get-hired-faster
- https://dev.to/__be2942592/how-to-build-a-developer-portfolio-that-actually-gets-you-hired-2026-6kn

### Page sections (top to bottom)
1. **Nav** — name/logo, links to Work, About, Contact; "Hire me" button.
2. **Hero** — name, one-line value proposition ("I build fast, reliable web apps for …"),
   availability badge, two CTAs: "See my work" and "Get in touch".
3. **Selected work** — 3–6 project cards. Each: screenshot, title, one-line outcome, tech tags,
   links (live / code). Click expands a short case study: problem, solution, result.
4. **Services** — 3 short cards of what Leo offers (e.g. web apps, APIs, maintenance).
5. **About** — photo, short bio, skills/stack list, years of experience, résumé download.
6. **Testimonials** — 2–3 client quotes (hidden if none provided).
7. **Contact** — email button, social links (GitHub, LinkedIn, X), optional contact form.
8. **Footer** — © year, repeat social links.

Light and dark theme following the visitor's system setting, with a toggle.

## Tech Stack
- Plain HTML5 + CSS (custom properties) + a small vanilla JS file. No framework, no build step.
- Project/profile content lives in one data file (`content.js`) so Leo edits text in one place.
- Fonts: one system font stack or one Google font (Inter) — nothing heavier.
- Hosting-agnostic static files (GitHub Pages, Vercel, Netlify all work).

## Commands
```
Dev (local preview):  npx serve@latest . -l 3000
Lint HTML:            npx html-validate@latest index.html
Audit:                npx lighthouse@latest http://localhost:3000 --only-categories=performance,accessibility,best-practices,seo --view
```

## Project Structure
```
portfolio/
  index.html        → the single page, semantic sections
  styles.css        → design tokens (colors, type, spacing) + layout
  main.js           → renders projects from content.js, theme toggle, case-study modal
  content.js        → Leo's details, projects, services, testimonials (the only file to edit)
  assets/           → photo, project screenshots, favicon, resume.pdf
  SPEC.md           → this spec
```

## Code Style
```js
// content.js — content is data, not markup
window.CONTENT = { projects: [ // plain script, works when opening index.html directly
  {
    title: "ShopFlow Dashboard",
    outcome: "Cut order processing time by 40% for a 12-person retailer",
    tags: ["React", "Node", "Postgres"],
    image: "assets/shopflow.webp",
    live: "https://example.com",
    code: "https://github.com/…",
    caseStudy: { problem: "…", solution: "…", result: "…" },
  },
];
```
- kebab-case file and class names; BEM-light class naming (`.project-card__title`).
- CSS tokens in `:root` (`--color-accent`, `--space-4`); no inline styles.
- Semantic elements (`header`, `main`, `section`, `article`, `footer`), one `h1`.

## Testing Strategy
No unit-test framework (static page). Verification is:
- `html-validate` passes with zero errors.
- Lighthouse ≥ 95 in Performance, Accessibility, Best Practices, SEO (mobile).
- Manual check at 375px, 768px, 1280px widths; keyboard-only navigation of every link/button.
- Every project card renders from `content.js`; removing a project there removes it from the page.

## Boundaries
- **Always:** keep content in `content.js`; use compressed images (WebP, lazy-loaded below fold);
  meet WCAG AA contrast; include meta description + Open Graph tags.
- **Ask first:** adding any framework or npm dependency; adding a form backend
  (Formspree etc.); deploying to a public URL; using a custom domain.
- **Never:** invent real client names, testimonials, or metrics and present them as Leo's;
  commit personal data Leo hasn't supplied; add trackers/analytics without asking.

## Success Criteria
- A visitor can tell who Leo is, what Leo builds, and how to hire Leo within 5 seconds of load
  (hero + CTA visible without scrolling on a 375×667 phone).
- "Get in touch" reaches a working `mailto:` (or form) in ≤ 2 clicks from anywhere on the page.
- 3–6 projects shown, each with outcome line, tags, and at least one link.
- Lighthouse mobile ≥ 95 in all four categories; total page weight < 500 KB excluding screenshots.
- Works in current Chrome, Safari, Firefox, Edge; light and dark themes both pass contrast.
- Leo can change any text or project by editing only `content.js`.

## Out of Scope (Deferred)
- Blog / articles section — needs ongoing content; V2.
- CMS or admin panel — `content.js` is enough for V1.
- Multi-page case studies with routing — expandable cards first.
- Embedded project demo videos — screenshots + live links first; revisit if a project needs motion to make sense.
- Animations beyond subtle hover/fade — keep it simple and fast.
- Analytics, i18n, custom domain setup.

## Known Details (from Leo)
- Name: **Leo Cruz**
- LinkedIn: https://www.linkedin.com/in/zleo-cruz/
- Accent color: **sage green** (e.g. `#8A9A7B` family; darker shade for text/buttons so it passes WCAG AA)
- Résumé: placeholder (`assets/resume.pdf` link, swapped later)
- Everything else not given yet uses clearly marked placeholders in `content.js`.

## Decisions
- **Project media:** each project card shows a compressed screenshot (WebP), plus a "Live demo"
  link when the project is hosted on a free platform, and a "Code" link when the repo is public.
  No embedded video in V1 (too heavy for the page-weight target).

## Open Questions
1. **Your details:** one-line headline, location/timezone, email, GitHub, other links, photo?
2. **Projects:** which 3–6 projects? For each: title, what problem it solved, your role, stack,
   live/code links, a screenshot, and any result (users, speed, revenue).
3. **Who you want to attract:** freelance clients, agencies, or full-time employers? (Changes the
   hero copy and whether "Services" stays.)
4. **Testimonials:** any client quotes you can use? If none, the section is hidden.
5. **Contact:** `mailto:` link only, or a contact form (needs a free service like Formspree)?
6. **Hosting:** where should it live — GitHub Pages, Vercel, or just the files for now?
