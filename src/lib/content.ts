import { getCollection } from 'astro:content';
import { allTimelineEvents, type TimelineEvent } from '../data/timeline';

export const readingMinutes = (text = '') =>
  Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 230));

export async function getProjects() {
  return (await getCollection('projects'))
    .filter((p) => !p.data.draft)
    .sort((a, b) => b.data.date.localeCompare(a.data.date));
}

/** Homepage feature: prefer a published featured entry, else the strongest draft. */
export async function getFeaturedProject() {
  const all = await getCollection('projects');
  const byDate = (a: (typeof all)[number], b: (typeof all)[number]) => b.data.date.localeCompare(a.data.date);
  const pick = (list: typeof all) => {
    const featured = list.filter((p) => p.data.featured).sort(byDate);
    return featured[0] ?? [...list].sort(byDate)[0];
  };
  return pick(all.filter((p) => !p.data.draft)) ?? pick(all) ?? null;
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

const companyOf = (e: TimelineEvent) => e.title.match(/ at (.+)$/)?.[1];

// Full-time roles since 2017, newest first. Each role ends when the next one starts; the newest is current.
const careerEvents = allTimelineEvents
  .filter((e) => e.type === 'career' && e.year >= 2017 && companyOf(e))
  .sort((a, b) => b.year * 12 + (b.month ?? 1) - (a.year * 12 + (a.month ?? 1)));

const monthYear = (e: TimelineEvent) => [monthName(e.month), e.year].filter(Boolean).join(' ');

export const roles = careerEvents.map((e, i) => {
  const next = i === 0 ? undefined : careerEvents[i - 1];
  const end = next?.year;
  return {
    id: e.id,
    title: e.title.replace(/ at .+$/, ''),
    org: companyOf(e)!,
    years: end === undefined ? `${e.year} – Now` : end === e.year ? `${e.year}` : `${e.year} – ${end}`,
    /** e.g. "December 2024 – August 2026" */
    span: `${monthYear(e)} – ${next ? monthYear(next) : 'present'}`,
    description: e.description,
    current: i === 0,
  };
});

export const socialLinks = (links: { platform: string; url: string }[]) =>
  links.map((l) => ({ href: l.url, label: l.platform === 'Twitter' ? 'X' : l.platform }));
