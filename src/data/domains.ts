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

export const LAST_UPDATED_AT = "Dec 23, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "bytebase.ai",
    "maskedName": "b***se.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 48,
    "backlinksCount": 2718,
    "referringDomains": 35,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=bytebase.ai",
    "isClean": true,
    "droppedAt": "Dec 23, 2026"
  },
  {
    "id": 2,
    "name": "findeploy.io",
    "maskedName": "f***oy.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 5,
    "drScore": 48,
    "backlinksCount": 2520,
    "referringDomains": 137,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=findeploy.io",
    "isClean": true,
    "droppedAt": "Dec 23, 2026"
  },
  {
    "id": 3,
    "name": "medboard.app",
    "maskedName": "m***rd.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 7,
    "drScore": 46,
    "backlinksCount": 1288,
    "referringDomains": 108,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=medboard.app",
    "isClean": true,
    "droppedAt": "Dec 23, 2026"
  },
  {
    "id": 4,
    "name": "opssync.dev",
    "maskedName": "o***nc.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 6,
    "drScore": 45,
    "backlinksCount": 1764,
    "referringDomains": 84,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=opssync.dev",
    "isClean": true,
    "droppedAt": "Dec 23, 2026"
  },
  {
    "id": 5,
    "name": "vectorscale.io",
    "maskedName": "v***le.io",
    "tld": ".io",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 41,
    "backlinksCount": 2061,
    "referringDomains": 100,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=vectorscale.io",
    "isClean": true,
    "droppedAt": "Dec 23, 2026"
  },
  {
    "id": 6,
    "name": "promptgenie.app",
    "maskedName": "p***ie.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 36,
    "backlinksCount": 1250,
    "referringDomains": 55,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Dec 23, 2026"
  },
  {
    "id": 7,
    "name": "devnode.co",
    "maskedName": "d***de.co",
    "tld": ".co",
    "niche": "DevTools",
    "domainAgeYears": 8,
    "drScore": 36,
    "backlinksCount": 2902,
    "referringDomains": 38,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=devnode.co",
    "isClean": true,
    "droppedAt": "Dec 23, 2026"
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
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Dec 23, 2026"
  },
  {
    "id": 9,
    "name": "logicnode.app",
    "maskedName": "l***de.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 30,
    "backlinksCount": 3078,
    "referringDomains": 128,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=logicnode.app",
    "isClean": true,
    "droppedAt": "Dec 23, 2026"
  },
  {
    "id": 10,
    "name": "prompthub.app",
    "maskedName": "p***ub.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 29,
    "backlinksCount": 1111,
    "referringDomains": 143,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=prompthub.app",
    "isClean": true,
    "droppedAt": "Dec 23, 2026"
  },
  {
    "id": 11,
    "name": "craftdesk.app",
    "maskedName": "c***sk.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 5,
    "drScore": 29,
    "backlinksCount": 3393,
    "referringDomains": 72,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=craftdesk.app",
    "isClean": true,
    "droppedAt": "Dec 23, 2026"
  },
  {
    "id": 12,
    "name": "cartops.co",
    "maskedName": "c***ps.co",
    "tld": ".co",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 29,
    "backlinksCount": 887,
    "referringDomains": 148,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=cartops.co",
    "isClean": true,
    "droppedAt": "Dec 23, 2026"
  }
];
