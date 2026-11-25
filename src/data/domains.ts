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

export const LAST_UPDATED_AT = "Nov 25, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "promptbench.co",
    "maskedName": "p***ch.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 48,
    "backlinksCount": 1615,
    "referringDomains": 73,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptbench.co",
    "isClean": true,
    "droppedAt": "Nov 25, 2026"
  },
  {
    "id": 2,
    "name": "metacraft.app",
    "maskedName": "m***ft.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 6,
    "drScore": 48,
    "backlinksCount": 2609,
    "referringDomains": 60,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metacraft.app",
    "isClean": true,
    "droppedAt": "Nov 25, 2026"
  },
  {
    "id": 3,
    "name": "bytedeploy.com",
    "maskedName": "b***oy.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 5,
    "drScore": 47,
    "backlinksCount": 1137,
    "referringDomains": 65,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=bytedeploy.com",
    "isClean": true,
    "droppedAt": "Nov 25, 2026"
  },
  {
    "id": 4,
    "name": "neuracraft.co",
    "maskedName": "n***ft.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 47,
    "backlinksCount": 3787,
    "referringDomains": 91,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=neuracraft.co",
    "isClean": true,
    "droppedAt": "Nov 25, 2026"
  },
  {
    "id": 5,
    "name": "nexusflow.io",
    "maskedName": "n***ow.io",
    "tld": ".io",
    "niche": "SaaS",
    "domainAgeYears": 3,
    "drScore": 42,
    "backlinksCount": 3096,
    "referringDomains": 66,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=nexusflow.io",
    "isClean": true,
    "droppedAt": "Nov 25, 2026"
  },
  {
    "id": 6,
    "name": "gitnode.co",
    "maskedName": "g***de.co",
    "tld": ".co",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 40,
    "backlinksCount": 4456,
    "referringDomains": 123,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=gitnode.co",
    "isClean": true,
    "droppedAt": "Nov 25, 2026"
  },
  {
    "id": 7,
    "name": "synthpulse.io",
    "maskedName": "s***se.io",
    "tld": ".io",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 39,
    "backlinksCount": 3656,
    "referringDomains": 69,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=synthpulse.io",
    "isClean": true,
    "droppedAt": "Nov 25, 2026"
  },
  {
    "id": 8,
    "name": "devbase.ai",
    "maskedName": "d***se.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 37,
    "backlinksCount": 3357,
    "referringDomains": 92,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=devbase.ai",
    "isClean": true,
    "droppedAt": "Nov 25, 2026"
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
    "droppedAt": "Nov 25, 2026"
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
    "droppedAt": "Nov 25, 2026"
  },
  {
    "id": 11,
    "name": "vectormind.com",
    "maskedName": "v***nd.com",
    "tld": ".com",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 35,
    "backlinksCount": 2496,
    "referringDomains": 91,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=vectormind.com",
    "isClean": true,
    "droppedAt": "Nov 25, 2026"
  },
  {
    "id": 12,
    "name": "stratahub.co",
    "maskedName": "s***ub.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 5,
    "drScore": 29,
    "backlinksCount": 903,
    "referringDomains": 114,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stratahub.co",
    "isClean": true,
    "droppedAt": "Nov 25, 2026"
  }
];
