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

export const LAST_UPDATED_AT = "Dec 08, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "bytebench.io",
    "maskedName": "b***ch.io",
    "tld": ".io",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 46,
    "backlinksCount": 4406,
    "referringDomains": 91,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=bytebench.io",
    "isClean": true,
    "droppedAt": "Dec 08, 2026"
  },
  {
    "id": 2,
    "name": "cartcraft.dev",
    "maskedName": "c***ft.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 38,
    "backlinksCount": 2020,
    "referringDomains": 97,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=cartcraft.dev",
    "isClean": true,
    "droppedAt": "Dec 08, 2026"
  },
  {
    "id": 3,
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
    "droppedAt": "Dec 08, 2026"
  },
  {
    "id": 4,
    "name": "apexscale.dev",
    "maskedName": "a***le.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 36,
    "backlinksCount": 1320,
    "referringDomains": 88,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=apexscale.dev",
    "isClean": true,
    "droppedAt": "Dec 08, 2026"
  },
  {
    "id": 5,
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
    "droppedAt": "Dec 08, 2026"
  },
  {
    "id": 6,
    "name": "gitbench.dev",
    "maskedName": "g***ch.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 35,
    "backlinksCount": 3261,
    "referringDomains": 101,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=gitbench.dev",
    "isClean": true,
    "droppedAt": "Dec 08, 2026"
  },
  {
    "id": 7,
    "name": "logicmetrics.ai",
    "maskedName": "l***cs.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 33,
    "backlinksCount": 918,
    "referringDomains": 57,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=logicmetrics.ai",
    "isClean": true,
    "droppedAt": "Dec 08, 2026"
  },
  {
    "id": 8,
    "name": "cloudstack.ai",
    "maskedName": "c***ck.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 33,
    "backlinksCount": 924,
    "referringDomains": 87,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=cloudstack.ai",
    "isClean": true,
    "droppedAt": "Dec 08, 2026"
  },
  {
    "id": 9,
    "name": "synthboard.co",
    "maskedName": "s***rd.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 30,
    "backlinksCount": 2628,
    "referringDomains": 134,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=synthboard.co",
    "isClean": true,
    "droppedAt": "Dec 08, 2026"
  },
  {
    "id": 10,
    "name": "craftscale.co",
    "maskedName": "c***le.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 8,
    "drScore": 29,
    "backlinksCount": 2994,
    "referringDomains": 142,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=craftscale.co",
    "isClean": true,
    "droppedAt": "Dec 08, 2026"
  },
  {
    "id": 11,
    "name": "flowlab.ai",
    "maskedName": "f***ab.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 29,
    "backlinksCount": 2920,
    "referringDomains": 61,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=flowlab.ai",
    "isClean": true,
    "droppedAt": "Dec 08, 2026"
  },
  {
    "id": 12,
    "name": "hypergenie.app",
    "maskedName": "h***ie.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 28,
    "backlinksCount": 3771,
    "referringDomains": 75,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hypergenie.app",
    "isClean": true,
    "droppedAt": "Dec 08, 2026"
  }
];
