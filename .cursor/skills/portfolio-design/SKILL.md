---
name: portfolio-design
description: Use for any visual or copy change to Dom Garaventa's portfolio site
---

# Portfolio Design - Dom Garaventa

Read `.claude/skills/frontend-design/SKILL.md` (or the `.cursor/skills/` mirror) together with this brief before changing layout, type, color, or copy. Take screenshots and self-critique before committing.

Keep `.claude/skills/portfolio-design/SKILL.md` and `.cursor/skills/portfolio-design/SKILL.md` identical.

## Subject, audience, job

- **Subject:** Personal portfolio for Dom Garaventa, Head of Marketing at Uniswap Labs. A technical marketer and operator: builds growth systems, ships campaigns, runs the work himself when needed.
- **Audience:** Recruiters, founders, and crypto/tech peers.
- **Job:** Show work (case studies), writing, and a clear sense of who Dom is. Not a resume wall or a brand manifesto.

## Design system (as implemented)

Tokens live in `src/styles/global.css`. Do not invent a parallel palette.

The live site is Switzer on white, with steel-gray accents, steel-tinted thumbnails, and light mode only.

### Color

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#ffffff` | Page ground |
| `--wash` | `#f3f5f8` | List-row hover fill |
| `--ink` | `#0d1117` | Primary text |
| `--ink-2` | `#334155` | Secondary running text |
| `--muted` | `#5b6678` | Meta, quiet labels, homepage name |
| `--accent` | `#475569` | Steel gray, the only accent |
| `--steel-soft` | `#94a3b8` | Resting underline on links |
| `--rule` | `#dfe3e9` | Hairline rules |
| `--rule-strong` | `#7d899b` | Stronger rules |
| `--select` | `rgb(71 85 105 / 0.16)` | Selection wash |
| `--duo` | `#475569` | Thumbnail steel tint |

Light mode only (`color-scheme: light`). Theme color is `#ffffff`. No dark theme.

In-text links rest in `--accent` with a `--steel-soft` underline and turn `--ink` on hover. Nav and index rows stay ink until hover.

### Type

- **Sans:** Switzer (`--sans`), self-hosted from `public/fonts/` at weights 400, 500, and 600. Used for all UI, titles, and body text.
- **Mono:** Geist Mono (`--mono`), self-hosted via Fontsource. Used for years, tags, labels, and other small meta.
- Scale tokens: `--t-label` 12px, `--t-meta` 13.5px, `--t-small` 15px, `--t-body` 17px, `--t-title` 20px, `--t-lead` 22px, `--t-headline` `clamp(28px, 2.6vw, 32px)`, `--t-figure` `clamp(32px, 3vw, 40px)`, `--t-display` `clamp(40px, 4.4vw, 56px)`.
- Body line-height is 1.6. No italics anywhere.

### Layout and chrome

- 12-column grid. `--margin` 32px and `--gutter` 24px on desktop; both 16px at 760px and below.
- Hairline rules. No cards, shadows, or decorative gradients. Thumbnails, the portrait, and focus rings use a 2px radius.
- Nav: name on the left, then Work, Writing, Timeline, then monochrome social icons. Uniswap does not appear in the nav.
- Homepage order: intro, About, Experience, Case studies, Writing.
- Intro: square full-color headshot, small muted name, then larger plain intro copy. On screens 640px and below, the name hides, the headshot sits beside the lead, and social icons move under the lead.
- Experience is a hairline logo grid under About: 5 columns when the section is wide enough, 2 columns otherwise. Tiles are not links. Timeline is currently a coming-soon page.
- Case study and writing lists use year, title, and meta. When an entry has a cover, `Thumb.astro` adds a 3:2 thumbnail on the right (`--thumb-w` 144px, 96px on small screens).
- Thumbnails: grayscale with a light steel cast (`--duo-filter` plus a `--duo` layer blended with `screen`). They return to full color on hover or keyboard focus. The homepage headshot and case study / post heroes stay full color.
- Case study pages include a facts row under the title (year, disciplines, reading time, link). Do not add callouts, facts rows, or stat chips to the homepage hero.
- Motion: homepage intro reveals line by line once on load; list rows get a wash fill, a 6px title shift, and an arrow on hover; pages crossfade in 200ms. Under `prefers-reduced-motion`, everything shows its final state.
- Build output: `.vercel/output/static/`.

## Hard rules from Dom

- No warm paper, beige, or cream backgrounds.
- No ink blue.
- No serif fonts.
- No em dashes. Use hyphens.
- No italics.
- No callouts.
- Keep changes minimal.
- No big self-important display headline in the hero.
- No callouts, facts rows, or stat chips in the hero.
- No featured case study block under or in the hero. Case studies stay in Work.
- No single-word or single-phrase accents in the hero intro.
- No resume trait lists ("technical, operational, scrappy...").
- Never mention Friday.
- Uniswap does not appear in the nav. The role may appear in body copy and inline links.
- Hero shape: small muted name, then larger plain intro copy beside a full-color headshot.

## Voice

Short punchy lines. Flat opinions. Credits the team. Understated. Never sells Dom as a brand. Plain and direct. No em dashes. No fluff.

## Process

1. Read the frontend-design skill and this brief.
2. Prefer changing tokens and structure in `src/styles/global.css` and the relevant Astro pages. Keep the system coherent. Keep changes minimal.
3. Run the site, screenshot desktop and mobile, critique against this brief, then commit.
4. Work on a branch and open a pull request. Do not push directly to `main` without Dom's approval. Pushes to `main` auto-deploy.
5. Commits use `20175478+dgaraventa5@users.noreply.github.com` and the name `Dom Garaventa`. Never use Dom's real email.
