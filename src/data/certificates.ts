import type { Certificate } from '@/types/portfolio';

/**
 * Supports both image files (.png, .jpg, .webp) and .pdf certificates.
 * Adding 2+ files in `images` automatically enables slide navigation inside the card & lightbox.
 */
export const CERTIFICATES: Certificate[] = [
  {
    id: 'cert-hackerrank-sql',
    title: 'SQL (Basic)',
    issuer: 'HackerRank',
    issued: 'Nov 2026',
    credentialId: '3d1ccf8e0ba7',
    skills: ['SQL'],
    images: [
      {
        src: '/images/certificates/01-hackerrank-sql/SQL BASIC - Hackerrank.pdf',
        alt: 'HackerRank SQL Basic Certificate',
        caption: 'SQL (Basic) — HackerRank',
      },
    ],
  },
  {
    id: 'cert-pmi-pm-ready',
    title: 'PMI Project Management Ready',
    issuer: 'Project Management Institute',
    issued: 'Oct 2026 · Valid until Oct 2031',
    credentialId: 'w9WKV-H92N',
    skills: ['Project Management', 'Project Planning'],
    images: [
      {
        src: '/images/certificates/02-pmi-pm-ready/Project Management Ready.pdf',
        alt: 'PMI Project Management Ready Certificate',
        caption: 'PMI Project Management Ready Certificate',
      },
    ],
  },
  {
    id: 'cert-ibm-data',
    title: 'Getting Started with Data',
    issuer: 'IBM',
    issued: 'Oct 2026',
    skills: ['Big Data', 'Data Analysis'],
    images: [
      {
        src: '/images/certificates/03-ibm-data/IBMDesign20261023-8-4355mz.pdf',
        alt: 'IBM Getting Started with Data Certificate',
        caption: 'Getting Started with Data — IBM',
      },
    ],
  },
  {
    id: 'cert-samsung-innovation',
    title: 'Samsung Innovation Campus (Stages 1–3)',
    subtitle: 'Stage 1: Python • Stage 2: IoT • Stage 3: Artificial Intelligence',
    issuer: 'Dibimbing',
    issued: 'Oct 2025 – Jan 2026',
    skills: ['Python', 'IoT', 'Artificial Intelligence (AI)'],
    images: [
      {
        src: '/images/certificates/04-samsung-stage-3-ai/Samsung Stage 3.pdf',
        alt: 'Samsung Innovation Stage 3 — AI Certificate',
        caption: 'Stage 3 — Module 3: AI (Crafting Thoughts for Machines) · Jan 2026',
      },
      {
        src: '/images/certificates/05-samsung-stage-2-iot/Samsung Stage 2.pdf',
        alt: 'Samsung Innovation Stage 2 — IoT Certificate',
        caption: 'Stage 2 — Module 2: IoT (Device & Hardware Discovery) · Dec 2025',
      },
      {
        src: '/images/certificates/06-samsung-stage-1-python/Samsung Stage 1.pdf',
        alt: 'Samsung Innovation Stage 1 — Python Certificate',
        caption: 'Stage 1 — Module 1: Code Kickstart (Python Programming) · Oct 2025',
      },
    ],
  },
  {
    id: 'cert-generation-girl',
    title: 'Summer Club — Computer Science',
    issuer: 'Generation Girl',
    issued: 'Jul 2023',
    skills: ['Computer Science'],
    images: [
      {
        src: '/images/certificates/08-generation-girl-ai/E-Certificate Kimiko Aurelia - Computer Science - Summer Club 2023.pdf',
        alt: 'Generation Girl Summer Club 2023 Computer Science Certificate',
        caption: 'Generation Girl Summer Club 2023 — Computer Science',
      },
    ],
  },
];
