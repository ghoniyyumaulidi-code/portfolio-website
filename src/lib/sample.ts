// Sample content used until the Sanity CMS is connected.
// Once the CMS has entries, the site uses those instead.
import type { CaseStudy, Work } from './types';

const ph = (label: string, ratio = 16 / 10) => ({ placeholder: label, ratio });

export const sampleCases: CaseStudy[] = [
  { slug: 'insurance-purchase-journey', title: 'Revamping the Insurance Purchase Journey', company: 'Vida', summary: 'From product discovery to checkout, a simpler journey that raised the conversion rate from 15% to 23%.', role: 'UI/UX Manager', year: '[YEAR]', platform: 'Web, iOS, Android', team: ['[First Last]', '[First Last]', '[First Last]'], cover: ph('Existing cover 16:10'), metricValue: '15% → 23%', metricLabel: 'Conversion rate', result: 'Conversion 15% to 23%', body: [] },
  { slug: 'operations-back-office', title: 'Operations Back Office', company: 'Vida', summary: 'A rebuilt back office for Operations teams that cut claim review time by 75%.', role: 'UI/UX Manager', year: '[YEAR]', platform: 'Web', team: [], cover: ph('Existing mockup 16:9'), metricValue: '−75%', metricLabel: 'Claim review time', result: 'Claim review time cut by 75%', body: [] },
  { slug: 'vida-essentials', title: 'Helping People See the Value of Vida Essentials+', company: 'Vida', summary: 'Ads brought thousands of visitors, but almost none picked a package. A redesigned homepage and Cookbook showed people what they get, where, and how much they save.', role: 'UI/UX Designer', year: '2025', platform: 'Responsive web', team: [], cover: ph('Existing asset 1:1'), result: '[Result, e.g. +X% package picks]', body: [] },
  { slug: 'ott-video-manager', title: 'OTT Video Manager System', company: 'Mola', summary: 'A redesigned Video Manager System that cut upload work from 8 to 10 minutes to 3 minutes per video.', role: 'Senior UX Designer', year: '2019', platform: 'Web', team: [], cover: ph('Cover 16:9'), metricValue: '10 → 3 min', metricLabel: 'Per video', result: '[Result]', body: [] },
  { slug: 'the-clover-and-mbak-vida', title: 'The Clover & Mbak Vida', company: 'Vida', summary: "Brand mascots born from Vida's three-heart logo.", role: 'UI/UX Manager', year: '2022', platform: 'Brand', team: [], cover: ph('Cover 16:10'), body: [] },
  { slug: 'new-vida-app-features', title: 'New Vida App Features', company: 'Vida', summary: 'Hospital appointments, Advance Premium payments, AI-powered services and multi-account family insurance.', role: 'UI/UX Manager', year: '[YEAR]', platform: 'iOS, Android', team: [], cover: ph('Cover 16:10'), body: [] },
  { slug: 'b2b-employee-benefits', title: 'B2B Employee Benefits', company: 'Vida', summary: 'A B2B insurance platform for employee benefits.', role: 'UI/UX Manager', year: '[YEAR]', platform: 'Web', team: [], cover: ph('Cover 16:10'), body: [] },
  { slug: 'tpa-hospital-integration', title: 'TPA & Hospital Integration', company: 'Vida', summary: 'Insurance systems connected to partner hospitals and TPAs across Indonesia.', role: 'UI/UX Manager', year: '[YEAR]', platform: 'Web', team: [], cover: ph('Cover 16:10'), body: [] },
];

export const sampleWorks: Work[] = [
  { slug: 'evently', title: 'Evently, Premium Event App', category: 'Apps', client: '[Client]', year: '2024', background: '[The project background in 2 to 3 sentences: what it is, the challenge, and how you solved it.]', cover: ph('Existing Contra image, used as is', 4 / 3), gallery: [] },
  { slug: 'brand-identity', title: '[Brand Identity Project]', category: 'Branding', year: '[YEAR]', cover: ph('Brand board 4:5', 4 / 5), gallery: [] },
  { slug: 'company-website', title: '[Company Website]', category: 'Website', year: '[YEAR]', cover: ph('Long page 3:4', 3 / 4), gallery: [] },
  { slug: 'admin-dashboard', title: '[Admin Dashboard]', category: 'Dashboard', year: '[YEAR]', cover: ph('Dashboard 16:10', 16 / 10), gallery: [] },
  { slug: 'ai-assistant', title: '[AI Assistant Product]', category: 'AI Product', year: '[YEAR]', cover: ph('Wide hero 21:9', 21 / 9), gallery: [] },
  { slug: 'mobile-app', title: '[Mobile App]', category: 'Apps', year: '[YEAR]', cover: ph('App screens 1:1', 1), gallery: [] },
  { slug: 'packaging', title: '[Packaging]', category: 'Branding', year: '[YEAR]', cover: ph('Packaging 4:5', 4 / 5), gallery: [] },
  { slug: 'landing-page', title: '[Landing Page]', category: 'Website', year: '[YEAR]', cover: ph('Web mockup 4:3', 4 / 3), gallery: [] },
];
