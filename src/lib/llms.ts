import { siteConfig, location } from '../data/config';
import { bio } from '../data/bio';
import { allTimelineEvents } from '../data/timeline';
import { getPosts, getProjects, roles, socialLinks, monthName, formatDate } from './content';
import { absolute } from './seo';

const { person } = siteConfig;

const keyFacts = () => [
  `- Name: ${siteConfig.name}`,
  `- Current role: ${person.jobTitle} at ${person.employer.name} (${person.employer.url}), since ${roles[0].span.split(' – ')[0]}`,
  `- Also: Marketing contractor for ${person.contracting.name} (${person.contracting.url})`,
  `- Based in: ${location}, USA`,
  `- Education: ${person.education.name}, ${person.education.credential}`,
  `- Previously: ${person.pastEmployers.map((o) => o.name).join(', ')}`,
  `- Focus: ${person.knowsAbout.join(', ')}`,
];

async function contentLinks() {
  const [projects, posts] = await Promise.all([getProjects(), getPosts()]);
  return {
    projects: projects.map((p) => `- [${p.data.title}](${absolute(`/work/${p.slug}/`)}): ${p.data.summary}`),
    posts: posts.map((p) => `- [${p.data.title}](${absolute(`/blog/${p.slug}/`)}) (${formatDate(p.data.date, 'iso')}): ${p.data.summary}`),
  };
}

const profiles = () => socialLinks(siteConfig.socialLinks).map((s) => `- [${s.label}](${s.href})`);

const block = (title: string, lines: string[]) => (lines.length ? [`## ${title}`, '', ...lines, ''] : []);

export async function llmsTxt() {
  const { projects, posts } = await contentLinks();
  return [
    `# ${siteConfig.name}`,
    '',
    `> ${siteConfig.description}`,
    '',
    ...keyFacts(),
    '',
    ...block('Pages', [
      `- [Home](${absolute('/')}): Bio, experience and links`,
      `- [Timeline](${absolute('/timeline/')}): Career timeline`,
      // Case studies and Writing are Coming soon placeholders for launch.
      `- Case studies: Coming soon`,
      `- Writing: Coming soon`,
    ]),
    ...block('Case studies', projects.length ? projects : ['Coming soon.']),
    ...block('Writing', posts.length ? posts : ['Coming soon.']),
    ...block('Profiles', profiles()),
    ...block('Optional', [
      `- [Full profile](${absolute('/llms-full.txt')}): Bio, every role with dates and descriptions, education and links`,
      `- [RSS feed](${absolute('/rss.xml')}): New writing when published`,
    ]),
  ].join('\n');
}

export async function llmsFullTxt() {
  const { projects, posts } = await contentLinks();
  const other = allTimelineEvents.filter((e) => e.tag !== 'Work' || e.start.year < 2017);
  return [
    `# ${siteConfig.name}`,
    '',
    `> ${siteConfig.description}`,
    '',
    `Source: ${absolute('/')}. Facts here match the website and its structured data.`,
    '',
    ...block('Key facts', keyFacts()),
    ...block('Bio', bio.flatMap((p) => [p, '']).slice(0, -1)),
    ...block(
      'Roles',
      roles.flatMap((r) => [`### ${r.title}, ${r.org} (${r.span})`, '', r.description, '']).slice(0, -1),
    ),
    ...block(
      'Earlier roles, education and milestones',
      other
        .flatMap((e) => [
          `### ${e.title}${e.org ? `, ${e.org}` : ''} (${[monthName(e.start.month), e.start.year].filter(Boolean).join(' ')})`,
          '',
          e.body ?? '',
          '',
        ])
        .slice(0, -1),
    ),
    ...block('Case studies', projects.length ? projects : ['Coming soon.']),
    ...block('Writing', posts.length ? posts : ['Coming soon.']),
    ...block('Profiles', profiles()),
    ...block('Pages', [
      `- [Home](${absolute('/')})`,
      `- [Timeline](${absolute('/timeline/')})`,
      // Case studies and Writing are Coming soon placeholders for launch.
      `- Case studies: Coming soon`,
      `- Writing: Coming soon`,
      `- [RSS feed](${absolute('/rss.xml')})`,
    ]),
  ].join('\n');
}
