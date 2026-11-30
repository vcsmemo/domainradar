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

export const LAST_UPDATED_AT = "Nov 30, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "bytepulse.io",
    "maskedName": "b***se.io",
    "tld": ".io",
    "niche": "Health",
    "domainAgeYears": 3,
    "drScore": 48,
    "backlinksCount": 2346,
    "referringDomains": 68,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=bytepulse.io",
    "isClean": true,
    "droppedAt": "Nov 30, 2026"
  },
  {
    "id": 2,
    "name": "metricdesk.app",
    "maskedName": "m***sk.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 4,
    "drScore": 47,
    "backlinksCount": 904,
    "referringDomains": 44,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metricdesk.app",
    "isClean": true,
    "droppedAt": "Nov 30, 2026"
  },
  {
    "id": 3,
    "name": "hubboost.dev",
    "maskedName": "h***st.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 45,
    "backlinksCount": 2125,
    "referringDomains": 142,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hubboost.dev",
    "isClean": true,
    "droppedAt": "Nov 30, 2026"
  },
  {
    "id": 4,
    "name": "stratalab.ai",
    "maskedName": "s***ab.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 45,
    "backlinksCount": 2696,
    "referringDomains": 105,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stratalab.ai",
    "isClean": true,
    "droppedAt": "Nov 30, 2026"
  },
  {
    "id": 5,
    "name": "vectorboard.co",
    "maskedName": "v***rd.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 40,
    "backlinksCount": 2754,
    "referringDomains": 114,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=vectorboard.co",
    "isClean": true,
    "droppedAt": "Nov 30, 2026"
  },
  {
    "id": 6,
    "name": "agentboost.app",
    "maskedName": "a***st.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 37,
    "backlinksCount": 1925,
    "referringDomains": 107,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentboost.app",
    "isClean": true,
    "droppedAt": "Nov 30, 2026"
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
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Nov 30, 2026"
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
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Nov 30, 2026"
  },
  {
    "id": 9,
    "name": "devdesk.com",
    "maskedName": "d***sk.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 31,
    "backlinksCount": 4230,
    "referringDomains": 88,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=devdesk.com",
    "isClean": true,
    "droppedAt": "Nov 30, 2026"
  },
  {
    "id": 10,
    "name": "synthstack.com",
    "maskedName": "s***ck.com",
    "tld": ".com",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 30,
    "backlinksCount": 4314,
    "referringDomains": 62,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=synthstack.com",
    "isClean": true,
    "droppedAt": "Nov 30, 2026"
  },
  {
    "id": 11,
    "name": "omnimetrics.app",
    "maskedName": "o***cs.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 5,
    "drScore": 29,
    "backlinksCount": 2161,
    "referringDomains": 147,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=omnimetrics.app",
    "isClean": true,
    "droppedAt": "Nov 30, 2026"
  },
  {
    "id": 12,
    "name": "agentscale.io",
    "maskedName": "a***le.io",
    "tld": ".io",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 28,
    "backlinksCount": 3513,
    "referringDomains": 61,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentscale.io",
    "isClean": true,
    "droppedAt": "Nov 30, 2026"
  }
];
