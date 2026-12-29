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

export const LAST_UPDATED_AT = "Dec 29, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "agentstack.app",
    "maskedName": "a***ck.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 48,
    "backlinksCount": 4080,
    "referringDomains": 70,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentstack.app",
    "isClean": true,
    "droppedAt": "Dec 29, 2026"
  },
  {
    "id": 2,
    "name": "bytesync.io",
    "maskedName": "b***nc.io",
    "tld": ".io",
    "niche": "SaaS",
    "domainAgeYears": 8,
    "drScore": 46,
    "backlinksCount": 2847,
    "referringDomains": 144,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=bytesync.io",
    "isClean": true,
    "droppedAt": "Dec 29, 2026"
  },
  {
    "id": 3,
    "name": "craftdesk.dev",
    "maskedName": "c***sk.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 5,
    "drScore": 45,
    "backlinksCount": 1373,
    "referringDomains": 119,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=craftdesk.dev",
    "isClean": true,
    "droppedAt": "Dec 29, 2026"
  },
  {
    "id": 4,
    "name": "autobench.dev",
    "maskedName": "a***ch.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 40,
    "backlinksCount": 2935,
    "referringDomains": 91,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=autobench.dev",
    "isClean": true,
    "droppedAt": "Dec 29, 2026"
  },
  {
    "id": 5,
    "name": "logicboard.app",
    "maskedName": "l***rd.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 39,
    "backlinksCount": 4038,
    "referringDomains": 126,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=logicboard.app",
    "isClean": true,
    "droppedAt": "Dec 29, 2026"
  },
  {
    "id": 6,
    "name": "logicsync.dev",
    "maskedName": "l***nc.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 37,
    "backlinksCount": 3006,
    "referringDomains": 107,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=logicsync.dev",
    "isClean": true,
    "droppedAt": "Dec 29, 2026"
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
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Dec 29, 2026"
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
    "droppedAt": "Dec 29, 2026"
  },
  {
    "id": 9,
    "name": "gitboost.com",
    "maskedName": "g***st.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 34,
    "backlinksCount": 3227,
    "referringDomains": 130,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=gitboost.com",
    "isClean": true,
    "droppedAt": "Dec 29, 2026"
  },
  {
    "id": 10,
    "name": "logicpulse.io",
    "maskedName": "l***se.io",
    "tld": ".io",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 33,
    "backlinksCount": 3506,
    "referringDomains": 95,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=logicpulse.io",
    "isClean": true,
    "droppedAt": "Dec 29, 2026"
  },
  {
    "id": 11,
    "name": "bytebench.io",
    "maskedName": "b***ch.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 32,
    "backlinksCount": 2338,
    "referringDomains": 86,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=bytebench.io",
    "isClean": true,
    "droppedAt": "Dec 29, 2026"
  },
  {
    "id": 12,
    "name": "bytedeploy.ai",
    "maskedName": "b***oy.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 28,
    "backlinksCount": 2946,
    "referringDomains": 97,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=bytedeploy.ai",
    "isClean": true,
    "droppedAt": "Dec 29, 2026"
  }
];
