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

export const LAST_UPDATED_AT = "Dec 10, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "logicscale.dev",
    "maskedName": "l***le.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 45,
    "backlinksCount": 3960,
    "referringDomains": 108,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=logicscale.dev",
    "isClean": true,
    "droppedAt": "Dec 10, 2026"
  },
  {
    "id": 2,
    "name": "apexnode.io",
    "maskedName": "a***de.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 8,
    "drScore": 43,
    "backlinksCount": 2727,
    "referringDomains": 66,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=apexnode.io",
    "isClean": true,
    "droppedAt": "Dec 10, 2026"
  },
  {
    "id": 3,
    "name": "metastack.ai",
    "maskedName": "m***ck.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 43,
    "backlinksCount": 1896,
    "referringDomains": 143,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=metastack.ai",
    "isClean": true,
    "droppedAt": "Dec 10, 2026"
  },
  {
    "id": 4,
    "name": "metacraft.ai",
    "maskedName": "m***ft.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 43,
    "backlinksCount": 1029,
    "referringDomains": 99,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metacraft.ai",
    "isClean": true,
    "droppedAt": "Dec 10, 2026"
  },
  {
    "id": 5,
    "name": "nexusboard.com",
    "maskedName": "n***rd.com",
    "tld": ".com",
    "niche": "SaaS",
    "domainAgeYears": 6,
    "drScore": 42,
    "backlinksCount": 1234,
    "referringDomains": 78,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=nexusboard.com",
    "isClean": true,
    "droppedAt": "Dec 10, 2026"
  },
  {
    "id": 6,
    "name": "neurasync.app",
    "maskedName": "n***nc.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 40,
    "backlinksCount": 2118,
    "referringDomains": 89,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=neurasync.app",
    "isClean": true,
    "droppedAt": "Dec 10, 2026"
  },
  {
    "id": 7,
    "name": "cloudmind.ai",
    "maskedName": "c***nd.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 40,
    "backlinksCount": 2735,
    "referringDomains": 90,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=cloudmind.ai",
    "isClean": true,
    "droppedAt": "Dec 10, 2026"
  },
  {
    "id": 8,
    "name": "medhub.ai",
    "maskedName": "m***ub.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 39,
    "backlinksCount": 3024,
    "referringDomains": 126,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=medhub.ai",
    "isClean": true,
    "droppedAt": "Dec 10, 2026"
  },
  {
    "id": 9,
    "name": "metricsync.ai",
    "maskedName": "m***nc.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 39,
    "backlinksCount": 4050,
    "referringDomains": 83,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metricsync.ai",
    "isClean": true,
    "droppedAt": "Dec 10, 2026"
  },
  {
    "id": 10,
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
    "droppedAt": "Dec 10, 2026"
  },
  {
    "id": 11,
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
    "droppedAt": "Dec 10, 2026"
  },
  {
    "id": 12,
    "name": "devflow.com",
    "maskedName": "d***ow.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 32,
    "backlinksCount": 2823,
    "referringDomains": 69,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=devflow.com",
    "isClean": true,
    "droppedAt": "Dec 10, 2026"
  }
];
