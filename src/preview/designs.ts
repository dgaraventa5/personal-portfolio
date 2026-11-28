export type DesignId = 'a' | 'b' | 'c';
export type Theme = 'light' | 'dark';

export interface Design {
  id: DesignId;
  name: string;
  base: string;
  defaultTheme: Theme;
  oneLiner: string;
  rationale: string;
  signals: string;
  fonts: string[];
  palette: { name: string; value: string }[];
}

export const designs: Record<DesignId, Design> = {
  a: {
    id: 'a',
    name: 'Index',
    base: '/preview/a',
    defaultTheme: 'dark',
    oneLiner: 'The current Swiss system, elevated into a numbered catalogue.',
    rationale:
      'An elevated take on the existing Swiss system, organized like a museum catalogue or an annual-report index. Everything is numbered and hung on a visible 12-column grid; Geist is used at real scale contrast (an enormous name against small, exact mono labels); and International Blue becomes a solid field and a duotone portrait instead of thin text that fails contrast on black. It keeps the brand equity Dom already has (black, blue, Geist, zero radius) while adding a structure people remember.',
    signals:
      'Rigor, operating cadence, and quiet confidence. Reads well to hiring managers, execs, and recruiters who want a growth leader who runs a tight system.',
    fonts: ['Geist Sans', 'Geist Mono'],
    palette: [
      { name: 'Ink', value: '#050505' },
      { name: 'Paper', value: '#F2F2F0' },
      { name: 'International Blue', value: '#0047AB' },
      { name: 'Signal Blue (text on dark)', value: '#6B9BFF' },
    ],
  },
  b: {
    id: 'b',
    name: 'Broadsheet',
    base: '/preview/b',
    defaultTheme: 'light',
    oneLiner: 'A warm editorial publication: nameplate, serif headlines, footnotes.',
    rationale:
      'Treats the site like a well-edited publication rather than a portfolio. A newspaper nameplate and double rules, Instrument Serif headlines, Newsreader body copy with drop caps, pull quotes, footnotes, marginalia, and a faint paper grain. Lore becomes a chronicle, case studies read like features, and the 404 is an erratum. It frames Dom as the person who writes the narrative, which is the core of product marketing, and it breaks hard from the sea of dark developer templates. Light-first, with an evening edition for dark mode.',
    signals:
      'Taste, narrative, positioning. Speaks to founders, CMOs, and people who read before they hire.',
    fonts: ['Instrument Serif', 'Newsreader', 'Instrument Sans'],
    palette: [
      { name: 'Newsprint', value: '#F4F0E8' },
      { name: 'Ink', value: '#1B1916' },
      { name: 'Oxblood', value: '#9B2915' },
      { name: 'Evening', value: '#16130F' },
    ],
  },
  c: {
    id: 'c',
    name: 'Signal',
    base: '/preview/c',
    defaultTheme: 'dark',
    oneLiner: 'Kinetic and crypto-native: dashboards, tickers, and a live career chart.',
    rationale:
      'Borrows the language of trading terminals and onchain explorers without the clichés: Bricolage Grotesque at compressed widths, JetBrains Mono metadata, one acid-lime signal color on near-black, a ticker band, keyboard shortcuts, and a career swimlane chart drawn from the real Lore data. Case studies open like a dashboard, Lore reads like a changelog with expandable entries, and work can be filtered. Of the three it is the most memorable and the most opinionated, and the copy and motion need restraint so it lands as data fluency rather than hype.',
    signals:
      'Momentum, data fluency, and native comfort in crypto culture. Lands with growth teams, crypto founders, and peers who find Dom on X.',
    fonts: ['Bricolage Grotesque', 'JetBrains Mono'],
    palette: [
      { name: 'Void', value: '#0B0B0C' },
      { name: 'Bone', value: '#F1F1EC' },
      { name: 'Signal Lime', value: '#CBFF4D' },
      { name: 'Ember', value: '#FF7A45' },
    ],
  },
};

export const designList = Object.values(designs);

export const SAMPLE_NOTE = 'Sample content for design review. Not real work, metrics, or writing.';
