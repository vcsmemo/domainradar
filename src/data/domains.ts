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

export const LAST_UPDATED_AT = "Dec 09, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "primepulse.dev",
    "maskedName": "p***se.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 48,
    "backlinksCount": 1417,
    "referringDomains": 92,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=primepulse.dev",
    "isClean": true,
    "droppedAt": "Dec 09, 2026"
  },
  {
    "id": 2,
    "name": "scalegenie.io",
    "maskedName": "s***ie.io",
    "tld": ".io",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 46,
    "backlinksCount": 2419,
    "referringDomains": 90,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=scalegenie.io",
    "isClean": true,
    "droppedAt": "Dec 09, 2026"
  },
  {
    "id": 3,
    "name": "craftstack.io",
    "maskedName": "c***ck.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 46,
    "backlinksCount": 1135,
    "referringDomains": 71,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=craftstack.io",
    "isClean": true,
    "droppedAt": "Dec 09, 2026"
  },
  {
    "id": 4,
    "name": "medlab.dev",
    "maskedName": "m***ab.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 8,
    "drScore": 45,
    "backlinksCount": 3837,
    "referringDomains": 70,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=medlab.dev",
    "isClean": true,
    "droppedAt": "Dec 09, 2026"
  },
  {
    "id": 5,
    "name": "gitops.com",
    "maskedName": "g***ps.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 40,
    "backlinksCount": 2060,
    "referringDomains": 39,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=gitops.com",
    "isClean": true,
    "droppedAt": "Dec 09, 2026"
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
    "droppedAt": "Dec 09, 2026"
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
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Dec 09, 2026"
  },
  {
    "id": 8,
    "name": "nexusops.co",
    "maskedName": "n***ps.co",
    "tld": ".co",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 34,
    "backlinksCount": 1885,
    "referringDomains": 84,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=nexusops.co",
    "isClean": true,
    "droppedAt": "Dec 09, 2026"
  },
  {
    "id": 9,
    "name": "finpulse.com",
    "maskedName": "f***se.com",
    "tld": ".com",
    "niche": "Health",
    "domainAgeYears": 4,
    "drScore": 33,
    "backlinksCount": 1878,
    "referringDomains": 150,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=finpulse.com",
    "isClean": true,
    "droppedAt": "Dec 09, 2026"
  },
  {
    "id": 10,
    "name": "primemetrics.co",
    "maskedName": "p***cs.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 5,
    "drScore": 33,
    "backlinksCount": 3231,
    "referringDomains": 98,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=primemetrics.co",
    "isClean": true,
    "droppedAt": "Dec 09, 2026"
  },
  {
    "id": 11,
    "name": "metaflow.app",
    "maskedName": "m***ow.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 4,
    "drScore": 31,
    "backlinksCount": 3205,
    "referringDomains": 126,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metaflow.app",
    "isClean": true,
    "droppedAt": "Dec 09, 2026"
  },
  {
    "id": 12,
    "name": "omnicraft.co",
    "maskedName": "o***ft.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 8,
    "drScore": 28,
    "backlinksCount": 3955,
    "referringDomains": 65,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=omnicraft.co",
    "isClean": true,
    "droppedAt": "Dec 09, 2026"
  }
];
