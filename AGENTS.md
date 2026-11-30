# Agent Instructions

This is Dom Garaventa's personal portfolio site, rebuilt on Astro from a Vite+React SPA.

## Skills (read these first for visual or copy work)

- `.claude/skills/frontend-design/SKILL.md` (mirrored at `.cursor/skills/frontend-design/`) - distinctive frontend design process and anti-defaults.
- `.claude/skills/portfolio-design/SKILL.md` (mirrored at `.cursor/skills/portfolio-design/`) - this site's brief, tokens, Dom's hard rules, and voice.

For any layout, type, color, or homepage/copy change, read both skills, then screenshot and self-critique before committing.

## Site Structure

- **Framework**: Astro 4.x with static output
- **Styling**: Plain CSS in `src/styles/global.css`; light theme only (`color-scheme: light`), warm paper ground `#F6F5F1`, one ink-blue accent `#1F3D8A`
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
- Design: editorial and typographic; hairline rules, a 12-column grid, no cards, shadows or gradients. The only icons are the monochrome social icons in the nav. Keep text colors at WCAG AA or better
- No secrets, API keys, or paid services in the repository
