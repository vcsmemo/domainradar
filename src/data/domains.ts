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

export const LAST_UPDATED_AT = "Jan 02, 2027";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "fitboard.app",
    "maskedName": "f***rd.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 5,
    "drScore": 48,
    "backlinksCount": 2074,
    "referringDomains": 85,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=fitboard.app",
    "isClean": true,
    "droppedAt": "Jan 02, 2027"
  },
  {
    "id": 2,
    "name": "hyperboard.ai",
    "maskedName": "h***rd.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 44,
    "backlinksCount": 2551,
    "referringDomains": 130,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hyperboard.ai",
    "isClean": true,
    "droppedAt": "Jan 02, 2027"
  },
  {
    "id": 3,
    "name": "apexlab.app",
    "maskedName": "a***ab.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 44,
    "backlinksCount": 1927,
    "referringDomains": 133,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=apexlab.app",
    "isClean": true,
    "droppedAt": "Jan 02, 2027"
  },
  {
    "id": 4,
    "name": "hyperstack.app",
    "maskedName": "h***ck.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 40,
    "backlinksCount": 1895,
    "referringDomains": 109,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hyperstack.app",
    "isClean": true,
    "droppedAt": "Jan 02, 2027"
  },
  {
    "id": 5,
    "name": "hubwork.app",
    "maskedName": "h***rk.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 4,
    "drScore": 40,
    "backlinksCount": 2959,
    "referringDomains": 142,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hubwork.app",
    "isClean": true,
    "droppedAt": "Jan 02, 2027"
  },
  {
    "id": 6,
    "name": "opsboard.dev",
    "maskedName": "o***rd.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 39,
    "backlinksCount": 1400,
    "referringDomains": 59,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=opsboard.dev",
    "isClean": true,
    "droppedAt": "Jan 02, 2027"
  },
  {
    "id": 7,
    "name": "metabase.io",
    "maskedName": "m***se.io",
    "tld": ".io",
    "niche": "SaaS",
    "domainAgeYears": 6,
    "drScore": 38,
    "backlinksCount": 995,
    "referringDomains": 122,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metabase.io",
    "isClean": true,
    "droppedAt": "Jan 02, 2027"
  },
  {
    "id": 8,
    "name": "apexbench.app",
    "maskedName": "a***ch.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 38,
    "backlinksCount": 3342,
    "referringDomains": 143,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=apexbench.app",
    "isClean": true,
    "droppedAt": "Jan 02, 2027"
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
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Jan 02, 2027"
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
    "droppedAt": "Jan 02, 2027"
  },
  {
    "id": 11,
    "name": "craftbench.ai",
    "maskedName": "c***ch.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 33,
    "backlinksCount": 2708,
    "referringDomains": 135,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=craftbench.ai",
    "isClean": true,
    "droppedAt": "Jan 02, 2027"
  },
  {
    "id": 12,
    "name": "fitgenie.com",
    "maskedName": "f***ie.com",
    "tld": ".com",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 31,
    "backlinksCount": 3395,
    "referringDomains": 146,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=fitgenie.com",
    "isClean": true,
    "droppedAt": "Jan 02, 2027"
  }
];
