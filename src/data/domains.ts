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

export const LAST_UPDATED_AT = "Dec 05, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "synthbench.app",
    "maskedName": "s***ch.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 47,
    "backlinksCount": 3539,
    "referringDomains": 132,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=synthbench.app",
    "isClean": true,
    "droppedAt": "Dec 05, 2026"
  },
  {
    "id": 2,
    "name": "hypercraft.app",
    "maskedName": "h***ft.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 46,
    "backlinksCount": 1581,
    "referringDomains": 119,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hypercraft.app",
    "isClean": true,
    "droppedAt": "Dec 05, 2026"
  },
  {
    "id": 3,
    "name": "craftops.co",
    "maskedName": "c***ps.co",
    "tld": ".co",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 46,
    "backlinksCount": 2320,
    "referringDomains": 61,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=craftops.co",
    "isClean": true,
    "droppedAt": "Dec 05, 2026"
  },
  {
    "id": 4,
    "name": "primeboost.com",
    "maskedName": "p***st.com",
    "tld": ".com",
    "niche": "E-commerce",
    "domainAgeYears": 6,
    "drScore": 45,
    "backlinksCount": 906,
    "referringDomains": 86,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=primeboost.com",
    "isClean": true,
    "droppedAt": "Dec 05, 2026"
  },
  {
    "id": 5,
    "name": "metricscale.ai",
    "maskedName": "m***le.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 44,
    "backlinksCount": 4167,
    "referringDomains": 106,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metricscale.ai",
    "isClean": true,
    "droppedAt": "Dec 05, 2026"
  },
  {
    "id": 6,
    "name": "agentgenie.io",
    "maskedName": "a***ie.io",
    "tld": ".io",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 43,
    "backlinksCount": 2471,
    "referringDomains": 42,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentgenie.io",
    "isClean": true,
    "droppedAt": "Dec 05, 2026"
  },
  {
    "id": 7,
    "name": "scalecraft.com",
    "maskedName": "s***ft.com",
    "tld": ".com",
    "niche": "SaaS",
    "domainAgeYears": 4,
    "drScore": 38,
    "backlinksCount": 1194,
    "referringDomains": 40,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=scalecraft.com",
    "isClean": true,
    "droppedAt": "Dec 05, 2026"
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
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Dec 05, 2026"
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
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Dec 05, 2026"
  },
  {
    "id": 10,
    "name": "hubboost.dev",
    "maskedName": "h***st.dev",
    "tld": ".dev",
    "niche": "DevTools",
    "domainAgeYears": 4,
    "drScore": 35,
    "backlinksCount": 4470,
    "referringDomains": 144,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hubboost.dev",
    "isClean": true,
    "droppedAt": "Dec 05, 2026"
  },
  {
    "id": 11,
    "name": "agentbase.dev",
    "maskedName": "a***se.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 30,
    "backlinksCount": 3255,
    "referringDomains": 107,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentbase.dev",
    "isClean": true,
    "droppedAt": "Dec 05, 2026"
  },
  {
    "id": 12,
    "name": "neurawork.app",
    "maskedName": "n***rk.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 28,
    "backlinksCount": 877,
    "referringDomains": 116,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=neurawork.app",
    "isClean": true,
    "droppedAt": "Dec 05, 2026"
  }
];
