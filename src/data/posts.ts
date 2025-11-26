import { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    id: "post-1",
    slug: "welcome",
    title: "Welcome to My Corner of the Internet",
    excerpt: "An introduction to what I'll be writing about - marketing, growth, crypto, and building Friday.",
    content: `# Welcome

Thanks for stopping by. This is where I share my thoughts on marketing, growth strategies, the wild world of crypto, and updates on building Friday.

## What to Expect

**Marketing & Growth**: Real strategies and lessons from the trenches. No fluff, no generic advice you've read a thousand times. Just what's actually working (and what's not).

**Crypto**: My journey into web3 and DeFi. Market thoughts, protocol deep-dives, and figuring out how growth works in decentralized systems.

**Friday**: Building in public. The ups, downs, pivots, and hopefully some wins along the way.

## Why Write?

Writing forces clarity. It's easy to think you understand something until you try to explain it. This is my way of learning in public and hopefully helping others along the way.

Let's build something interesting together.`,
    date: "2024-06-15",
    category: "other",
    tags: ["Introduction", "Meta"],
    readTime: 2,
    featured: true
  },
  {
    id: "post-2",
    slug: "growth-lessons-scaling-startup",
    title: "5 Lessons from Scaling a Startup 10x",
    excerpt: "The hard-won insights from taking a company through hypergrowth. What worked, what didn't, and what I'd do differently.",
    content: `# 5 Lessons from Scaling a Startup 10x

Last year we grew from $2M to $20M ARR. Here's what I learned.

## 1. Distribution > Product (Initially)

The best product with no distribution loses to a mediocre product with great distribution every time. In the early days, spend 80% of your energy on distribution.

## 2. Build for Your Power Users

Your power users are your future. The features they want today are what everyone will want tomorrow. Listen to them obsessively.

## 3. Experimentation Beats Planning

We ran 200+ experiments last year. 95% failed. The 5% that worked drove all our growth. Build a culture that celebrates fast failures.

## 4. Brand + Performance = Magic

Performance marketing gets you started. Brand gets you sustainable advantage. The companies that win combine both from day one.

## 5. Team > Strategy

A great team with a mediocre strategy beats a mediocre team with a great strategy. Hire people smarter than you, give them context, get out of their way.

More to come on each of these...`,
    date: "2024-05-20",
    category: "marketing",
    tags: ["Growth", "Startups", "Strategy", "Lessons"],
    readTime: 8,
    featured: false
  },
  {
    id: "post-3",
    slug: "defi-summer-reflections",
    title: "Reflections on This Crypto Cycle",
    excerpt: "Where we are in the market, what's different this time, and what I'm watching closely.",
    content: `# Reflections on This Crypto Cycle

We're in an interesting spot. Not quite euphoria, not quite despair. Here's what I'm seeing.

## The Narrative Has Shifted

Last cycle was NFTs and memes. This cycle feels more fundamental - real yield, sustainable protocols, actual usage.

## DeFi is Growing Up

The protocols that survived the bear market are stronger. Better risk management, more sustainable tokenomics, actual revenue.

## What I'm Watching

- On-chain activity patterns
- Stablecoin dominance metrics
- Developer activity in key ecosystems
- Institutional flows

The macro environment is uncertain, but the infrastructure is stronger than ever.

Not financial advice. Just one person's observations.`,
    date: "2024-04-10",
    category: "crypto",
    tags: ["Crypto", "DeFi", "Market", "Analysis"],
    readTime: 6,
    featured: false
  },
  {
    id: "post-4",
    slug: "friday-month-one",
    title: "Friday: Month One",
    excerpt: "First month of building Friday in public. What worked, what didn't, and what's next.",
    content: `# Friday: Month One

It's been 30 days since I started building Friday seriously. Here's what happened.

## What I Built

- Core functionality MVP
- Landing page and basic onboarding
- First 50 beta users

## Key Learnings

**Distribution is still hard**: Even with an audience, getting people to try something new requires real value prop and persistent outreach.

**Talk to users obsessively**: The best feature ideas came from 30-minute user interviews, not my roadmap.

**Scope creep is real**: I wanted to build 20 features. Built 3. The 3 that mattered most.

## Metrics

- 50 beta users
- 40% weekly active
- Average session: 15 minutes
- NPS: 45 (not bad for v0.1)

## What's Next

Doubling down on what's working:
- Improving onboarding (too much friction)
- Adding the #1 requested feature
- Expanding beta by 100 users

Building in public is scary and energizing in equal measure. Let's see where month two takes us.

Follow along: [twitter handle]`,
    date: "2024-03-01",
    category: "friday",
    tags: ["Friday", "Side Project", "Building in Public", "Update"],
    readTime: 5,
    featured: true
  }
];

export const featuredPosts = blogPosts.filter(p => p.featured);

export const getPostsByCategory = (category: string) => {
  if (category === "all") return blogPosts;
  return blogPosts.filter(p => p.category === category);
};

export const getPostBySlug = (slug: string) => {
  return blogPosts.find(p => p.slug === slug);
};
