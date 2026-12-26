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

export const LAST_UPDATED_AT = "Dec 26, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "finops.dev",
    "maskedName": "f***ps.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 47,
    "backlinksCount": 4001,
    "referringDomains": 40,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=finops.dev",
    "isClean": true,
    "droppedAt": "Dec 26, 2026"
  },
  {
    "id": 2,
    "name": "stackdesk.app",
    "maskedName": "s***sk.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 44,
    "backlinksCount": 2960,
    "referringDomains": 136,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stackdesk.app",
    "isClean": true,
    "droppedAt": "Dec 26, 2026"
  },
  {
    "id": 3,
    "name": "metricmetrics.app",
    "maskedName": "m***cs.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 8,
    "drScore": 43,
    "backlinksCount": 943,
    "referringDomains": 53,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metricmetrics.app",
    "isClean": true,
    "droppedAt": "Dec 26, 2026"
  },
  {
    "id": 4,
    "name": "scalemind.ai",
    "maskedName": "s***nd.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 41,
    "backlinksCount": 3420,
    "referringDomains": 107,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=scalemind.ai",
    "isClean": true,
    "droppedAt": "Dec 26, 2026"
  },
  {
    "id": 5,
    "name": "devops.dev",
    "maskedName": "d***ps.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 8,
    "drScore": 37,
    "backlinksCount": 4078,
    "referringDomains": 101,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=devops.dev",
    "isClean": true,
    "droppedAt": "Dec 26, 2026"
  },
  {
    "id": 6,
    "name": "fitmetrics.ai",
    "maskedName": "f***cs.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 37,
    "backlinksCount": 1701,
    "referringDomains": 36,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=fitmetrics.ai",
    "isClean": true,
    "droppedAt": "Dec 26, 2026"
  },
  {
    "id": 7,
    "name": "pulsedesk.app",
    "maskedName": "p***sk.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 5,
    "drScore": 37,
    "backlinksCount": 1835,
    "referringDomains": 91,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=pulsedesk.app",
    "isClean": true,
    "droppedAt": "Dec 26, 2026"
  },
  {
    "id": 8,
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
    "droppedAt": "Dec 26, 2026"
  },
  {
    "id": 9,
    "name": "promptwork.co",
    "maskedName": "p***rk.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 36,
    "backlinksCount": 3381,
    "referringDomains": 110,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptwork.co",
    "isClean": true,
    "droppedAt": "Dec 26, 2026"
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
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Dec 26, 2026"
  },
  {
    "id": 11,
    "name": "nexusnode.co",
    "maskedName": "n***de.co",
    "tld": ".co",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 35,
    "backlinksCount": 1389,
    "referringDomains": 68,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=nexusnode.co",
    "isClean": true,
    "droppedAt": "Dec 26, 2026"
  },
  {
    "id": 12,
    "name": "agentnode.com",
    "maskedName": "a***de.com",
    "tld": ".com",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 30,
    "backlinksCount": 4438,
    "referringDomains": 143,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentnode.com",
    "isClean": true,
    "droppedAt": "Dec 26, 2026"
  }
];
