# Agent Instructions

This is Dom Garaventa's personal portfolio site, rebuilt on Astro from a Vite+React SPA.

## Site Structure

- **Framework**: Astro 4.x with static output
- **Styling**: Plain CSS in `src/styles/global.css`; warm paper ground, one ink-blue accent (#1F3D8A light, #9FB4EC dark), light and dark themes via `data-theme` on `<html>`
- **Content**: Astro Content Collections for posts and projects
- **Fonts**: Source Serif 4 and Hanken Grotesk (self-hosted via Fontsource)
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
- Design: editorial and typographic; hairline rules, a 12-column grid, no cards, shadows, gradients or icons. Keep text colors at WCAG AA or better in both themes
- No secrets, API keys, or paid services in the repository
