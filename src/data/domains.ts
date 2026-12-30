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

export const LAST_UPDATED_AT = "Dec 30, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "flowdeploy.com",
    "maskedName": "f***oy.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 5,
    "drScore": 48,
    "backlinksCount": 2569,
    "referringDomains": 124,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=flowdeploy.com",
    "isClean": true,
    "droppedAt": "Dec 30, 2026"
  },
  {
    "id": 2,
    "name": "hyperstack.app",
    "maskedName": "h***ck.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 45,
    "backlinksCount": 4229,
    "referringDomains": 123,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hyperstack.app",
    "isClean": true,
    "droppedAt": "Dec 30, 2026"
  },
  {
    "id": 3,
    "name": "autobench.ai",
    "maskedName": "a***ch.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 45,
    "backlinksCount": 1646,
    "referringDomains": 41,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=autobench.ai",
    "isClean": true,
    "droppedAt": "Dec 30, 2026"
  },
  {
    "id": 4,
    "name": "opsstack.dev",
    "maskedName": "o***ck.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 44,
    "backlinksCount": 1838,
    "referringDomains": 135,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=opsstack.dev",
    "isClean": true,
    "droppedAt": "Dec 30, 2026"
  },
  {
    "id": 5,
    "name": "stackbench.dev",
    "maskedName": "s***ch.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 5,
    "drScore": 39,
    "backlinksCount": 3817,
    "referringDomains": 118,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stackbench.dev",
    "isClean": true,
    "droppedAt": "Dec 30, 2026"
  },
  {
    "id": 6,
    "name": "primework.io",
    "maskedName": "p***rk.io",
    "tld": ".io",
    "niche": "SaaS",
    "domainAgeYears": 4,
    "drScore": 39,
    "backlinksCount": 4326,
    "referringDomains": 144,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=primework.io",
    "isClean": true,
    "droppedAt": "Dec 30, 2026"
  },
  {
    "id": 7,
    "name": "vectorwork.co",
    "maskedName": "v***rk.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 37,
    "backlinksCount": 3551,
    "referringDomains": 94,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=vectorwork.co",
    "isClean": true,
    "droppedAt": "Dec 30, 2026"
  },
  {
    "id": 8,
    "name": "gitlab.dev",
    "maskedName": "g***ab.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 37,
    "backlinksCount": 2379,
    "referringDomains": 48,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=gitlab.dev",
    "isClean": true,
    "droppedAt": "Dec 30, 2026"
  },
  {
    "id": 9,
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
    "droppedAt": "Dec 30, 2026"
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
    "droppedAt": "Dec 30, 2026"
  },
  {
    "id": 11,
    "name": "stratamind.app",
    "maskedName": "s***nd.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 34,
    "backlinksCount": 3027,
    "referringDomains": 48,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stratamind.app",
    "isClean": true,
    "droppedAt": "Dec 30, 2026"
  },
  {
    "id": 12,
    "name": "vectormetrics.co",
    "maskedName": "v***cs.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 33,
    "backlinksCount": 1115,
    "referringDomains": 89,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=vectormetrics.co",
    "isClean": true,
    "droppedAt": "Dec 30, 2026"
  }
];
