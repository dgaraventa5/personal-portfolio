import type { APIRoute, GetStaticPaths } from 'astro';
import { siteConfig, location } from '../../data/config';
import { buildDraftProjects, getPosts, getProjects, formatDate } from '../../lib/content';
import { renderOg, headshotSource } from '../../lib/og';

type Card = Parameters<typeof renderOg>[0];

const coverPath = (cover: unknown) => (cover as { fsPath?: string } | undefined)?.fsPath;

export const getStaticPaths: GetStaticPaths = async () => {
  const cards: Record<string, Card> = {
    // Name + role reads cleaner on the card than the long homepage intro.
    default: { kicker: `${siteConfig.person.jobTitle} at ${siteConfig.person.employer.name}`, title: siteConfig.name, image: headshotSource(), portrait: true, footer: location },
    timeline: { kicker: 'Timeline', title: 'The story so far, from San José State to Uniswap Labs' },
    work: { kicker: 'Case studies', title: 'Marketing and growth work from Uniswap Labs, Dapper Labs and EA' },
    blog: { kicker: 'Writing', title: 'Notes on marketing, growth, crypto and building products' },
  };
  for (const p of await getProjects({ includeDrafts: buildDraftProjects })) {
    cards[`work/${p.slug}`] = { kicker: `Case study · ${p.data.date}`, title: p.data.title, image: coverPath(p.data.cover) };
  }
  for (const p of await getPosts()) {
    cards[`blog/${p.slug}`] = { kicker: `Writing · ${formatDate(p.data.date)}`, title: p.data.title, image: coverPath(p.data.cover) };
  }
  return Object.entries(cards).map(([slug, card]) => ({ params: { slug }, props: card }));
};

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOg(props as Card);
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
