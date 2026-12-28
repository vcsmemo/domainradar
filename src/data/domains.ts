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

export const LAST_UPDATED_AT = "Dec 28, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "scalesync.app",
    "maskedName": "s***nc.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 6,
    "drScore": 47,
    "backlinksCount": 1170,
    "referringDomains": 117,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=scalesync.app",
    "isClean": true,
    "droppedAt": "Dec 28, 2026"
  },
  {
    "id": 2,
    "name": "cloudflow.com",
    "maskedName": "c***ow.com",
    "tld": ".com",
    "niche": "SaaS",
    "domainAgeYears": 4,
    "drScore": 46,
    "backlinksCount": 1678,
    "referringDomains": 65,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=cloudflow.com",
    "isClean": true,
    "droppedAt": "Dec 28, 2026"
  },
  {
    "id": 3,
    "name": "medcraft.com",
    "maskedName": "m***ft.com",
    "tld": ".com",
    "niche": "Health",
    "domainAgeYears": 6,
    "drScore": 46,
    "backlinksCount": 4029,
    "referringDomains": 68,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=medcraft.com",
    "isClean": true,
    "droppedAt": "Dec 28, 2026"
  },
  {
    "id": 4,
    "name": "metaops.com",
    "maskedName": "m***ps.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 45,
    "backlinksCount": 1514,
    "referringDomains": 70,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=metaops.com",
    "isClean": true,
    "droppedAt": "Dec 28, 2026"
  },
  {
    "id": 5,
    "name": "cartmind.io",
    "maskedName": "c***nd.io",
    "tld": ".io",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 42,
    "backlinksCount": 3716,
    "referringDomains": 60,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=cartmind.io",
    "isClean": true,
    "droppedAt": "Dec 28, 2026"
  },
  {
    "id": 6,
    "name": "opssync.com",
    "maskedName": "o***nc.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 41,
    "backlinksCount": 2967,
    "referringDomains": 104,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=opssync.com",
    "isClean": true,
    "droppedAt": "Dec 28, 2026"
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
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Dec 28, 2026"
  },
  {
    "id": 8,
    "name": "metamind.co",
    "maskedName": "m***nd.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 36,
    "backlinksCount": 1441,
    "referringDomains": 131,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metamind.co",
    "isClean": true,
    "droppedAt": "Dec 28, 2026"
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
    "droppedAt": "Dec 28, 2026"
  },
  {
    "id": 10,
    "name": "scalemetrics.com",
    "maskedName": "s***cs.com",
    "tld": ".com",
    "niche": "SaaS",
    "domainAgeYears": 4,
    "drScore": 35,
    "backlinksCount": 3786,
    "referringDomains": 122,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=scalemetrics.com",
    "isClean": true,
    "droppedAt": "Dec 28, 2026"
  },
  {
    "id": 11,
    "name": "opsmetrics.ai",
    "maskedName": "o***cs.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 32,
    "backlinksCount": 955,
    "referringDomains": 113,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=opsmetrics.ai",
    "isClean": true,
    "droppedAt": "Dec 28, 2026"
  },
  {
    "id": 12,
    "name": "fingenie.co",
    "maskedName": "f***ie.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 28,
    "backlinksCount": 1892,
    "referringDomains": 121,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=fingenie.co",
    "isClean": true,
    "droppedAt": "Dec 28, 2026"
  }
];
