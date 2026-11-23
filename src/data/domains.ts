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

export const LAST_UPDATED_AT = "Nov 23, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "omnideploy.co",
    "maskedName": "o***oy.co",
    "tld": ".co",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 43,
    "backlinksCount": 1455,
    "referringDomains": 57,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=omnideploy.co",
    "isClean": true,
    "droppedAt": "Nov 23, 2026"
  },
  {
    "id": 2,
    "name": "gitcraft.dev",
    "maskedName": "g***ft.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 40,
    "backlinksCount": 2924,
    "referringDomains": 82,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=gitcraft.dev",
    "isClean": true,
    "droppedAt": "Nov 23, 2026"
  },
  {
    "id": 3,
    "name": "craftnode.co",
    "maskedName": "c***de.co",
    "tld": ".co",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 37,
    "backlinksCount": 3794,
    "referringDomains": 58,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=craftnode.co",
    "isClean": true,
    "droppedAt": "Nov 23, 2026"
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
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Nov 23, 2026"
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
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Nov 23, 2026"
  },
  {
    "id": 6,
    "name": "nexusdeploy.com",
    "maskedName": "n***oy.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 8,
    "drScore": 34,
    "backlinksCount": 4193,
    "referringDomains": 149,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=nexusdeploy.com",
    "isClean": true,
    "droppedAt": "Nov 23, 2026"
  },
  {
    "id": 7,
    "name": "nexussync.dev",
    "maskedName": "n***nc.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 33,
    "backlinksCount": 920,
    "referringDomains": 118,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=nexussync.dev",
    "isClean": true,
    "droppedAt": "Nov 23, 2026"
  },
  {
    "id": 8,
    "name": "byteboost.co",
    "maskedName": "b***st.co",
    "tld": ".co",
    "niche": "E-commerce",
    "domainAgeYears": 3,
    "drScore": 31,
    "backlinksCount": 3560,
    "referringDomains": 137,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=byteboost.co",
    "isClean": true,
    "droppedAt": "Nov 23, 2026"
  },
  {
    "id": 9,
    "name": "opscraft.ai",
    "maskedName": "o***ft.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 29,
    "backlinksCount": 3904,
    "referringDomains": 69,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=opscraft.ai",
    "isClean": true,
    "droppedAt": "Nov 23, 2026"
  },
  {
    "id": 10,
    "name": "scalesync.co",
    "maskedName": "s***nc.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 8,
    "drScore": 29,
    "backlinksCount": 3001,
    "referringDomains": 100,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=scalesync.co",
    "isClean": true,
    "droppedAt": "Nov 23, 2026"
  },
  {
    "id": 11,
    "name": "medhub.com",
    "maskedName": "m***ub.com",
    "tld": ".com",
    "niche": "Health",
    "domainAgeYears": 6,
    "drScore": 29,
    "backlinksCount": 2151,
    "referringDomains": 121,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=medhub.com",
    "isClean": true,
    "droppedAt": "Nov 23, 2026"
  },
  {
    "id": 12,
    "name": "metapulse.io",
    "maskedName": "m***se.io",
    "tld": ".io",
    "niche": "Health",
    "domainAgeYears": 6,
    "drScore": 28,
    "backlinksCount": 4072,
    "referringDomains": 89,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metapulse.io",
    "isClean": true,
    "droppedAt": "Nov 23, 2026"
  }
];
