import {
  BuilderData,
  ResumeSectionId,
  RoleTemplateMeta,
} from '../types/builder';

export const DEFAULT_SECTION_ORDER: ResumeSectionId[] = [
  'summary',
  'skills',
  'experience',
  'projects',
  'education',
  'certifications',
];

export const SECTION_LABELS: Record<ResumeSectionId, string> = {
  summary: 'Summary',
  skills: 'Skills',
  experience: 'Experience',
  projects: 'Projects',
  education: 'Education',
  certifications: 'Certifications',
};

export const ROLE_TEMPLATES: RoleTemplateMeta[] = [
  {
    id: 'software-engineer',
    label: 'Software Engineer',
    audience: 'Web, backend & full-stack developers',
    description:
      'Balanced experience-first resume with technical skills upfront and project highlights.',
    data: {
      basics: {
        fullName: 'Aarav Menon',
        targetTitle: 'Full-Stack Software Engineer',
        email: 'aarav.menon@example.com',
        phone: '+91 98401 22310',
        location: 'Bengaluru, India',
        linkedin: 'linkedin.com/in/aarav-menon',
        github: 'github.com/aarav-menon',
        website: 'aaravmenon.dev',
        summary:
          'Full-Stack Software Engineer with 3+ years of experience delivering scalable React, TypeScript, and Node.js applications. Proven track record reducing page load latency, mentoring junior engineers, and shipping accessible customer-facing products end to end.',
      },
      skills: [
        'TypeScript',
        'React',
        'Next.js',
        'Node.js',
        'Express',
        'PostgreSQL',
        'REST APIs',
        'Tailwind CSS',
        'Git',
        'Docker',
        'Jest',
        'CI/CD',
        'WCAG Accessibility',
      ],
      experience: [
        {
          id: 'se-exp-1',
          role: 'Software Engineer',
          company: 'Kestrel Financial Systems',
          location: 'Bengaluru, India',
          startDate: 'Jan 2024',
          endDate: 'Present',
          bullets: [
            'Architected a modular React and TypeScript reporting portal serving 18,000+ monthly active users, cutting weekly export time by 45%.',
            'Engineered idempotent Node.js billing APIs with PostgreSQL indexing, reducing p95 endpoint latency from 620ms to 140ms.',
            'Built 34 reusable UI components adhering to WCAG 2.1 AA contrast standards, lowering front-end QA bugs by 52%.',
          ],
        },
        {
          id: 'se-exp-2',
          role: 'Junior Web Developer',
          company: 'Fieldwork Digital Studio',
          location: 'Bengaluru, India',
          startDate: 'Jun 2022',
          endDate: 'Dec 2023',
          bullets: [
            'Delivered 12 responsive client web applications using React, Tailwind CSS, and REST APIs ahead of milestone deadlines.',
            'Automated deployment previews using GitHub Actions, saving the team 6 hours of manual staging work every week.',
          ],
        },
      ],
      projects: [
        {
          id: 'se-proj-1',
          title: 'PulseBoard Uptime Monitor',
          role: 'Creator',
          year: '2026',
          tools: 'TypeScript, Node.js, PostgreSQL, React',
          url: 'https://github.com/example/pulseboard',
          summary:
            'Lightweight service availability tracker with scheduled HTTP checks, latency histories, and instant email alerts.',
          bullets: [
            'Processed 120,000+ daily health checks with 99.95% scheduler reliability on a single low-cost cloud instance.',
          ],
        },
        {
          id: 'se-proj-2',
          title: 'LedgerCSV Finance Tracker',
          role: 'Frontend Developer',
          year: '2025',
          tools: 'React, TypeScript, Tailwind CSS',
          url: 'https://github.com/example/ledgercsv',
          summary:
            'Privacy-first personal expense organizer that parses bank CSV exports directly inside the browser.',
          bullets: [
            'Handled 8,000+ transaction rows smoothly with sub-100ms filtering and zero server data uploads.',
          ],
        },
      ],
      education: [
        {
          id: 'se-edu-1',
          degree: 'B.E. in Computer Science and Engineering',
          institution: 'Anna University',
          location: 'Chennai, India',
          year: '2018 – 2022',
          details: 'First Class with Distinction · GPA: 8.9 / 10',
        },
      ],
      certifications: [
        {
          id: 'se-cert-1',
          name: 'AWS Certified Cloud Practitioner',
          issuer: 'Amazon Web Services',
          year: '2024',
        },
      ],
      jobDescription: '',
      portfolioAccent: 'cobalt',
      portfolioLayout: 'editorial',
      resumeFont: 'sans',
      resumeDensity: 'standard',
      sectionOrder: DEFAULT_SECTION_ORDER,
    },
  },
  {
    id: 'fresh-graduate',
    label: 'Fresh Graduate',
    audience: 'Students, campus placements & interns',
    description:
      'Education and projects placed above experience so recruiters see your strengths first.',
    data: {
      basics: {
        fullName: 'Ananya Krishnan',
        targetTitle: 'Entry-Level Software Developer',
        email: 'ananya.krishnan@example.com',
        phone: '+91 90001 44512',
        location: 'Chennai, India',
        linkedin: 'linkedin.com/in/ananya-krishnan',
        github: 'github.com/ananya-k',
        website: '',
        summary:
          'Recent Computer Science graduate with strong foundations in data structures, Python, React, and SQL. Completed two production-minded capstone projects and a 4-month web engineering internship focused on clean code, responsive design, and automated testing.',
      },
      skills: [
        'Python',
        'Java',
        'JavaScript',
        'React',
        'SQL',
        'HTML5',
        'CSS3',
        'Git',
        'Data Structures',
        'REST APIs',
        'Problem Solving',
        'Unit Testing',
      ],
      experience: [
        {
          id: 'fg-exp-1',
          role: 'Web Engineering Intern',
          company: 'NovaLabs Software',
          location: 'Chennai, India',
          startDate: 'May 2025',
          endDate: 'Aug 2025',
          bullets: [
            'Built 6 responsive onboarding screens in React that decreased mobile drop-off during sign-up by 18%.',
            'Wrote 40+ unit tests covering form validation edge cases and collaborated in daily agile stand-ups.',
          ],
        },
      ],
      projects: [
        {
          id: 'fg-proj-1',
          title: 'Campus Placement Tracker',
          role: 'Team Lead & Backend Developer',
          year: '2026',
          tools: 'React, Node.js, MySQL',
          url: 'https://github.com/example/placement-tracker',
          summary:
            'Centralized portal used by students to track eligibility criteria, interview rounds, and preparation resources.',
          bullets: [
            'Adopted by 320+ final-year students during mock placement drives, cutting coordinator spreadsheet updates by 70%.',
          ],
        },
        {
          id: 'fg-proj-2',
          title: 'Smart Library Queue App',
          role: 'Solo Developer',
          year: '2025',
          tools: 'Python, Flask, SQLite',
          url: 'https://github.com/example/library-queue',
          summary:
            'Book reservation utility that sends instant pickup availability alerts and tracks return due dates.',
          bullets: [
            'Reduced average peak-hour desk lookup time by 40% in a pilot with 60 student testers.',
          ],
        },
      ],
      education: [
        {
          id: 'fg-edu-1',
          degree: 'B.Tech in Computer Science and Engineering',
          institution: 'SRM Institute of Science and Technology',
          location: 'Chennai, India',
          year: '2022 – 2026',
          details: 'CGPA: 9.1 / 10 · Coursework: DBMS, OS, Computer Networks, Algorithms',
        },
      ],
      certifications: [
        {
          id: 'fg-cert-1',
          name: 'Google Data Analytics Foundations',
          issuer: 'Coursera',
          year: '2025',
        },
      ],
      jobDescription: '',
      portfolioAccent: 'cobalt',
      portfolioLayout: 'grid',
      resumeFont: 'sans',
      resumeDensity: 'compact',
      sectionOrder: [
        'summary',
        'education',
        'skills',
        'projects',
        'experience',
        'certifications',
      ],
    },
  },
  {
    id: 'data-analyst',
    label: 'Data Analyst',
    audience: 'BI, SQL, analytics & data roles',
    description:
      'Highlights analytical tooling, dashboards, and quantified business impact.',
    data: {
      basics: {
        fullName: 'Rohan Deshmukh',
        targetTitle: 'Data Analyst',
        email: 'rohan.deshmukh@example.com',
        phone: '+91 98220 77814',
        location: 'Pune, India',
        linkedin: 'linkedin.com/in/rohan-deshmukh',
        github: 'github.com/rohan-analytics',
        website: '',
        summary:
          'Data Analyst with 3 years of experience transforming raw operational datasets into clear SQL pipelines, executive dashboards, and actionable pricing insights. Proficient in SQL, Python, Power BI, and statistical experimentation across e-commerce and SaaS teams.',
      },
      skills: [
        'SQL (PostgreSQL)',
        'Python (Pandas, NumPy)',
        'Power BI',
        'Tableau',
        'Excel (Pivot Tables, Macros)',
        'A/B Testing',
        'ETL Pipelines',
        'Data Cleaning',
        'Google Analytics 4',
        'Forecasting',
        'Stakeholder Reporting',
      ],
      experience: [
        {
          id: 'da-exp-1',
          role: 'Data Analyst',
          company: 'CartBridge Commerce',
          location: 'Pune, India',
          startDate: 'Mar 2024',
          endDate: 'Present',
          bullets: [
            'Automated daily revenue and cohort retention dashboards in Power BI, saving operations leaders 12 hours per week.',
            'Analyzed checkout funnel drop-offs across 250,000+ sessions to recommend UX tweaks that raised conversion by 6.4%.',
            'Refactored legacy PostgreSQL reporting queries to cut dashboard refresh times from 18 minutes to 2 minutes.',
          ],
        },
        {
          id: 'da-exp-2',
          role: 'Junior Business Analyst',
          company: 'NorthStar Logistics',
          location: 'Pune, India',
          startDate: 'Jul 2022',
          endDate: 'Feb 2024',
          bullets: [
            'Built weekly carrier SLA scorecards tracking 14,000+ shipments, helping reduce late deliveries by 11%.',
          ],
        },
      ],
      projects: [
        {
          id: 'da-proj-1',
          title: 'Customer Churn Prediction Study',
          role: 'Data Analyst',
          year: '2025',
          tools: 'Python, Scikit-learn, SQL, Power BI',
          url: 'https://github.com/example/churn-study',
          summary:
            'Identified top behavioral indicators driving subscription cancellations across a 10,000-account public dataset.',
          bullets: [
            'Delivered an executive summary highlighting retention segments that captured 74% of at-risk accounts.',
          ],
        },
      ],
      education: [
        {
          id: 'da-edu-1',
          degree: 'B.Sc. in Statistics and Data Science',
          institution: 'Savitribai Phule Pune University',
          location: 'Pune, India',
          year: '2019 – 2022',
          details: 'Graduated with Honors · 8.7 / 10 GPA',
        },
      ],
      certifications: [
        {
          id: 'da-cert-1',
          name: 'Microsoft Power BI Data Analyst Associate (PL-300)',
          issuer: 'Microsoft',
          year: '2024',
        },
      ],
      jobDescription: '',
      portfolioAccent: 'forest',
      portfolioLayout: 'minimal',
      resumeFont: 'sans',
      resumeDensity: 'standard',
      sectionOrder: [
        'summary',
        'skills',
        'experience',
        'projects',
        'education',
        'certifications',
      ],
    },
  },
  {
    id: 'product-designer',
    label: 'Product Designer',
    audience: 'UI/UX, visual & interaction designers',
    description:
      'Pairs a crisp ATS-readable resume with an editorial portfolio built for case studies.',
    data: {
      basics: {
        fullName: 'Meera Nair',
        targetTitle: 'Product Designer (UI/UX)',
        email: 'meera.nair@example.com',
        phone: '+91 98450 51209',
        location: 'Kochi, India',
        linkedin: 'linkedin.com/in/meera-nair-ux',
        github: '',
        website: 'meeranair.design',
        summary:
          'Product Designer with 4 years of experience shaping end-to-end web and mobile products for B2B SaaS and consumer teams. Combines user research, accessible design systems, and crisp visual hierarchy to simplify complex workflows.',
      },
      skills: [
        'Figma',
        'Design Systems',
        'Wireframing',
        'Interactive Prototyping',
        'Usability Testing',
        'User Research',
        'Information Architecture',
        'WCAG Accessibility',
        'Responsive Web Design',
        'HTML & CSS Basics',
        'Micro-interactions',
      ],
      experience: [
        {
          id: 'pd-exp-1',
          role: 'Senior Product Designer',
          company: 'Meridian Workspace',
          location: 'Remote',
          startDate: 'Apr 2024',
          endDate: 'Present',
          bullets: [
            'Redesigned the core project onboarding flow following 22 usability sessions, boosting 7-day activation by 31%.',
            'Maintained a shared Figma token and component library adopted by 4 product squads, cutting design handoff time by 40%.',
          ],
        },
        {
          id: 'pd-exp-2',
          role: 'UI/UX Designer',
          company: 'Studio Loom',
          location: 'Kochi, India',
          startDate: 'Jun 2022',
          endDate: 'Mar 2024',
          bullets: [
            'Designed 8 responsive marketing websites and web app dashboards from initial discovery sketches through dev QA.',
          ],
        },
      ],
      projects: [
        {
          id: 'pd-proj-1',
          title: 'CalmPay Invoice Redesign',
          role: 'Lead Product Designer',
          year: '2026',
          tools: 'Figma, Maze, Prototyping',
          url: 'https://example.com/calmpay-case-study',
          summary:
            'Simplified freelancer invoicing from a 6-screen wizard into a clean single-page live preview.',
          bullets: [
            'Reduced average invoice creation time from 4 minutes 10 seconds to under 90 seconds in moderated testing.',
          ],
        },
        {
          id: 'pd-proj-2',
          title: 'TrailNote Reading Companion',
          role: 'Product Designer',
          year: '2025',
          tools: 'Figma, User Interviews, Typography',
          url: 'https://example.com/trailnote',
          summary:
            'Mobile reading and highlight manager crafted for distraction-free study sessions.',
          bullets: [
            'Validated navigation hierarchy across 15 student interviews, achieving a 94% task completion rate.',
          ],
        },
      ],
      education: [
        {
          id: 'pd-edu-1',
          degree: 'B.Des. in Interaction Design',
          institution: 'National Institute of Design',
          location: 'Bengaluru, India',
          year: '2018 – 2022',
          details: 'Thesis focused on accessible financial literacy interfaces',
        },
      ],
      certifications: [
        {
          id: 'pd-cert-1',
          name: 'NN/g UX Certification',
          issuer: 'Nielsen Norman Group',
          year: '2024',
        },
      ],
      jobDescription: '',
      portfolioAccent: 'cinnabar',
      portfolioLayout: 'editorial',
      resumeFont: 'serif',
      resumeDensity: 'standard',
      sectionOrder: [
        'summary',
        'experience',
        'projects',
        'skills',
        'education',
        'certifications',
      ],
    },
  },
  {
    id: 'business-ops',
    label: 'Business & Operations',
    audience: 'Marketing, product ops, HR & management',
    description:
      'Classic serif layout emphasizing leadership, process gains, and revenue outcomes.',
    data: {
      basics: {
        fullName: 'Vikram Rao',
        targetTitle: 'Operations & Program Manager',
        email: 'vikram.rao@example.com',
        phone: '+91 98111 63420',
        location: 'Hyderabad, India',
        linkedin: 'linkedin.com/in/vikram-rao-ops',
        github: '',
        website: '',
        summary:
          'Operations and Program Manager with 5 years of experience streamlining cross-functional launches, vendor negotiations, and customer onboarding across fast-growing service companies. Recognized for bringing repeatable playbooks and clear KPI tracking to ambiguous environments.',
      },
      skills: [
        'Program Management',
        'Process Optimization',
        'Vendor Management',
        'Budget Planning',
        'CRM Administration',
        'KPI Reporting',
        'Stakeholder Communication',
        'Agile & Scrum',
        'Excel & Google Sheets',
        'Change Management',
      ],
      experience: [
        {
          id: 'bo-exp-1',
          role: 'Operations Manager',
          company: 'HarborHealth Services',
          location: 'Hyderabad, India',
          startDate: 'Feb 2023',
          endDate: 'Present',
          bullets: [
            'Led cross-functional clinic onboarding across 14 regional sites, cutting average launch cycles from 9 weeks to 5 weeks.',
            'Renegotiated annual vendor contracts to save $180,000 in recurring procurement spend while maintaining SLA compliance.',
          ],
        },
        {
          id: 'bo-exp-2',
          role: 'Program Coordinator',
          company: 'Bridgeway Consulting',
          location: 'Hyderabad, India',
          startDate: 'Jul 2021',
          endDate: 'Jan 2023',
          bullets: [
            'Coordinated quarterly client deliverables across 6 consultants and improved on-time milestone completion from 78% to 96%.',
          ],
        },
      ],
      projects: [
        {
          id: 'bo-proj-1',
          title: 'Onboarding Playbook Standardization',
          role: 'Initiative Lead',
          year: '2025',
          tools: 'Notion, Google Sheets, SOP Documentation',
          url: '',
          summary:
            'Replaced ad-hoc email checklists with a single milestone tracker shared across sales, finance, and support.',
          bullets: [
            'Eliminated 35% of handoff escalations during the first two quarters post-rollout.',
          ],
        },
      ],
      education: [
        {
          id: 'bo-edu-1',
          degree: 'MBA in Operations Management',
          institution: 'Indian School of Business',
          location: 'Hyderabad, India',
          year: '2019 – 2021',
          details: 'Dean’s Merit List',
        },
      ],
      certifications: [
        {
          id: 'bo-cert-1',
          name: 'Lean Six Sigma Green Belt',
          issuer: 'IASSC',
          year: '2023',
        },
      ],
      jobDescription: '',
      portfolioAccent: 'graphite',
      portfolioLayout: 'minimal',
      resumeFont: 'serif',
      resumeDensity: 'standard',
      sectionOrder: [
        'summary',
        'experience',
        'skills',
        'projects',
        'education',
        'certifications',
      ],
    },
  },
];

export const SAMPLE_BUILDER_DATA: BuilderData = ROLE_TEMPLATES[0].data;
