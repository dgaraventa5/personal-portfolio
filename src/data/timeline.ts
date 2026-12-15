export type TimelineTag = 'Work' | 'Project' | 'Education' | 'Life';

export interface TimelineDate {
  year: number;
  month?: number;
}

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
    placeholder: true,
    body: '[Placeholder: Dom to write 2 to 3 lines on what he owns today]',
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
  },
  {
    id: '2025-daughter',
    title: 'Our daughter was born',
    start: { year: 2025, month: 11 },
    tag: 'Life',
  },
  {
    id: '2023-son',
    title: 'Our son was born',
    start: { year: 2023, month: 8 },
    tag: 'Life',
  },
  {
    id: '2022-dapper-team-lead',
    title: 'Marketing Team Lead',
    org: 'Dapper Labs',
    start: { year: 2022, month: 11 },
    end: { year: 2023, month: 6 },
    tag: 'Work',
    body: 'Managed an 8-person team responsible for strategy and execution across all marketing disciplines: product marketing, GTM, social, performance marketing, brand media, CRM, growth, & affiliates. Near the end of my time at Dapper, I co-led strategy for NBA Top Shot alongside my Product Lead, which included the Redemptions campaign, an interactive product experience to play alongside the 2023 NBA Playoffs.\n\nSome other highlights: Led Go-To-Market strategy for the launch of the NBA Top Shot app, launched another referral acquisition feature on NFL All Day in Pack Gifting, & created a portfolio-wide affiliate program to grow the creator ecosystem and increase UGC across social.',
  },
  {
    id: '2022-dapper-pmm',
    title: 'Product Marketing Lead, Acquisition',
    org: 'Dapper Labs',
    start: { year: 2022, month: 2 },
    end: { year: 2022, month: 10 },
    tag: 'Work',
    body: 'Joined Dapper Labs to help fuel new user growth across their sports products like NBA Top Shot and NFL All Day. At the time the NFT market was red hot, and Top Shot was a leader in the space. I started as an IC, sort of a mix between a PMM and a growth marketer. I led GTM strategy for the upcoming NBA season for Top Shot and for the Marketplace pod.\n\nI also began the year leading channel execution on paid channels across Dapper Sports, which, after some early wins, quickly evolved into building out a small growth pod across paid, lifecycle, and onboarding.\n\nSome highlights: launched the \'Refer A Friend\' referral channel on NBA Top Shot, and led strategy for a seven-figure media buy with the NFL for NFL All Day.',
  },
  {
    id: '2020-ea-senior-ua',
    title: 'Senior User Acquisition Manager',
    org: 'Electronic Arts',
    start: { year: 2020, month: 4 },
    end: { year: 2022, month: 1 },
    tag: 'Work',
    body: 'When I heard EA was starting a new Mobile Growth team, I raised my hand to join as the 2nd member of the team underneath our new Director of UA hire. At the beginning I was the sole IC on the team, which led to me managing paid campaigns across all titles that we supported, and getting a ton of exposure to building out strategy and infrastructure.\n\nBy the end of my time at EA, I helped grow our Mobile Growth team to 20+ team members across UA, creative, and data. While I enjoyed leading UA for EA Sports titles like FIFA Mobile and Madden Mobile, I had been feeling drawn to moving into the startup world.',
  },
  {
    id: '2019-reforge',
    title: 'Joined Reforge',
    start: { year: 2019, month: 4 },
    end: { year: 2019, month: 5 },
    tag: 'Education',
    body: "Completed the Growth Series in-person in SF with an old co-worker from Fetch after religiously reading Brian Balfour & Andrew Chen's blog content.\n\nReforge helped me elevate my strategic thinking from a paid UA manager to a full-fledged marketer focused on growth. As someone without a degree from a top-tier university, I view their programs as my version of an MBA and attribute my success in moving from IC to manager to Reforge.",
  },
  {
    id: '2019-ea-media',
    title: 'Performance Media Lead',
    org: 'Electronic Arts',
    start: { year: 2019, month: 1 },
    end: { year: 2020, month: 4 },
    tag: 'Work',
    body: 'Joined the media team as a paid social expert across console, PC, and mobile games. Spent a lot of time promoting The Sims 4 and Apex Legends, including building out Conversion API on Meta as an alpha tester. Also supported a handful of mobile games like Star Wars: Galaxy of Heroes and Madden Mobile. Learned how best-in-class performance marketing was done on Meta and Google in partnership with their teams.',
  },
  {
    id: '2018-pacific',
    title: 'Pacific Outerwear',
    start: { year: 2018, month: 6 },
    end: { year: 2018, month: 12 },
    tag: 'Project',
    body: 'Took a swing at entrepreneurship by starting Pacific Outerwear, a DTC apparel brand as an affordable outerwear alternative to Patagonia and The North Face with a west-coast aesthetic.\n\nWalking to work in SF you couldn\'t go 50 feet without seeing someone in a Patagonia vest or quarter zip. At the time I felt there was a gap in the market for something at a lower price point and thought my marketing background could be a competitive advantage.\n\nDeveloped the business strategy, and worked through brand and social assets with some designer friends. Landed on a factory in China after scouring Alibaba, and had some samples produced that I wasn\'t thrilled with.\n\nUltimately made the tough call to sunset the project. My then-girlfriend / now-wife and I were tired of living in our small converted-basement apartment in SF. I decided to focus my free time on finding a new full-time role.',
  },
  {
    id: '2018-fetch',
    title: 'User Acquisition Manager',
    org: 'Fetch',
    start: { year: 2018, month: 1 },
    end: { year: 2018, month: 12 },
    tag: 'Work',
    body: 'Moved up to San Francisco to be closer to friends & family, making a lateral transfer within the Dentsu Aegis Network to Fetch, an agency that specializes in mobile acquisition. I worked on the Microsoft account, driving new users for several apps in their portfolio including Minecraft and Mixer, their streaming platform (RIP). Really honed my acquisition skills here, getting experience with pLTV / RFM-based buying and building strong relationships with the major ad platforms.',
  },
  {
    id: '2017-merkle',
    title: 'Media Planner & Buyer',
    org: 'Merkle',
    start: { year: 2017, month: 1 },
    end: { year: 2018, month: 1 },
    tag: 'Work',
    body: 'After 30+ applications I landed an entry level media planner and buyer role at Merkle working on Warner Bros. Games. Couldn\'t have asked for a better first marketing gig. Learned the ropes of media strategy and managing clients. Became a force building brand (reach) campaigns on Meta+Google, and ended up getting some direct response experience driving sales for the Warner Bros. Studio Tour Hollywood biz.\n\nMy coding experience ended up benefiting me immediately. It helped me understand how ad platforms, tracking pixels, dynamic tags, and other martech tools worked.',
  },
  {
    id: '2016-bootcamp',
    title: 'Coding Bootcamp',
    start: { year: 2016, month: 6 },
    end: { year: 2016, month: 9 },
    tag: 'Education',
    body: 'Attended Coding Dojo, a 14 week coding bootcamp, to learn web development. Honed my skills on the basics (HTML, CSS, SQL), practiced writing algorithms in JavaScript, and learned to build web apps in LAMP, Ruby, and React. Graduated with Triple Black Belt Honors. Hi-ya.\n\nEnjoyed my experience, but ultimately I didn\'t feel a deep passion for the entry-level SWE roles I was interviewing for. I remained passionate about marketing and wanted a role where I could shape strategy and make key decisions. It was a tough decision to pivot back to marketing, but I decided to trust my gut.',
  },
  {
    id: '2015-cisco',
    title: 'Operations Analyst',
    org: 'Cisco',
    start: { year: 2015, month: 1 },
    end: { year: 2016, month: 5 },
    tag: 'Work',
    body: "Worked my first job out of college at Cisco, assisting on projects for Cisco's Cloud Collaboration suite. I quickly realized this wasn't the right path for me but was unsure which direction to go. I was still interested in marketing but was also intrigued by founding my own startup.\n\nEnded up enrolling at my local community college to take intro software engineering classes, hopeful it could potentially unlock more career and entrepreneurial opportunities.",
  },
  {
    id: '2014-graduation',
    title: 'Graduated from SJSU',
    start: { year: 2014 },
    tag: 'Education',
    body: 'Received a B.S. in Marketing with Cum Laude Honors.',
  },
  {
    id: '2013-sjsu-athletics',
    title: 'Marketing Intern',
    org: 'SJSU Athletics',
    start: { year: 2013, month: 8 },
    end: { year: 2013, month: 12 },
    tag: 'Work',
    body: 'As part of the Honors Marketing program, worked for a semester for the NCAA Athletic Department at SJSU on a season-long marketing plan for the football program. My ideal role at the time: honing my marketing skills to inspire fandom of my first love (football).',
  },
  {
    id: '2013-plantronics',
    title: 'Product Management Intern',
    org: 'Plantronics',
    start: { year: 2013, month: 6 },
    end: { year: 2013, month: 8 },
    tag: 'Work',
    body: 'Worked at Plantronics as a PM for the Stereo and Media Solutions team over the summer. Got exposure to the corporate and tech worlds for the first time.\n\nFun fact: I applied for 6 different roles online and went to an in-person session on campus. Luckily the program head looked past my naivety and recognized my ambition. Learned a ton from some great people.',
  },
  {
    id: '2010-sjsu',
    title: 'Enrolled at SJSU',
    start: { year: 2010 },
    tag: 'Education',
    body: "Landed at San Jose State University, ~1 hour away from home. Debated walking on for the football team but couldn't reconcile taking on the risk of not earning a scholarship.\n\nStill, I was determined to right the ship after a disappointing end to high school. I started taking my academics seriously and got very involved on campus.",
  },
  {
    id: '2010-highschool',
    title: 'High School',
    start: { year: 2006 },
    end: { year: 2010 },
    tag: 'Life',
    body: "Spent most of my time in high school underachieving. Was an all-league 2 sport varsity athlete in football and lacrosse, but I didn't receive a football scholarship like I dreamed of, nor did I get into my dream school, UC Santa Barbara.\n\nI was crushed. But I learned my lesson.",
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

/** Work sits left of the rail; Life / Education / Project sit right. */
export const timelineSide = (e: TimelineEvent): 'left' | 'right' =>
  e.tag === 'Work' ? 'left' : 'right';

export const eventMonthIndex = startKey;

/** Desktop time scale: px per month, with clamped gaps so the page stays readable. */
export const TL_PX_PER_MONTH = 14;
/** Minimum vertical gap between consecutive event anchors (opposite sides). */
export const TL_MIN_GAP = 100;
/** Stronger floor when two consecutive events sit on the same side (bodies need room). */
export const TL_MIN_GAP_SAME_SIDE = 200;
/** Cap on visual gap for long empty stretches (compress rather than drift). */
export const TL_MAX_GAP = 200;
/** Space above the newest event for the first year pill / group label. */
export const TL_TOP_PAD = 52;
/** Space below the oldest event. */
export const TL_BOTTOM_PAD = 64;

export type TimelinePlacement = {
  event: TimelineEvent;
  side: 'left' | 'right';
  monthIndex: number;
  /** Pixel offset from the top of the timed canvas to the date line / dot. */
  top: number;
  /** Unclamped ideal top on a pure px-per-month scale (for debugging). */
  idealTop: number;
  minGapAdjusted: boolean;
};

export type TimelineRailDot = {
  top: number;
  monthIndex: number;
  kind: 'single' | 'pair';
  events: TimelineEvent[];
};

export type TimelineYearMark = {
  year: number;
  /** January of this year on the piecewise scale. */
  top: number;
  monthIndex: number;
};

export type TimelineMonthTick = {
  year: number;
  month: number;
  monthIndex: number;
  top: number;
  isJanuary: boolean;
};

export type TimelineGroupMark = {
  name: string;
  top: number;
};

export type TimelineMinGapAdjustment = {
  earlier: TimelineEvent;
  later: TimelineEvent;
  monthsApart: number;
  idealGap: number;
  usedGap: number;
};

export type TimelineScale = {
  height: number;
  placements: TimelinePlacement[];
  dots: TimelineRailDot[];
  years: TimelineYearMark[];
  months: TimelineMonthTick[];
  groups: TimelineGroupMark[];
  minGapAdjustments: TimelineMinGapAdjustment[];
  /** Map a month index onto the piecewise Y scale. */
  yForMonth: (monthIndex: number) => number;
};

/** Rough card height so same-side entries do not sit on top of each other. */
const estimateCardSpan = (event: TimelineEvent) => {
  let h = 88; // date line + title
  if (event.org && !event.group) h += 22;
  if (event.body) {
    const chars = event.body.length;
    // ~0.22px/char approximates wrapped ~34em column at body size
    h += Math.min(420, 48 + Math.ceil(chars * 0.22));
  }
  return h;
};

const minGapBetween = (earlier: TimelineEvent, later: TimelineEvent) => {
  if (timelineSide(earlier) !== timelineSide(later)) return TL_MIN_GAP;
  return Math.max(TL_MIN_GAP_SAME_SIDE, estimateCardSpan(earlier) + 24);
};

const clampGap = (monthsApart: number, minGap: number) => {
  const ideal = monthsApart * TL_PX_PER_MONTH;
  if (monthsApart <= 0) {
    return { ideal: 0, gap: 0 };
  }
  // Compress long empty stretches, but never below the content floor.
  const maxGap = Math.max(TL_MAX_GAP, minGap);
  return {
    ideal,
    gap: Math.min(Math.max(ideal, minGap), maxGap),
  };
};

/**
 * Piecewise Y from month index using event anchors (newest at top).
 * Months between anchors interpolate so each event stays in its own month band.
 */
const buildMonthMapper = (anchors: Array<{ monthIndex: number; top: number }>) => {
  const sorted = [...anchors].sort((a, b) => b.monthIndex - a.monthIndex);
  return (monthIndex: number) => {
    if (sorted.length === 0) return TL_TOP_PAD;
    if (monthIndex >= sorted[0].monthIndex) {
      const extra = (monthIndex - sorted[0].monthIndex) * TL_PX_PER_MONTH;
      return sorted[0].top - extra;
    }
    const last = sorted[sorted.length - 1];
    if (monthIndex <= last.monthIndex) {
      const extra = (last.monthIndex - monthIndex) * TL_PX_PER_MONTH;
      return last.top + extra;
    }
    for (let i = 0; i < sorted.length - 1; i += 1) {
      const a = sorted[i];
      const b = sorted[i + 1];
      if (monthIndex <= a.monthIndex && monthIndex >= b.monthIndex) {
        const span = a.monthIndex - b.monthIndex;
        if (span === 0) return a.top;
        const t = (a.monthIndex - monthIndex) / span;
        return a.top + t * (b.top - a.top);
      }
    }
    return last.top;
  };
};

/**
 * Time-accurate desktop layout: dots/entries on a clamped month scale.
 * Long empty stretches compress (MAX_GAP); nearby dates expand to MIN_GAP
 * without accumulating drift into later positions.
 */
export const getTimelineScale = (): TimelineScale => {
  const sorted = [...allTimelineEvents].sort((a, b) => {
    const d = startKey(b) - startKey(a);
    if (d !== 0) return d;
    return a.id.localeCompare(b.id);
  });

  const minGapAdjustments: TimelineMinGapAdjustment[] = [];
  const tops: number[] = [];
  const lastTopOnSide: { left: number; right: number } = {
    left: -Infinity,
    right: -Infinity,
  };
  const lastEventOnSide: {
    left: TimelineEvent | null;
    right: TimelineEvent | null;
  } = { left: null, right: null };

  for (let i = 0; i < sorted.length; i += 1) {
    const event = sorted[i];
    const side = timelineSide(event);

    if (i === 0) {
      tops.push(TL_TOP_PAD);
      lastTopOnSide[side] = TL_TOP_PAD;
      lastEventOnSide[side] = event;
      continue;
    }

    const earlier = sorted[i - 1];
    const monthsApart = startKey(earlier) - startKey(event);
    const minGap = minGapBetween(earlier, event);
    const { ideal, gap } = clampGap(Math.max(0, monthsApart), minGap);
    let y = tops[i - 1] + gap;

    // Same-side content floor: keep bodies from stacking on the next card.
    const prevSame = lastEventOnSide[side];
    if (prevSame) {
      const floor = lastTopOnSide[side] + estimateCardSpan(prevSame) + 24;
      if (y < floor) y = floor;
    }

    const usedGap = y - tops[i - 1];
    tops.push(y);
    lastTopOnSide[side] = y;
    lastEventOnSide[side] = event;

    if (usedGap > ideal + 0.5) {
      minGapAdjustments.push({
        earlier,
        later: event,
        monthsApart,
        idealGap: ideal,
        usedGap,
      });
    }
  }

  const height = (tops[tops.length - 1] ?? TL_TOP_PAD) + TL_BOTTOM_PAD;

  const placements: TimelinePlacement[] = sorted.map((event, i) => {
    const monthIndex = startKey(event);
    const top = tops[i];
    const idealTop =
      TL_TOP_PAD +
      (startKey(sorted[0]) - monthIndex) * TL_PX_PER_MONTH;
    return {
      event,
      side: timelineSide(event),
      monthIndex,
      top,
      idealTop,
      minGapAdjusted: minGapAdjustments.some(
        (a) => a.later.id === event.id || a.earlier.id === event.id,
      ),
    };
  });

  const anchors = placements.map((p) => ({
    monthIndex: p.monthIndex,
    top: p.top,
  }));
  const yForMonth = buildMonthMapper(anchors);

  // Dots: one per month; two-tone only when opposite sides share a month.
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
        top: group[0].top,
        monthIndex,
        kind: 'pair',
        events: [left[0].event, right[0].event],
      });
      for (const extra of [...left.slice(1), ...right.slice(1)]) {
        dots.push({
          top: extra.top,
          monthIndex,
          kind: 'single',
          events: [extra.event],
        });
      }
    } else {
      for (const g of group) {
        dots.push({
          top: g.top,
          monthIndex,
          kind: 'single',
          events: [g.event],
        });
      }
    }
  }

  const newest = startKey(sorted[0]);
  const oldest = startKey(sorted[sorted.length - 1]);
  const startYear = Math.floor((oldest - 1) / 12);
  const endYear = Math.floor((newest - 1) / 12);

  const years: TimelineYearMark[] = [];
  for (let year = endYear; year >= startYear; year -= 1) {
    const monthIndex = year * 12 + 1; // January
    if (monthIndex > newest + 1 || monthIndex < oldest - 1) continue;
    years.push({ year, monthIndex, top: yForMonth(monthIndex) });
  }

  const months: TimelineMonthTick[] = [];
  for (let m = newest; m >= oldest; m -= 1) {
    const month = ((m - 1) % 12) + 1;
    const year = Math.floor((m - 1) / 12);
    months.push({
      year,
      month,
      monthIndex: m,
      top: yForMonth(m),
      isJanuary: month === 1,
    });
  }

  const groups: TimelineGroupMark[] = [];
  const seen = new Set<string>();
  for (const p of placements) {
    if (!p.event.group || seen.has(p.event.group)) continue;
    seen.add(p.event.group);
    groups.push({
      name: p.event.group,
      top: Math.max(0, p.top - 28),
    });
  }

  return {
    height,
    placements,
    dots,
    years,
    months,
    groups,
    minGapAdjustments,
    yForMonth,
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
      const left = pairDot.events.find((e) => timelineSide(e) === 'left') ?? null;
      const right =
        pairDot.events.find((e) => timelineSide(e) === 'right') ?? null;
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
