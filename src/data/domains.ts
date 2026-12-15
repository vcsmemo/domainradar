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

export const LAST_UPDATED_AT = "Dec 15, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "metawork.dev",
    "maskedName": "m***rk.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 5,
    "drScore": 46,
    "backlinksCount": 1409,
    "referringDomains": 92,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metawork.dev",
    "isClean": true,
    "droppedAt": "Dec 15, 2026"
  },
  {
    "id": 2,
    "name": "agentdesk.ai",
    "maskedName": "a***sk.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 46,
    "backlinksCount": 1585,
    "referringDomains": 67,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentdesk.ai",
    "isClean": true,
    "droppedAt": "Dec 15, 2026"
  },
  {
    "id": 3,
    "name": "promptpulse.co",
    "maskedName": "p***se.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 45,
    "backlinksCount": 3938,
    "referringDomains": 48,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptpulse.co",
    "isClean": true,
    "droppedAt": "Dec 15, 2026"
  },
  {
    "id": 4,
    "name": "logicmetrics.app",
    "maskedName": "l***cs.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 42,
    "backlinksCount": 2288,
    "referringDomains": 148,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=logicmetrics.app",
    "isClean": true,
    "droppedAt": "Dec 15, 2026"
  },
  {
    "id": 5,
    "name": "agentbase.io",
    "maskedName": "a***se.io",
    "tld": ".io",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 42,
    "backlinksCount": 935,
    "referringDomains": 132,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentbase.io",
    "isClean": true,
    "droppedAt": "Dec 15, 2026"
  },
  {
    "id": 6,
    "name": "agentmetrics.co",
    "maskedName": "a***cs.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 39,
    "backlinksCount": 1910,
    "referringDomains": 124,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentmetrics.co",
    "isClean": true,
    "droppedAt": "Dec 15, 2026"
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
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Dec 15, 2026"
  },
  {
    "id": 8,
    "name": "autoops.dev",
    "maskedName": "a***ps.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 8,
    "drScore": 36,
    "backlinksCount": 2901,
    "referringDomains": 102,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=autoops.dev",
    "isClean": true,
    "droppedAt": "Dec 15, 2026"
  },
  {
    "id": 9,
    "name": "saasmetric.co",
    "maskedName": "s***ic.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 6,
    "drScore": 35,
    "backlinksCount": 1850,
    "referringDomains": 72,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Dec 15, 2026"
  },
  {
    "id": 10,
    "name": "stackpulse.app",
    "maskedName": "s***se.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 35,
    "backlinksCount": 3434,
    "referringDomains": 65,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stackpulse.app",
    "isClean": true,
    "droppedAt": "Dec 15, 2026"
  },
  {
    "id": 11,
    "name": "scalebase.dev",
    "maskedName": "s***se.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 8,
    "drScore": 31,
    "backlinksCount": 3492,
    "referringDomains": 96,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=scalebase.dev",
    "isClean": true,
    "droppedAt": "Dec 15, 2026"
  },
  {
    "id": 12,
    "name": "bytemetrics.com",
    "maskedName": "b***cs.com",
    "tld": ".com",
    "niche": "SaaS",
    "domainAgeYears": 3,
    "drScore": 30,
    "backlinksCount": 3048,
    "referringDomains": 68,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=bytemetrics.com",
    "isClean": true,
    "droppedAt": "Dec 15, 2026"
  }
];
