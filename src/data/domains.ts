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

export const LAST_UPDATED_AT = "Nov 26, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "pulsemetrics.app",
    "maskedName": "p***cs.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 7,
    "drScore": 48,
    "backlinksCount": 3262,
    "referringDomains": 40,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=pulsemetrics.app",
    "isClean": true,
    "droppedAt": "Nov 26, 2026"
  },
  {
    "id": 2,
    "name": "pulsemind.ai",
    "maskedName": "p***nd.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 47,
    "backlinksCount": 3549,
    "referringDomains": 45,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=pulsemind.ai",
    "isClean": true,
    "droppedAt": "Nov 26, 2026"
  },
  {
    "id": 3,
    "name": "hubcraft.dev",
    "maskedName": "h***ft.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 6,
    "drScore": 47,
    "backlinksCount": 3964,
    "referringDomains": 78,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hubcraft.dev",
    "isClean": true,
    "droppedAt": "Nov 26, 2026"
  },
  {
    "id": 4,
    "name": "hubsync.io",
    "maskedName": "h***nc.io",
    "tld": ".io",
    "niche": "SaaS",
    "domainAgeYears": 3,
    "drScore": 44,
    "backlinksCount": 2298,
    "referringDomains": 68,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hubsync.io",
    "isClean": true,
    "droppedAt": "Nov 26, 2026"
  },
  {
    "id": 5,
    "name": "fithub.ai",
    "maskedName": "f***ub.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 41,
    "backlinksCount": 2213,
    "referringDomains": 66,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=fithub.ai",
    "isClean": true,
    "droppedAt": "Nov 26, 2026"
  },
  {
    "id": 6,
    "name": "stratanode.ai",
    "maskedName": "s***de.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 41,
    "backlinksCount": 3429,
    "referringDomains": 133,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stratanode.ai",
    "isClean": true,
    "droppedAt": "Nov 26, 2026"
  },
  {
    "id": 7,
    "name": "stackdeploy.dev",
    "maskedName": "s***oy.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 5,
    "drScore": 40,
    "backlinksCount": 3636,
    "referringDomains": 82,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stackdeploy.dev",
    "isClean": true,
    "droppedAt": "Nov 26, 2026"
  },
  {
    "id": 8,
    "name": "neurascale.dev",
    "maskedName": "n***le.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 38,
    "backlinksCount": 1542,
    "referringDomains": 52,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=neurascale.dev",
    "isClean": true,
    "droppedAt": "Nov 26, 2026"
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
    "droppedAt": "Nov 26, 2026"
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
    "droppedAt": "Nov 26, 2026"
  },
  {
    "id": 11,
    "name": "apexboard.app",
    "maskedName": "a***rd.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 3,
    "drScore": 35,
    "backlinksCount": 3716,
    "referringDomains": 133,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=apexboard.app",
    "isClean": true,
    "droppedAt": "Nov 26, 2026"
  },
  {
    "id": 12,
    "name": "metricmind.dev",
    "maskedName": "m***nd.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 30,
    "backlinksCount": 4213,
    "referringDomains": 90,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metricmind.dev",
    "isClean": true,
    "droppedAt": "Nov 26, 2026"
  }
];
