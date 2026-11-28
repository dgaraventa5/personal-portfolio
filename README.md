# Dom Garaventa - Personal Portfolio

Personal website and portfolio built with Astro, showcasing marketing and growth work from Uniswap Labs, Dapper Labs, Electronic Arts, and more.

## Tech Stack

- **Framework**: [Astro](https://astro.build) 4.x (static site generation)
- **Styling**: Tailwind CSS with custom design system
- **Content**: Astro Content Collections (Markdown/MDX)
- **Fonts**: Geist Sans & Geist Mono (self-hosted via fontsource)
- **Deployment**: Vercel (static)

## Design

Dark-first minimalist design system inspired by Swiss typography:

- Background: `#050505`
- Accent: International Blue `#0047AB`
- Typography: Geist font family
- Zero border radius throughout
- Uppercase mono labels
- Tight letter spacing on headings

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
```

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
├── public/
│   ├── dom-headshot.jpg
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

# Output in dist/
```

## License

© 2024 Dom Garaventa. All rights reserved.
