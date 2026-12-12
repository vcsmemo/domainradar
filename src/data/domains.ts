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

export const LAST_UPDATED_AT = "Dec 12, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "pulsenode.app",
    "maskedName": "p***de.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 48,
    "backlinksCount": 4022,
    "referringDomains": 36,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=pulsenode.app",
    "isClean": true,
    "droppedAt": "Dec 12, 2026"
  },
  {
    "id": 2,
    "name": "craftdesk.co",
    "maskedName": "c***sk.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 4,
    "drScore": 45,
    "backlinksCount": 953,
    "referringDomains": 79,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=craftdesk.co",
    "isClean": true,
    "droppedAt": "Dec 12, 2026"
  },
  {
    "id": 3,
    "name": "hypermind.com",
    "maskedName": "h***nd.com",
    "tld": ".com",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 43,
    "backlinksCount": 4153,
    "referringDomains": 83,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hypermind.com",
    "isClean": true,
    "droppedAt": "Dec 12, 2026"
  },
  {
    "id": 4,
    "name": "craftwork.app",
    "maskedName": "c***rk.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 5,
    "drScore": 43,
    "backlinksCount": 2574,
    "referringDomains": 119,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=craftwork.app",
    "isClean": true,
    "droppedAt": "Dec 12, 2026"
  },
  {
    "id": 5,
    "name": "cartwork.dev",
    "maskedName": "c***rk.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 42,
    "backlinksCount": 3505,
    "referringDomains": 136,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=cartwork.dev",
    "isClean": true,
    "droppedAt": "Dec 12, 2026"
  },
  {
    "id": 6,
    "name": "gitscale.dev",
    "maskedName": "g***le.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 5,
    "drScore": 41,
    "backlinksCount": 3301,
    "referringDomains": 133,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=gitscale.dev",
    "isClean": true,
    "droppedAt": "Dec 12, 2026"
  },
  {
    "id": 7,
    "name": "hyperscale.ai",
    "maskedName": "h***le.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 38,
    "backlinksCount": 2341,
    "referringDomains": 115,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hyperscale.ai",
    "isClean": true,
    "droppedAt": "Dec 12, 2026"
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
    "droppedAt": "Dec 12, 2026"
  },
  {
    "id": 9,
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
    "droppedAt": "Dec 12, 2026"
  },
  {
    "id": 10,
    "name": "apexbench.app",
    "maskedName": "a***ch.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 35,
    "backlinksCount": 824,
    "referringDomains": 48,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=apexbench.app",
    "isClean": true,
    "droppedAt": "Dec 12, 2026"
  },
  {
    "id": 11,
    "name": "carthub.io",
    "maskedName": "c***ub.io",
    "tld": ".io",
    "niche": "E-commerce",
    "domainAgeYears": 4,
    "drScore": 31,
    "backlinksCount": 4482,
    "referringDomains": 148,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=carthub.io",
    "isClean": true,
    "droppedAt": "Dec 12, 2026"
  },
  {
    "id": 12,
    "name": "meddeploy.ai",
    "maskedName": "m***oy.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 30,
    "backlinksCount": 4055,
    "referringDomains": 120,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=meddeploy.ai",
    "isClean": true,
    "droppedAt": "Dec 12, 2026"
  }
];
