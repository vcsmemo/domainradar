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

export const LAST_UPDATED_AT = "Nov 22, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "metricdesk.com",
    "maskedName": "m***sk.com",
    "tld": ".com",
    "niche": "SaaS",
    "domainAgeYears": 7,
    "drScore": 48,
    "backlinksCount": 2375,
    "referringDomains": 120,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=metricdesk.com",
    "isClean": true,
    "droppedAt": "Nov 22, 2026"
  },
  {
    "id": 2,
    "name": "cloudmind.app",
    "maskedName": "c***nd.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 46,
    "backlinksCount": 4294,
    "referringDomains": 81,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=cloudmind.app",
    "isClean": true,
    "droppedAt": "Nov 22, 2026"
  },
  {
    "id": 3,
    "name": "autobench.co",
    "maskedName": "a***ch.co",
    "tld": ".co",
    "niche": "DevTools",
    "domainAgeYears": 8,
    "drScore": 41,
    "backlinksCount": 3251,
    "referringDomains": 63,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=autobench.co",
    "isClean": true,
    "droppedAt": "Nov 22, 2026"
  },
  {
    "id": 4,
    "name": "bytelab.io",
    "maskedName": "b***ab.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 8,
    "drScore": 40,
    "backlinksCount": 2963,
    "referringDomains": 68,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=bytelab.io",
    "isClean": true,
    "droppedAt": "Nov 22, 2026"
  },
  {
    "id": 5,
    "name": "promptops.dev",
    "maskedName": "p***ps.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 39,
    "backlinksCount": 2675,
    "referringDomains": 58,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptops.dev",
    "isClean": true,
    "droppedAt": "Nov 22, 2026"
  },
  {
    "id": 6,
    "name": "craftbase.io",
    "maskedName": "c***se.io",
    "tld": ".io",
    "niche": "SaaS",
    "domainAgeYears": 6,
    "drScore": 38,
    "backlinksCount": 1363,
    "referringDomains": 145,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=craftbase.io",
    "isClean": true,
    "droppedAt": "Nov 22, 2026"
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
    "droppedAt": "Nov 22, 2026"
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
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Nov 22, 2026"
  },
  {
    "id": 9,
    "name": "metricpulse.dev",
    "maskedName": "m***se.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 6,
    "drScore": 34,
    "backlinksCount": 3945,
    "referringDomains": 112,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metricpulse.dev",
    "isClean": true,
    "droppedAt": "Nov 22, 2026"
  },
  {
    "id": 10,
    "name": "bytesync.ai",
    "maskedName": "b***nc.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 33,
    "backlinksCount": 2588,
    "referringDomains": 98,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=bytesync.ai",
    "isClean": true,
    "droppedAt": "Nov 22, 2026"
  },
  {
    "id": 11,
    "name": "omnisync.io",
    "maskedName": "o***nc.io",
    "tld": ".io",
    "niche": "SaaS",
    "domainAgeYears": 4,
    "drScore": 33,
    "backlinksCount": 3003,
    "referringDomains": 107,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=omnisync.io",
    "isClean": true,
    "droppedAt": "Nov 22, 2026"
  },
  {
    "id": 12,
    "name": "metricstack.dev",
    "maskedName": "m***ck.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 5,
    "drScore": 30,
    "backlinksCount": 3144,
    "referringDomains": 144,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metricstack.dev",
    "isClean": true,
    "droppedAt": "Nov 22, 2026"
  }
];
