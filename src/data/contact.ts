import type { EmailContact, ProfileLink, RichTextSegment } from '@/types/portfolio';

export const CONTACT_CONTENT = {
  headline: 'Let’s turn complex data and requirements into working solutions.',
  description: [
    { text: 'Open to ' },
    { text: 'Business Data Analyst', bold: true },
    { text: ', ' },
    { text: 'Business Intelligence', bold: true },
    { text: ', and ' },
    { text: 'System Analyst', bold: true },
    { text: ' internships, freelance analytics work, and technical collaborations.' },
  ] satisfies RichTextSegment[],
  location: 'Jakarta, Indonesia',
  emails: [
    {
      label: 'Email',
      address: 'skolastikakimiko@gmail.com',
    },
    {
      label: 'University Email',
      address: 'kimiko.aurelia@binus.ac.id',
    },
  ] satisfies EmailContact[],
  profileLinks: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/kimikoaurelia/',
      icon: 'open_in_new',
      external: true,
    },
    {
      label: 'GitHub',
      href: 'https://github.com/itsmikoo',
      icon: 'open_in_new',
      external: true,
    },
    {
      label: 'CV & Transcript',
      href: 'https://drive.google.com/drive/folders/1S7jjLtxNPIfvBFcK3EuX71wluyL9FOl1?hl=id',
      icon: 'open_in_new',
      external: true,
    },
  ] satisfies ProfileLink[],
} as const;
