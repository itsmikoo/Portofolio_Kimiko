import type { HighlightItem, NavItem, RichTextSegment } from '@/types/portfolio';

export const SITE_CONFIG = {
  brandName: 'Kimiko Aurelia',
  footerText: 'Kimiko Aurelia - 2026',
  navigation: [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ] satisfies NavItem[],
} as const;

export const HERO_CONTENT = {
  roleTag: 'Business Data Analyst • Business Intelligence & System Analysis',
  headline: 'Turning raw business data and complex requirements into clear, scalable systems.',
  intro: [
    { text: 'I’m ' },
    { text: 'Kimiko Aurelia', bold: true },
    {
      text: ', a BINUS University Computer Science undergraduate (Database Technology) and Associate Member System Analyst at BINUS IT Division. I build Power BI & Tableau dashboards, design SQL databases, and translate business needs into structured, tested software workflows.',
    },
  ] satisfies RichTextSegment[],
  primaryCta: {
    label: 'View Work',
    href: '#work',
  },
  secondaryCta: {
    label: 'Contact',
    href: '#contact',
  },
  highlights: [
    {
      title: 'BINUS IT Division',
      subtitle: 'Associate Member System Analyst',
    },
    {
      title: '3.87 / 4.00 GPA',
      subtitle: 'Computer Science, Database Technology',
      tabularNums: true,
    },
    {
      title: 'Samsung Solve for Tomorrow',
      subtitle: 'National Semifinalist Team Leader',
    },
  ] satisfies HighlightItem[],
} as const;
