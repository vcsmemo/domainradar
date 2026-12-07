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

export const LAST_UPDATED_AT = "Dec 07, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "cloudnode.app",
    "maskedName": "c***de.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 8,
    "drScore": 48,
    "backlinksCount": 1728,
    "referringDomains": 36,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=cloudnode.app",
    "isClean": true,
    "droppedAt": "Dec 07, 2026"
  },
  {
    "id": 2,
    "name": "agentflow.ai",
    "maskedName": "a***ow.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 47,
    "backlinksCount": 3226,
    "referringDomains": 138,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=agentflow.ai",
    "isClean": true,
    "droppedAt": "Dec 07, 2026"
  },
  {
    "id": 3,
    "name": "autoops.co",
    "maskedName": "a***ps.co",
    "tld": ".co",
    "niche": "DevTools",
    "domainAgeYears": 8,
    "drScore": 44,
    "backlinksCount": 3689,
    "referringDomains": 36,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=autoops.co",
    "isClean": true,
    "droppedAt": "Dec 07, 2026"
  },
  {
    "id": 4,
    "name": "metabase.co",
    "maskedName": "m***se.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 4,
    "drScore": 43,
    "backlinksCount": 1887,
    "referringDomains": 86,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metabase.co",
    "isClean": true,
    "droppedAt": "Dec 07, 2026"
  },
  {
    "id": 5,
    "name": "nexusdesk.co",
    "maskedName": "n***sk.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 8,
    "drScore": 43,
    "backlinksCount": 3535,
    "referringDomains": 117,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=nexusdesk.co",
    "isClean": true,
    "droppedAt": "Dec 07, 2026"
  },
  {
    "id": 6,
    "name": "byteboost.app",
    "maskedName": "b***st.app",
    "tld": ".app",
    "niche": "E-commerce",
    "domainAgeYears": 8,
    "drScore": 37,
    "backlinksCount": 3456,
    "referringDomains": 67,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=byteboost.app",
    "isClean": true,
    "droppedAt": "Dec 07, 2026"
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
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptgenie.app",
    "isClean": true,
    "droppedAt": "Dec 07, 2026"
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
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Dec 07, 2026"
  },
  {
    "id": 9,
    "name": "scalemetrics.com",
    "maskedName": "s***cs.com",
    "tld": ".com",
    "niche": "SaaS",
    "domainAgeYears": 7,
    "drScore": 34,
    "backlinksCount": 1777,
    "referringDomains": 83,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=scalemetrics.com",
    "isClean": true,
    "droppedAt": "Dec 07, 2026"
  },
  {
    "id": 10,
    "name": "cloudops.co",
    "maskedName": "c***ps.co",
    "tld": ".co",
    "niche": "DevTools",
    "domainAgeYears": 5,
    "drScore": 32,
    "backlinksCount": 1385,
    "referringDomains": 117,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=cloudops.co",
    "isClean": true,
    "droppedAt": "Dec 07, 2026"
  },
  {
    "id": 11,
    "name": "apexops.app",
    "maskedName": "a***ps.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 31,
    "backlinksCount": 3150,
    "referringDomains": 56,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=apexops.app",
    "isClean": true,
    "droppedAt": "Dec 07, 2026"
  },
  {
    "id": 12,
    "name": "nexussync.co",
    "maskedName": "n***nc.co",
    "tld": ".co",
    "niche": "SaaS",
    "domainAgeYears": 3,
    "drScore": 30,
    "backlinksCount": 1460,
    "referringDomains": 145,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=nexussync.co",
    "isClean": true,
    "droppedAt": "Dec 07, 2026"
  }
];
