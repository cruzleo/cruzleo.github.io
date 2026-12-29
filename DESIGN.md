# Design system: Leo Cruz portfolio

Status: draft for Leo's review, 2026-12-29. Nothing here is applied to the live site yet.

## Direction: the fact sheet

Leo builds the parts of software people have to trust: registration, approvals, payments. The site
should feel the same way: calm, exact and easy to check. It reads like a well-set fact sheet, with
plain statements on the left and the facts that back them up in ruled rows beside them.

- **One signature:** the ruled fact list (label, value, hairline). It appears in the hero, in every
  project and in About. Nothing else on the page competes with it.
- **One bold moment:** the contact section, a full-width deep sage field. The rest stays quiet.
- **Sage stays** the only brand color.

What each reference site taught us (measured in the browser on 2026-12-29; patterns only, nothing copied):

| Site | What it does | What we take |
|---|---|---|
| brittanychiang.com | Left-aligned, 48px name, one accent, dates in a side column | Facts beside the text, not under it |
| chanhdai.com | Hairlines everywhere, almost no rounded corners, 30px heading at weight 500 | Rules carry the structure instead of boxes |
| robbowen.digital | Separate heading face, one ink color, "Hire me" always visible | A heading font with character; keep "Hire me" in the header |
| maggieappleton.com | Large display heading over a plain sans for text | Strong size contrast between headline and body |
| tomweightman.com | Text beside one real photo | A real photo, or no photo block at all |

## Tokens

This block is the source of truth. Components use these names, never raw values.

```css
:root, [data-theme="light"] {
  /* Color */
  --bg: #fafbf8;              /* page */
  --surface: #ffffff;         /* dialogs, inputs, secondary buttons */
  --tint: #f0f3ec;            /* image wells, hover rows */
  --text: #1b2019;            /* headings and body */
  --muted: #545d51;           /* supporting text, fact labels */
  --border: #dce2d6;          /* hairlines; decoration only */
  --border-strong: #75836a;   /* edges of buttons and inputs */
  --accent: #8a9a7b;          /* sage; decoration only, never text */
  --accent-strong: #4a6343;   /* links, primary buttons, focus ring */
  --accent-hover: #3a4f35;    /* hover for the above */
  --on-accent: #ffffff;       /* text on accent-strong */
  --field: #2f402b;           /* contact section background */
  --on-field: #f4f6f1;        /* headings, links and focus ring on field */
  --on-field-muted: #c3cfba;  /* supporting text on field */
  --field-button: #d3dccc;    /* button on field */
  --on-field-button: #1b2019; /* its text */
  --danger: #a3352b;          /* errors */
  --warning: #855600;         /* warnings */
  --success: #2f6b3c;         /* confirmations */
  --shadow: 0 1px 2px rgb(27 32 25 / 0.06), 0 16px 48px rgb(27 32 25 / 0.16); /* dialogs only */

  /* Type */
  --font-display: "Familjen Grotesk", "Inter", ui-sans-serif, system-ui, sans-serif;
  --font: "Inter", ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --text-sm: 0.875rem;
  --text-ui: 1rem;
  --text-base: 1.0625rem;
  --text-lg: 1.25rem;
  --text-xl: 1.5rem;
  --text-2xl: clamp(1.875rem, 1.5rem + 1.6vw, 2.5rem);
  --text-3xl: clamp(2.375rem, 1.5rem + 3.8vw, 4rem);
  --measure: 65ch;

  /* Space (4px base) */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-12: 3rem;
  --space-16: 4rem;
  --space-24: 6rem;
  --section: clamp(4rem, 9vw, 7rem);
  --container: 1120px;
  --gutter: 1.25rem;

  /* Shape and motion */
  --radius-sm: 6px;           /* buttons, inputs, tags */
  --radius: 10px;             /* images, dialogs */
  --control: 2.75rem;         /* 44px, minimum height of anything you tap */
  --speed: 150ms;
}

[data-theme="dark"] {
  --bg: #121511;
  --surface: #1a1e19;
  --tint: #1d221b;
  --text: #e9ede5;
  --muted: #a6b0a0;
  --border: #2d342a;
  --border-strong: #74816b;
  --accent: #a3b396;
  --accent-strong: #a9bd9b;
  --accent-hover: #c0d1b4;
  --on-accent: #121511;
  --field: #263322;
  --on-field: #f4f6f1;
  --on-field-muted: #b9c6af;
  --field-button: #d3dccc;
  --on-field-button: #1b2019;
  --danger: #f0a096;
  --warning: #e3b964;
  --success: #93c79d;
  --shadow: 0 1px 2px rgb(0 0 0 / 0.4), 0 16px 48px rgb(0 0 0 / 0.5);
}
```

## Color

- Sage `#8a9a7b` is for decoration: the availability dot, chosen-row marks, drawn illustrations.
  It is too light for text. Sage `#4a6343` does all the work that has to be read or clicked.
- Large areas are `--bg`. The only large colored area is `--field`, used once per page.
- Project screenshots bring their own colors. Keep the frame around them neutral.
- `--danger`, `--warning` and `--success` are reserved for messages, always with words beside them.
- Every text pair is at least 4.5:1, and control edges and focus rings at least 3:1, in both themes.

## Typography

- **Headings: Familjen Grotesk**, self-hosted like Inter (one 19 KB file, open license). Its
  single-storey "a" and squared curves give the name and headline a voice that Inter alone doesn't.
- **Everything else: Inter.** Two families is the limit.
- Weights: 600 for headings, 400 for text, 500 for buttons, links in navigation and fact values.

| Token | Use | Line height | Tracking |
|---|---|---|---|
| `--text-3xl` | Hero headline, once | 1.05 | -0.02em |
| `--text-2xl` | Section titles, contact headline | 1.1 | -0.015em |
| `--text-xl` | Project names, case-study title | 1.2 | -0.01em |
| `--text-lg` | Hero introduction, service names | 1.5 (names 1.25) | 0 |
| `--text-base` | Body text | 1.65 | 0 |
| `--text-ui` | Buttons, navigation, form fields | 1.25 | 0 |
| `--text-sm` | Fact lists, captions, footer | 1.5 | 0 |

- Sentence case everywhere. No all-caps labels above section titles: the title is enough.
- Running text stops at `--measure`. Use `text-wrap: balance` on headings.
- Dates and numbers in fact lists use `font-variant-numeric: tabular-nums`.

## Layout and spacing

- Content is left-aligned on a 12-column grid, `--container` wide with a `--gutter` on phones.
- Text and facts sit side by side at 7 and 5 columns from 860px up, and stack below that.
- `--section` goes above and below each section. Inside a section: `--space-12` between the title
  and content, `--space-6` between related blocks, `--space-3` between a heading and its text.
- Sections are separated by space or one hairline, not by alternating background tints.

## Shape, depth and motion

- `--radius-sm` for anything you press, `--radius` for images and dialogs. No pills.
- Structure comes from hairlines. Only dialogs and the open phone menu get a shadow.
- Hover changes color, never position. Content is visible on load, with no fade-in on scroll.
- Under `prefers-reduced-motion`, all transitions are off.

## Components

**Focus.** 3px outline in `--accent-strong`, 3px offset. On `--field` it is `--on-field`.

**Buttons.** `--control` tall, `--space-6` side padding, `--radius-sm`, Inter 500 at `--text-ui`.
One primary button per view.

| Kind | Rest | Hover | Disabled |
|---|---|---|---|
| Primary | `--accent-strong` fill, `--on-accent` text | `--accent-hover` fill | `--border` fill, `--muted` text |
| Secondary | `--surface` fill, `--border-strong` edge, `--text` | `--tint` fill | `--border` edge, `--muted` text |
| Quiet | `--accent-strong` text, underlined | `--accent-hover` text | `--muted` text, no underline |
| On field | `--field-button` fill, `--on-field-button` text | `--on-field` fill | not used |

**Links.** `--accent-strong`, always underlined in running text, 3px offset. Links that open another
site carry the external-link icon.

**Icon button.** 44px square, no edge at rest, `--tint` on hover, always with an `aria-label`.

**Fact list.** A `<dl>` of rows with a hairline above each. Label in `--muted` (about 7rem wide),
value in `--text` at 500. Three to six rows, and only facts we can back up.

**Header.** Name on the left; Work, Services, About, theme button and "Hire me" on the right.
Solid `--bg` with a hairline, sticky, 64px tall.

**Phone menu.** Below 720px the three links move behind a button that says "Menu" (not only an
icon), with `aria-expanded`. It opens a panel under the header with 48px rows. Escape, a second tap
or choosing a link closes it. "Hire me" stays visible in the header.

**Hero.** Headline, introduction, one primary and one secondary button; fact list beside it (now,
before, works in, based in, status). No centered text and no badge.

**Projects.** The first project is the feature: image across the full width, then text and facts
side by side. The feature image is 21:9 (16:10 on phones); a 16:10 drawing sits whole on its own
background color instead of being cropped. The rest are rows: image on 5 columns, name, one-sentence outcome and facts on 7, with
a hairline between rows. Any number of projects fits, so a fifth one never sits alone.
The stack is a comma-separated line in the fact list, not a cloud of tags.

**Case-study dialog.** Up to 720px wide, `--surface`, `--radius`, `--shadow`, sticky bar with Close.
Order: name, facts, problem, what I built, result, links. Subheads at `--text-lg`.

**Screenshot viewer.** The scrolling area takes keyboard focus (`tabindex="0"`). Below 720px the
image keeps a minimum width of 720px and scrolls sideways, so its text can be read.

**Services.** Three columns of name and text under a hairline. No icon tiles, no boxes. Each names
something Leo has shipped. Copy is drafted separately and needs Leo's approval.

**About.** Photo beside the bio, skills as a fact list grouped by backend, frontend, data and
operations. Until there is a photo, leave the photo block out; no initials in its place.

**Testimonials.** Hidden until there are real ones. Quote at `--text-lg`, name and role below.

**Form fields** (only if a contact form is added). Label above, `--control` tall, `--surface`,
`--border-strong` edge, text at 16px or more. Errors in `--danger` below the field say how to fix it.

**Contact.** Full-width `--field`, left-aligned: headline, one sentence, the email button, then
LinkedIn and GitHub as plain links.

**Footer.** One row at `--text-sm`: copyright, LinkedIn, GitHub, résumé.

## Imagery and icons

- **Screenshots:** real product screens, 16:10, WebP, cropped to a part that can be read, 1px
  `--border`, `--radius`. No device frames, tilts or gradients behind them.
- **Drawings** (such as GCash Jr): flat shapes in the sage colors, no product logos.
- **Photo:** Leo, natural light, plain background, 4:5, at least 800 by 1000px.
- **Icons:** the existing line set, 24px grid, 2px stroke, round ends. Only where they name an action
  (menu, theme, close, external link). No icons as decoration, no emoji.
- **Link preview:** `assets/og.png`, 1200 by 630. `--field` background, name and headline in
  Familjen Grotesk, one project screenshot running off the right edge.

## Voice

Plain first person, short sentences, specific nouns. Buttons say what happens: "Read case study",
"Download résumé". Leave out claims without evidence ("passionate", "cutting-edge").

## Moving the site over

Each step is its own pull request, shown to Leo before it merges:

1. Tokens, heading font, buttons and links
2. Header and phone menu
3. Hero and fact list
4. Projects, case-study dialog and screenshot viewer
5. Services, About, contact and footer
6. Link preview image
