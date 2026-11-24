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

export const LAST_UPDATED_AT = "Nov 24, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "stratagenie.com",
    "maskedName": "s***ie.com",
    "tld": ".com",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 48,
    "backlinksCount": 2655,
    "referringDomains": 72,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stratagenie.com",
    "isClean": true,
    "droppedAt": "Nov 24, 2026"
  },
  {
    "id": 2,
    "name": "vectornode.io",
    "maskedName": "v***de.io",
    "tld": ".io",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 46,
    "backlinksCount": 1826,
    "referringDomains": 44,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=vectornode.io",
    "isClean": true,
    "droppedAt": "Nov 24, 2026"
  },
  {
    "id": 3,
    "name": "apexscale.dev",
    "maskedName": "a***le.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 45,
    "backlinksCount": 3839,
    "referringDomains": 76,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=apexscale.dev",
    "isClean": true,
    "droppedAt": "Nov 24, 2026"
  },
  {
    "id": 4,
    "name": "stratabench.dev",
    "maskedName": "s***ch.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 6,
    "drScore": 43,
    "backlinksCount": 1466,
    "referringDomains": 132,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stratabench.dev",
    "isClean": true,
    "droppedAt": "Nov 24, 2026"
  },
  {
    "id": 5,
    "name": "metasync.dev",
    "maskedName": "m***nc.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 40,
    "backlinksCount": 3820,
    "referringDomains": 112,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metasync.dev",
    "isClean": true,
    "droppedAt": "Nov 24, 2026"
  },
  {
    "id": 6,
    "name": "metricboost.io",
    "maskedName": "m***st.io",
    "tld": ".io",
    "niche": "SaaS",
    "domainAgeYears": 4,
    "drScore": 39,
    "backlinksCount": 4097,
    "referringDomains": 108,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metricboost.io",
    "isClean": true,
    "droppedAt": "Nov 24, 2026"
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
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Nov 24, 2026"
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
    "droppedAt": "Nov 24, 2026"
  },
  {
    "id": 9,
    "name": "fincraft.com",
    "maskedName": "f***ft.com",
    "tld": ".com",
    "niche": "Finance",
    "domainAgeYears": 6,
    "drScore": 33,
    "backlinksCount": 1306,
    "referringDomains": 60,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=fincraft.com",
    "isClean": true,
    "droppedAt": "Nov 24, 2026"
  },
  {
    "id": 10,
    "name": "neurahub.ai",
    "maskedName": "n***ub.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 32,
    "backlinksCount": 911,
    "referringDomains": 71,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=neurahub.ai",
    "isClean": true,
    "droppedAt": "Nov 24, 2026"
  },
  {
    "id": 11,
    "name": "apexdeploy.com",
    "maskedName": "a***oy.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 30,
    "backlinksCount": 4073,
    "referringDomains": 127,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=apexdeploy.com",
    "isClean": true,
    "droppedAt": "Nov 24, 2026"
  },
  {
    "id": 12,
    "name": "apexscale.co",
    "maskedName": "a***le.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 8,
    "drScore": 28,
    "backlinksCount": 982,
    "referringDomains": 121,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=apexscale.co",
    "isClean": true,
    "droppedAt": "Nov 24, 2026"
  }
];
