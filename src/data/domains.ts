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

export const LAST_UPDATED_AT = "Dec 16, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "agentmind.com",
    "maskedName": "a***nd.com",
    "tld": ".com",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 45,
    "backlinksCount": 2960,
    "referringDomains": 115,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentmind.com",
    "isClean": true,
    "droppedAt": "Dec 16, 2026"
  },
  {
    "id": 2,
    "name": "crafthub.app",
    "maskedName": "c***ub.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 3,
    "drScore": 41,
    "backlinksCount": 3769,
    "referringDomains": 75,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=crafthub.app",
    "isClean": true,
    "droppedAt": "Dec 16, 2026"
  },
  {
    "id": 3,
    "name": "apexwork.app",
    "maskedName": "a***rk.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 7,
    "drScore": 41,
    "backlinksCount": 1366,
    "referringDomains": 141,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=apexwork.app",
    "isClean": true,
    "droppedAt": "Dec 16, 2026"
  },
  {
    "id": 4,
    "name": "nexusbase.dev",
    "maskedName": "n***se.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 40,
    "backlinksCount": 2986,
    "referringDomains": 62,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=nexusbase.dev",
    "isClean": true,
    "droppedAt": "Dec 16, 2026"
  },
  {
    "id": 5,
    "name": "craftsync.ai",
    "maskedName": "c***nc.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 39,
    "backlinksCount": 4165,
    "referringDomains": 40,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=craftsync.ai",
    "isClean": true,
    "droppedAt": "Dec 16, 2026"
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
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Dec 16, 2026"
  },
  {
    "id": 7,
    "name": "pulsescale.app",
    "maskedName": "p***le.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 8,
    "drScore": 36,
    "backlinksCount": 1053,
    "referringDomains": 112,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=pulsescale.app",
    "isClean": true,
    "droppedAt": "Dec 16, 2026"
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
    "droppedAt": "Dec 16, 2026"
  },
  {
    "id": 9,
    "name": "cloudmind.dev",
    "maskedName": "c***nd.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 34,
    "backlinksCount": 3038,
    "referringDomains": 123,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=cloudmind.dev",
    "isClean": true,
    "droppedAt": "Dec 16, 2026"
  },
  {
    "id": 10,
    "name": "omnimind.app",
    "maskedName": "o***nd.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 33,
    "backlinksCount": 2001,
    "referringDomains": 140,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=omnimind.app",
    "isClean": true,
    "droppedAt": "Dec 16, 2026"
  },
  {
    "id": 11,
    "name": "cloudflow.io",
    "maskedName": "c***ow.io",
    "tld": ".io",
    "niche": "SaaS",
    "domainAgeYears": 6,
    "drScore": 33,
    "backlinksCount": 1409,
    "referringDomains": 89,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=cloudflow.io",
    "isClean": true,
    "droppedAt": "Dec 16, 2026"
  },
  {
    "id": 12,
    "name": "scalegenie.ai",
    "maskedName": "s***ie.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 31,
    "backlinksCount": 2710,
    "referringDomains": 64,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=scalegenie.ai",
    "isClean": true,
    "droppedAt": "Dec 16, 2026"
  }
];
