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

export const LAST_UPDATED_AT = "Nov 29, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "hyperscale.com",
    "maskedName": "h***le.com",
    "tld": ".com",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 48,
    "backlinksCount": 909,
    "referringDomains": 45,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=hyperscale.com",
    "isClean": true,
    "droppedAt": "Nov 29, 2026"
  },
  {
    "id": 2,
    "name": "scalepulse.app",
    "maskedName": "s***se.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 7,
    "drScore": 47,
    "backlinksCount": 953,
    "referringDomains": 38,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=scalepulse.app",
    "isClean": true,
    "droppedAt": "Nov 29, 2026"
  },
  {
    "id": 3,
    "name": "hubflow.app",
    "maskedName": "h***ow.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 3,
    "drScore": 46,
    "backlinksCount": 3339,
    "referringDomains": 135,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hubflow.app",
    "isClean": true,
    "droppedAt": "Nov 29, 2026"
  },
  {
    "id": 4,
    "name": "neurabench.com",
    "maskedName": "n***ch.com",
    "tld": ".com",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 46,
    "backlinksCount": 970,
    "referringDomains": 128,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=neurabench.com",
    "isClean": true,
    "droppedAt": "Nov 29, 2026"
  },
  {
    "id": 5,
    "name": "omniwork.io",
    "maskedName": "o***rk.io",
    "tld": ".io",
    "niche": "SaaS",
    "domainAgeYears": 3,
    "drScore": 46,
    "backlinksCount": 3499,
    "referringDomains": 133,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=omniwork.io",
    "isClean": true,
    "droppedAt": "Nov 29, 2026"
  },
  {
    "id": 6,
    "name": "fitsync.app",
    "maskedName": "f***nc.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 8,
    "drScore": 44,
    "backlinksCount": 1159,
    "referringDomains": 135,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=fitsync.app",
    "isClean": true,
    "droppedAt": "Nov 29, 2026"
  },
  {
    "id": 7,
    "name": "neurawork.co",
    "maskedName": "n***rk.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 37,
    "backlinksCount": 1443,
    "referringDomains": 144,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=neurawork.co",
    "isClean": true,
    "droppedAt": "Nov 29, 2026"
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
    "droppedAt": "Nov 29, 2026"
  },
  {
    "id": 9,
    "name": "hyperboost.io",
    "maskedName": "h***st.io",
    "tld": ".io",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 36,
    "backlinksCount": 3780,
    "referringDomains": 36,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hyperboost.io",
    "isClean": true,
    "droppedAt": "Nov 29, 2026"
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
    "droppedAt": "Nov 29, 2026"
  },
  {
    "id": 11,
    "name": "hubmind.ai",
    "maskedName": "h***nd.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 35,
    "backlinksCount": 2814,
    "referringDomains": 125,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=hubmind.ai",
    "isClean": true,
    "droppedAt": "Nov 29, 2026"
  },
  {
    "id": 12,
    "name": "metricwork.app",
    "maskedName": "m***rk.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 7,
    "drScore": 28,
    "backlinksCount": 2812,
    "referringDomains": 118,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metricwork.app",
    "isClean": true,
    "droppedAt": "Nov 29, 2026"
  }
];
