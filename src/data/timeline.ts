export type TimelineTag = 'Work' | 'Project' | 'Education' | 'Life';

export interface TimelineDate {
  year: number;
  month?: number;
}

/** Aspect ratio of a timeline photo or placeholder, as a CSS ratio. */
export type TimelineMediaRatio = '16 / 10' | '4 / 3';

export type TimelineMedia =
  | {
      kind: 'photo';
      /** Path under src/assets, e.g. 'covers/uniswap-growth.jpg'. */
      src: string;
      alt: string;
      ratio: TimelineMediaRatio;
    }
  | {
      /** A photo Dom still has to supply; the caption names it. */
      kind: 'placeholder';
      caption: string;
      ratio: TimelineMediaRatio;
    };

export interface TimelineEvent {
  id: string;
  title: string;
  /** Organization for work roles; used by roles/llms helpers. */
  org?: string;
  start: TimelineDate;
  /** Omit for single-point dates. Use 'present' for current roles. */
  end?: TimelineDate | 'present';
  tag: TimelineTag;
  /** Paragraphs separated by blank lines. Omit for title-only Life entries. */
  body?: string;
  /** Shared company group label (e.g. Uniswap Labs). */
  group?: string;
  /** When true, body is a visible placeholder for Dom to replace. */
  placeholder?: boolean;
  /** Every entry gets a photo slot; use a placeholder until Dom supplies one. */
  media: TimelineMedia;
  /** Slug of the matching case study in src/content/projects. */
  caseStudy?: string;
}

/**
 * Reverse-chronological timeline for /timeline/.
 * Uniswap Labs roles stay grouped as a promotion progression. Birth Life
 * entries sit just after that group (daughter Nov 2025, son Aug 2023) rather
 * than interleaved inside it, so the three Uniswap roles read as one arc.
 */
export const allTimelineEvents: TimelineEvent[] = [
  {
    id: '2026-uniswap-head-marketing',
    title: 'Head of Marketing',
    org: 'Uniswap Labs',
    start: { year: 2026, month: 8 },
    end: 'present',
    tag: 'Work',
    group: 'Uniswap Labs',
    body: "I lead a lean marketing team across consumer, developer, and enterprise marketing. I'm a player-coach, running strategy and execution across growth channels like paid media, SEO, AEO, ASO, and CRO. I'm also building our GTM engineering function myself, using AI to help our sales team close.",
    media: {
      kind: 'placeholder',
      caption: '[Photo: Featured Uniswap work]',
      ratio: '16 / 10',
    },
  },
  {
    id: '2024-uniswap-head-growth-pmm',
    title: 'Head of Growth Marketing & Product Marketing',
    org: 'Uniswap Labs',
    start: { year: 2024, month: 12 },
    end: { year: 2026, month: 7 },
    tag: 'Work',
    group: 'Uniswap Labs',
    body: 'Officially promoted to lead our growth marketing and product marketing teams. We oversee GTM strategy and execution across the Uniswap portfolio: Apps, API, Unichain, and Protocols.',
    media: {
      kind: 'photo',
      src: 'covers/uniswap-growth.jpg',
      alt: 'Cover image for the Uniswap growth marketing case study',
      ratio: '16 / 10',
    },
    caseStudy: 'uniswap-growth',
  },
  {
    id: '2023-uniswap-senior-growth',
    title: 'Senior Manager, Growth Marketing',
    org: 'Uniswap Labs',
    start: { year: 2023, month: 10 },
    end: { year: 2024, month: 11 },
    tag: 'Work',
    group: 'Uniswap Labs',
    body: "Was very excited to find another home in crypto, this time within the DeFi space on Ethereum. I joined Uniswap to lead growth marketing strategy & execution across Consumer Apps.\n\nSome highlights: launched the Wallet on Android and Extension, led GTM for our first integrated campaign ('Swap Smarter'), and built out our martech data stack including attribution & pLTV.\n\nI also began building out our marketing team, hiring a growth marketer, SEO content marketer, and lead product marketer.",
    media: {
      kind: 'placeholder',
      caption: '[Photo: The \'Swap Smarter\' campaign]',
      ratio: '16 / 10',
    },
  },
  {
    id: '2024-available-warehouses',
    title: 'Marketing Contractor',
    org: 'Available Warehouses',
    start: { year: 2024 },
    tag: 'Project',
    placeholder: true,
    body: '[Placeholder: Dom to confirm dates and write 1 to 2 lines on the marketing work for the warehouse and industrial space marketplace]',
    media: {
      kind: 'placeholder',
      caption: '[Photo: An Available Warehouses property listing]',
      ratio: '16 / 10',
    },
    caseStudy: 'available-warehouses',
  },
  {
    id: '2025-daughter',
    title: 'Our daughter was born',
    start: { year: 2025, month: 11 },
    tag: 'Life',
    media: {
      kind: 'placeholder',
      caption: '[Photo: Welcoming our daughter]',
      ratio: '16 / 10',
    },
  },
  {
    id: '2023-son',
    title: 'Our son was born',
    start: { year: 2023, month: 8 },
    tag: 'Life',
    media: {
      kind: 'placeholder',
      caption: '[Photo: Welcoming our son]',
      ratio: '16 / 10',
    },
  },
  {
    id: '2022-dapper-team-lead',
    title: 'Marketing Team Lead',
    org: 'Dapper Labs',
    start: { year: 2022, month: 11 },
    end: { year: 2023, month: 6 },
    tag: 'Work',
    body: 'Managed an 8-person team responsible for strategy and execution across all marketing disciplines: product marketing, GTM, social, performance marketing, brand media, CRM, growth, & affiliates. Near the end of my time at Dapper, I co-led strategy for NBA Top Shot alongside my Product Lead, which included the Redemptions campaign, an interactive product experience to play alongside the 2023 NBA Playoffs.\n\nSome other highlights: Led Go-To-Market strategy for the launch of the NBA Top Shot app, launched another referral acquisition feature on NFL All Day in Pack Gifting, & created a portfolio-wide affiliate program to grow the creator ecosystem and increase UGC across social.',
    media: {
      kind: 'placeholder',
      caption: '[Photo: NBA Top Shot Redemptions during the 2023 NBA Playoffs]',
      ratio: '16 / 10',
    },
    caseStudy: 'dapper-labs-nft',
  },
  {
    id: '2022-dapper-pmm',
    title: 'Product Marketing Lead, Acquisition',
    org: 'Dapper Labs',
    start: { year: 2022, month: 2 },
    end: { year: 2022, month: 10 },
    tag: 'Work',
    body: 'Joined Dapper Labs to help fuel new user growth across their sports products like NBA Top Shot and NFL All Day. At the time the NFT market was red hot, and Top Shot was a leader in the space. I started as an IC, sort of a mix between a PMM and a growth marketer. I led GTM strategy for the upcoming NBA season for Top Shot and for the Marketplace pod.\n\nI also began the year leading channel execution on paid channels across Dapper Sports, which, after some early wins, quickly evolved into building out a small growth pod across paid, lifecycle, and onboarding.\n\nSome highlights: launched the \'Refer A Friend\' referral channel on NBA Top Shot, and led strategy for a seven-figure media buy with the NFL for NFL All Day.',
    media: {
      kind: 'placeholder',
      caption: '[Photo: NBA Top Shot \'Refer A Friend\' launch]',
      ratio: '16 / 10',
    },
  },
  {
    id: '2020-ea-senior-ua',
    title: 'Senior User Acquisition Manager',
    org: 'Electronic Arts',
    start: { year: 2020, month: 4 },
    end: { year: 2022, month: 1 },
    tag: 'Work',
    body: 'When I heard EA was starting a new Mobile Growth team, I raised my hand to join as the 2nd member of the team underneath our new Director of UA hire. At the beginning I was the sole IC on the team, which led to me managing paid campaigns across all titles that we supported, and getting a ton of exposure to building out strategy and infrastructure.\n\nBy the end of my time at EA, I helped grow our Mobile Growth team to 20+ team members across UA, creative, and data. While I enjoyed leading UA for EA Sports titles like FIFA Mobile and Madden Mobile, I had been feeling drawn to moving into the startup world.',
    media: {
      kind: 'placeholder',
      caption: '[Photo: The EA Mobile Growth team at work]',
      ratio: '16 / 10',
    },
  },
  {
    id: '2019-reforge',
    title: 'Joined Reforge',
    start: { year: 2019, month: 4 },
    end: { year: 2019, month: 5 },
    tag: 'Education',
    body: "Completed the Growth Series in-person in SF with an old co-worker from Fetch after religiously reading Brian Balfour & Andrew Chen's blog content.\n\nReforge helped me elevate my strategic thinking from a paid UA manager to a full-fledged marketer focused on growth. As someone without a degree from a top-tier university, I view their programs as my version of an MBA and attribute my success in moving from IC to manager to Reforge.",
    media: {
      kind: 'placeholder',
      caption: '[Photo: Reforge Growth Series in San Francisco]',
      ratio: '16 / 10',
    },
  },
  {
    id: '2019-ea-media',
    title: 'Performance Media Lead',
    org: 'Electronic Arts',
    start: { year: 2019, month: 1 },
    end: { year: 2020, month: 4 },
    tag: 'Work',
    body: 'Joined the media team as a paid social expert across console, PC, and mobile games. Spent a lot of time promoting The Sims 4 and Apex Legends, including building out Conversion API on Meta as an alpha tester. Also supported a handful of mobile games like Star Wars: Galaxy of Heroes and Madden Mobile. Learned how best-in-class performance marketing was done on Meta and Google in partnership with their teams.',
    media: {
      kind: 'placeholder',
      caption: '[Photo: The Sims 4 and Apex Legends campaigns]',
      ratio: '16 / 10',
    },
  },
  {
    id: '2018-pacific',
    title: 'Pacific Outerwear',
    start: { year: 2018, month: 6 },
    end: { year: 2018, month: 12 },
    tag: 'Project',
    body: 'Took a swing at entrepreneurship by starting Pacific Outerwear, a DTC apparel brand as an affordable outerwear alternative to Patagonia and The North Face with a west-coast aesthetic.\n\nWalking to work in SF you couldn\'t go 50 feet without seeing someone in a Patagonia vest or quarter zip. At the time I felt there was a gap in the market for something at a lower price point and thought my marketing background could be a competitive advantage.\n\nDeveloped the business strategy, and worked through brand and social assets with some designer friends. Landed on a factory in China after scouring Alibaba, and had some samples produced that I wasn\'t thrilled with.\n\nUltimately made the tough call to sunset the project. My then-girlfriend / now-wife and I were tired of living in our small converted-basement apartment in SF. I decided to focus my free time on finding a new full-time role.',
    media: {
      kind: 'placeholder',
      caption: '[Photo: Pacific Outerwear sample jacket]',
      ratio: '16 / 10',
    },
  },
  {
    id: '2018-fetch',
    title: 'User Acquisition Manager',
    org: 'Fetch',
    start: { year: 2018, month: 1 },
    end: { year: 2018, month: 12 },
    tag: 'Work',
    body: 'Moved up to San Francisco to be closer to friends & family, making a lateral transfer within the Dentsu Aegis Network to Fetch, an agency that specializes in mobile acquisition. I worked on the Microsoft account, driving new users for several apps in their portfolio including Minecraft and Mixer, their streaming platform (RIP). Really honed my acquisition skills here, getting experience with pLTV / RFM-based buying and building strong relationships with the major ad platforms.',
    media: {
      kind: 'placeholder',
      caption: '[Photo: Minecraft acquisition campaign at Fetch]',
      ratio: '16 / 10',
    },
  },
  {
    id: '2017-merkle',
    title: 'Media Planner & Buyer',
    org: 'Merkle',
    start: { year: 2017, month: 1 },
    end: { year: 2018, month: 1 },
    tag: 'Work',
    body: 'After 30+ applications I landed an entry level media planner and buyer role at Merkle working on Warner Bros. Games. Couldn\'t have asked for a better first marketing gig. Learned the ropes of media strategy and managing clients. Became a force building brand (reach) campaigns on Meta+Google, and ended up getting some direct response experience driving sales for the Warner Bros. Studio Tour Hollywood biz.\n\nMy coding experience ended up benefiting me immediately. It helped me understand how ad platforms, tracking pixels, dynamic tags, and other martech tools worked.',
    media: {
      kind: 'placeholder',
      caption: '[Photo: Warner Bros. Studio Tour Hollywood campaign]',
      ratio: '16 / 10',
    },
  },
  {
    id: '2016-bootcamp',
    title: 'Coding Bootcamp',
    start: { year: 2016, month: 6 },
    end: { year: 2016, month: 9 },
    tag: 'Education',
    body: 'Attended Coding Dojo, a 14 week coding bootcamp, to learn web development. Honed my skills on the basics (HTML, CSS, SQL), practiced writing algorithms in JavaScript, and learned to build web apps in LAMP, Ruby, and React. Graduated with Triple Black Belt Honors. Hi-ya.\n\nEnjoyed my experience, but ultimately I didn\'t feel a deep passion for the entry-level SWE roles I was interviewing for. I remained passionate about marketing and wanted a role where I could shape strategy and make key decisions. It was a tough decision to pivot back to marketing, but I decided to trust my gut.',
    media: {
      kind: 'placeholder',
      caption: '[Photo: Coding Dojo graduation]',
      ratio: '16 / 10',
    },
  },
  {
    id: '2015-cisco',
    title: 'Operations Analyst',
    org: 'Cisco',
    start: { year: 2015, month: 1 },
    end: { year: 2016, month: 5 },
    tag: 'Work',
    body: "Worked my first job out of college at Cisco, assisting on projects for Cisco's Cloud Collaboration suite. I quickly realized this wasn't the right path for me but was unsure which direction to go. I was still interested in marketing but was also intrigued by founding my own startup.\n\nEnded up enrolling at my local community college to take intro software engineering classes, hopeful it could potentially unlock more career and entrepreneurial opportunities.",
    media: {
      kind: 'placeholder',
      caption: '[Photo: First day at Cisco]',
      ratio: '16 / 10',
    },
  },
  {
    id: '2014-graduation',
    title: 'Graduated from SJSU',
    start: { year: 2014 },
    tag: 'Education',
    body: 'Received a B.S. in Marketing with Cum Laude Honors.',
    media: {
      kind: 'placeholder',
      caption: '[Photo: Graduation day at SJSU]',
      ratio: '16 / 10',
    },
  },
  {
    id: '2013-sjsu-athletics',
    title: 'Marketing Intern',
    org: 'SJSU Athletics',
    start: { year: 2013, month: 8 },
    end: { year: 2013, month: 12 },
    tag: 'Work',
    body: 'As part of the Honors Marketing program, worked for a semester for the NCAA Athletic Department at SJSU on a season-long marketing plan for the football program. My ideal role at the time: honing my marketing skills to inspire fandom of my first love (football).',
    media: {
      kind: 'placeholder',
      caption: '[Photo: SJSU football game day]',
      ratio: '16 / 10',
    },
  },
  {
    id: '2013-plantronics',
    title: 'Product Management Intern',
    org: 'Plantronics',
    start: { year: 2013, month: 6 },
    end: { year: 2013, month: 8 },
    tag: 'Work',
    body: 'Worked at Plantronics as a PM for the Stereo and Media Solutions team over the summer. Got exposure to the corporate and tech worlds for the first time.\n\nFun fact: I applied for 6 different roles online and went to an in-person session on campus. Luckily the program head looked past my naivety and recognized my ambition. Learned a ton from some great people.',
    media: {
      kind: 'placeholder',
      caption: '[Photo: Plantronics summer internship]',
      ratio: '16 / 10',
    },
  },
  {
    id: '2010-sjsu',
    title: 'Enrolled at SJSU',
    start: { year: 2010 },
    tag: 'Education',
    body: "Landed at San Jose State University, ~1 hour away from home. Debated walking on for the football team but couldn't reconcile taking on the risk of not earning a scholarship.\n\nStill, I was determined to right the ship after a disappointing end to high school. I started taking my academics seriously and got very involved on campus.",
    media: {
      kind: 'placeholder',
      caption: '[Photo: First semester at SJSU]',
      ratio: '16 / 10',
    },
  },
  {
    id: '2010-highschool',
    title: 'High School',
    start: { year: 2006 },
    end: { year: 2010 },
    tag: 'Life',
    body: "Spent most of my time in high school underachieving. Was an all-league 2 sport varsity athlete in football and lacrosse, but I didn't receive a football scholarship like I dreamed of, nor did I get into my dream school, UC Santa Barbara.\n\nI was crushed. But I learned my lesson.",
    media: {
      kind: 'placeholder',
      caption: '[Photo: High school football]',
      ratio: '16 / 10',
    },
  },
];

export const timelineEvents = allTimelineEvents;

export const getTimelineSections = () => {
  const sections: Array<
    | { kind: 'group'; name: string; events: TimelineEvent[] }
    | { kind: 'event'; event: TimelineEvent }
  > = [];

  let i = 0;
  while (i < allTimelineEvents.length) {
    const event = allTimelineEvents[i];
    if (event.group) {
      const name = event.group;
      const events: TimelineEvent[] = [];
      while (i < allTimelineEvents.length && allTimelineEvents[i].group === name) {
        events.push(allTimelineEvents[i]);
        i += 1;
      }
      sections.push({ kind: 'group', name, events });
      continue;
    }
    sections.push({ kind: 'event', event });
    i += 1;
  }
  return sections;
};

const startKey = (e: TimelineEvent) => e.start.year * 12 + (e.start.month ?? 6);

const endKey = (e: TimelineEvent) => {
  if (e.end === 'present') return 99999;
  if (!e.end) return startKey(e);
  return e.end.year * 12 + (e.end.month ?? 6);
};

/**
 * Desktop side from chronological index (newest first): even → left, odd → right.
 * Category no longer determines side; alternation packs the rail and cuts whitespace.
 */
export const timelineSideFromIndex = (index: number): 'left' | 'right' =>
  index % 2 === 0 ? 'left' : 'right';

/** @deprecated Prefer timelineSideFromIndex; kept for any residual callers. */
export const timelineSide = (e: TimelineEvent): 'left' | 'right' =>
  e.tag === 'Work' ? 'left' : 'right';

export const eventMonthIndex = startKey;

/**
 * Desktop time-scale constants (applied in the client layout engine after
 * measuring real card heights). SSR / no-JS uses a stacked fallback.
 */
export const TL_PX_PER_MONTH = 14;
/** Cap on visual gap for long empty stretches between consecutive events. */
export const TL_MAX_GAP = 120;
/** Padding below a card before the next same-side card may start. */
export const TL_CARD_PAD = 28;
export const TL_TOP_PAD = 52;
export const TL_BOTTOM_PAD = 64;

export type TimelinePlacement = {
  event: TimelineEvent;
  side: 'left' | 'right';
  monthIndex: number;
};

export type TimelineRailDot = {
  monthIndex: number;
  kind: 'single' | 'pair';
  events: TimelineEvent[];
};

/**
 * Year label on the rail. Sits on the Dec/Jan boundary above the year it
 * names (newest at top), so the entries below a pill belong to that year.
 */
export type TimelineYearMark = {
  year: number;
  /** Fractional month index of the boundary between this year and the next. */
  monthIndex: number;
};

/** One tick per year boundary between the newest and oldest entries. */
export type TimelineYearTick = {
  year: number;
  monthIndex: number;
};

export type TimelineScale = {
  placements: TimelinePlacement[];
  dots: TimelineRailDot[];
  years: TimelineYearMark[];
  ticks: TimelineYearTick[];
  newestMonth: number;
  oldestMonth: number;
};

/**
 * Static timeline structure for SSR. Vertical positions are computed in the
 * browser from measured card heights so text never overlaps.
 */
export const getTimelineScale = (): TimelineScale => {
  const sorted = [...allTimelineEvents].sort((a, b) => {
    const d = startKey(b) - startKey(a);
    if (d !== 0) return d;
    return a.id.localeCompare(b.id);
  });

  const placements: TimelinePlacement[] = sorted.map((event, index) => ({
    event,
    side: timelineSideFromIndex(index),
    monthIndex: startKey(event),
  }));

  const byMonth = new Map<number, TimelinePlacement[]>();
  for (const p of placements) {
    const list = byMonth.get(p.monthIndex) ?? [];
    list.push(p);
    byMonth.set(p.monthIndex, list);
  }

  const dots: TimelineRailDot[] = [];
  for (const [monthIndex, group] of [...byMonth.entries()].sort(
    (a, b) => b[0] - a[0],
  )) {
    const left = group.filter((g) => g.side === 'left');
    const right = group.filter((g) => g.side === 'right');
    if (left.length && right.length) {
      dots.push({
        monthIndex,
        kind: 'pair',
        events: [left[0].event, right[0].event],
      });
      for (const extra of [...left.slice(1), ...right.slice(1)]) {
        dots.push({
          monthIndex,
          kind: 'single',
          events: [extra.event],
        });
      }
    } else {
      for (const g of group) {
        dots.push({
          monthIndex,
          kind: 'single',
          events: [g.event],
        });
      }
    }
  }

  const newestMonth = startKey(sorted[0]);
  const oldestMonth = startKey(sorted[sorted.length - 1]);
  const yearOf = (monthIndex: number) => Math.floor((monthIndex - 1) / 12);
  /** Boundary between December of `year` and January of the next. */
  const boundaryAbove = (year: number) => (year + 1) * 12 + 0.5;

  // Pills only for years in which something starts.
  const entryYears = [...new Set(sorted.map((e) => e.start.year))].sort(
    (a, b) => b - a,
  );
  const years: TimelineYearMark[] = entryYears.map((year) => ({
    year,
    monthIndex: boundaryAbove(year),
  }));

  // A tick at every year boundary inside the range keeps skipped years visible.
  const ticks: TimelineYearTick[] = [];
  for (let year = yearOf(newestMonth) - 1; year >= yearOf(oldestMonth); year -= 1) {
    ticks.push({ year, monthIndex: boundaryAbove(year) });
  }

  return {
    placements,
    dots,
    years,
    ticks,
    newestMonth,
    oldestMonth,
  };
};

/** Mobile / list order: newest first. */
export const getTimelineChronological = (): TimelineEvent[] =>
  [...allTimelineEvents].sort((a, b) => {
    const d = startKey(b) - startKey(a);
    if (d !== 0) return d;
    return a.id.localeCompare(b.id);
  });

/** @deprecated Prefer getTimelineScale(); kept for any residual board consumers. */
export type TimelineBoardRow =
  | { kind: 'group'; name: string }
  | {
      kind: 'pair';
      left: TimelineEvent | null;
      right: TimelineEvent | null;
    };

export const getTimelineBoard = (): TimelineBoardRow[] => {
  const scale = getTimelineScale();
  const board: TimelineBoardRow[] = [];
  const seenGroups = new Set<string>();
  const used = new Set<string>();

  for (const p of scale.placements) {
    if (used.has(p.event.id)) continue;
    if (p.event.group && !seenGroups.has(p.event.group)) {
      seenGroups.add(p.event.group);
      board.push({ kind: 'group', name: p.event.group });
    }

    const pairDot = scale.dots.find(
      (d) =>
        d.kind === 'pair' &&
        d.monthIndex === p.monthIndex &&
        d.events.some((e) => e.id === p.event.id),
    );
    if (pairDot) {
      const left =
        pairDot.events.find((e) =>
          scale.placements.some(
            (x) => x.event.id === e.id && x.side === 'left',
          ),
        ) ?? null;
      const right =
        pairDot.events.find((e) =>
          scale.placements.some(
            (x) => x.event.id === e.id && x.side === 'right',
          ),
        ) ?? null;
      if (left) used.add(left.id);
      if (right) used.add(right.id);
      board.push({ kind: 'pair', left, right });
      continue;
    }

    used.add(p.event.id);
    board.push({
      kind: 'pair',
      left: p.side === 'left' ? p.event : null,
      right: p.side === 'right' ? p.event : null,
    });
  }

  return board;
};
