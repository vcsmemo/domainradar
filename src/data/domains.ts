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

export const LAST_UPDATED_AT = "Dec 19, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "opshub.io",
    "maskedName": "o***ub.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 6,
    "drScore": 46,
    "backlinksCount": 1285,
    "referringDomains": 64,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=opshub.io",
    "isClean": true,
    "droppedAt": "Dec 19, 2026"
  },
  {
    "id": 2,
    "name": "metriclab.app",
    "maskedName": "m***ab.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 44,
    "backlinksCount": 2893,
    "referringDomains": 75,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=metriclab.app",
    "isClean": true,
    "droppedAt": "Dec 19, 2026"
  },
  {
    "id": 3,
    "name": "hubops.io",
    "maskedName": "h***ps.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 6,
    "drScore": 44,
    "backlinksCount": 1561,
    "referringDomains": 136,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hubops.io",
    "isClean": true,
    "droppedAt": "Dec 19, 2026"
  },
  {
    "id": 4,
    "name": "agentboost.app",
    "maskedName": "a***st.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 44,
    "backlinksCount": 2097,
    "referringDomains": 148,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentboost.app",
    "isClean": true,
    "droppedAt": "Dec 19, 2026"
  },
  {
    "id": 5,
    "name": "metricops.com",
    "maskedName": "m***ps.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 40,
    "backlinksCount": 2620,
    "referringDomains": 75,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=metricops.com",
    "isClean": true,
    "droppedAt": "Dec 19, 2026"
  },
  {
    "id": 6,
    "name": "hubscale.com",
    "maskedName": "h***le.com",
    "tld": ".com",
    "niche": "SaaS",
    "domainAgeYears": 6,
    "drScore": 39,
    "backlinksCount": 2744,
    "referringDomains": 55,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hubscale.com",
    "isClean": true,
    "droppedAt": "Dec 19, 2026"
  },
  {
    "id": 7,
    "name": "stackbench.co",
    "maskedName": "s***ch.co",
    "tld": ".co",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 39,
    "backlinksCount": 2680,
    "referringDomains": 150,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=stackbench.co",
    "isClean": true,
    "droppedAt": "Dec 19, 2026"
  },
  {
    "id": 8,
    "name": "promptgenie.app",
    "maskedName": "p***ie.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 36,
    "backlinksCount": 1250,
    "referringDomains": 55,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Dec 19, 2026"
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
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Dec 19, 2026"
  },
  {
    "id": 10,
    "name": "vectorgenie.dev",
    "maskedName": "v***ie.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 34,
    "backlinksCount": 1045,
    "referringDomains": 95,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=vectorgenie.dev",
    "isClean": true,
    "droppedAt": "Dec 19, 2026"
  },
  {
    "id": 11,
    "name": "agentboard.co",
    "maskedName": "a***rd.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 29,
    "backlinksCount": 3396,
    "referringDomains": 38,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentboard.co",
    "isClean": true,
    "droppedAt": "Dec 19, 2026"
  },
  {
    "id": 12,
    "name": "hyperbase.ai",
    "maskedName": "h***se.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 28,
    "backlinksCount": 4290,
    "referringDomains": 141,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hyperbase.ai",
    "isClean": true,
    "droppedAt": "Dec 19, 2026"
  }
];
