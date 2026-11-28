export type DesignId = 'd' | 'e' | 'f';
export type Theme = 'light' | 'dark';

export interface Design {
  id: DesignId;
  name: string;
  base: string;
  defaultTheme: Theme;
  oneLiner: string;
  rationale: string;
  signals: string;
  accent: string;
  fonts: string[];
  palette: { name: string; value: string }[];
}

export const designs: Record<DesignId, Design> = {
  d: {
    id: 'd',
    name: 'Manifesto',
    base: '/preview/d',
    defaultTheme: 'light',
    oneLiner: 'Editorial and personal: a serif manifesto over a dense typographic index.',
    rationale:
      'The closest to Talia Cotton. The homepage opens on one wide-measure paragraph in Source Serif 4 at its display optical size, set by itself with no buttons. Below it, the rest of the site is a single typographic system: hairline rows with a quiet grotesk label on the left and content on the right. Work, writing, experience and Lore all use that system, and case studies and posts use it too, with each section heading moved into the left column. Hanken Grotesk carries the nav, labels and body, so the serif only shows up where Dom is speaking. There are no cards or images in the chrome.',
    signals:
      'Taste and judgment first. It reads as someone who edits hard and says things plainly, which is what founders hiring a marketing lead look for.',
    accent:
      'Pine green (#2C5A45, lifted to #8FC2A8 in dark) on a barely warm paper. Green is the color of money without being crypto-neon, and it reads like fountain-pen ink. It appears only on hover, focus and footnote markers, so the page stays nearly monochrome.',
    fonts: ['Source Serif 4 (display + text optical sizes)', 'Hanken Grotesk'],
    palette: [
      { name: 'Paper', value: '#F6F5F1' },
      { name: 'Ink', value: '#1A1A18' },
      { name: 'Pine', value: '#2C5A45' },
      { name: 'Night', value: '#121312' },
      { name: 'Pine, night', value: '#8FC2A8' },
    ],
  },
  e: {
    id: 'e',
    name: 'Instrument',
    base: '/preview/e',
    defaultTheme: 'dark',
    oneLiner: 'Product-precise: tight Swiss display type and the career as a real instrument.',
    rationale:
      'Grotesk-led and built like a product page, without being a SaaS page. Archivo is set slightly wide (108%) and tight for display, which gives Column-style Swiss authority, and Fragment Mono handles dates and figures. The one artifact sits directly under a two-tone headline: Dom\u2019s career drawn to the month from the real Lore data. You can hover or tab through every role to read its dates, tenure and first line. Everything else is quiet tables on hairline rules: case studies, writing, and a Lore log you can filter by type.',
    signals:
      'Operator and builder. It shows data fluency through the data itself, not through dashboard costume, which suits crypto and fintech hiring leaders.',
    accent:
      'Cobalt (#2D4AD6, #8D9CFF in dark) on a cool fog or blue-black ground. It is the fintech register (Column, Stripe, Linear) without copying any of them. It marks two things: now (the current role and the today line in the chart) and interaction (hover rails, focus, links).',
    fonts: ['Archivo (width + weight axes)', 'Fragment Mono'],
    palette: [
      { name: 'Fog', value: '#F4F5F7' },
      { name: 'Ink', value: '#0D1120' },
      { name: 'Cobalt', value: '#2D4AD6' },
      { name: 'Blue-black', value: '#0A0B0F' },
      { name: 'Cobalt, night', value: '#8D9CFF' },
    ],
  },
  f: {
    id: 'f',
    name: 'Annotated',
    base: '/preview/f',
    defaultTheme: 'light',
    oneLiner: 'The hybrid: Dom\u2019s voice in the main column, the evidence in the margin.',
    rationale:
      'My recommendation. It takes D\u2019s serif manifesto and E\u2019s precision and gives each a job. Newsreader carries Dom\u2019s voice, left-aligned at a wide measure. Every claim in the manifesto has a numbered note, and the notes sit in a margin column behind a single hairline margin rule that runs down every page. The notes hold the facts: dates, titles, team sizes, companies. Under the manifesto, a one-line career track shows five companies since 2017 at true proportion. Case studies and posts keep the same margin for metadata, contents and sidenotes, so the system is the brand. Schibsted Grotesk handles the facts.',
    signals:
      'Strategic and specific. Every sentence is backed by a fact, which is the product marketer\u2019s discipline made visible. It also reads well as a personal site for peers on X and LinkedIn.',
    accent:
      'Persimmon (#B5441B, #EE8A5F in dark) on warm stone. It is warm, human and maker-ish, and clearly not crypto pink or fintech blue. It appears only on note and list markers, the current segment of the career track, sample flags and hover, so it works like an editor\u2019s pencil.',
    fonts: ['Newsreader (optical sizes + true italics)', 'Schibsted Grotesk'],
    palette: [
      { name: 'Stone', value: '#EFEDE7' },
      { name: 'Ink', value: '#1A1916' },
      { name: 'Persimmon', value: '#B5441B' },
      { name: 'Charcoal', value: '#151412' },
      { name: 'Persimmon, night', value: '#EE8A5F' },
    ],
  },
};

export const designList = Object.values(designs);

export const SAMPLE_NOTE = 'Sample content for design review. Not real work, metrics, or writing.';
