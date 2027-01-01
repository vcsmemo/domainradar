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

export const LAST_UPDATED_AT = "Jan 01, 2027";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "apexnode.com",
    "maskedName": "a***de.com",
    "tld": ".com",
    "niche": "DevTools",
    "domainAgeYears": 3,
    "drScore": 48,
    "backlinksCount": 2784,
    "referringDomains": 120,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=apexnode.com",
    "isClean": true,
    "droppedAt": "Jan 01, 2027"
  },
  {
    "id": 2,
    "name": "promptflow.app",
    "maskedName": "p***ow.app",
    "tld": ".app",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 45,
    "backlinksCount": 2113,
    "referringDomains": 126,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=promptflow.app",
    "isClean": true,
    "droppedAt": "Jan 01, 2027"
  },
  {
    "id": 3,
    "name": "bytestack.app",
    "maskedName": "b***ck.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 5,
    "drScore": 45,
    "backlinksCount": 1854,
    "referringDomains": 61,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=bytestack.app",
    "isClean": true,
    "droppedAt": "Jan 01, 2027"
  },
  {
    "id": 4,
    "name": "hubcraft.com",
    "maskedName": "h***ft.com",
    "tld": ".com",
    "niche": "SaaS",
    "domainAgeYears": 8,
    "drScore": 44,
    "backlinksCount": 3699,
    "referringDomains": 71,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hubcraft.com",
    "isClean": true,
    "droppedAt": "Jan 01, 2027"
  },
  {
    "id": 5,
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
    "droppedAt": "Jan 01, 2027"
  },
  {
    "id": 6,
    "name": "autobench.ai",
    "maskedName": "a***ch.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 4,
    "drScore": 36,
    "backlinksCount": 2800,
    "referringDomains": 96,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=autobench.ai",
    "isClean": true,
    "droppedAt": "Jan 01, 2027"
  },
  {
    "id": 7,
    "name": "metricbase.ai",
    "maskedName": "m***se.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 7,
    "drScore": 36,
    "backlinksCount": 2573,
    "referringDomains": 79,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=metricbase.ai",
    "isClean": true,
    "droppedAt": "Jan 01, 2027"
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
    "droppedAt": "Jan 01, 2027"
  },
  {
    "id": 9,
    "name": "primegenie.dev",
    "maskedName": "p***ie.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 34,
    "backlinksCount": 2371,
    "referringDomains": 99,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=primegenie.dev",
    "isClean": true,
    "droppedAt": "Jan 01, 2027"
  },
  {
    "id": 10,
    "name": "hubmind.com",
    "maskedName": "h***nd.com",
    "tld": ".com",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 33,
    "backlinksCount": 1437,
    "referringDomains": 50,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hubmind.com",
    "isClean": true,
    "droppedAt": "Jan 01, 2027"
  },
  {
    "id": 11,
    "name": "pulsemind.com",
    "maskedName": "p***nd.com",
    "tld": ".com",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 32,
    "backlinksCount": 3930,
    "referringDomains": 90,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=pulsemind.com",
    "isClean": true,
    "droppedAt": "Jan 01, 2027"
  },
  {
    "id": 12,
    "name": "hubpulse.app",
    "maskedName": "h***se.app",
    "tld": ".app",
    "niche": "Health",
    "domainAgeYears": 4,
    "drScore": 30,
    "backlinksCount": 1869,
    "referringDomains": 66,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hubpulse.app",
    "isClean": true,
    "droppedAt": "Jan 01, 2027"
  }
];
