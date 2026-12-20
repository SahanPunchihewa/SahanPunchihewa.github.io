import {
  SiTypescript, SiJavascript, SiCsharp, SiPhp,
  SiReact, SiNodedotjs, SiNextdotjs, SiNestjs, SiLaravel, SiDotnet, SiAngular, SiTailwindcss, SiBootstrap,
  SiWordpress, SiElementor,
  SiPostgresql, SiMysql, SiMongodb, SiFirebase, SiSqlite, SiMicrosoftsqlserver,
  SiAmazonaws, SiMicrosoftazure, SiDigitalocean, SiRender, SiHeroku, SiHostinger,
  SiDocker, SiJenkins, SiGit, SiGithub, SiGitlab, SiPostman, SiJupyter,
  SiPowerapps, SiPowerautomate, SiMicrosoftsharepoint, SiGithubcopilot, SiAnthropic,
} from 'react-icons/si';
import { TbApi } from 'react-icons/tb';
import { FaJava } from 'react-icons/fa';

export const profile = {
  name: 'Sahan Punchihewa',
  firstName: 'Sahan',
  title: 'Full-Stack Software Engineer',
  currentRole: 'Software Engineer at DxDy Digital',
  location: 'Sri Lanka',
  // Shown under the name in the hero, written in first person.
  intro:
    "I'm a full-stack software engineer from Sri Lanka. For the past 3.5 years I've been building web applications for companies in healthcare, travel, apparel, education and restaurant management, usually taking a feature all the way from the database to deployment.",
  email: 'sahannilupul18@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/sahan-punchihewa/',
    github: 'https://github.com/SahanPunchihewa',
  },
  resume: {
    href: '/Sahan Punchihewa - CV.pdf',
    downloadName: 'Sahan Punchihewa - CV.pdf',
  },
};

export const stats = [
  { value: '3.5 years', label: 'in the industry' },
  { value: '10+', label: 'projects shipped' },
  { value: '5', label: 'industries' },
];

export const focusAreas = [
  {
    title: 'Web applications',
    body: "Most of my day-to-day is Next.js and React, and I've also built full web apps with ASP.NET and Laravel. Right now I'm building a restaurant management system, and before that I worked on healthcare, travel and apparel products.",
    tags: ['Next.js', 'React', 'ASP.NET', 'Laravel'],
  },
  {
    title: 'APIs and backend services',
    body: "I build REST APIs and services with NestJS, ASP.NET Core and Laravel, mostly on PostgreSQL and MS SQL. Right now I'm working on a NestJS microservices system.",
    tags: ['NestJS', 'ASP.NET', 'PostgreSQL'],
  },
  {
    title: 'Automation',
    body: 'During my internship I automated business processes with Power Apps and Power Automate. I also set up deployments with Docker, Jenkins and AWS.',
    tags: ['Power Platform', 'Docker', 'AWS'],
  },
];

// Grouped by company so promotions read as one continuous story.
export const experience = [
  {
    company: 'DxDy Digital (Pvt) LTD',
    period: 'Dec 2024 – Present',
    roles: [
      {
        title: 'Software Engineer',
        period: 'Dec 2026 – Present',
        current: true,
        bullets: [
          'Developing a restaurant management system on a NestJS microservices backend with a Next.js frontend and PostgreSQL.',
          'Building backend APIs and responsive frontend features for a healthcare domain project (NestJS, Next.js, PostgreSQL).',
        ],
      },
      {
        title: 'Associate Software Engineer',
        period: 'Dec 2024 – Dec 2026',
        bullets: [
          'Developed a healthcare domain project (NestJS, Next.js, PostgreSQL), building backend APIs and responsive frontend features.',
          'Built a Shoes Manufacturing Company Management System (Laravel) with business process automation.',
          'Developed a travel planning system (Next.js, NestJS, PostgreSQL) with end-to-end design and backend integration.',
          'Developed a school system website (WordPress, Elementor) with custom responsive layouts.',
          'Developed an Apparel Industry Management System (ASP.NET, MSSQL) with automated operational workflows.',
          'Built a travel management system (ASP.NET, MSSQL) with full booking workflow and approval processes.',
        ],
      },
    ],
    stack: ['NestJS', 'Next.js', 'PostgreSQL', 'ASP.NET', 'MSSQL', 'Laravel', 'WordPress'],
  },
  {
    company: 'DP Infotech (Pvt) Ltd',
    period: 'Mar 2024 – Sep 2024',
    roles: [
      {
        title: 'Intern RPA Developer',
        period: 'Mar 2024 – Sep 2024',
        bullets: [
          'Built an Asset Management application using Power Apps, SharePoint and Power Automate.',
          'Developed and deployed a chatbot integrated with Microsoft Teams using Copilot Studio and Power Automate.',
          'Implemented an MSL ticketing system integrating Power Automate with a Python backend.',
          'Researched and prototyped a digital signature solution using Power Apps and SharePoint.',
          'Explored JIRA Server API integration for workflow automation.',
        ],
      },
    ],
    stack: ['Power Apps', 'Power Automate', 'SharePoint', 'Copilot Studio', 'Python'],
  },
  {
    company: 'Nino Digital House (Pvt) Ltd',
    period: 'Jan 2023 – Nov 2023',
    roles: [
      {
        title: 'Associate Software Engineer',
        period: 'Jul 2023 – Nov 2023',
        bullets: [
          'Led backend and frontend development of an Online Student Management System using Laravel and Angular.',
          'Deployed projects via DirectAdmin with domain configuration and performance optimization.',
        ],
      },
      {
        title: 'Trainee Software Engineer',
        period: 'Jan 2023 – Jul 2023',
        bullets: [
          'Designed and developed an OMDB Movie Portal using Angular and a REST API, with real-time search and a responsive UI.',
          'Created an e-commerce website using WordPress with integrated payment gateways and product catalog management.',
          'Contributed to building a School Management System using Laravel and Angular.',
        ],
      },
    ],
    stack: ['Laravel', 'Angular', 'WordPress', 'REST API'],
  },
];

// `color` is the brand color; `dark` optionally overrides it in dark mode for brands too dark to read there.
// null means a black/white brand mark that simply follows the text color.
export const skills = [
  {
    group: 'Languages',
    items: [
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#E8C700' },
      { name: 'C#', icon: SiCsharp, color: '#239120' },
      { name: 'PHP', icon: SiPhp, color: '#777BB4' },
      { name: 'Java', icon: FaJava, color: '#E76F00' },
    ],
  },
  {
    group: 'Frontend',
    items: [
      { name: 'React', icon: SiReact, color: '#149ECA' },
      { name: 'Next.js', icon: SiNextdotjs, color: null },
      { name: 'Angular', icon: SiAngular, color: '#DD0031' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
    ],
  },
  {
    group: 'Backend',
    items: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'NestJS', icon: SiNestjs, color: '#E0234E' },
      { name: 'ASP.NET', icon: SiDotnet, color: '#512BD4', dark: '#8B6CFF' },
      { name: 'Laravel', icon: SiLaravel, color: '#FF2D20' },
      { name: 'REST API', icon: TbApi, color: '#009688' },
    ],
  },
  {
    group: 'Databases',
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'MS SQL', icon: SiMicrosoftsqlserver, color: '#CC2927' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'Firebase', icon: SiFirebase, color: '#FFA000' },
      { name: 'SQLite', icon: SiSqlite, color: '#0F80CC' },
    ],
  },
  {
    group: 'Cloud & DevOps',
    items: [
      { name: 'AWS', icon: SiAmazonaws, color: '#FF9900' },
      { name: 'Azure', icon: SiMicrosoftazure, color: '#0078D4' },
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Jenkins', icon: SiJenkins, color: '#D24939' },
      { name: 'DigitalOcean', icon: SiDigitalocean, color: '#0080FF' },
      { name: 'Render', icon: SiRender, color: null },
      { name: 'Heroku', icon: SiHeroku, color: '#6762A6' },
      { name: 'Hostinger', icon: SiHostinger, color: '#673DE6' },
    ],
  },
  {
    group: 'Power Platform',
    items: [
      { name: 'Power Apps', icon: SiPowerapps, color: '#742774', dark: '#C364C5' },
      { name: 'Power Automate', icon: SiPowerautomate, color: '#0066FF' },
      { name: 'SharePoint', icon: SiMicrosoftsharepoint, color: '#0078D4' },
      { name: 'Copilot Studio', icon: SiGithubcopilot, color: '#0F6CBD', dark: '#4BA3F5' },
    ],
  },
  {
    group: 'AI Tools',
    items: [
      { name: 'GitHub Copilot', icon: SiGithubcopilot, color: '#8534F3', dark: '#B07CFF' },
      { name: 'Claude AI', icon: SiAnthropic, color: '#D97757' },
    ],
  },
  {
    group: 'Tools & CMS',
    items: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: null },
      { name: 'GitLab', icon: SiGitlab, color: '#FC6D26' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
      { name: 'Jupyter', icon: SiJupyter, color: '#F37626' },
      { name: 'WordPress', icon: SiWordpress, color: '#21759B' },
      { name: 'Elementor', icon: SiElementor, color: '#92003B', dark: '#E2498A' },
    ],
  },
];

export const education = [
  {
    degree: 'BSc (Hons) in Information Technology, Software Engineering',
    school: 'Sri Lanka Institute of Information Technology (SLIIT)',
    period: '2020 – 2024',
  },
  {
    degree: 'Diploma in PC Hardware Engineering & Network Administration',
    school: 'Esoft Metro Campus, Nugegoda',
    period: '2018',
  },
  {
    degree: 'GCE Advanced Level, Commerce Stream',
    school: 'Isipathana College, Colombo 05',
    period: '2017',
  },
];
