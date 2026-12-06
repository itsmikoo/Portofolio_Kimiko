import type { Project, ProjectFilter } from '@/types/portfolio';

export const PROJECT_FILTERS: { value: ProjectFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'data', label: 'Data & BI' },
  { value: 'system', label: 'System Analysis & Product' },
];

/**
 * To add or edit a project:
 * 1. Drop screenshots into the project's subfolder under `public/images/projects/`.
 * 2. List them in `images` (2+ images automatically enable the left/right carousel).
 * 3. Add external URLs in `links` (leave `[]` if none).
 */
export const PROJECTS: Project[] = [
  {
    id: 'project-1',
    category: 'data',
    roleLabel: 'Business Intelligence • Power BI Analyst',
    period: 'February – June 2026',
    title: 'Enterprise HR Attrition & Workforce Analytics',
    images: [
      {
        src: '/images/projects/01-hr-attrition/dashboard_1.png',
        alt: 'Enterprise HR Attrition Power BI Dashboard — Executive Overview',
        caption: 'Page 1 — Executive Attrition & Payroll Overview',
      },
      {
        src: '/images/projects/01-hr-attrition/dashboard_2.png',
        alt: 'Enterprise HR Attrition Power BI Dashboard — Workforce Demographics',
        caption: 'Page 2 — Workforce Demographics & Tenure',
      },
      {
        src: '/images/projects/01-hr-attrition/dashboard_3.png',
        alt: 'Enterprise HR Attrition Power BI Dashboard — Department & Role Breakdown',
        caption: 'Page 3 — Departmental & Job Role Breakdown',
      },
      {
        src: '/images/projects/01-hr-attrition/dashboard_4.png',
        alt: 'Enterprise HR Attrition Power BI Dashboard — Burnout & Satisfaction Matrix',
        caption: 'Page 4 — Satisfaction & Burnout Risk Diagnosis',
      },
    ],
    summary:
      '4-page executive Power BI dashboard diagnosing workforce attrition drivers, payroll allocation, and burnout risks across HR, R&D, and Sales.',
    highlights: [
      [
        { text: 'Modeled ' },
        { text: '1,471 employee records', bold: true },
        { text: ' with Power Query & DAX across 3 core departments.' },
      ],
      [
        { text: 'Diagnosed ' },
        { text: '16.11% overall attrition (237 departures)', bold: true },
        { text: ' and isolated spikes in Lab Technicians (23.94%) & HR (23.08%).' },
      ],
      [
        { text: 'Built a ' },
        { text: 'burnout & satisfaction matrix', bold: true },
        { text: ' linking promotion stagnation and low satisfaction scores to turnover.' },
      ],
    ],
    tools: ['Power BI', 'DAX', 'Power Query', 'Data Modeling'],
    links: [],
    caseStudy: {
      problem:
        'Raw HR spreadsheets obscured which departments and job roles drove turnover, making it difficult to separate compensation, career stagnation, and workplace satisfaction risks.',
      actions: [
        'Cleaned and modeled 1,471 employee records across Human Resources, R&D, and Sales into a 4-page interactive Power BI report using Power Query and DAX.',
        'Analyzed departmental turnover against payroll allocations, demographics (avg. age 36.92), tenure (avg. 4.48 years in role), and performance ratings (3.0 avg.).',
        'Designed a burnout diagnosis matrix correlating Job Satisfaction (2.73), Work-Life Balance (2.76), and Environment Satisfaction (2.72) against role-level attrition.',
      ],
      results: [
        'Quantified a 16.11% organizational turnover rate (237 departures) and flagged critical spikes in Laboratory Technicians (23.94%) and HR staff (23.08%).',
        'Surfaced promotion stagnation and low-satisfaction clusters to guide targeted retention initiatives.',
      ],
    },
  },
  {
    id: 'project-2',
    category: 'data',
    roleLabel: 'Data Analytics & Visualization • Tableau Analyst',
    period: 'February – June 2026',
    title: 'NYC Traffic Accident Time-Series & Behavioral Analysis',
    images: [
      {
        src: '/images/projects/02-nyc-traffic/Dashboard Analysis.png',
        alt: 'NYC Traffic Accident Time-Series & Behavioral Analysis Tableau Dashboard',
        caption: 'Interactive Tableau Dashboard — Borough, Time-Series & Cause Analysis',
      },
    ],
    summary:
      'Interactive spatial and temporal Tableau dashboard identifying peak collision windows, geographic hotspots, and behavioral crash drivers across NYC boroughs.',
    highlights: [
      [
        { text: 'Cleaned and structured ' },
        { text: '74,881 NYC accident records', bold: true },
        { text: ' covering 27,448 injuries and 144 fatalities.' },
      ],
      [
        { text: 'Built ' },
        { text: 'multi-parameter Tableau filters', bold: true },
        { text: ' by borough, hour window, and vehicle type for root-cause drill-downs.' },
      ],
      [
        { text: 'Isolated a ' },
        { text: '2:00–4:00 PM peak surge', bold: true },
        { text: ' in Brooklyn & Queens driven by Unsafe Driving (~25k) & Inattention (~20k).' },
      ],
    ],
    tools: ['Tableau', 'Data Cleaning', 'Time-Series Analysis', 'Spatial Mapping'],
    links: [
      {
        label: 'Tableau Dashboard',
        href: 'https://public.tableau.com/views/Tableau_17704788707630/DashboardAnalysis?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link',
      },
    ],
    caseStudy: {
      problem:
        'Large, noisy urban collision logs hid recurring temporal, geographic, and behavioral patterns needed for proactive traffic enforcement.',
      actions: [
        'Cleaned and standardized 74,881 NYC traffic incident records tracking 27,448 injuries and 144 fatalities.',
        'Developed an interactive Tableau dashboard with borough, time-window, and vehicle-type filters for granular hotspot exploration.',
        'Segmented crash frequency by hour of day and contributing behavioral factors to quantify primary risk drivers.',
      ],
      results: [
        'Pinpointed a daily collision surge between 2:00 PM and 4:00 PM concentrated in Brooklyn and Queens.',
        'Confirmed Unsafe Driving Behavior (~25,000 incidents) and Driver Inattention (~20,000 incidents) as the leading triggers of rush-hour casualties.',
      ],
    },
  },
  {
    id: 'project-3',
    category: 'data',
    roleLabel: 'Data Analytics & Predictive Modeling • Python Analyst',
    period: 'February – June 2026',
    title: 'Customer Campaign Response Prediction & Statistical Analysis',
    images: [
      {
        src: '/images/projects/03-campaign-prediction/Data Analytics.png',
        alt: 'Customer Campaign Response Prediction & Statistical Analysis visual report',
        caption: 'Statistical Inference & Predictive Modeling Summary',
      },
    ],
    summary:
      'End-to-end Python statistical inference and machine learning pipeline predicting marketing campaign responders under a 15% class imbalance.',
    highlights: [
      [
        { text: 'Wrangled ' },
        { text: '2,240 customer records', bold: true },
        { text: ' to 0 missing values using median imputation and IQR outlier capping.' },
      ],
      [
        { text: 'Validated conversion drivers via ' },
        { text: "Welch's ANOVA, Chi-Squared & Mann-Whitney U", bold: true },
        { text: ' tests.' },
      ],
      [
        { text: 'Achieved ' },
        { text: '0.86 ROC-AUC', bold: true },
        { text: ' using leakage-free SMOTE pipelines with Stratified 10-fold cross-validation.' },
      ],
    ],
    tools: [
      'Python (Pandas, Scikit-Learn, imbalanced-learn)',
      'Statistical Testing',
      'Logistic Regression',
      'Random Forest',
    ],
    links: [],
    caseStudy: {
      problem:
        'Broad marketing campaigns wasted acquisition budget on low-intent segments where only 15% of customers responded to offers.',
      actions: [
        'Retained 100% of 2,240 customer rows by median-imputing 24 missing income entries, capping extreme outliers (Year_Birth 1893, Income $666,666) via IQR .clip(), and consolidating category labels (Marital_Status 8→5; Education 5→3).',
        "Conducted hypothesis testing using Welch's ANOVA, Chi-squared with Cramér's V, Mann-Whitney U, Welch's t-test, and partial correlation.",
        'Trained Logistic Regression and Random Forest classifiers with SMOTE inside imblearn.Pipeline (preventing data leakage) and evaluated via Stratified 10-fold CV, ROC-AUC, Precision-Recall, and VIF.',
      ],
      results: [
        'Achieved 0.86 ROC-AUC and validated an Income → Total_Spent → Response behavioral conversion chain.',
        'Delivered actionable Wines & Meat bundling and lead-scoring recommendations to reduce CAC and grow CLV while documenting false-positive budget tradeoffs.',
      ],
      tools: [
        'Python (Pandas, Scikit-Learn, imbalanced-learn)',
        "Statistical Testing (Welch's ANOVA, Chi-Squared, Mann-Whitney U)",
        'Logistic Regression',
        'Random Forest',
      ],
    },
  },
  {
    id: 'project-4',
    category: 'system',
    roleLabel: 'System Analysis, Frontend Engineering & QA Lead',
    period: 'February – June 2026',
    title: 'PoestaKas — MSME Financial Management & KUR Loan Readiness Platform',
    images: [
      {
        src: '/images/projects/04-poestakas/1.png',
        alt: 'PoestaKas platform screenshot 1',
        caption: 'PoestaKas Interface — View 1',
      },
      {
        src: '/images/projects/04-poestakas/2.png',
        alt: 'PoestaKas platform screenshot 2',
        caption: 'PoestaKas Interface — View 2',
      },
      {
        src: '/images/projects/04-poestakas/3.png',
        alt: 'PoestaKas platform screenshot 3',
        caption: 'PoestaKas Interface — View 3',
      },
      {
        src: '/images/projects/04-poestakas/4.png',
        alt: 'PoestaKas platform screenshot 4',
        caption: 'PoestaKas Interface — View 4',
      },
    ],
    summary:
      'Responsive web application helping Indonesian MSMEs track business finances, assess KUR loan eligibility, and prepare structured funding proposals.',
    highlights: [
      [
        { text: 'Authored ' },
        { text: 'UML Use Case diagrams & ERD documentation', bold: true },
        { text: ' to align frontend and backend specs.' },
      ],
      [
        { text: 'Built ' },
        { text: '3 responsive React modules', bold: true },
        { text: ' (Business Overview, Financial Overview, Profile Quiz) integrated with FastAPI & Supabase.' },
      ],
      [
        { text: 'Led ' },
        { text: 'manual QA testing & test case documentation', bold: true },
        { text: ', driving cross-team debugging to verified release.' },
      ],
    ],
    tools: [
      'React',
      'FastAPI',
      'Supabase',
      'UML / ERD',
      'Manual QA & Test Case Documentation',
    ],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Briant-s/Poestakas',
      },
      {
        label: 'Documentation',
        href: 'https://app.notion.com/p/SE-Group-3-305cf547802d80319fd5c7e72abb3b15',
      },
    ],
    caseStudy: {
      problem:
        'MSME owners lacked organized bookkeeping and clear KUR eligibility guidance, while siloed engineering workstreams risked mismatched frontend and backend behavior.',
      actions: [
        'Modeled user workflows and system requirements via UML Use Case diagrams and contributed to the relational Entity-Relationship Diagram (ERD).',
        'Developed responsive React pages for Business Overview, Financial Overview, and the KUR Profile Quiz connected to FastAPI and Supabase.',
        'Led Quality Assurance by authoring structured test cases (pre-conditions, expected vs. actual results, re-test sign-off) and coordinating cross-team debugging.',
      ],
      results: [
        'Shipped a verified MSME financial tracking and KUR loan readiness platform with validated form logic and completion states.',
        'Eliminated frontend-backend misalignment prior to delivery through structured QA documentation and joint debugging.',
      ],
    },
  },
  {
    id: 'project-5',
    category: 'system',
    roleLabel: 'System Analysis, Database Engineering & Product Design',
    period: 'April – May 2026 (Hackathon Gunadarma Code Week)',
    title: 'Chato — AI-Powered WhatsApp Automation for MSMEs',
    images: [
      {
        src: '/images/projects/05-chato/1.png',
        alt: 'Chato AI WhatsApp Automation interface 1',
        caption: 'Chato Prototype — View 1',
      },
      {
        src: '/images/projects/05-chato/2.png',
        alt: 'Chato AI WhatsApp Automation interface 2',
        caption: 'Chato Prototype — View 2',
      },
    ],
    summary:
      'AI-integrated WhatsApp order management and automated bookkeeping system concept eliminating manual chat-to-ledger errors for small businesses.',
    highlights: [
      [
        { text: 'Authored full ' },
        { text: 'SDLC & UML specifications', bold: true },
        { text: ' (auth flows, middleware architecture, Activity & Use Case diagrams).' },
      ],
      [
        { text: 'Designed ' },
        { text: 'high-fidelity Figma UI prototypes', bold: true },
        { text: ' for order tracking and automated revenue analytics.' },
      ],
      [
        { text: 'Planned ' },
        { text: 'Supabase (PostgreSQL) schema & Agile backlog', bold: true },
        { text: ' for on-time hackathon delivery.' },
      ],
    ],
    tools: [
      'Figma',
      'UML & System Flowcharts',
      'Supabase (PostgreSQL)',
      'Agile Backlog Management',
    ],
    links: [],
    caseStudy: {
      problem:
        'Local MSMEs manually transcribe WhatsApp orders into spreadsheets or notebooks, leading to missed orders, delayed replies, and bookkeeping errors.',
      actions: [
        'Conducted user and business workflow analysis to map order-intake and bookkeeping bottlenecks for MSME sellers.',
        'Produced structured SDLC artifacts—authentication flows, middleware architecture, Activity diagrams, and UML Use Case diagrams—to align engineering under tight hackathon timelines.',
        'Designed high-fidelity Figma UI mockups focused on real-time order tracking and revenue analytics alongside a PostgreSQL-ready workflow.',
      ],
      results: [
        'Delivered a cohesive system blueprint, database-ready workflow, and interactive Figma prototype on schedule under strict hackathon constraints.',
        'Reduced technical ambiguity across the team through upfront documentation and clear Agile backlog prioritization.',
      ],
    },
  },
  {
    id: 'project-6',
    category: 'system',
    roleLabel: 'Team Leader, Project Manager & IoT Data Integration',
    period: 'July – September 2026 (Samsung Solve for Tomorrow)',
    title: 'NeuroGrip — AI/IoT Smart Glove for Hand Grip Assistance',
    images: [
      {
        src: '/images/projects/06-neurogrip/neurogrip.png',
        alt: 'NeuroGrip AI/IoT Smart Glove prototype and monitoring interface',
        caption: 'NeuroGrip Prototype & Web Telemetry Overview',
      },
    ],
    summary:
      'AI- and IoT-enabled assistive smart glove and web monitoring platform that advanced to the national semifinal stage of Samsung Solve for Tomorrow.',
    highlights: [
      [
        { text: 'Led cross-functional delivery as ' },
        { text: 'Team Leader & PM', bold: true },
        { text: ' using structured Agile sprints to reach the national semifinals.' },
      ],
      [
        { text: 'Validated clinical specs through ' },
        { text: '20+ medical journals & 10 specialist doctor surveys', bold: true },
        { text: '.' },
      ],
      [
        { text: 'Engineered ' },
        { text: 'low-latency ESP32-to-web MQTT/HiveMQ telemetry', bold: true },
        { text: ' and directed the semifinal video pitch.' },
      ],
    ],
    tools: [
      'ESP32',
      'MQTT (HiveMQ)',
      'Agile Sprints',
      'Clinical Research & Survey Design',
    ],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Antariksa3/neurogrip-web/tree/feat/HiveMQ',
      },
      {
        label: 'Demo Video',
        href: 'https://drive.google.com/file/d/1TEMyuaOlPmuLwuibUJfuYyBHXUMWfoS1/view',
      },
    ],
    caseStudy: {
      problem:
        'Designing an assistive hardware-software medical device without clinical validation risks unsafe features, while integrating ESP32 sensors, firmware, and web telemetry demanded tight coordination.',
      actions: [
        'Structured team execution into Agile sprints with clear role ownership across hardware, firmware, and web tracks.',
        'Reviewed 20+ medical journals and surveyed 10 specialist doctors to validate clinical requirements and safety specifications.',
        'Engineered a low-latency real-time data pipeline streaming ESP32 sensor telemetry to the web dashboard via MQTT (HiveMQ), and scripted the semifinal pitch storyboard.',
      ],
      results: [
        'Advanced to the national Semifinal stage of Samsung Solve for Tomorrow 2026.',
        'Delivered clinically validated device specifications, working real-time ESP32-to-web MQTT streaming, and a mentor-refined pitch narrative.',
      ],
    },
  },
];
