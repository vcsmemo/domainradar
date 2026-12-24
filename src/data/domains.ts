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

export const LAST_UPDATED_AT = "Dec 24, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "omniscale.app",
    "maskedName": "o***le.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 7,
    "drScore": 48,
    "backlinksCount": 4461,
    "referringDomains": 120,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=omniscale.app",
    "isClean": true,
    "droppedAt": "Dec 24, 2026"
  },
  {
    "id": 2,
    "name": "pulsedeploy.dev",
    "maskedName": "p***oy.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 8,
    "drScore": 48,
    "backlinksCount": 1130,
    "referringDomains": 58,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=pulsedeploy.dev",
    "isClean": true,
    "droppedAt": "Dec 24, 2026"
  },
  {
    "id": 3,
    "name": "gitsync.dev",
    "maskedName": "g***nc.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 47,
    "backlinksCount": 2914,
    "referringDomains": 70,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=gitsync.dev",
    "isClean": true,
    "droppedAt": "Dec 24, 2026"
  },
  {
    "id": 4,
    "name": "logicmetrics.dev",
    "maskedName": "l***cs.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 47,
    "backlinksCount": 2933,
    "referringDomains": 112,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=logicmetrics.dev",
    "isClean": true,
    "droppedAt": "Dec 24, 2026"
  },
  {
    "id": 5,
    "name": "pulsestack.dev",
    "maskedName": "p***ck.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 6,
    "drScore": 39,
    "backlinksCount": 1421,
    "referringDomains": 35,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=pulsestack.dev",
    "isClean": true,
    "droppedAt": "Dec 24, 2026"
  },
  {
    "id": 6,
    "name": "nexuspulse.co",
    "maskedName": "n***se.co",
    "tld": ".co",
    "niche": "Health",
    "domainAgeYears": 4,
    "drScore": 37,
    "backlinksCount": 2043,
    "referringDomains": 99,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=nexuspulse.co",
    "isClean": true,
    "droppedAt": "Dec 24, 2026"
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
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Dec 24, 2026"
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
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Dec 24, 2026"
  },
  {
    "id": 9,
    "name": "bytebench.app",
    "maskedName": "b***ch.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 6,
    "drScore": 35,
    "backlinksCount": 3828,
    "referringDomains": 52,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=bytebench.app",
    "isClean": true,
    "droppedAt": "Dec 24, 2026"
  },
  {
    "id": 10,
    "name": "nexusnode.ai",
    "maskedName": "n***de.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 35,
    "backlinksCount": 1465,
    "referringDomains": 121,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=nexusnode.ai",
    "isClean": true,
    "droppedAt": "Dec 24, 2026"
  },
  {
    "id": 11,
    "name": "agentstack.ai",
    "maskedName": "a***ck.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 34,
    "backlinksCount": 1171,
    "referringDomains": 89,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentstack.ai",
    "isClean": true,
    "droppedAt": "Dec 24, 2026"
  },
  {
    "id": 12,
    "name": "logicdesk.com",
    "maskedName": "l***sk.com",
    "tld": ".com",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 28,
    "backlinksCount": 3102,
    "referringDomains": 145,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=logicdesk.com",
    "isClean": true,
    "droppedAt": "Dec 24, 2026"
  }
];
