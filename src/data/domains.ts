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

export const LAST_UPDATED_AT = "Nov 27, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "agentbase.com",
    "maskedName": "a***se.com",
    "tld": ".com",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 46,
    "backlinksCount": 1139,
    "referringDomains": 44,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentbase.com",
    "isClean": true,
    "droppedAt": "Nov 27, 2026"
  },
  {
    "id": 2,
    "name": "cloudflow.ai",
    "maskedName": "c***ow.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 42,
    "backlinksCount": 4346,
    "referringDomains": 101,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=cloudflow.ai",
    "isClean": true,
    "droppedAt": "Nov 27, 2026"
  },
  {
    "id": 3,
    "name": "scaledesk.com",
    "maskedName": "s***sk.com",
    "tld": ".com",
    "niche": "SaaS",
    "domainAgeYears": 4,
    "drScore": 42,
    "backlinksCount": 3366,
    "referringDomains": 149,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=scaledesk.com",
    "isClean": true,
    "droppedAt": "Nov 27, 2026"
  },
  {
    "id": 4,
    "name": "metadesk.com",
    "maskedName": "m***sk.com",
    "tld": ".com",
    "niche": "SaaS",
    "domainAgeYears": 4,
    "drScore": 40,
    "backlinksCount": 1832,
    "referringDomains": 140,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metadesk.com",
    "isClean": true,
    "droppedAt": "Nov 27, 2026"
  },
  {
    "id": 5,
    "name": "promptdeploy.io",
    "maskedName": "p***oy.io",
    "tld": ".io",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 37,
    "backlinksCount": 3016,
    "referringDomains": 142,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptdeploy.io",
    "isClean": true,
    "droppedAt": "Nov 27, 2026"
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
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Nov 27, 2026"
  },
  {
    "id": 7,
    "name": "logicnode.co",
    "maskedName": "l***de.co",
    "tld": ".co",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 36,
    "backlinksCount": 2742,
    "referringDomains": 124,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=logicnode.co",
    "isClean": true,
    "droppedAt": "Nov 27, 2026"
  },
  {
    "id": 8,
    "name": "craftdesk.ai",
    "maskedName": "c***sk.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 36,
    "backlinksCount": 1194,
    "referringDomains": 145,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=craftdesk.ai",
    "isClean": true,
    "droppedAt": "Nov 27, 2026"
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
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Nov 27, 2026"
  },
  {
    "id": 10,
    "name": "primescale.co",
    "maskedName": "p***le.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 8,
    "drScore": 34,
    "backlinksCount": 967,
    "referringDomains": 109,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=primescale.co",
    "isClean": true,
    "droppedAt": "Nov 27, 2026"
  },
  {
    "id": 11,
    "name": "flowpulse.io",
    "maskedName": "f***se.io",
    "tld": ".io",
    "niche": "SaaS",
    "domainAgeYears": 6,
    "drScore": 30,
    "backlinksCount": 4060,
    "referringDomains": 55,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=flowpulse.io",
    "isClean": true,
    "droppedAt": "Nov 27, 2026"
  },
  {
    "id": 12,
    "name": "apexbench.co",
    "maskedName": "a***ch.co",
    "tld": ".co",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 29,
    "backlinksCount": 4168,
    "referringDomains": 72,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=apexbench.co",
    "isClean": true,
    "droppedAt": "Nov 27, 2026"
  }
];
