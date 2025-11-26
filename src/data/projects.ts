import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "project-1",
    title: "Growth Strategy Transformation",
    description: "Led comprehensive growth strategy overhaul that scaled user acquisition by 300% while reducing CAC by 40%.",
    longDescription: `## Overview\nDeveloped and executed a data-driven growth strategy for a B2B SaaS platform.\n\n## Challenge\nThe company faced plateauing growth and increasing acquisition costs.\n\n## Solution\nImplemented multi-channel attribution modeling, optimized conversion funnels, and established growth experimentation framework.\n\n## Results\n- 300% increase in qualified leads\n- 40% reduction in CAC\n- Improved LTV:CAC ratio from 2:1 to 5:1`,
    image: "/images/projects/project-1.jpg",
    tags: ["Growth", "B2B", "SaaS", "Strategy"],
    category: "marketing",
    date: "2024",
    featured: true
  },
  {
    id: "project-2",
    title: "DeFi Community Building",
    description: "Grew DeFi protocol community from 0 to 50K+ engaged members across multiple platforms.",
    image: "/images/projects/project-2.jpg",
    tags: ["Web3", "DeFi", "Community", "Growth"],
    category: "crypto",
    date: "2023",
    link: "https://example.com",
    featured: true
  },
  {
    id: "friday",
    title: "Friday - Your Side Project",
    description: "Building a tool that solves [specific problem]. Currently in beta with early users providing valuable feedback.",
    longDescription: `## What is Friday?\nFriday is [your project description].\n\n## Why I Built It\nAfter experiencing [pain point], I decided to build a solution.\n\n## Current Status\nIn active development with a growing user base.`,
    image: "/images/projects/friday.jpg",
    tags: ["Side Project", "Product", "Startup"],
    category: "sideproject",
    date: "2024",
    link: "https://friday.app",
    featured: true
  },
  {
    id: "project-3",
    title: "Brand Repositioning Campaign",
    description: "Complete brand refresh and go-to-market strategy for enterprise software company.",
    image: "/images/projects/project-3.jpg",
    tags: ["Brand", "Campaign", "Enterprise"],
    category: "marketing",
    date: "2023",
    featured: false
  },
  {
    id: "project-4",
    title: "Product-Led Growth Implementation",
    description: "Transitioned company from sales-led to product-led growth motion, implementing self-serve onboarding.",
    image: "/images/projects/project-4.jpg",
    tags: ["PLG", "Product", "Growth"],
    category: "marketing",
    date: "2022",
    featured: false
  }
];

export const featuredProjects = projects.filter(p => p.featured);

export const getProjectsByCategory = (category: string) => {
  if (category === "all") return projects;
  return projects.filter(p => p.category === category);
};
