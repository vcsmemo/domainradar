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

export const LAST_UPDATED_AT = "Dec 03, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "opsdesk.com",
    "maskedName": "o***sk.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 6,
    "drScore": 48,
    "backlinksCount": 2413,
    "referringDomains": 39,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=opsdesk.com",
    "isClean": true,
    "droppedAt": "Dec 03, 2026"
  },
  {
    "id": 2,
    "name": "vectormetrics.co",
    "maskedName": "v***cs.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 41,
    "backlinksCount": 2057,
    "referringDomains": 57,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=vectormetrics.co",
    "isClean": true,
    "droppedAt": "Dec 03, 2026"
  },
  {
    "id": 3,
    "name": "neurapulse.app",
    "maskedName": "n***se.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 40,
    "backlinksCount": 2820,
    "referringDomains": 138,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=neurapulse.app",
    "isClean": true,
    "droppedAt": "Dec 03, 2026"
  },
  {
    "id": 4,
    "name": "stratascale.io",
    "maskedName": "s***le.io",
    "tld": ".io",
    "niche": "SaaS",
    "domainAgeYears": 6,
    "drScore": 37,
    "backlinksCount": 3953,
    "referringDomains": 111,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stratascale.io",
    "isClean": true,
    "droppedAt": "Dec 03, 2026"
  },
  {
    "id": 5,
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
    "droppedAt": "Dec 03, 2026"
  },
  {
    "id": 6,
    "name": "meddeploy.io",
    "maskedName": "m***oy.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 5,
    "drScore": 36,
    "backlinksCount": 4357,
    "referringDomains": 77,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=meddeploy.io",
    "isClean": true,
    "droppedAt": "Dec 03, 2026"
  },
  {
    "id": 7,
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
    "droppedAt": "Dec 03, 2026"
  },
  {
    "id": 8,
    "name": "stratametrics.ai",
    "maskedName": "s***cs.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 33,
    "backlinksCount": 2070,
    "referringDomains": 69,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=stratametrics.ai",
    "isClean": true,
    "droppedAt": "Dec 03, 2026"
  },
  {
    "id": 9,
    "name": "gitwork.com",
    "maskedName": "g***rk.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 31,
    "backlinksCount": 3870,
    "referringDomains": 73,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=gitwork.com",
    "isClean": true,
    "droppedAt": "Dec 03, 2026"
  },
  {
    "id": 10,
    "name": "stratalab.com",
    "maskedName": "s***ab.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 6,
    "drScore": 30,
    "backlinksCount": 3394,
    "referringDomains": 103,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stratalab.com",
    "isClean": true,
    "droppedAt": "Dec 03, 2026"
  },
  {
    "id": 11,
    "name": "opsgenie.dev",
    "maskedName": "o***ie.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 28,
    "backlinksCount": 4400,
    "referringDomains": 108,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=opsgenie.dev",
    "isClean": true,
    "droppedAt": "Dec 03, 2026"
  },
  {
    "id": 12,
    "name": "promptboard.app",
    "maskedName": "p***rd.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 28,
    "backlinksCount": 2796,
    "referringDomains": 88,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptboard.app",
    "isClean": true,
    "droppedAt": "Dec 03, 2026"
  }
];
