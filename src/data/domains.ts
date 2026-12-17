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

export const LAST_UPDATED_AT = "Dec 17, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "hyperbase.io",
    "maskedName": "h***se.io",
    "tld": ".io",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 43,
    "backlinksCount": 1690,
    "referringDomains": 105,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=hyperbase.io",
    "isClean": true,
    "droppedAt": "Dec 17, 2026"
  },
  {
    "id": 2,
    "name": "agentdeploy.io",
    "maskedName": "a***oy.io",
    "tld": ".io",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 40,
    "backlinksCount": 1018,
    "referringDomains": 71,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentdeploy.io",
    "isClean": true,
    "droppedAt": "Dec 17, 2026"
  },
  {
    "id": 3,
    "name": "craftgenie.dev",
    "maskedName": "c***ie.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 40,
    "backlinksCount": 2812,
    "referringDomains": 89,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=craftgenie.dev",
    "isClean": true,
    "droppedAt": "Dec 17, 2026"
  },
  {
    "id": 4,
    "name": "pulsestack.dev",
    "maskedName": "p***ck.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 8,
    "drScore": 39,
    "backlinksCount": 2954,
    "referringDomains": 68,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=pulsestack.dev",
    "isClean": true,
    "droppedAt": "Dec 17, 2026"
  },
  {
    "id": 5,
    "name": "agentdeploy.app",
    "maskedName": "a***oy.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 38,
    "backlinksCount": 3258,
    "referringDomains": 125,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentdeploy.app",
    "isClean": true,
    "droppedAt": "Dec 17, 2026"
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
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Dec 17, 2026"
  },
  {
    "id": 7,
    "name": "flowmind.ai",
    "maskedName": "f***nd.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 36,
    "backlinksCount": 1794,
    "referringDomains": 59,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=flowmind.ai",
    "isClean": true,
    "droppedAt": "Dec 17, 2026"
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
    "droppedAt": "Dec 17, 2026"
  },
  {
    "id": 9,
    "name": "stackboost.app",
    "maskedName": "s***st.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 35,
    "backlinksCount": 3733,
    "referringDomains": 128,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=stackboost.app",
    "isClean": true,
    "droppedAt": "Dec 17, 2026"
  },
  {
    "id": 10,
    "name": "logicops.app",
    "maskedName": "l***ps.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 35,
    "backlinksCount": 928,
    "referringDomains": 48,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=logicops.app",
    "isClean": true,
    "droppedAt": "Dec 17, 2026"
  },
  {
    "id": 11,
    "name": "promptcraft.ai",
    "maskedName": "p***ft.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 30,
    "backlinksCount": 2308,
    "referringDomains": 148,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptcraft.ai",
    "isClean": true,
    "droppedAt": "Dec 17, 2026"
  },
  {
    "id": 12,
    "name": "fitnode.app",
    "maskedName": "f***de.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 6,
    "drScore": 30,
    "backlinksCount": 3572,
    "referringDomains": 73,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=fitnode.app",
    "isClean": true,
    "droppedAt": "Dec 17, 2026"
  }
];
