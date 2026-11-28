# Agent Instructions

This is Dom Garaventa's personal portfolio site, rebuilt on Astro from a Vite+React SPA.

## Site Structure

- **Framework**: Astro 4.x with static output
- **Styling**: Tailwind CSS, custom design system (dark-first, International Blue accent #0047AB)
- **Content**: Astro Content Collections for posts and projects
- **Fonts**: Geist Sans & Mono (self-hosted via fontsource)
- **Deployment**: Vercel (static)

## Content Management

See `CONTENT.md` for detailed instructions on adding content.

Blog posts go in `src/content/posts/` and case studies in `src/content/projects/`. Both use MDX with YAML frontmatter.

## Development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # Build to .vercel/output/static/
```

## Git Configuration

All commits must use:
- Email: `20175478+dgaraventa5@users.noreply.github.com`
- Name: `Dom Garaventa`

This is already configured in this repository.

## Notes

- Draft content (draft: true) is excluded from production builds
- Timeline data is in `src/data/timeline.ts` (TypeScript, not content collection)
- Design: 0 border radius, dark-first, Swiss/minimalist aesthetic
- No secrets, API keys, or paid services in the repository
