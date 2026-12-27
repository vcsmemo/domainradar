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

export const LAST_UPDATED_AT = "Dec 27, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "metaops.ai",
    "maskedName": "m***ps.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 46,
    "backlinksCount": 2305,
    "referringDomains": 50,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metaops.ai",
    "isClean": true,
    "droppedAt": "Dec 27, 2026"
  },
  {
    "id": 2,
    "name": "gitbase.io",
    "maskedName": "g***se.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 44,
    "backlinksCount": 876,
    "referringDomains": 125,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=gitbase.io",
    "isClean": true,
    "droppedAt": "Dec 27, 2026"
  },
  {
    "id": 3,
    "name": "vectordesk.app",
    "maskedName": "v***sk.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 43,
    "backlinksCount": 2165,
    "referringDomains": 101,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=vectordesk.app",
    "isClean": true,
    "droppedAt": "Dec 27, 2026"
  },
  {
    "id": 4,
    "name": "finwork.io",
    "maskedName": "f***rk.io",
    "tld": ".io",
    "niche": "SaaS",
    "domainAgeYears": 3,
    "drScore": 42,
    "backlinksCount": 2678,
    "referringDomains": 56,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=finwork.io",
    "isClean": true,
    "droppedAt": "Dec 27, 2026"
  },
  {
    "id": 5,
    "name": "fitbench.app",
    "maskedName": "f***ch.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 40,
    "backlinksCount": 4129,
    "referringDomains": 133,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=fitbench.app",
    "isClean": true,
    "droppedAt": "Dec 27, 2026"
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
    "droppedAt": "Dec 27, 2026"
  },
  {
    "id": 7,
    "name": "cloudlab.dev",
    "maskedName": "c***ab.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 36,
    "backlinksCount": 3437,
    "referringDomains": 98,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=cloudlab.dev",
    "isClean": true,
    "droppedAt": "Dec 27, 2026"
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
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Dec 27, 2026"
  },
  {
    "id": 9,
    "name": "scaleboost.ai",
    "maskedName": "s***st.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 35,
    "backlinksCount": 3480,
    "referringDomains": 150,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=scaleboost.ai",
    "isClean": true,
    "droppedAt": "Dec 27, 2026"
  },
  {
    "id": 10,
    "name": "promptmetrics.dev",
    "maskedName": "p***cs.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 34,
    "backlinksCount": 4238,
    "referringDomains": 47,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptmetrics.dev",
    "isClean": true,
    "droppedAt": "Dec 27, 2026"
  },
  {
    "id": 11,
    "name": "promptbase.app",
    "maskedName": "p***se.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 33,
    "backlinksCount": 1015,
    "referringDomains": 69,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptbase.app",
    "isClean": true,
    "droppedAt": "Dec 27, 2026"
  },
  {
    "id": 12,
    "name": "stackwork.app",
    "maskedName": "s***rk.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 5,
    "drScore": 32,
    "backlinksCount": 1790,
    "referringDomains": 75,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stackwork.app",
    "isClean": true,
    "droppedAt": "Dec 27, 2026"
  }
];
