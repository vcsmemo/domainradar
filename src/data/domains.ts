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

export const LAST_UPDATED_AT = "Dec 25, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "byteboard.io",
    "maskedName": "b***rd.io",
    "tld": ".io",
    "niche": "SaaS",
    "domainAgeYears": 3,
    "drScore": 46,
    "backlinksCount": 1843,
    "referringDomains": 115,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=byteboard.io",
    "isClean": true,
    "droppedAt": "Dec 25, 2026"
  },
  {
    "id": 2,
    "name": "vectordeploy.io",
    "maskedName": "v***oy.io",
    "tld": ".io",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 44,
    "backlinksCount": 4385,
    "referringDomains": 150,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=vectordeploy.io",
    "isClean": true,
    "droppedAt": "Dec 25, 2026"
  },
  {
    "id": 3,
    "name": "stratahub.co",
    "maskedName": "s***ub.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 5,
    "drScore": 43,
    "backlinksCount": 3028,
    "referringDomains": 100,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=stratahub.co",
    "isClean": true,
    "droppedAt": "Dec 25, 2026"
  },
  {
    "id": 4,
    "name": "finboost.dev",
    "maskedName": "f***st.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 6,
    "drScore": 39,
    "backlinksCount": 2593,
    "referringDomains": 59,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=finboost.dev",
    "isClean": true,
    "droppedAt": "Dec 25, 2026"
  },
  {
    "id": 5,
    "name": "fitdesk.ai",
    "maskedName": "f***sk.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 38,
    "backlinksCount": 3865,
    "referringDomains": 126,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=fitdesk.ai",
    "isClean": true,
    "droppedAt": "Dec 25, 2026"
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
    "droppedAt": "Dec 25, 2026"
  },
  {
    "id": 7,
    "name": "metabase.io",
    "maskedName": "m***se.io",
    "tld": ".io",
    "niche": "SaaS",
    "domainAgeYears": 3,
    "drScore": 36,
    "backlinksCount": 1491,
    "referringDomains": 54,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metabase.io",
    "isClean": true,
    "droppedAt": "Dec 25, 2026"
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
    "droppedAt": "Dec 25, 2026"
  },
  {
    "id": 9,
    "name": "metawork.ai",
    "maskedName": "m***rk.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 35,
    "backlinksCount": 3214,
    "referringDomains": 132,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=metawork.ai",
    "isClean": true,
    "droppedAt": "Dec 25, 2026"
  },
  {
    "id": 10,
    "name": "strataflow.app",
    "maskedName": "s***ow.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 4,
    "drScore": 33,
    "backlinksCount": 4023,
    "referringDomains": 92,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=strataflow.app",
    "isClean": true,
    "droppedAt": "Dec 25, 2026"
  },
  {
    "id": 11,
    "name": "stratasync.co",
    "maskedName": "s***nc.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 4,
    "drScore": 30,
    "backlinksCount": 1859,
    "referringDomains": 132,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stratasync.co",
    "isClean": true,
    "droppedAt": "Dec 25, 2026"
  },
  {
    "id": 12,
    "name": "neurabase.ai",
    "maskedName": "n***se.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 29,
    "backlinksCount": 3712,
    "referringDomains": 77,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=neurabase.ai",
    "isClean": true,
    "droppedAt": "Dec 25, 2026"
  }
];
