// Single source for who Dom is. Page meta, JSON-LD, llms.txt and the homepage
// facts all read from here, so the facts stay identical everywhere.
export const siteConfig = {
  name: "Dom Garaventa",
  title: "Dom Garaventa – Head of Marketing at Uniswap Labs",
  description:
    "Dom Garaventa leads marketing at Uniswap Labs across every product line. Previously performance marketing at Electronic Arts, and agency-side for Warner Bros. and Microsoft. Based in Encinitas, California.",
  statement:
    "Over a decade of experience driving growth for startups, enterprises, and small businesses alike. Currently Head of Marketing at Uniswap Labs.",
  url: "https://domgaraventa.com",
  locale: "en_US",
  ogImage: "/og/default.png",
  person: {
    givenName: "Dom",
    familyName: "Garaventa",
    jobTitle: "Head of Marketing",
    roleSince: "2026-08",
    employer: { name: "Uniswap Labs", url: "https://uniswap.org" },
    contracting: { name: "Available Warehouses", url: "https://availablewarehouses.com" },
    location: { locality: "Encinitas", region: "California", regionCode: "CA", country: "US" },
    image: "/images/dom-headshot.jpg",
    pastEmployers: [
      { name: "Dapper Labs", url: "https://www.dapperlabs.com" },
      { name: "Electronic Arts", url: "https://www.ea.com" },
      { name: "Fetch" },
      { name: "Merkle" },
    ],
    education: {
      name: "San José State University",
      url: "https://www.sjsu.edu",
      credential: "B.S. in Marketing, cum laude (2014)",
    },
    knowsAbout: [
      "Growth marketing",
      "Product marketing",
      "Performance marketing",
      "User acquisition",
      "Go-to-market strategy",
      "Marketing technology",
      "Crypto",
      "DeFi",
    ],
  },
  twitterHandle: "@dom_garaventa",
  socialLinks: [
    {
      platform: "Twitter",
      url: "https://x.com/dom_garaventa",
      icon: "Twitter"
    },
    {
      platform: "LinkedIn",
      url: "https://www.linkedin.com/in/domgaraventa/",
      icon: "Linkedin"
    },
    {
      platform: "GitHub",
      url: "https://github.com/dgaraventa5",
      icon: "Github"
    }
  ]
};

export const location = `${siteConfig.person.location.locality}, ${siteConfig.person.location.region}`;
export const currentRole = `${siteConfig.person.jobTitle} at ${siteConfig.person.employer.name}`;
