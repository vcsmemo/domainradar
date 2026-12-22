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

export const LAST_UPDATED_AT = "Dec 22, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "nexusops.ai",
    "maskedName": "n***ps.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 48,
    "backlinksCount": 922,
    "referringDomains": 107,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=nexusops.ai",
    "isClean": true,
    "droppedAt": "Dec 22, 2026"
  },
  {
    "id": 2,
    "name": "pulsestack.ai",
    "maskedName": "p***ck.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 44,
    "backlinksCount": 1680,
    "referringDomains": 96,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=pulsestack.ai",
    "isClean": true,
    "droppedAt": "Dec 22, 2026"
  },
  {
    "id": 3,
    "name": "bytebase.co",
    "maskedName": "b***se.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 5,
    "drScore": 38,
    "backlinksCount": 4281,
    "referringDomains": 145,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=bytebase.co",
    "isClean": true,
    "droppedAt": "Dec 22, 2026"
  },
  {
    "id": 4,
    "name": "stratadesk.app",
    "maskedName": "s***sk.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 6,
    "drScore": 37,
    "backlinksCount": 1567,
    "referringDomains": 101,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stratadesk.app",
    "isClean": true,
    "droppedAt": "Dec 22, 2026"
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
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Dec 22, 2026"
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
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Dec 22, 2026"
  },
  {
    "id": 7,
    "name": "pulsework.co",
    "maskedName": "p***rk.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 4,
    "drScore": 35,
    "backlinksCount": 2365,
    "referringDomains": 148,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=pulsework.co",
    "isClean": true,
    "droppedAt": "Dec 22, 2026"
  },
  {
    "id": 8,
    "name": "bytesync.ai",
    "maskedName": "b***nc.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 33,
    "backlinksCount": 2193,
    "referringDomains": 140,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=bytesync.ai",
    "isClean": true,
    "droppedAt": "Dec 22, 2026"
  },
  {
    "id": 9,
    "name": "fitbench.com",
    "maskedName": "f***ch.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 31,
    "backlinksCount": 3802,
    "referringDomains": 139,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=fitbench.com",
    "isClean": true,
    "droppedAt": "Dec 22, 2026"
  },
  {
    "id": 10,
    "name": "craftops.app",
    "maskedName": "c***ps.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 31,
    "backlinksCount": 3800,
    "referringDomains": 45,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=craftops.app",
    "isClean": true,
    "droppedAt": "Dec 22, 2026"
  },
  {
    "id": 11,
    "name": "logicbase.com",
    "maskedName": "l***se.com",
    "tld": ".com",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 30,
    "backlinksCount": 4243,
    "referringDomains": 40,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=logicbase.com",
    "isClean": true,
    "droppedAt": "Dec 22, 2026"
  },
  {
    "id": 12,
    "name": "scaledeploy.app",
    "maskedName": "s***oy.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 29,
    "backlinksCount": 1080,
    "referringDomains": 39,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=scaledeploy.app",
    "isClean": true,
    "droppedAt": "Dec 22, 2026"
  }
];
