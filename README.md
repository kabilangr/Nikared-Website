# Nika Red website

Source for [nikared.com](https://nikared.com), the website of Nika Red, an engineering studio in Chennai. The site covers our services, industries, products (Valam, Maligai, Viduthi, Alavi, Puttagam), blog, and contact form.

Built with Next.js 16 (App Router), React 19, and TypeScript. It is exported as a static site and hosted on GitHub Pages.

> This Next.js version has breaking changes from older releases. Check the guides in `node_modules/next/dist/docs/` before changing framework-level code.

## Getting started

Requires Node.js 20 or later.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Command         | What it does                                       |
| --------------- | -------------------------------------------------- |
| `npm run dev`   | Start the dev server                               |
| `npm run build` | Build the static export into `out/`                |
| `npm run lint`  | Run ESLint                                         |
| `node scripts/blog-covers.mjs` | Regenerate blog cover art (SVG and PNG) |
| `node scripts/og-cards.mjs` | Regenerate product share cards in `public/og/products/` from `products.json` |

## Project layout

```
src/
  app/              Routes: home, about, services, industries, products, blog, contact, privacy, terms
                    plus sitemap.ts, robots.ts, manifest.ts, and the blog RSS feed
  content/          All site text and data, as JSON (see "Editing content")
  components/       Shared UI (Header, Footer, ThemeToggle, UplinkForm, NeuralCanvas, page building
                    blocks, Text for headings and inline links, Legal for policy pages)
  lib/
    site.ts         Loads site.json; domain and URL helpers
    metadata.ts     Page metadata helpers
    structured-data.ts  JSON-LD schema builders
    content/        Types and helpers for the JSON: lookups, product links, fill() templates
public/             Static assets: logos, icons, product screenshots, blog covers, CNAME
scripts/            blog-covers.mjs and og-cards.mjs, the image generators
DESIGN.md           Design system notes: colors, typography, layout rules
```

## Editing content

All text and data live in `src/content/` as JSON. Pages and components hold layout only, so you can change copy without touching code, and reuse a component by giving it different JSON.

| File | What it holds |
| --- | --- |
| `site.json` | Company details, contact info, SEO title and keywords, schema.org facts, sitemap routes |
| `ui.json` | Text used by shared components: header and footer links, CTA defaults, post cards, product labels, contact form |
| `pages/<page>.json` | One file per page: its metadata, headings, and copy (`home`, `about`, `services`, `service-detail`, `industries`, `industry-detail`, `products`, `product-detail`, `product-privacy`, `blog`, `blog-post`, `contact`, `privacy`, `terms`) |
| `products.json` | Every product: copy, features, platforms, store links, privacy policy URL, and its card on the about page |
| `services.json`, `industries.json` | Service and industry pages. Dynamic `[slug]` routes and the sitemap pick up new entries automatically. A service's optional `research` block lists research projects on its page (Ari is on Edge AI) |
| `blog.json` | Blog posts as typed blocks. Each post needs a cover at `public/blog/covers/<slug>.svg` and `.png`: add a cover function for the slug in `scripts/blog-covers.mjs` using the style for its category (poster, isometric, phone, browser, flat, or collage), then run the script. Cover text is drawn as outlines from the font files in `scripts/fonts`, so only use figures that appear in the post. Add `metaTitle` when the headline is longer than about 49 characters, so search results don't cut it off |
| `privacy-policies.json` | Privacy policies hosted here for products without their own site, served at `/products/<slug>/privacy` |

Conventions used across the JSON:

- **Headings** are `{ "text": "Core", "accent": "disciplines" }`. The accent renders in italic brand color. Optional `"after"` adds text after the accent, and `"break": true` puts the accent on its own line.
- **Links** are `{ "label": "...", "href": "..." }`. Add `"external": true` for other sites (opens a new tab) or `"plain": true` for files such as the RSS feed and `mailto:` links.
- **Text with inline links** is an array that mixes strings and link objects: `["Read the ", { "label": "terms", "href": "/terms" }, "."]`.
- **Placeholders** like `{name}` or `{email}` are filled in by the page. Legal pages can use `{legalName}`, `{siteUrl}`, `{email}`, `{locality}`, `{region}`, and `{country}` from `site.json`.

Adding a product is one entry in `products.json`: its page, home and about cards, footer link, sitemap entry, and structured data all follow. If it has no website of its own, add its policy to `privacy-policies.json` and set `"privacy": "/products/<slug>/privacy"`. Then run `node scripts/og-cards.mjs` to make its share card.

Some prose names or counts the products, so it does not update itself. When a product launches or changes status, search `src/content` for an existing product name (for example `grep -rn Alavi src/content`) and update every sentence that lists them, such as the home and services FAQs, the about intro, the products page intro and meta description, and the site description and keywords in `site.json`.

Style rule for site copy: no em dashes.

## Contact form

`UplinkForm` writes submissions to the `contacts` collection in Firestore when Firebase is configured. Set these in `.env.local` for local builds, and as repository secrets with the same names (Settings > Secrets and variables > Actions) for deploys. The deploy workflow passes them into the build:

```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

Without them, the form falls back to opening the visitor's email app addressed to contact@nikared.com. The same fallback applies to the live site if the repository secrets are not set.

## Deployment

Pushing to `main` runs `.github/workflows/nextjs.yml`, which builds the site and deploys `out/` to GitHub Pages. The custom domain comes from `public/CNAME`.

`next.config.ts` sets `output: "export"`, `trailingSlash: true` (so `/x` and `/x/` both resolve on Pages), and unoptimized images. Server-only features such as API routes, middleware, and runtime image optimization are not available.
