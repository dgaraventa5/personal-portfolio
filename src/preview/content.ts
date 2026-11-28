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

export const pad = (n: number, width = 2) => String(n).padStart(width, '0');

// Career geometry derived from the Lore data. A role runs from its start month
// to the next role's start month; the latest role runs to the build date.
export interface Ym {
  y: number;
  m: number;
}

export interface Role {
  id: string;
  title: string;
  org: string;
  start: Ym;
  end: Ym;
  current: boolean;
  months: number;
  lede: string;
}

export interface Stint {
  org: string;
  start: Ym;
  end: Ym;
  current: boolean;
  months: number;
  roles: Role[];
}

export interface Marker {
  id: string;
  label: string;
  kind: 'education' | 'milestone' | 'personal' | 'career';
  start: Ym;
  months: number;
  note: string;
}

const built = new Date();
export const today: Ym = { y: built.getUTCFullYear(), m: built.getUTCMonth() + 1 };
export const monthIndex = ({ y, m }: Ym) => y * 12 + (m - 1);
const monthsBetween = (a: Ym, b: Ym) => monthIndex(b) - monthIndex(a);
const firstSentence = (text: string) => text.split(/(?<=[.!?])\s/)[0];
const roleTitle = (e: TimelineEvent) => e.title.replace(/ at .+$/, '');

const careerEvents = timeline
  .filter((e) => e.type === 'career' && e.year >= 2017 && companyOf(e))
  .sort((a, b) => a.year * 12 + (a.month ?? 1) - (b.year * 12 + (b.month ?? 1)));

export const roles: Role[] = careerEvents.map((e, i) => {
  const start = { y: e.year, m: e.month ?? 1 };
  const next = careerEvents[i + 1];
  const end = next ? { y: next.year, m: next.month ?? 1 } : today;
  return {
    id: e.id,
    title: roleTitle(e),
    org: companyOf(e)!,
    start,
    end,
    current: !next,
    months: monthsBetween(start, end),
    lede: firstSentence(e.description),
  };
});

export const stints: Stint[] = roles.reduce<Stint[]>((acc, role) => {
  const last = acc[acc.length - 1];
  if (last && last.org === role.org) {
    last.roles.push(role);
    last.end = role.end;
    last.current = role.current;
    last.months = monthsBetween(last.start, last.end);
  } else {
    acc.push({ org: role.org, start: role.start, end: role.end, current: role.current, months: role.months, roles: [role] });
  }
  return acc;
}, []);

const eventById = (id: string) => timeline.find((e) => e.id === id)!;
const marker = (id: string, label: string, months = 0): Marker => {
  const e = eventById(id);
  return { id, label, kind: e.type, start: { y: e.year, m: e.month ?? 1 }, months, note: firstSentence(e.description) };
};

// 14 weeks, per the Lore entry.
export const bootcamp = marker('2016-bootcamp', 'Coding Dojo', 14 / 4.345);
export const sideMarkers: Marker[] = [marker('2018-pacific', 'Pacific Outerwear'), marker('2019-reforge', 'Reforge')];
export const earlyMarkers: Marker[] = [
  { ...marker('2010-sjsu', 'SJSU, B.S. Marketing'), months: monthsBetween({ y: 2010, m: 8 }, { y: 2014, m: 12 }) },
  marker('2013-plantronics', 'Plantronics'),
  marker('2013-sjsu-athletics', 'SJSU Athletics'),
  marker('2015-cisco', 'Cisco'),
];

export const tenure = (months: number, style: 'short' | 'long' = 'short') => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (style === 'short') return y ? `${y}y ${m}m` : `${m}m`;
  const part = (n: number, unit: string) => (n ? `${n} ${unit}${n === 1 ? '' : 's'}` : '');
  return [part(y, 'yr'), part(m, 'mo')].filter(Boolean).join(' ') || '0 mo';
};

export const ym = ({ y, m }: Ym, sep = '.') => `${y}${sep}${pad(m)}`;
export const ymLong = ({ y, m }: Ym) => `${monthName(m)} ${y}`;
