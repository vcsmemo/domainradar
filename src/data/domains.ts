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

export const LAST_UPDATED_AT = "Dec 04, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "flowstack.app",
    "maskedName": "f***ck.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 45,
    "backlinksCount": 3962,
    "referringDomains": 63,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=flowstack.app",
    "isClean": true,
    "droppedAt": "Dec 04, 2026"
  },
  {
    "id": 2,
    "name": "omniboard.ai",
    "maskedName": "o***rd.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 42,
    "backlinksCount": 1791,
    "referringDomains": 64,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=omniboard.ai",
    "isClean": true,
    "droppedAt": "Dec 04, 2026"
  },
  {
    "id": 3,
    "name": "hyperbase.ai",
    "maskedName": "h***se.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 39,
    "backlinksCount": 1139,
    "referringDomains": 61,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=hyperbase.ai",
    "isClean": true,
    "droppedAt": "Dec 04, 2026"
  },
  {
    "id": 4,
    "name": "craftnode.com",
    "maskedName": "c***de.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 8,
    "drScore": 39,
    "backlinksCount": 1520,
    "referringDomains": 105,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=craftnode.com",
    "isClean": true,
    "droppedAt": "Dec 04, 2026"
  },
  {
    "id": 5,
    "name": "finflow.app",
    "maskedName": "f***ow.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 4,
    "drScore": 37,
    "backlinksCount": 4455,
    "referringDomains": 69,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=finflow.app",
    "isClean": true,
    "droppedAt": "Dec 04, 2026"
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
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Dec 04, 2026"
  },
  {
    "id": 7,
    "name": "saasmetric.co",
    "maskedName": "s***ic.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 6,
    "drScore": 35,
    "backlinksCount": 1850,
    "referringDomains": 72,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Dec 04, 2026"
  },
  {
    "id": 8,
    "name": "apexscale.com",
    "maskedName": "a***le.com",
    "tld": ".com",
    "niche": "SaaS",
    "domainAgeYears": 7,
    "drScore": 31,
    "backlinksCount": 945,
    "referringDomains": 122,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=apexscale.com",
    "isClean": true,
    "droppedAt": "Dec 04, 2026"
  },
  {
    "id": 9,
    "name": "neuralab.co",
    "maskedName": "n***ab.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 30,
    "backlinksCount": 4457,
    "referringDomains": 110,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=neuralab.co",
    "isClean": true,
    "droppedAt": "Dec 04, 2026"
  },
  {
    "id": 10,
    "name": "vectorsync.app",
    "maskedName": "v***nc.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 28,
    "backlinksCount": 2714,
    "referringDomains": 99,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=vectorsync.app",
    "isClean": true,
    "droppedAt": "Dec 04, 2026"
  },
  {
    "id": 11,
    "name": "metricstack.ai",
    "maskedName": "m***ck.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 28,
    "backlinksCount": 4278,
    "referringDomains": 68,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metricstack.ai",
    "isClean": true,
    "droppedAt": "Dec 04, 2026"
  },
  {
    "id": 12,
    "name": "hubbase.com",
    "maskedName": "h***se.com",
    "tld": ".com",
    "niche": "SaaS",
    "domainAgeYears": 5,
    "drScore": 28,
    "backlinksCount": 3866,
    "referringDomains": 64,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=hubbase.com",
    "isClean": true,
    "droppedAt": "Dec 04, 2026"
  }
];
