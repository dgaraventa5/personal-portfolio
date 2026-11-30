export interface TimelineEvent {
  id: string;
  year: number;
  month?: number;
  title: string;
  description: string;
  type: 'career' | 'education' | 'personal' | 'milestone';
  tags: string[];
}

export const allTimelineEvents: TimelineEvent[] = [
  // 2026
  { id: "2026-uniswap-head-marketing", year: 2026, month: 8, title: "Head of Marketing at Uniswap Labs", description: "Promoted to Head of Marketing at Uniswap Labs, following my role as Head of Growth Marketing & Product Marketing.", type: "career", tags: ["Leadership", "Crypto", "DeFi"] },

  // 2024
  { id: "2024-uniswap-head", year: 2024, month: 12, title: "Head of Growth Marketing & Product Marketing at Uniswap Labs", description: "Promoted to lead growth marketing and product marketing at Uniswap Labs. I now oversee GTM strategy and execution across the full Uniswap portfolio: Apps, API, Unichain, and Protocols.\n\nThis role sits at the intersection of brand, product, and growth. I own everything from positioning and launches to acquisition and retention.\n\nI partner closely with Product, Engineering, and Comms to drive adoption across a suite of products serving millions of users.", type: "career", tags: ["Leadership", "Crypto", "DeFi", "Growth"] },
  
  // 2023
  { id: "2023-uniswap-senior", year: 2023, month: 10, title: "Senior Manager, Growth Marketing at Uniswap Labs", description: "Joined Uniswap to lead growth marketing strategy and execution across Consumer Apps. This was my second chapter in crypto, this time in DeFi on Ethereum.\n\nSome highlights: launched the Uniswap Wallet on Android and Extension, led GTM for our first integrated campaign ('Swap Smarter'), and built out our martech data stack including attribution and pLTV modeling.\n\nI also started building the marketing team, hiring a growth marketer, SEO content marketer, and lead product marketer. Went from inheriting a function to shaping a team.", type: "career", tags: ["Crypto", "DeFi", "Growth", "Product Marketing"] },
  
  // 2022
  { id: "2022-dapper-lead", year: 2022, month: 11, title: "Marketing Team Lead at Dapper Labs", description: "Managed an 8-person team responsible for strategy and execution across all marketing disciplines: product marketing, GTM, social, performance marketing, brand media, CRM, growth, and affiliates.\n\nCulminated in co-leading strategy for NBA Top Shot alongside my Product Lead, including the Redemptions campaign, an interactive product experience designed to drive engagement during the 2023 NBA Playoffs.\n\nOther highlights: led GTM strategy for the NBA Top Shot app launch, shipped Pack Gifting (a referral feature) on NFL All Day, and created a portfolio-wide affiliate program to grow the creator ecosystem and increase UGC across social.", type: "career", tags: ["Leadership", "Crypto", "NFT", "Growth"] },
  { id: "2022-dapper-pmm", year: 2022, month: 2, title: "Product Marketing Lead, Acquisition at Dapper Labs", description: "Joined Dapper Labs to fuel new user growth across their sports products: NBA Top Shot and NFL All Day. At the time, the NFT market was red hot, and Top Shot was a category leader.\n\nI started as an IC, a mix between a PMM and a growth marketer, leading GTM strategy for the upcoming NBA season and the Marketplace pod.\n\nI also led channel execution on paid media across Dapper Sports. After some early wins, my scope quickly evolved into building a small growth pod across paid, lifecycle, and onboarding.\n\nHighlights: launched the 'Refer A Friend' referral channel on NBA Top Shot, and led strategy for a seven-figure media buy with the NFL for NFL All Day.", type: "career", tags: ["Crypto", "NFT", "Growth", "Performance Marketing"] },
  
  // 2020-2021
  { id: "2020-ea-senior", year: 2020, month: 4, title: "Senior User Acquisition Manager at Electronic Arts", description: "When I heard EA was starting a new Mobile Growth team, I raised my hand to join as the 2nd member underneath our new Director of UA. Early on I was the sole IC, managing paid campaigns across all titles we supported. This gave me significant exposure to building out strategy and infrastructure from scratch.\n\nBy the end of my time at EA, I helped grow the Mobile Growth team to 20+ members across UA, creative, and data. Led UA for EA Sports titles like FIFA Mobile and Madden Mobile.\n\nBut I'd been feeling the pull toward the startup world—smaller teams, faster pace, more ownership.", type: "career", tags: ["Gaming", "Mobile", "Growth", "Leadership"] },
  
  // 2019
  { id: "2019-reforge", year: 2019, month: 4, title: "Joined Reforge", description: "Completed the Growth Series in-person in SF with an old co-worker from Fetch, after religiously reading Brian Balfour and Andrew Chen's blog content.\n\nReforge helped me level up from thinking like a paid UA manager to thinking like a growth leader. I started to understand loops, flywheels, and how acquisition fits into the broader product and business strategy.\n\nAs someone without a degree from a top-tier university, I view their programs as my version of an MBA. I credit much of my transition from IC to manager to what I learned there.", type: "milestone", tags: ["Education", "Growth"] },
  { id: "2019-ea-media", year: 2019, month: 1, title: "Performance Media Lead at Electronic Arts", description: "Joined EA's media team as a paid social expert across console, PC, and mobile games. Spent a lot of time promoting The Sims 4 and Apex Legends, including building out Conversion API on Meta as an alpha tester.\n\nAlso supported mobile titles like Star Wars: Galaxy of Heroes and Madden Mobile. Learned how best-in-class performance marketing was done on Meta and Google in close partnership with their platform teams.", type: "career", tags: ["Gaming", "Performance Marketing"] },
  
  // 2018
  { id: "2018-pacific", year: 2018, month: 6, title: "Pacific Outerwear", description: "Took a swing at entrepreneurship by starting Pacific Outerwear, a DTC apparel brand positioned as an affordable alternative to Patagonia and The North Face with a west-coast aesthetic.\n\nWalking to work in SF, you couldn't go 50 feet without seeing someone in a Patagonia vest or quarter zip. I saw a gap in the market at a lower price point and thought my marketing background could be a competitive advantage.\n\nDeveloped the business strategy, worked through brand and social assets with designer friends, sourced a factory in China through Alibaba, and had samples produced. Wasn't thrilled with the quality.\n\nUltimately made the tough call to sunset the project. My then-girlfriend / now-wife and I were tired of living in our small converted-basement apartment in SF. I decided to focus my energy on finding a new full-time role.\n\nThe lesson: I learned a ton about supply chain, brand building, and when to walk away.", type: "personal", tags: ["Entrepreneurship", "DTC"] },
  { id: "2018-fetch", year: 2018, month: 1, title: "User Acquisition Manager at Fetch", description: "Moved to San Francisco to be closer to friends and family, making a lateral transfer within Dentsu Aegis Network to Fetch, an agency specializing in mobile acquisition. Worked on the Microsoft account, driving new users for apps including Minecraft and Mixer, their streaming platform (RIP).\n\nThis is where I really sharpened my acquisition skills. I got hands-on experience with pLTV/RFM-based buying and built strong relationships with the major ad platforms.", type: "career", tags: ["Mobile", "Performance Marketing"] },
  
  // 2017
  { id: "2017-merkle", year: 2017, month: 1, title: "Media Planner & Buyer at Merkle", description: "After 30+ applications, I landed an entry-level media planner and buyer role at Merkle working on the Warner Bros. Gaming account. Couldn't have asked for a better first marketing gig.\n\nLearned the ropes of media strategy and client management. Became a force building brand (reach) campaigns on Meta and Google, and picked up direct response experience driving sales for the Warner Bros. Studio Tour Hollywood business.\n\nMy coding bootcamp experience paid off immediately. It helped me understand how ad platforms, tracking pixels, dynamic tags, and other martech tools actually worked under the hood.", type: "career", tags: ["Performance Marketing", "Gaming"] },
  
  // 2016
  { id: "2016-bootcamp", year: 2016, month: 6, title: "Coding Bootcamp at Coding Dojo", description: "Attended Coding Dojo, a 14-week coding bootcamp, to learn web development. Honed my skills on the basics (HTML, CSS, SQL), practiced writing algorithms in JavaScript, and learned to build web apps in LAMP, Ruby, and React. Graduated with Triple Black Belt Honors. Hi-ya.\n\nEnjoyed the experience, but ultimately didn't feel a deep passion for entry-level SWE roles. I remained passionate about marketing and wanted a role where I could shape strategy and make key decisions.\n\nIt was a tough decision to pivot back, but I trusted my gut.", type: "education", tags: ["Education", "Engineering"] },
  
  // 2015
  { id: "2015-cisco", year: 2015, month: 1, title: "Operations Analyst at Cisco", description: "Worked my first job out of college at Cisco, assisting on projects for Cisco's Cloud Collaboration suite. Quickly realized this wasn't the right path for me, but I wasn't sure which direction to go. Still interested in marketing, but also intrigued by startups.\n\nEnrolled at my local community college to take intro software engineering classes, hoping it could unlock more career and entrepreneurial opportunities.", type: "career", tags: ["Tech"] },
  
  // 2014
  { id: "2014-graduation", year: 2014, month: 12, title: "Graduated from SJSU", description: "Received a B.S. in Marketing with Cum Laude Honors.", type: "education", tags: ["Education"] },
  
  // 2013
  { id: "2013-sjsu-athletics", year: 2013, month: 8, title: "Marketing Intern at SJSU Athletics", description: "As part of the Honors Marketing program, I worked for a semester with the NCAA Athletic Department at SJSU on a season-long marketing plan for the football program. It was my ideal role at the time, honing my marketing skills to inspire fandom of my first love.", type: "career", tags: ["Marketing", "Sports"] },
  { id: "2013-plantronics", year: 2013, month: 6, title: "Product Management Intern at Plantronics", description: "Worked at Plantronics as a PM intern for the Stereo and Media Solutions team. Got exposure to the corporate and tech worlds for the first time.\n\nFun fact: I applied for 6 different roles online and attended an in-person session on campus. The program head looked past my naivety and recognized my ambition. Learned a ton from some great people.", type: "career", tags: ["Product Management", "Tech"] },
  
  // 2010
  { id: "2010-sjsu", year: 2010, month: 8, title: "Enrolled at SJSU", description: "Landed at San Jose State University, about an hour from home. Debated walking on for the football team but couldn't reconcile the risk of not earning a scholarship.\n\nI was determined to right the ship after a disappointing end to high school. Started taking academics seriously and got deeply involved on campus.", type: "education", tags: ["Education"] },
  { id: "2010-highschool", year: 2010, month: 5, title: "High School", description: "Spent most of high school underachieving. All-league athlete in football and lacrosse, but didn't put in the extra effort until senior year. Coasted academically with a 3.6 GPA while doing the bare minimum. Didn't study for the SAT.\n\nThe laziness caught up with me. No football scholarship. Rejected from my dream school, UC Santa Barbara. I was crushed, but I learned my lesson.", type: "personal", tags: ["Personal"] }
];

export const timelineEvents = allTimelineEvents;

export const getEventsByYear = () => {
  const years = [...new Set(timelineEvents.map(e => e.year))].sort((a, b) => b - a);
  return years.map(year => ({
    year,
    events: timelineEvents.filter(e => e.year === year).sort((a, b) => (b.month || 0) - (a.month || 0))
  }));
};
