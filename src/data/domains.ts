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

export const LAST_UPDATED_AT = "Dec 20, 2026";

export const DOMAINS: ExpiredDomain[] = [
  {
    "id": 1,
    "name": "cloudmind.ai",
    "maskedName": "c***nd.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 8,
    "drScore": 45,
    "backlinksCount": 3056,
    "referringDomains": 92,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=cloudmind.ai",
    "isClean": true,
    "droppedAt": "Dec 20, 2026"
  },
  {
    "id": 2,
    "name": "devlab.ai",
    "maskedName": "d***ab.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 45,
    "backlinksCount": 4410,
    "referringDomains": 56,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=devlab.ai",
    "isClean": true,
    "droppedAt": "Dec 20, 2026"
  },
  {
    "id": 3,
    "name": "medpulse.com",
    "maskedName": "m***se.com",
    "tld": ".com",
    "niche": "Health",
    "domainAgeYears": 5,
    "drScore": 43,
    "backlinksCount": 3041,
    "referringDomains": 136,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=medpulse.com",
    "isClean": true,
    "droppedAt": "Dec 20, 2026"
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
    "droppedAt": "Dec 20, 2026"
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
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=saasmetric.co",
    "isClean": true,
    "droppedAt": "Dec 20, 2026"
  },
  {
    "id": 6,
    "name": "github.ai",
    "maskedName": "g***ub.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 33,
    "backlinksCount": 4043,
    "referringDomains": 94,
    "featuredBacklinks": [
      "Medium",
      "Substack",
      "Forbes"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=github.ai",
    "isClean": true,
    "droppedAt": "Dec 20, 2026"
  },
  {
    "id": 7,
    "name": "neurapulse.dev",
    "maskedName": "n***se.dev",
    "tld": ".dev",
    "niche": "AI",
    "domainAgeYears": 6,
    "drScore": 32,
    "backlinksCount": 2958,
    "referringDomains": 80,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=neurapulse.dev",
    "isClean": true,
    "droppedAt": "Dec 20, 2026"
  },
  {
    "id": 8,
    "name": "hubboard.app",
    "maskedName": "h***rd.app",
    "tld": ".app",
    "niche": "SaaS",
    "domainAgeYears": 7,
    "drScore": 31,
    "backlinksCount": 1987,
    "referringDomains": 84,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=hubboard.app",
    "isClean": true,
    "droppedAt": "Dec 20, 2026"
  },
  {
    "id": 9,
    "name": "pulseboard.com",
    "maskedName": "p***rd.com",
    "tld": ".com",
    "niche": "SaaS",
    "domainAgeYears": 4,
    "drScore": 31,
    "backlinksCount": 3762,
    "referringDomains": 105,
    "featuredBacklinks": [
      "TechCrunch",
      "ProductHunt",
      "X/Twitter"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=pulseboard.com",
    "isClean": true,
    "droppedAt": "Dec 20, 2026"
  },
  {
    "id": 10,
    "name": "metametrics.ai",
    "maskedName": "m***cs.ai",
    "tld": ".ai",
    "niche": "AI",
    "domainAgeYears": 3,
    "drScore": 29,
    "backlinksCount": 1830,
    "referringDomains": 98,
    "featuredBacklinks": [
      "ProductHunt",
      "TechCrunch",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=metametrics.ai",
    "isClean": true,
    "droppedAt": "Dec 20, 2026"
  },
  {
    "id": 11,
    "name": "logicmetrics.io",
    "maskedName": "l***cs.io",
    "tld": ".io",
    "niche": "AI",
    "domainAgeYears": 5,
    "drScore": 29,
    "backlinksCount": 4463,
    "referringDomains": 82,
    "featuredBacklinks": [
      "Bloomberg",
      "Forbes",
      "ProductHunt"
    ],
    "dropStatus": "Pending Delete",
    "checkUrl": "https://porkbun.com/checkout/search?q=logicmetrics.io",
    "isClean": true,
    "droppedAt": "Dec 20, 2026"
  },
  {
    "id": 12,
    "name": "metriclab.app",
    "maskedName": "m***ab.app",
    "tld": ".app",
    "niche": "DevTools",
    "domainAgeYears": 7,
    "drScore": 28,
    "backlinksCount": 3269,
    "referringDomains": 55,
    "featuredBacklinks": [
      "HackerNews",
      "Vercel",
      "GitHub"
    ],
    "dropStatus": "Available",
    "checkUrl": "https://porkbun.com/checkout/search?q=metriclab.app",
    "isClean": true,
    "droppedAt": "Dec 20, 2026"
  }
];
