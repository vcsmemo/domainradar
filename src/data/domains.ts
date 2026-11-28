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

export const LAST_UPDATED_AT = "Nov 28, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "hyperops.ai",
    "maskedName": "h***ps.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 48,
    "backlinksCount": 2413,
    "referringDomains": 84,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hyperops.ai",
    "isClean": true,
    "droppedAt": "Nov 28, 2026"
  },
  {
    "id": 2,
    "name": "cartlab.co",
    "maskedName": "c***ab.co",
    "tld": ".co",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 47,
    "backlinksCount": 4218,
    "referringDomains": 40,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=cartlab.co",
    "isClean": true,
    "droppedAt": "Nov 28, 2026"
  },
  {
    "id": 3,
    "name": "stackdesk.io",
    "maskedName": "s***sk.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 43,
    "backlinksCount": 4038,
    "referringDomains": 82,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=stackdesk.io",
    "isClean": true,
    "droppedAt": "Nov 28, 2026"
  },
  {
    "id": 4,
    "name": "stratawork.dev",
    "maskedName": "s***rk.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 41,
    "backlinksCount": 3313,
    "referringDomains": 78,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stratawork.dev",
    "isClean": true,
    "droppedAt": "Nov 28, 2026"
  },
  {
    "id": 5,
    "name": "nexusgenie.com",
    "maskedName": "n***ie.com",
    "tld": ".com",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 39,
    "backlinksCount": 1192,
    "referringDomains": 117,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=nexusgenie.com",
    "isClean": true,
    "droppedAt": "Nov 28, 2026"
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
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Nov 28, 2026"
  },
  {
    "id": 7,
    "name": "nexussync.dev",
    "maskedName": "n***nc.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 36,
    "backlinksCount": 2071,
    "referringDomains": 115,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=nexussync.dev",
    "isClean": true,
    "droppedAt": "Nov 28, 2026"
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
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Nov 28, 2026"
  },
  {
    "id": 9,
    "name": "logiccraft.app",
    "maskedName": "l***ft.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 35,
    "backlinksCount": 1592,
    "referringDomains": 89,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=logiccraft.app",
    "isClean": true,
    "droppedAt": "Nov 28, 2026"
  },
  {
    "id": 10,
    "name": "stacklab.io",
    "maskedName": "s***ab.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 8,
    "drScore": 33,
    "backlinksCount": 982,
    "referringDomains": 143,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stacklab.io",
    "isClean": true,
    "droppedAt": "Nov 28, 2026"
  },
  {
    "id": 11,
    "name": "finpulse.ai",
    "maskedName": "f***se.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 30,
    "backlinksCount": 1152,
    "referringDomains": 133,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=finpulse.ai",
    "isClean": true,
    "droppedAt": "Nov 28, 2026"
  },
  {
    "id": 12,
    "name": "gitflow.dev",
    "maskedName": "g***ow.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 28,
    "backlinksCount": 4441,
    "referringDomains": 72,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=gitflow.dev",
    "isClean": true,
    "droppedAt": "Nov 28, 2026"
  }
];
