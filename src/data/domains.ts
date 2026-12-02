export interface ExpiredDomain {
  id: number;
  name: string;
  maskedName: string;
  tld: string;
  niche: 'SaaS' | 'AI' | 'DevTools' | 'Health' | 'Finance' | 'E-commerce';
  domainAgeYears: number;
  drScore: number;
  backlinksCount: number;
  referringDomains: number;
  featuredBacklinks: string[];
  dropStatus: 'Available' | 'Pending Delete' | 'Auction';
  checkUrl: string;
  isClean: boolean;
  droppedAt: string;
}

export const LAST_UPDATED_AT = "Dec 02, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "scalelab.dev",
    "maskedName": "s***ab.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 5,
    "drScore": 47,
    "backlinksCount": 4074,
    "referringDomains": 93,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=scalelab.dev",
    "isClean": true,
    "droppedAt": "Dec 02, 2026"
  },
  {
    "id": 2,
    "name": "scaleops.dev",
    "maskedName": "s***ps.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 45,
    "backlinksCount": 3555,
    "referringDomains": 117,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=scaleops.dev",
    "isClean": true,
    "droppedAt": "Dec 02, 2026"
  },
  {
    "id": 3,
    "name": "opsmetrics.io",
    "maskedName": "o***cs.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 6,
    "drScore": 42,
    "backlinksCount": 4017,
    "referringDomains": 35,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=opsmetrics.io",
    "isClean": true,
    "droppedAt": "Dec 02, 2026"
  },
  {
    "id": 4,
    "name": "logiclab.dev",
    "maskedName": "l***ab.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 41,
    "backlinksCount": 1719,
    "referringDomains": 91,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=logiclab.dev",
    "isClean": true,
    "droppedAt": "Dec 02, 2026"
  },
  {
    "id": 5,
    "name": "medscale.co",
    "maskedName": "m***le.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 8,
    "drScore": 40,
    "backlinksCount": 2995,
    "referringDomains": 124,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=medscale.co",
    "isClean": true,
    "droppedAt": "Dec 02, 2026"
  },
  {
    "id": 6,
    "name": "flowbase.com",
    "maskedName": "f***se.com",
    "tld": ".com",
    "niche": "SaaS",
    "domainAgeYears": 6,
    "drScore": 39,
    "backlinksCount": 1620,
    "referringDomains": 70,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=flowbase.com",
    "isClean": true,
    "droppedAt": "Dec 02, 2026"
  },
  {
    "id": 7,
    "name": "promptgenie.app",
    "maskedName": "p***ie.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 36,
    "backlinksCount": 1250,
    "referringDomains": 55,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Dec 02, 2026"
  },
  {
    "id": 8,
    "name": "saasmetric.co",
    "maskedName": "s***ic.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 6,
    "drScore": 35,
    "backlinksCount": 1850,
    "referringDomains": 72,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Dec 02, 2026"
  },
  {
    "id": 9,
    "name": "finwork.io",
    "maskedName": "f***rk.io",
    "tld": ".io",
    "niche": "SaaS",
    "domainAgeYears": 8,
    "drScore": 35,
    "backlinksCount": 1122,
    "referringDomains": 47,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=finwork.io",
    "isClean": true,
    "droppedAt": "Dec 02, 2026"
  },
  {
    "id": 10,
    "name": "synthmetrics.com",
    "maskedName": "s***cs.com",
    "tld": ".com",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 30,
    "backlinksCount": 3101,
    "referringDomains": 43,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=synthmetrics.com",
    "isClean": true,
    "droppedAt": "Dec 02, 2026"
  },
  {
    "id": 11,
    "name": "devbench.io",
    "maskedName": "d***ch.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 28,
    "backlinksCount": 3790,
    "referringDomains": 147,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=devbench.io",
    "isClean": true,
    "droppedAt": "Dec 02, 2026"
  },
  {
    "id": 12,
    "name": "fitnode.com",
    "maskedName": "f***de.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 28,
    "backlinksCount": 2035,
    "referringDomains": 95,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=fitnode.com",
    "isClean": true,
    "droppedAt": "Dec 02, 2026"
  }
];
