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

export const LAST_UPDATED_AT = "Dec 06, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "hubboard.io",
    "maskedName": "h***rd.io",
    "tld": ".io",
    "niche": "SaaS",
    "domainAgeYears": 7,
    "drScore": 48,
    "backlinksCount": 4348,
    "referringDomains": 75,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hubboard.io",
    "isClean": true,
    "droppedAt": "Dec 06, 2026"
  },
  {
    "id": 2,
    "name": "promptmind.dev",
    "maskedName": "p***nd.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 48,
    "backlinksCount": 2114,
    "referringDomains": 144,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptmind.dev",
    "isClean": true,
    "droppedAt": "Dec 06, 2026"
  },
  {
    "id": 3,
    "name": "finhub.co",
    "maskedName": "f***ub.co",
    "tld": ".co",
    "niche": "Finance",
    "domainAgeYears": 3,
    "drScore": 48,
    "backlinksCount": 2946,
    "referringDomains": 120,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=finhub.co",
    "isClean": true,
    "droppedAt": "Dec 06, 2026"
  },
  {
    "id": 4,
    "name": "hypersync.co",
    "maskedName": "h***nc.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 44,
    "backlinksCount": 4222,
    "referringDomains": 126,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hypersync.co",
    "isClean": true,
    "droppedAt": "Dec 06, 2026"
  },
  {
    "id": 5,
    "name": "devdeploy.io",
    "maskedName": "d***oy.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 44,
    "backlinksCount": 2904,
    "referringDomains": 148,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=devdeploy.io",
    "isClean": true,
    "droppedAt": "Dec 06, 2026"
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
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Dec 06, 2026"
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
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Dec 06, 2026"
  },
  {
    "id": 8,
    "name": "stratalab.dev",
    "maskedName": "s***ab.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 8,
    "drScore": 35,
    "backlinksCount": 895,
    "referringDomains": 93,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stratalab.dev",
    "isClean": true,
    "droppedAt": "Dec 06, 2026"
  },
  {
    "id": 9,
    "name": "opssync.co",
    "maskedName": "o***nc.co",
    "tld": ".co",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 33,
    "backlinksCount": 879,
    "referringDomains": 142,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=opssync.co",
    "isClean": true,
    "droppedAt": "Dec 06, 2026"
  },
  {
    "id": 10,
    "name": "agentnode.ai",
    "maskedName": "a***de.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 31,
    "backlinksCount": 2559,
    "referringDomains": 48,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentnode.ai",
    "isClean": true,
    "droppedAt": "Dec 06, 2026"
  },
  {
    "id": 11,
    "name": "finstack.com",
    "maskedName": "f***ck.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 30,
    "backlinksCount": 3636,
    "referringDomains": 69,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=finstack.com",
    "isClean": true,
    "droppedAt": "Dec 06, 2026"
  },
  {
    "id": 12,
    "name": "bytelab.app",
    "maskedName": "b***ab.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 8,
    "drScore": 28,
    "backlinksCount": 2769,
    "referringDomains": 37,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=bytelab.app",
    "isClean": true,
    "droppedAt": "Dec 06, 2026"
  }
];
