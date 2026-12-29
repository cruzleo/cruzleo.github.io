# Leo Cruz — Portfolio

A one-page developer portfolio. Plain HTML, CSS and JS: no framework, nothing to install.

## Edit your content
Open `content.js` and replace everything marked `PLACEHOLDER`.
- **Projects:** copy a block in `projects` to add one, delete a block to remove one.
  Put screenshots in `assets/` (WebP or PNG, about 1600×1000) and set `image`.
  Set `live` / `code` to show the "Live demo" / "Code" links. The first project is shown large.
- **Photo:** add `assets/leo.webp` and set `photo: "assets/leo.webp"`.
- **Résumé:** replace `assets/Leo-Cruz-Resume.pdf` (or point `resume` in content.js at a new file).
- **Testimonials:** add real quotes to `testimonials`; the section appears automatically.
- **Design:** `DESIGN.md` has the rules; the matching color, type and space tokens are at the top of `styles.css`.
- **Link preview:** `assets/og.png` (1200×630) is the picture shown when the site is shared.

## Preview locally
    npx serve@latest . -l 3000
Then open http://localhost:3000 (opening `index.html` directly also works).

## Check
    npx html-validate@latest index.html
    npx lighthouse@latest http://localhost:3000 --view

## Deploy (free)
Upload this folder to GitHub Pages, Netlify, Vercel or Cloudflare Pages. No build command;
the output folder is the project root.
