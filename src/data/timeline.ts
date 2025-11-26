import { TimelineEvent } from "@/types";

export const timelineEvents: TimelineEvent[] = [
  {
    id: "2024-current",
    year: 2024,
    month: 1,
    title: "Current Role - Head of Growth",
    description: "Leading growth strategy and execution for a fast-growing B2B SaaS company. Focused on scaling user acquisition, optimizing conversion funnels, and building world-class growth team.",
    type: "career",
    tags: ["Leadership", "Growth", "SaaS"],
    links: [
      { label: "Company Website", url: "https://company.com" }
    ]
  },
  {
    id: "2023-friday-launch",
    year: 2023,
    month: 9,
    title: "Launched Friday",
    description: "Started building Friday as a side project to solve a problem I experienced firsthand. What began as a weekend experiment has grown into something real with actual users finding value.",
    type: "milestone",
    tags: ["Side Project", "Launch", "Product"],
    links: [
      { label: "Friday", url: "https://friday.app" }
    ]
  },
  {
    id: "2023-crypto",
    year: 2023,
    month: 3,
    title: "Deep Dive into Web3",
    description: "Dove headfirst into crypto and web3. Started contributing to DeFi protocols, building community, and exploring the intersection of growth marketing and decentralized systems.",
    type: "career",
    tags: ["Crypto", "Web3", "Learning"]
  },
  {
    id: "2022-role",
    year: 2022,
    title: "Growth Lead at Previous Company",
    description: "Led growth initiatives for Series B startup. Built growth team from scratch, established experimentation culture, and drove 5x revenue growth over 18 months.",
    type: "career",
    tags: ["Growth", "Startup", "Leadership"]
  },
  {
    id: "2021-milestone",
    year: 2021,
    title: "First Major Campaign Success",
    description: "Launched integrated campaign that became a case study in the industry. Taught me the power of brand + performance working together.",
    type: "milestone",
    tags: ["Achievement", "Campaign"]
  },
  {
    id: "2020-role",
    year: 2020,
    title: "Senior Marketing Manager",
    description: "Stepped into leadership role managing marketing team. Learned the difference between doing the work and leading others to do great work.",
    type: "career",
    tags: ["Marketing", "Leadership"]
  },
  {
    id: "education",
    year: 2018,
    title: "University Graduation",
    description: "Graduated with degree in Marketing & Business. More importantly, discovered my passion for growth and digital channels through internships and side projects.",
    type: "education",
    tags: ["Education", "Beginning"]
  },
  {
    id: "career-start",
    year: 2016,
    title: "First Marketing Role",
    description: "Started as a marketing coordinator at a startup. Knew nothing, learned everything, fell in love with the craft of growth.",
    type: "career",
    tags: ["Beginning", "Startup"]
  }
];

export const getEventsByYear = () => {
  const years = [...new Set(timelineEvents.map(e => e.year))].sort((a, b) => b - a);
  return years.map(year => ({
    year,
    events: timelineEvents.filter(e => e.year === year).sort((a, b) => (b.month || 0) - (a.month || 0))
  }));
};
