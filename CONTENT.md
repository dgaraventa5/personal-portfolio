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
- `draft` (optional): Set to `true` to hide from production build

### Projects
- `title` (required): Project title
- `date` (required): Year or full date
- `summary` (required): Short description
- `tags` (optional): Array of tags
- `featured` (optional): Show on homepage
- `draft` (optional): Set to `true` to hide from production build
- `link` (optional): External project URL

## Draft Content

Set `draft: true` in the front matter to exclude content from the production build while keeping it in the repository for later.

## Building

Run `npm run build` to generate the static site. Draft content will be excluded from the production build.
