# Portfolio: Emillyn Muniz

Personal portfolio site for **Emillyn Muniz**, Software Engineer at Nubank
(Praia Grande, São Paulo, Brazil). Built with **Next.js, TypeScript, and
Tailwind CSS**, in English, aligned with her LinkedIn profile.

## Live site

https://emimuniz.github.io/portifolio/

Deployed automatically to GitHub Pages by the workflow in
`.github/workflows/deploy-pages.yml` on every push to `main`.

## How to run

Requirements: Node.js 20+ and npm.

```bash
cd portifolio
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

Other commands:

```bash
npm run lint    # ESLint (Next.js and TypeScript)
npm run build   # production build
npm run start   # serve the production build
```

## Structure

```
portfolio-emillyn/
  public/
    paisagem.svg        # landscape image for hero, contact, and Open Graph
    llms.txt            # LLM readable summary
  src/
    app/
      layout.tsx        # metadata, SEO, and Open Graph
      page.tsx          # single page: hero, signals, experience, stack, cases, about, contact
      globals.css       # Tailwind theme (colors, visible focus, reduced motion)
      icon.svg          # EM monogram favicon
    components/
      SiteNav.tsx       # fixed navigation with active section and mobile menu
      ui.tsx            # section heading and technology chips
    content/
      profile.ts        # ALL editable site content
  package.json
  README.md
```

## Editing the content

Almost everything lives in **`src/content/profile.ts`**: name, headline,
summary, recruiter signals, experience timeline, grouped stack, cases,
education, and about text. The components only render that file.

- To change the background image, replace `public/paisagem.svg`
  (panoramic recommended, for example 1584x396 or larger).
- The domain used in metadata and Open Graph is in `src/app/layout.tsx`
  (`metadataBase`). Update it to the real domain when deploying.

## Accessibility and SEO

- Semantic HTML, skip to content link, visible focus,
  `aria-current` in the navigation, mobile menu with `aria-expanded`.
- Respects `prefers-reduced-motion`; mobile first responsive layout.
- Full metadata: title, description, keywords, Open Graph,
  Twitter Card, `robots`, and JSON-LD (`Person`) on the page.

## Content gaps

Items that were **not invented** and are waiting on Emillyn:

- [ ] **Personal photo**: the site uses the "EM" monogram today. When
      adding one, save it in `public/` and swap it in `src/app/page.tsx`.
- [ ] **GitHub**: link not confirmed yet. Add it to `profile.links`
      in `src/content/profile.ts` plus a button in hero and contact.
- [ ] **Resume PDF**: add the file to `public/` and a download button
      (commented field in `profile.links`).
- [ ] **Public email** (optional): contact is LinkedIn only today.
- [ ] **Deploy**: no deploy has been made. Suggestion: Vercel or Netlify
      pointing at this folder, then update `metadataBase` to the
      final domain.

## Content notes

- The facts shown come from Emillyn's confirmed resume and LinkedIn.
- Her current work is described in the **context** of Nubank's
  international expansion (United States and Nu Global), without
  claiming she works directly on Nu Global.
- Scale numbers (more than 9 billion notifications per month, more
  than 35 countries, more than 140 million customers) are public or
  shareable and are framed as platform context.
