export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  image: string;
  tags: string[];
  category: "marketing" | "crypto" | "sideproject" | "other";
  date: string;
  link?: string;
  caseStudyLink?: string;
  featured: boolean;
}

export interface TimelineEvent {
  id: string;
  year: number;
  month?: number;
  title: string;
  description: string;
  type: "career" | "personal" | "milestone" | "education";
  image?: string;
  tags: string[];
  links?: { label: string; url: string }[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: "marketing" | "crypto" | "friday" | "other";
  tags: string[];
  readTime: number;
  featured: boolean;
  coverImage?: string;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  tagline: string;
  description: string;
  email?: string;
  socialLinks: SocialLink[];
}
