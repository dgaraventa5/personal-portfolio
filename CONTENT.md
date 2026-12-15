# Content Management

This site uses Astro Content Collections for managing blog posts and case studies.

## Adding a Blog Post

Create a new file in `src/content/posts/` with the `.mdx` extension:

```mdx
---
title: "Your Post Title"
date: 2024-11-28
summary: "A brief summary of your post (shown in lists)"
tags: ["Marketing", "Growth", "Crypto"]
cover: "../../assets/covers/your-post.jpg"   # optional
coverAlt: "What the image shows"            # required when cover is set
draft: false
---

Your content here in Markdown or MDX format...

## Headings work great

You can use all standard Markdown features:
- Lists
- **Bold** and *italic*
- [Links](https://example.com)
- Code blocks
- Images
```

## Adding a Case Study / Project

Create a new file in `src/content/projects/` with the `.mdx` extension:

```mdx
---
title: "Project Title"
date: "2024"
summary: "Brief description of the project"
tags: ["Growth", "Product Marketing", "B2B"]
featured: true
draft: false
link: "https://optional-external-link.com"
cover: "../../assets/covers/project-title.jpg"   # optional
coverAlt: "What the image shows"                # required when cover is set
---

## Overview

Your case study content...

## Challenge

What problem were you solving?

## Solution

How did you approach it?

## Results

What was the impact?
```

## Front Matter Fields

### Posts
- `title` (required): Post title
- `date` (required): Publication date (YYYY-MM-DD)
- `summary` (required): Short description
- `tags` (optional): Array of tags
- `cover` (optional): Cover image, see [Cover images](#cover-images)
- `coverAlt` (required with `cover`): Alt text for the cover
- `draft` (optional): Set to `true` to hide from production build

### Projects
- `title` (required): Project title
- `date` (required): Year or full date
- `summary` (required): Short description
- `tags` (optional): Array of tags
- `featured` (optional): Show on homepage
- `draft` (optional): Set to `true` to hide from production build
- `link` (optional): External project URL
- `cover` (optional): Cover image, see [Cover images](#cover-images)
- `coverAlt` (required with `cover`): Alt text for the cover

## Cover images

Posts and case studies can have an optional cover image. When an entry has one, it appears:

- as a small thumbnail at the right of the entry's row on the homepage and on `/work` or `/blog`
- as a hero image under the title on the entry's own page

Entries without a cover keep the text-only row.

- **Where to put the file:** anywhere under `src/`. `src/assets/covers/` keeps them together.
- **How to reference it:** set `cover` to a path relative to the `.mdx` file, e.g. `"../../assets/covers/uniswap-wallet.jpg"`. Remote URLs and files in `public/` are not supported, because covers go through `astro:assets`.
- **Formats:** JPG, PNG, WebP or AVIF. Use at least 1600px wide so the hero stays sharp. Astro generates resized WebP files and lazy-loads the thumbnails.
- **Crop:** thumbnails are cropped to 3:2 and heroes to 16:9, from the center, so keep the subject near the middle.
- **Treatment:** thumbnails get an ink-blue duotone so mixed images read as a set, and return to full color on hover or keyboard focus. Heroes show in full color.
- **Alt text:** `coverAlt` is required whenever `cover` is set, and the build fails without it. It is used on the hero; the thumbnails are decorative because the row's title already names the entry.

## Draft Content

Set `draft: true` in the front matter to exclude content from the production build while keeping it in the repository for later. Drafts are also left out of the sitemap, RSS feed, `llms.txt` and the generated social cards.

## SEO for new content

Every published post and case study gets a unique title, meta description, canonical URL, Open Graph/Twitter card and JSON-LD entry automatically. You only need to write good front matter.

- **`title`:** the page title becomes `{title} – Dom Garaventa` (posts) or `{title} – Case study by Dom Garaventa` (projects). Keep it specific and under ~60 characters when you can.
- **`summary`:** used as the meta description, the Open Graph description and the short blurb in lists and `llms.txt`. Write one clear sentence (about 120–160 characters) that states what the piece is about. Do not invent metrics.
- **`date`:** posts use a full date (`YYYY-MM-DD`); case studies use a year string (`"2024"`). Dates feed JSON-LD and the social card kicker.
- **`tags`:** become `keywords` in structured data and show on the page. Prefer the same vocabulary as existing entries (Growth, Product Marketing, Crypto, DeFi, etc.).
- **`cover` / `coverAlt`:** when both are set, the cover appears as the list thumbnail and page hero, and the social card uses it (duotoned) beside the title. Without a cover, the card is text-only on paper. Always write real alt text for `coverAlt`.
- **Body:** start with a short factual lede that could stand alone if quoted. Use one `h1` (the template provides it) and `h2`/`h3` for sections. Link related case studies, Timeline entries or posts where it helps.

Site-wide facts (name, job title, employer, location, social profiles) live in `src/data/config.ts`. The About copy on the homepage and the third-person bio in `src/data/bio.ts` must stay in sync; `llms.txt` / `llms-full.txt` are generated from those files plus the timeline.

## Building

Run `npm run build` to generate the static site. Draft content will be excluded from the production build.
