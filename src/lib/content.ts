import { getCollection } from 'astro:content';
import { allTimelineEvents, type TimelineEvent } from '../data/timeline';

export const readingMinutes = (text = '') =>
  Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 230));

/**
 * Vercel preview deploys (and `SHOW_DRAFTS=1` locally) also build draft case
 * study pages, unlisted and noindexed, so Timeline links can be reviewed.
 * Production never builds them.
 */
export const buildDraftProjects =
  process.env.VERCEL_ENV === 'preview' || process.env.SHOW_DRAFTS === '1';

export async function getProjects({ includeDrafts = false } = {}) {
  return (await getCollection('projects'))
    .filter((p) => includeDrafts || !p.data.draft)
    .sort((a, b) => b.data.date.localeCompare(a.data.date));
}

export async function getPosts() {
  return (await getCollection('posts'))
    .filter((p) => !p.data.draft)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function neighbors<T extends { slug: string }>(list: T[], slug: string) {
  const i = list.findIndex((item) => item.slug === slug);
  return { prev: i > 0 ? list[i - 1] : undefined, next: i < list.length - 1 ? list[i + 1] : undefined };
}

export const monthName = (month?: number, style: 'short' | 'long' = 'long') =>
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

export const paragraphs = (text: string) =>
  text
    .split(/\n\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

const formatMonthYear = (d: { year: number; month?: number }) =>
  [monthName(d.month), d.year].filter(Boolean).join(' ');

const endLabel = (e: TimelineEvent) => {
  if (e.end === 'present') return 'present';
  if (e.end) return formatMonthYear(e.end);
  return undefined;
};

// Full-time work roles since 2017, newest first (array order in timeline.ts).
const careerEvents = allTimelineEvents.filter(
  (e) => e.tag === 'Work' && e.org && e.start.year >= 2017,
);

export const roles = careerEvents.map((e, i) => {
  const end = endLabel(e);
  const startYear = e.start.year;
  const endYear = e.end === 'present' ? undefined : e.end?.year;
  return {
    id: e.id,
    title: e.title,
    org: e.org!,
    years:
      endYear === undefined
        ? `${startYear} – Now`
        : endYear === startYear
          ? `${startYear}`
          : `${startYear} – ${endYear}`,
    /** e.g. "December 2024 – July 2026" */
    span: `${formatMonthYear(e.start)} – ${end ?? 'present'}`,
    description: e.body ?? '',
    current: e.end === 'present' || i === 0,
  };
});

export const socialLinks = (links: { platform: string; url: string }[]) =>
  links.map((l) => ({ href: l.url, label: l.platform === 'Twitter' ? 'X' : l.platform }));
