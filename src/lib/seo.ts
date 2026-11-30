import { siteConfig } from '../data/config';

export const absolute = (path: string) => new URL(path, siteConfig.url).href;

const ids = {
  person: absolute('/#person'),
  website: absolute('/#website'),
};

export const personRef = { '@id': ids.person };

export type Crumb = { name: string; path: string };

export type PageType = 'WebPage' | 'ProfilePage' | 'CollectionPage' | 'AboutPage';

const organization = (o: { name: string; url?: string }) => ({
  '@type': 'Organization',
  name: o.name,
  ...(o.url && { url: o.url }),
});

export function personNode() {
  const p = siteConfig.person;
  return {
    '@type': 'Person',
    '@id': ids.person,
    name: siteConfig.name,
    givenName: p.givenName,
    familyName: p.familyName,
    url: absolute('/'),
    image: absolute(p.image),
    description: siteConfig.description,
    jobTitle: p.jobTitle,
    worksFor: [organization(p.employer), organization(p.contracting)],
    // Past employers live in the bio and llms-full.txt; alumniOf is for schools only.
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: p.education.name,
      url: p.education.url,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: p.location.locality,
      addressRegion: p.location.regionCode,
      addressCountry: p.location.country,
    },
    knowsAbout: p.knowsAbout,
    sameAs: siteConfig.socialLinks.map((l) => l.url),
  };
}

export function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': ids.website,
    url: absolute('/'),
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: 'en-US',
    publisher: personRef,
  };
}

export function pageNode(opts: {
  type: PageType;
  url: string;
  title: string;
  description: string;
  image: string;
  hasBreadcrumb: boolean;
}) {
  return {
    '@type': opts.type,
    '@id': `${opts.url}#webpage`,
    url: opts.url,
    name: opts.title,
    description: opts.description,
    isPartOf: { '@id': ids.website },
    inLanguage: 'en-US',
    primaryImageOfPage: { '@type': 'ImageObject', url: opts.image },
    ...(opts.type === 'ProfilePage' ? { mainEntity: personRef } : { about: personRef }),
    ...(opts.hasBreadcrumb && { breadcrumb: { '@id': `${opts.url}#breadcrumb` } }),
  };
}

export function breadcrumbNode(url: string, crumbs: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: [{ name: 'Home', path: '/' }, ...crumbs].map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absolute(c.path),
    })),
  };
}

/** BlogPosting for posts, CreativeWork for case studies. */
export function workNode(opts: {
  type: 'BlogPosting' | 'CreativeWork';
  url: string;
  title: string;
  description: string;
  date: string;
  images: string[];
  tags: string[];
  wordCount: number;
}) {
  const typeSpecific =
    opts.type === 'BlogPosting'
      ? { datePublished: opts.date, dateModified: opts.date, publisher: personRef, wordCount: opts.wordCount }
      : { dateCreated: opts.date, creator: personRef };
  return {
    '@type': opts.type,
    '@id': `${opts.url}#${opts.type === 'BlogPosting' ? 'article' : 'work'}`,
    url: opts.url,
    mainEntityOfPage: { '@id': `${opts.url}#webpage` },
    headline: opts.title,
    name: opts.title,
    description: opts.description,
    author: personRef,
    ...typeSpecific,
    image: opts.images,
    ...(opts.tags.length > 0 && { keywords: opts.tags.join(', ') }),
    inLanguage: 'en-US',
    isPartOf: { '@id': ids.website },
  };
}

export const wordCount = (body: string) => body.split(/\s+/).filter(Boolean).length;
