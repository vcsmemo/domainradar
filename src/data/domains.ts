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

export const LAST_UPDATED_AT = "Dec 31, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "craftscale.com",
    "maskedName": "c***le.com",
    "tld": ".com",
    "niche": "SaaS",
    "domainAgeYears": 3,
    "drScore": 42,
    "backlinksCount": 1751,
    "referringDomains": 41,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=craftscale.com",
    "isClean": true,
    "droppedAt": "Dec 31, 2026"
  },
  {
    "id": 2,
    "name": "apexdesk.com",
    "maskedName": "a***sk.com",
    "tld": ".com",
    "niche": "SaaS",
    "domainAgeYears": 3,
    "drScore": 42,
    "backlinksCount": 4480,
    "referringDomains": 81,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=apexdesk.com",
    "isClean": true,
    "droppedAt": "Dec 31, 2026"
  },
  {
    "id": 3,
    "name": "devstack.io",
    "maskedName": "d***ck.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 39,
    "backlinksCount": 2088,
    "referringDomains": 37,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=devstack.io",
    "isClean": true,
    "droppedAt": "Dec 31, 2026"
  },
  {
    "id": 4,
    "name": "devdeploy.io",
    "maskedName": "d***oy.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 5,
    "drScore": 37,
    "backlinksCount": 3142,
    "referringDomains": 139,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=devdeploy.io",
    "isClean": true,
    "droppedAt": "Dec 31, 2026"
  },
  {
    "id": 5,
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
    "droppedAt": "Dec 31, 2026"
  },
  {
    "id": 6,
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
    "droppedAt": "Dec 31, 2026"
  },
  {
    "id": 7,
    "name": "primedesk.app",
    "maskedName": "p***sk.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 7,
    "drScore": 35,
    "backlinksCount": 4134,
    "referringDomains": 75,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=primedesk.app",
    "isClean": true,
    "droppedAt": "Dec 31, 2026"
  },
  {
    "id": 8,
    "name": "metrichub.com",
    "maskedName": "m***ub.com",
    "tld": ".com",
    "niche": "SaaS",
    "domainAgeYears": 5,
    "drScore": 32,
    "backlinksCount": 1310,
    "referringDomains": 36,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metrichub.com",
    "isClean": true,
    "droppedAt": "Dec 31, 2026"
  },
  {
    "id": 9,
    "name": "cloudgenie.dev",
    "maskedName": "c***ie.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 32,
    "backlinksCount": 1422,
    "referringDomains": 142,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=cloudgenie.dev",
    "isClean": true,
    "droppedAt": "Dec 31, 2026"
  },
  {
    "id": 10,
    "name": "finstack.ai",
    "maskedName": "f***ck.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 29,
    "backlinksCount": 3364,
    "referringDomains": 143,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=finstack.ai",
    "isClean": true,
    "droppedAt": "Dec 31, 2026"
  },
  {
    "id": 11,
    "name": "findeploy.app",
    "maskedName": "f***oy.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 29,
    "backlinksCount": 2054,
    "referringDomains": 95,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=findeploy.app",
    "isClean": true,
    "droppedAt": "Dec 31, 2026"
  },
  {
    "id": 12,
    "name": "metaboost.io",
    "maskedName": "m***st.io",
    "tld": ".io",
    "niche": "E-commerce",
    "domainAgeYears": 8,
    "drScore": 28,
    "backlinksCount": 2636,
    "referringDomains": 68,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metaboost.io",
    "isClean": true,
    "droppedAt": "Dec 31, 2026"
  }
];
