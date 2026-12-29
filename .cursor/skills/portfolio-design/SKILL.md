---
name: portfolio-design
description: Use for any visual or copy change to Dom Garaventa's portfolio site
---

# Portfolio Design - Dom Garaventa

Read `.claude/skills/frontend-design/SKILL.md` (or the `.cursor/skills/` mirror) together with this brief before changing layout, type, color, or copy. Take screenshots and self-critique before committing.

## Subject, audience, job

- **Subject:** Personal portfolio for Dom Garaventa, Head of Marketing at Uniswap Labs. A technical marketer / operator: builds growth systems, ships campaigns, runs the work himself when needed.
- **Audience:** Recruiters, founders, and crypto/tech peers.
- **Job:** Show work (case studies), writing, and a clear sense of who Dom is - not a résumé wall or a brand manifesto.

## Design system (as implemented)

Tokens live in `src/styles/global.css`. Do not invent a parallel palette.

### Color

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#ffffff` | White ground |
| `--wash` | `#f3f5f8` | Faint steel wash for rare fills |
| `--ink` | `#0d1117` | Primary text |
| `--ink-2` | `#334155` | Secondary running text |
| `--muted` | `#5b6678` | Meta, quiet labels (AA on white) |
| `--accent` | `#475569` | Steel - the only accent |
| `--steel-soft` | `#94a3b8` | Link underlines |
| `--rule` | `#dfe3e9` | Hairline rules |
| `--rule-strong` | `#7d899b` | Stronger rules, dot outlines |
| `--select` | `rgb(71 85 105 / 0.16)` | Selection wash |
| `--duo` | `#475569` | Thumbnail steel tint |

Light mode only (`color-scheme: light`). No dark theme. No beige, cream, or paper grounds.

### Type

- **Sans:** Switzer (`--sans`), self-hosted in `public/fonts/` at 400/500/600 - used for everything.
- **Mono:** Geist Mono (`--mono`) - only for small data labels on index rows and case study pages. Do not add it to new components; the Timeline uses none.
- Scale tokens: `--t-label` 12px, `--t-meta` 13.5px, `--t-small` 15px, `--t-body` 17px, `--t-title` 20px, `--t-lead` 22px, `--t-headline` 28-32px, `--t-display` 40-56px (rare).

### Layout and chrome

- 12-column grid, hairline rules, no cards / shadows / decorative gradients.
- Social icons top-right in the nav (monochrome SVG only).
- Subpage headers (`.page-head`) are compact: title at `--t-headline`, about 56px above and 28px below. The title is a label for the page, not a banner.
- Homepage Experience section is a grid of product-logo tiles; full role history lives on the Timeline page.
- Case study / writing list thumbnails use the grayscale steel duotone; the homepage headshot stays full color.
- Build output: `.vercel/output/static/`.

### Timeline page

`src/pages/timeline.astro`, `src/components/LoreTimeline.astro`, data in `src/data/timeline.ts`.

- Newest first. Centered rail on desktop with entries alternating left and right; single column with a sticky year below 961px.
- One entry on screen at a time. Entries follow one another down the rail with a gap of 32% of the viewport height, and the script fades each one in and out with scroll position.
- Rail: one hairline, a fill that tracks scroll, dots in the single accent color, plain-text year labels for years that have an entry, one tick per year boundary.
- Each entry shows date, title, company and body. Dots and titles link to the entry.
- A small outlined round button, bottom-right, jumps to the oldest entry and turns round there to lead back to the top.
- No-JS falls back to a plain stacked list; reduced motion keeps the fades and drops the movement.

## Hard rules from Dom

- No big self-important display headline in the hero.
- No callouts, facts rows, or stat chips in the hero.
- No featured case study block under / in the hero (case studies stay in Work).
- No italics or single-word / single-phrase accents in the hero intro.
- No em dashes - use hyphens.
- No italics, no callouts, no beige/cream backgrounds, anywhere. Keep it restrained.
- No résumé trait lists ("technical, operational, scrappy...").
- Never mention Friday.
- Uniswap does not appear in the nav (role may appear in body copy and inline links).
- Hero shape is paco.me-style: small muted name, then larger plain intro copy beside a full-color headshot.

## Things Dom has rejected as AI-looking

These were built and removed. Do not bring them back.

- Filter tabs or chip rows, with or without counts and colored dots.
- Pill or capsule badges (the old year pills).
- All-caps, letter-spaced, monospace category labels.
- A color per category. One dot color only.
- A fixed year index down the side of the page.
- A header that is a large title in a large empty band.
- Many entries on screen at once, side by side. Text overload reads as clutter.

The test: every element is there because this page's content needs it, not because pages like this usually have one.

## Voice

Short punchy lines. Flat opinions. Credits the team. Understated - never sells Dom as a brand.

## Process

1. Read the frontend-design skill and this brief.
2. Prefer changing tokens and structure in `src/styles/global.css` and the relevant Astro pages; keep the system coherent.
3. Run the site, screenshot desktop and mobile, critique against this brief, then commit.
4. Commits use `20175478+dgaraventa5@users.noreply.github.com` and the name `Dom Garaventa`. Check `git config user.email` first; a fresh container may not have it set.
