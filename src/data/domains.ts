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

export const LAST_UPDATED_AT = "Dec 21, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "agentpulse.io",
    "maskedName": "a***se.io",
    "tld": ".io",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 48,
    "backlinksCount": 1412,
    "referringDomains": 111,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentpulse.io",
    "isClean": true,
    "droppedAt": "Dec 21, 2026"
  },
  {
    "id": 2,
    "name": "cartlab.io",
    "maskedName": "c***ab.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 48,
    "backlinksCount": 4146,
    "referringDomains": 71,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=cartlab.io",
    "isClean": true,
    "droppedAt": "Dec 21, 2026"
  },
  {
    "id": 3,
    "name": "metricpulse.ai",
    "maskedName": "m***se.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 46,
    "backlinksCount": 945,
    "referringDomains": 74,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metricpulse.ai",
    "isClean": true,
    "droppedAt": "Dec 21, 2026"
  },
  {
    "id": 4,
    "name": "nexussync.dev",
    "maskedName": "n***nc.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 45,
    "backlinksCount": 3132,
    "referringDomains": 96,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=nexussync.dev",
    "isClean": true,
    "droppedAt": "Dec 21, 2026"
  },
  {
    "id": 5,
    "name": "devdeploy.dev",
    "maskedName": "d***oy.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 44,
    "backlinksCount": 3543,
    "referringDomains": 53,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=devdeploy.dev",
    "isClean": true,
    "droppedAt": "Dec 21, 2026"
  },
  {
    "id": 6,
    "name": "promptboard.co",
    "maskedName": "p***rd.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 42,
    "backlinksCount": 3097,
    "referringDomains": 43,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptboard.co",
    "isClean": true,
    "droppedAt": "Dec 21, 2026"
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
    "droppedAt": "Dec 21, 2026"
  },
  {
    "id": 8,
    "name": "cloudgenie.com",
    "maskedName": "c***ie.com",
    "tld": ".com",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 36,
    "backlinksCount": 3435,
    "referringDomains": 119,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=cloudgenie.com",
    "isClean": true,
    "droppedAt": "Dec 21, 2026"
  },
  {
    "id": 9,
    "name": "bytesync.app",
    "maskedName": "b***nc.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 3,
    "drScore": 36,
    "backlinksCount": 1566,
    "referringDomains": 120,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=bytesync.app",
    "isClean": true,
    "droppedAt": "Dec 21, 2026"
  },
  {
    "id": 10,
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
    "droppedAt": "Dec 21, 2026"
  },
  {
    "id": 11,
    "name": "finbench.ai",
    "maskedName": "f***ch.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 32,
    "backlinksCount": 4138,
    "referringDomains": 100,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=finbench.ai",
    "isClean": true,
    "droppedAt": "Dec 21, 2026"
  },
  {
    "id": 12,
    "name": "medmetrics.ai",
    "maskedName": "m***cs.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 30,
    "backlinksCount": 4474,
    "referringDomains": 98,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=medmetrics.ai",
    "isClean": true,
    "droppedAt": "Dec 21, 2026"
  }
];
