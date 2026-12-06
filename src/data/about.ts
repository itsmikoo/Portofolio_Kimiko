import type {
  ExperienceItem,
  RichTextSegment,
  SkillGroup,
  WorkPrinciple,
} from '@/types/portfolio';

export const BIO_SUMMARY: RichTextSegment[] = [
  { text: 'Computer Science undergraduate specializing in ' },
  { text: 'Database Technology at BINUS University', bold: true },
  { text: ' (GPA 3.87/4.00, Class of 2028) and ' },
  { text: 'Associate Member System Analyst at BINUS IT Division', bold: true },
  {
    text: '. I bridge business data analysis and system engineering to deliver clear insights and reliable software.',
  },
];

export const BIO_FOCUS_POINTS: RichTextSegment[][] = [
  [
    { text: 'Business Data & BI: ', bold: true },
    {
      text: 'Building Power BI & Tableau dashboards, statistical analyses, and Python predictive models.',
    },
  ],
  [
    { text: 'System & Database Analysis: ', bold: true },
    {
      text: 'Designing SQL schemas, UML/ERD blueprints, Figma UI specs, User Manuals, and QA/UAT workflows.',
    },
  ],
  [
    { text: 'Leadership & Execution: ', bold: true },
    {
      text: 'Leading Agile competition teams, mentoring BINUS freshmen, and solving business cases with AIESEC.',
    },
  ],
];

export const WORK_PRINCIPLES: WorkPrinciple[] = [
  {
    number: '1.',
    title: 'Start with the Business Question',
    description:
      'Define the operational bottleneck, decision owner, and target metric before building dashboards or queries.',
  },
  {
    number: '2.',
    title: 'Document to Remove Ambiguity',
    description:
      'Align stakeholders and engineers early through clear ERDs, UML Use Cases, and system flowcharts.',
  },
  {
    number: '3.',
    title: 'Validate Early, Test Relentlessly',
    description:
      'Back every release with real evidence—from specialist doctor surveys to structured QA & UAT test cases.',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Associate Member System Analyst — BINUS IT Division',
    period: 'Mar 2026 – Present',
    highlights: [
      'Maintained Microsoft SQL Server databases—managing tables, schema updates, and query optimization.',
      'Delivered internal web enhancements with a 10-person stakeholder team across Agile sprint cycles.',
      'Authored system flowcharts, User Manuals, and Figma UI improvements for 6+ internal web pages and supported UAT.',
    ],
  },
  {
    role: 'Freshmen Leader & Partner — BINUS University',
    period: 'Jul 2025 – Jun 2026',
    highlights: [
      'Co-facilitated campus onboarding for 50+ first-year students alongside 7 peer leaders.',
      'Directly mentored 7 freshmen to achieve 100% assignment completion.',
    ],
  },
  {
    role: 'AFL Delegate — AIESEC Summer Peak',
    period: 'Apr – Jul 2025',
    highlights: [
      'Partnered in a 6-person team to conduct root-cause analysis and present structured recommendations for timed business case studies.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Business Intelligence & Data Analytics',
    skills: [
      'Power BI (DAX, Power Query)',
      'Tableau',
      'Python (Pandas, Scikit-Learn)',
      'R',
      'Statistical Analysis',
      'Data Visualization',
      'Predictive Modeling',
    ],
  },
  {
    category: 'System Analysis & Databases',
    skills: [
      'SQL',
      'Microsoft SQL Server',
      'MySQL',
      'Supabase (PostgreSQL)',
      'Apache Hadoop',
      'Relational Database Modeling',
      'Query Optimization',
      'UML & System Flowcharts',
      'SDLC Documentation',
      'UAT & QA Testing',
    ],
  },
  {
    category: 'Development & IoT Integration',
    skills: ['Python', 'React', 'Java', 'C', 'MQTT / HiveMQ'],
  },
  {
    category: 'Product & Delivery',
    skills: [
      'Figma',
      'Agile / Scrum',
      'Stakeholder Alignment',
      'User Research',
    ],
  },
];
