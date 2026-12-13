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

export const LAST_UPDATED_AT = "Dec 13, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "cartmind.dev",
    "maskedName": "c***nd.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 46,
    "backlinksCount": 1777,
    "referringDomains": 87,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=cartmind.dev",
    "isClean": true,
    "droppedAt": "Dec 13, 2026"
  },
  {
    "id": 2,
    "name": "medlab.io",
    "maskedName": "m***ab.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 44,
    "backlinksCount": 4412,
    "referringDomains": 95,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=medlab.io",
    "isClean": true,
    "droppedAt": "Dec 13, 2026"
  },
  {
    "id": 3,
    "name": "stratastack.io",
    "maskedName": "s***ck.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 44,
    "backlinksCount": 947,
    "referringDomains": 69,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=stratastack.io",
    "isClean": true,
    "droppedAt": "Dec 13, 2026"
  },
  {
    "id": 4,
    "name": "neuranode.app",
    "maskedName": "n***de.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 41,
    "backlinksCount": 1088,
    "referringDomains": 78,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=neuranode.app",
    "isClean": true,
    "droppedAt": "Dec 13, 2026"
  },
  {
    "id": 5,
    "name": "neuragenie.dev",
    "maskedName": "n***ie.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 37,
    "backlinksCount": 3924,
    "referringDomains": 78,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=neuragenie.dev",
    "isClean": true,
    "droppedAt": "Dec 13, 2026"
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
    "droppedAt": "Dec 13, 2026"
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
    "droppedAt": "Dec 13, 2026"
  },
  {
    "id": 8,
    "name": "neurastack.dev",
    "maskedName": "n***ck.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 34,
    "backlinksCount": 3003,
    "referringDomains": 49,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=neurastack.dev",
    "isClean": true,
    "droppedAt": "Dec 13, 2026"
  },
  {
    "id": 9,
    "name": "flowboard.dev",
    "maskedName": "f***rd.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 6,
    "drScore": 34,
    "backlinksCount": 1358,
    "referringDomains": 103,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=flowboard.dev",
    "isClean": true,
    "droppedAt": "Dec 13, 2026"
  },
  {
    "id": 10,
    "name": "gitgenie.ai",
    "maskedName": "g***ie.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 29,
    "backlinksCount": 4396,
    "referringDomains": 48,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=gitgenie.ai",
    "isClean": true,
    "droppedAt": "Dec 13, 2026"
  },
  {
    "id": 11,
    "name": "nexusdeploy.ai",
    "maskedName": "n***oy.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 28,
    "backlinksCount": 2210,
    "referringDomains": 61,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=nexusdeploy.ai",
    "isClean": true,
    "droppedAt": "Dec 13, 2026"
  },
  {
    "id": 12,
    "name": "devflow.ai",
    "maskedName": "d***ow.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 28,
    "backlinksCount": 4253,
    "referringDomains": 98,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=devflow.ai",
    "isClean": true,
    "droppedAt": "Dec 13, 2026"
  }
];
