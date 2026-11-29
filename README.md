# Dom Garaventa - Personal Portfolio

Personal website and portfolio built with Astro, showcasing marketing and growth work from Uniswap Labs, Dapper Labs, Electronic Arts, and more.

## Tech Stack

- **Framework**: [Astro](https://astro.build) 4.x (static site generation)
- **Styling**: Hand-written CSS in `src/styles/global.css` (no framework)
- **Content**: Astro Content Collections (Markdown/MDX)
- **Fonts**: Source Serif 4 and Hanken Grotesk (variable, self-hosted via Fontsource, OFL)
- **Deployment**: Vercel (static)

## Design

Editorial and typographic: quiet serif titles, hairline rules and a 12-column grid.

- Light theme only: paper `#F6F5F1`, ink `#1A1A18`, accent ink blue `#1F3D8A`
- One accent only, used for in-text links, note and list markers, the current role and small details
- Source Serif 4 (optical sizes, real small caps) for display and long-form prose; Hanken Grotesk for UI and body
- Social links are small monochrome inline SVG icons in the nav; cover thumbnails use an ink-blue duotone (the homepage headshot is full color)
- Motion is limited to short fades, and is off under `prefers-reduced-motion`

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

The portrait is pre-sized into `public/images/dom-headshot-*.webp` and committed, so it's a plain static file in dev and production. Cover images go through `astro:assets`; if sharp can't load in `astro dev`, a fallback serves them unoptimized and logs a warning (`npm rebuild sharp` fixes it).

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

## Structure

```
├── src/
│   ├── content/
│   │   ├── config.ts          # Content collection schemas
│   │   ├── posts/             # Blog posts (MDX)
│   │   └── projects/          # Case studies (MDX)
│   ├── data/
│   │   ├── config.ts          # Site configuration
│   │   └── timeline.ts        # Career timeline data
│   ├── assets/
│   │   └── dom-headshot.jpg   # Portrait source for `npm run headshot`
│   ├── lib/
│   │   └── content.ts         # Collection queries, dates, career list
│   ├── layouts/
│   │   └── BaseLayout.astro   # Base HTML layout
│   ├── components/
│   │   ├── Navigation.astro
│   │   └── Footer.astro
│   ├── pages/
│   │   ├── index.astro        # Home
│   │   ├── lore.astro         # Career timeline
│   │   ├── work/              # Portfolio pages
│   │   ├── blog/              # Blog pages
│   │   └── 404.astro
│   └── styles/
│       └── global.css         # Global styles
├── scripts/
│   └── headshot.mjs           # Generates public/images/dom-headshot-*.webp
├── public/
│   ├── images/                # Pre-sized portrait (generated)
│   ├── og-image.png
│   ├── robots.txt
│   └── llms.txt
└── astro.config.mjs
```

## Deployment

Configured for Vercel with static output. Pushes to `main` auto-deploy.

```bash
# Build locally
npm run build

# Output in .vercel/output/static/
```

## License

© 2024 Dom Garaventa. All rights reserved.
