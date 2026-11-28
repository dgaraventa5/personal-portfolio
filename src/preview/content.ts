import { getCollection } from 'astro:content';
import type { MarkdownHeading } from 'astro';
import { allTimelineEvents, getEventsByYear, type TimelineEvent } from '../data/timeline';

// Preview-only content layer: real published entries first, then clearly
// labeled sample entries from ./samples so list and detail layouts can be judged.

interface Entry {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  coverImage?: string;
  sample: boolean;
  readingMinutes: number;
  headings: MarkdownHeading[];
  Content: any;
}

export interface PreviewProject extends Entry {
  date: string;
  featured: boolean;
  link?: string;
}

export interface PreviewPost extends Entry {
  date: Date;
}

interface MdxModule {
  frontmatter: Record<string, any>;
  Content: any;
  getHeadings: () => MarkdownHeading[];
}

const sampleProjects = import.meta.glob<MdxModule>('./samples/projects/*.mdx', { eager: true });
const sampleProjectSource = import.meta.glob<string>('./samples/projects/*.mdx', {
  eager: true,
  query: '?raw',
  import: 'default',
});
const samplePosts = import.meta.glob<MdxModule>('./samples/posts/*.mdx', { eager: true });
const samplePostSource = import.meta.glob<string>('./samples/posts/*.mdx', {
  eager: true,
  query: '?raw',
  import: 'default',
});

const readingMinutes = (text = '') =>
  Math.max(1, Math.round(text.replace(/^---[\s\S]*?---/, '').split(/\s+/).filter(Boolean).length / 230));

const slugFromPath = (path: string) => path.split('/').pop()!.replace(/\.mdx?$/, '');

export async function getPreviewProjects(): Promise<PreviewProject[]> {
  const real = await Promise.all(
    (await getCollection('projects'))
      .filter((p) => !p.data.draft)
      .map(async (entry) => {
        const { Content, headings } = await entry.render();
        return {
          ...entry.data,
          slug: entry.slug,
          sample: false,
          readingMinutes: readingMinutes(entry.body),
          headings,
          Content,
        };
      }),
  );

  const samples = Object.entries(sampleProjects).map(([path, mod]) => {
    const fm = mod.frontmatter;
    return {
      slug: slugFromPath(path),
      title: fm.title,
      date: String(fm.date),
      summary: fm.summary,
      tags: fm.tags ?? [],
      coverImage: fm.coverImage,
      featured: Boolean(fm.featured),
      link: fm.link,
      sample: true,
      readingMinutes: readingMinutes(sampleProjectSource[path]),
      headings: mod.getHeadings(),
      Content: mod.Content,
    };
  });

  return [...real, ...samples].sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPreviewPosts(): Promise<PreviewPost[]> {
  const real = await Promise.all(
    (await getCollection('posts'))
      .filter((p) => !p.data.draft)
      .map(async (entry) => {
        const { Content, headings } = await entry.render();
        return {
          ...entry.data,
          slug: entry.slug,
          sample: false,
          readingMinutes: readingMinutes(entry.body),
          headings,
          Content,
        };
      }),
  );

  const samples = Object.entries(samplePosts).map(([path, mod]) => {
    const fm = mod.frontmatter;
    return {
      slug: slugFromPath(path),
      title: fm.title,
      date: new Date(fm.date),
      summary: fm.summary,
      tags: fm.tags ?? [],
      coverImage: fm.coverImage,
      sample: true,
      readingMinutes: readingMinutes(samplePostSource[path]),
      headings: mod.getHeadings(),
      Content: mod.Content,
    };
  });

  return [...real, ...samples].sort((a, b) => b.date.getTime() - a.date.getTime());
}

export function neighbors<T extends { slug: string }>(list: T[], slug: string) {
  const i = list.findIndex((item) => item.slug === slug);
  return { prev: i > 0 ? list[i - 1] : undefined, next: i < list.length - 1 ? list[i + 1] : undefined };
}

export const timeline = allTimelineEvents;
export const timelineByYear = getEventsByYear();

const companyOf = (e: TimelineEvent) => e.title.match(/ at (.+)$/)?.[1];

export const currentRoles = [
  { role: 'Head of Growth Marketing & Product Marketing', org: 'Uniswap Labs' },
  { role: 'Marketing contracting', org: 'Available Warehouses' },
];

export const previousCompanies = [
  ...new Set(
    timeline
      .filter((e) => e.type === 'career')
      .map(companyOf)
      .filter((c): c is string => Boolean(c) && c !== 'Uniswap Labs'),
  ),
].slice(0, 4);

export const timelineYears = timeline.map((e) => e.year);
export const timelineSpan = { from: Math.min(...timelineYears), to: Math.max(...timelineYears) };

export const eventTypes = ['career', 'education', 'milestone', 'personal'] as const;

export const monthName = (month?: number, style: 'short' | 'long' = 'short') =>
  month ? new Date(2000, month - 1).toLocaleDateString('en-US', { month: style }) : '';

export const formatDate = (date: Date, style: 'short' | 'long' | 'iso' = 'short') => {
  if (style === 'iso') return date.toISOString().slice(0, 10);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
};

export const paragraphs = (text: string) => text.split(/\n\n+/).map((p) => p.trim()).filter(Boolean);

// Deterministic pseudo-random sequence for generative cover art.
export function seeded(key: string) {
  let h = 2166136261;
  for (const ch of key) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

export const pad = (n: number, width = 2) => String(n).padStart(width, '0');
