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

export const LAST_UPDATED_AT = "Dec 18, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "clouddesk.ai",
    "maskedName": "c***sk.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 46,
    "backlinksCount": 895,
    "referringDomains": 123,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=clouddesk.ai",
    "isClean": true,
    "droppedAt": "Dec 18, 2026"
  },
  {
    "id": 2,
    "name": "metascale.co",
    "maskedName": "m***le.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 8,
    "drScore": 46,
    "backlinksCount": 3807,
    "referringDomains": 68,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metascale.co",
    "isClean": true,
    "droppedAt": "Dec 18, 2026"
  },
  {
    "id": 3,
    "name": "flowlab.co",
    "maskedName": "f***ab.co",
    "tld": ".co",
    "niche": "DevTools",
    "domainAgeYears": 6,
    "drScore": 38,
    "backlinksCount": 3232,
    "referringDomains": 60,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=flowlab.co",
    "isClean": true,
    "droppedAt": "Dec 18, 2026"
  },
  {
    "id": 4,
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
    "droppedAt": "Dec 18, 2026"
  },
  {
    "id": 5,
    "name": "nexusdeploy.io",
    "maskedName": "n***oy.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 5,
    "drScore": 36,
    "backlinksCount": 939,
    "referringDomains": 135,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=nexusdeploy.io",
    "isClean": true,
    "droppedAt": "Dec 18, 2026"
  },
  {
    "id": 6,
    "name": "stratahub.dev",
    "maskedName": "s***ub.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 36,
    "backlinksCount": 2698,
    "referringDomains": 133,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stratahub.dev",
    "isClean": true,
    "droppedAt": "Dec 18, 2026"
  },
  {
    "id": 7,
    "name": "hyperdeploy.ai",
    "maskedName": "h***oy.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 36,
    "backlinksCount": 2887,
    "referringDomains": 111,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hyperdeploy.ai",
    "isClean": true,
    "droppedAt": "Dec 18, 2026"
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
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Dec 18, 2026"
  },
  {
    "id": 9,
    "name": "logicmind.co",
    "maskedName": "l***nd.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 32,
    "backlinksCount": 1844,
    "referringDomains": 150,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=logicmind.co",
    "isClean": true,
    "droppedAt": "Dec 18, 2026"
  },
  {
    "id": 10,
    "name": "clouddesk.app",
    "maskedName": "c***sk.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 7,
    "drScore": 32,
    "backlinksCount": 960,
    "referringDomains": 86,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=clouddesk.app",
    "isClean": true,
    "droppedAt": "Dec 18, 2026"
  },
  {
    "id": 11,
    "name": "agentboost.ai",
    "maskedName": "a***st.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 32,
    "backlinksCount": 2333,
    "referringDomains": 122,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentboost.ai",
    "isClean": true,
    "droppedAt": "Dec 18, 2026"
  },
  {
    "id": 12,
    "name": "scalestack.app",
    "maskedName": "s***ck.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 5,
    "drScore": 28,
    "backlinksCount": 1320,
    "referringDomains": 71,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=scalestack.app",
    "isClean": true,
    "droppedAt": "Dec 18, 2026"
  }
];
