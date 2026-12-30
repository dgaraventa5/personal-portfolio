# Dom Garaventa - Personal Portfolio

Personal website and portfolio for Dom Garaventa. Live at [domgaraventa.com](https://domgaraventa.com).

## Tech Stack

- **Framework**: [Astro](https://astro.build) 4.x (static site generation)
- **Styling**: Hand-written CSS in `src/styles/global.css` (no framework)
- **Content**: Astro Content Collections (Markdown/MDX)
- **Fonts**: Switzer (self-hosted, weights 400 / 500 / 600) and Geist Mono (self-hosted via Fontsource)
- **Deployment**: Vercel (static)

## Design

Switzer on a white ground, with cool steel-gray accents. Light mode only.

- Background `#ffffff`, ink `#0d1117`, steel accent `#475569`
- One accent, used for in-text links, list markers, the current Timeline role, and small details
- Switzer for all UI and body text. Geist Mono for years, tags, and labels
- Social links are small monochrome inline SVG icons. Cover thumbnails use a steel-tinted grayscale treatment and return to full color on hover or keyboard focus. The homepage headshot stays full color
- Motion is limited to a one-time homepage intro reveal, list-row hover, and a short page crossfade. All of it is off under `prefers-reduced-motion`

Standing rules: no warm paper, beige, or cream backgrounds; no ink blue; no serif fonts; no em dashes; no italics; no callouts. Keep changes minimal.

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Regenerate the homepage portrait after replacing src/assets/dom-headshot.jpg
npm run headshot
```

The dev server runs at http://localhost:4321.

The portrait is pre-sized into `public/images/dom-headshot-*.webp` and committed, so it is a plain static file in dev and production. Cover images go through `astro:assets`. If sharp cannot load in `astro dev`, a fallback serves them unoptimized and logs a warning (`npm rebuild sharp` fixes it).

## Content Management

See [CONTENT.md](./CONTENT.md) for instructions on adding blog posts and case studies.

### Quick Start

**Add a blog post:** Create `src/content/posts/your-post.mdx`

```mdx
---
title: "Your Post Title"
date: 2024-11-28
summary: "Brief summary"
tags: ["Marketing", "Growth"]
draft: false
---

Your content here...
```

**Add a case study:** Create `src/content/projects/your-project.mdx`

```mdx
---
title: "Project Title"
date: "2024"
summary: "Brief description"
tags: ["Growth", "Product Marketing"]
featured: true
draft: false
---

Your case study content...
```

Drafts (`draft: true`) stay in the repo and are left out of production builds. Published case studies and posts with a cover show a steel-tinted thumbnail in lists.

## Structure

```
├── src/
│   ├── content/
│   │   ├── config.ts          # Content collection schemas
│   │   ├── posts/             # Blog posts (MDX)
│   │   └── projects/          # Case studies (MDX)
│   ├── data/
│   │   ├── bio.ts             # Third-person bio for llms.txt
│   │   ├── config.ts          # Site configuration
│   │   └── timeline.ts        # Career timeline data
│   ├── assets/
│   │   ├── covers/            # Case study and post cover images
│   │   ├── fonts/             # Switzer WOFF files for social cards
│   │   ├── logos/             # Homepage Experience logos
│   │   └── dom-headshot.jpg   # Portrait source for `npm run headshot`
│   ├── lib/
│   │   ├── content.ts         # Collection queries, dates, career list
│   │   ├── llms.ts            # llms.txt generation
│   │   ├── og.ts              # Social card rendering
│   │   └── seo.ts             # Canonical URLs and JSON-LD
│   ├── layouts/
│   │   └── BaseLayout.astro   # Base HTML layout
│   ├── components/
│   │   ├── ExperienceTiles.astro
│   │   ├── Footer.astro
│   │   ├── LoreTimeline.astro
│   │   ├── Navigation.astro
│   │   ├── SocialIcons.astro
│   │   └── Thumb.astro
│   ├── pages/
│   │   ├── index.astro        # Home
│   │   ├── timeline.astro     # Timeline (coming soon)
│   │   ├── work/              # Case study pages
│   │   ├── blog/              # Writing pages
│   │   ├── og/                # Generated social cards
│   │   ├── rss.xml.ts
│   │   ├── llms.txt.ts
│   │   ├── llms-full.txt.ts
│   │   └── 404.astro
│   └── styles/
│       └── global.css         # Global styles and design tokens
├── scripts/
│   └── headshot.mjs           # Generates public/images/dom-headshot-*.webp
├── public/
│   ├── fonts/                 # Switzer WOFF2 files
│   ├── images/                # Pre-sized portrait (generated)
│   ├── robots.txt
│   └── site.webmanifest
└── astro.config.mjs
```

## Routes

- `/` Home: intro, About, Experience, Case studies, Writing
- `/work/` Case studies
- `/work/[slug]/` Case study
- `/blog/` Writing
- `/blog/[slug]/` Post
- `/timeline/` Timeline (coming soon, noindex). `/lore` and `/lore/` redirect here
- `/rss.xml` Writing feed
- `/llms.txt` and `/llms-full.txt`
- `/sitemap.xml` redirects to `/sitemap-index.xml`

Nav links: Work, Writing, Timeline. Uniswap does not appear in the nav.

## Deployment

Configured for Vercel with static output. Pushes to `main` auto-deploy.

Do not push directly to `main` without Dom's approval. Open a pull request from a branch.

```bash
# Build locally
npm run build

# Output in .vercel/output/static/
```

## License

© Dom Garaventa. All rights reserved.
