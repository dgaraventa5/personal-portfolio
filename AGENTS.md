# Agent Instructions

This is Dom Garaventa's personal portfolio site, rebuilt on Astro from a Vite+React SPA.

## Skills (read these first for visual or copy work)

- `.claude/skills/frontend-design/SKILL.md` (mirrored at `.cursor/skills/frontend-design/`) - distinctive frontend design process and anti-defaults.
- `.claude/skills/portfolio-design/SKILL.md` (mirrored at `.cursor/skills/portfolio-design/`) - this site's brief, tokens, Dom's hard rules, and voice.

For any layout, type, color, or homepage/copy change, read both skills, then screenshot and self-critique before committing.

Keep `.claude/skills/portfolio-design/SKILL.md` and `.cursor/skills/portfolio-design/SKILL.md` identical.

## Site Structure

- **Framework**: Astro 4.x with static output
- **Styling**: Plain CSS in `src/styles/global.css`. Light theme only (`color-scheme: light`). White ground `#ffffff`, steel accent `#475569`
- **Content**: Astro Content Collections for posts and projects
- **Fonts**: Switzer (self-hosted in `public/fonts/`) and Geist Mono (self-hosted via Fontsource)
- **Deployment**: Vercel (static). Build output: `.vercel/output/static/`

Routes:

- `/` Home
- `/work/` and `/work/[slug]/` Case studies
- `/blog/` and `/blog/[slug]/` Writing
- `/timeline/` Timeline (coming soon). `/lore` redirects here
- `/rss.xml`, `/llms.txt`, `/llms-full.txt`

## Design

Tokens live in `src/styles/global.css`. Do not invent a parallel palette.

- Switzer on white. Steel-gray accents. Steel-tinted thumbnails. Light mode only
- 12-column grid, hairline rules, no cards, shadows, or decorative gradients
- The only icons are the monochrome social icons in the nav (and under the homepage intro on small screens)
- Keep text colors at WCAG AA or better

Standing rules:

- No warm paper, beige, or cream backgrounds
- No ink blue
- No serif fonts
- No em dashes
- No italics
- No callouts
- Keep changes minimal

## Content Management

See `CONTENT.md` for detailed instructions on adding content.

Blog posts go in `src/content/posts/` and case studies in `src/content/projects/`. Both use MDX with YAML frontmatter.

## Development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # Build to .vercel/output/static/
npm run preview
npm run headshot   # Regenerates public/images/dom-headshot-*.webp
```

## Git Configuration

All commits must use:

- Email: `20175478+dgaraventa5@users.noreply.github.com`
- Name: `Dom Garaventa`

Never use Dom's real email.

Work on a branch. Open a pull request against `main`. Do not push directly to `main` without Dom's approval. Pushes to `main` auto-deploy.

## Notes

- Draft content (`draft: true`) is excluded from production builds
- Timeline data is in `src/data/timeline.ts` (TypeScript, not a content collection). The Timeline page is currently a coming-soon placeholder
- Site facts (name, role, employer, location, socials) live in `src/data/config.ts`
- Homepage About copy and `src/data/bio.ts` must stay in sync
- No secrets, API keys, or paid services in the repository
