---
name: portfolio-design
description: Use for any visual or copy change to Dom Garaventa's portfolio site
---

# Portfolio Design — Dom Garaventa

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
| `--bg` | `#f6f5f1` | Warm paper ground |
| `--ink` | `#1a1a18` | Primary text |
| `--ink-2` | `#3b3a36` | Secondary running text |
| `--muted` | `#6b6860` | Meta, quiet labels |
| `--rule` | `rgb(26 26 24 / 0.14)` | Hairline rules |
| `--rule-strong` | `rgb(26 26 24 / 0.38)` | Stronger rules / underlines |
| `--accent` | `#1f3d8a` | Ink blue - the only accent |
| `--accent-rule` | `rgb(31 61 138 / 0.38)` | Accent underlines |
| `--select` | `rgb(31 61 138 / 0.16)` | Selection wash |
| `--duo` | `#1f3d8a` | Thumbnail duotone tint |

Light mode only (`color-scheme: light`). No dark theme.

### Type

- **Serif:** Source Serif 4 Variable (`--serif`) - names, titles, editorial moments.
- **Sans:** Hanken Grotesk Variable (`--sans`) - UI, running text, nav.
- Scale tokens: `--t-meta` 13.5px, `--t-small` 15px, `--t-body` 17px, `--t-lead` 20px, `--t-title` 25px, plus display/manifesto clamps for rare large moments (not the homepage hero).

### Layout and chrome

- 12-column grid, hairline rules, no cards / shadows / decorative gradients.
- Social icons top-right in the nav (monochrome SVG only).
- Homepage Experience section sits at the bottom as a clickable product-logo tile carousel (not a marquee); full role history lives on the Lore timeline page.
- Case study / writing list thumbnails may use the ink-blue duotone; the homepage headshot stays full color.
- Build output: `.vercel/output/static/`.

## Hard rules from Dom

- No big self-important display headline in the hero.
- No callouts, facts rows, or stat chips in the hero.
- No featured case study block under / in the hero (case studies stay in Work).
- No italics or single-word / single-phrase accents in the hero intro.
- No em dashes - use hyphens.
- No résumé trait lists ("technical, operational, scrappy...").
- Never mention Friday.
- Uniswap does not appear in the nav (role may appear in body copy and inline links).
- Hero shape is paco.me-style: small muted name, then larger plain intro copy beside a full-color headshot.

## Voice

Short punchy lines. Flat opinions. Credits the team. Understated - never sells Dom as a brand.

## Process

1. Read the frontend-design skill and this brief.
2. Prefer changing tokens and structure in `src/styles/global.css` and the relevant Astro pages; keep the system coherent.
3. Run the site, screenshot desktop and mobile, critique against this brief, then commit.
4. Commits use `20175478+dgaraventa5@users.noreply.github.com`.
