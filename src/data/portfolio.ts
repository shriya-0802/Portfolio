import cursorSystemDesign from '../assets/cursor-system-design.svg';
import raSystemDesign from '../assets/research-assistant-system-design.svg';
import vercelSystemDesign from '../assets/vercel-system-design.png';

const localPortraits = import.meta.glob<{ default: string }>('../assets/shriya-*.jpg', {
  eager: true,
});

function normalizeExternalImageUrl(rawUrl?: string): string | undefined {
  const url = rawUrl?.trim();
  if (!url) return undefined;

  // Convert standard Google Drive share URLs into direct embeddable image URLs
  const driveMatch =
    url.match(/drive\.google\.com\/file\/d\/([^/]+)/i) ??
    url.match(/drive\.google\.com\/open\?id=([^&]+)/i) ??
    url.match(/drive\.google\.com\/uc\?(?:.*&)?id=([^&]+)/i);

  if (driveMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${driveMatch[1]}=w1200`;
  }

  return url;
}

const getPortraitUrl = (externalUrl: string | undefined, file: string): string | undefined =>
  normalizeExternalImageUrl(externalUrl) || localPortraits[`../assets/${file}`]?.default;

export interface PortraitFrame {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  shortLabel: string;
  objectPosition: string;
}

export interface ProjectMedia {
  diagramSrc: string;
  diagramWidth: number;
  diagramHeight: number;
  diagramAlt: string;
  diagramCaption: string;
}

export interface ProjectItem {
  id: 'deploy-platform' | 'cursor-cli' | 'research-assistant';
  title: string;
  subtitle: string;
  category: string;
  stack: string[];
  headlineMetric: string;
  summary: string;
  bullets: string[];
  architectureNodes: string[];
  githubUrl: string;
  media?: ProjectMedia;
}

export interface ExperienceItem {
  id: 'bourntec' | 'csm' | 'iit-bbs';
  role: string;
  company: string;
  location: string;
  period: string;
  highlightMetric: string;
  bullets: string[];
  tags: string[];
}

export interface SkillCategoryGroup {
  id:
    | 'all'
    | 'Languages'
    | 'Frameworks'
    | 'Databases & Data'
    | 'Cloud & DevOps'
    | 'CS Fundamentals'
    | 'Practices';
  label: string;
  items: string[];
}

export const PROFILE = {
  name: 'Shriya Mohanty',
  roleLine: 'Software Programmer Analyst · Java Spring Boot · Python · AWS',
  availability: 'B.Tech CSE ’26 (VIT Chennai) · Open to Full-Time SWE & Analyst Roles',
  location: 'Bengaluru, India',
  email: 'shriya.mohanty082004@gmail.com',
  phone: '+91-6377575469',
  phoneHref: 'tel:+916377575469',
  resumeUrl: `${import.meta.env.BASE_URL}shriya-mohanty-resume.pdf`,
  linkedinUrl: 'https://www.linkedin.com/in/shriya-mohanty-513502278/',
  githubUrl: 'https://github.com/shriya-0802',
  leetcodeUrl: 'https://leetcode.com/u/user2213vM/',
  summary:
    'Software Development Engineer with a B.Tech in Computer Science and Engineering (VIT Chennai, CGPA 8.23/10) and strong CS fundamentals across Data Structures, Algorithms, OOP, DBMS, and System Design. Experienced with Java (Spring Boot), Python, SQL, and AWS (S3, ECS, Fargate, ECR) to build reliable software, automate manual workflows, and deliver measurable performance gains.',
  education: {
    degree: 'Bachelor of Technology in Computer Science and Engineering',
    institution: 'Vellore Institute of Technology, Chennai',
    period: '2022 – 2026',
    cgpa: '8.23 / 10',
  },
  certifications: [
    {
      title: 'Introduction to Generative AI',
      issuer: 'Google',
      year: '2024',
      credentialUrl:
        'https://www.skills.google/public_profiles/77162991-15aa-451c-84ed-771310a3d092/badges/9705767',
    },
    {
      title: 'Introduction to Large Language Models',
      issuer: 'Google',
      year: '2024',
      credentialUrl:
        'https://www.skills.google/public_profiles/77162991-15aa-451c-84ed-771310a3d092/badges/9705822',
    },
    {
      title: 'Vector Search and Embeddings',
      issuer: 'Google',
      year: '2024',
      credentialUrl:
        'https://www.skills.google/public_profiles/77162991-15aa-451c-84ed-771310a3d092/badges/9852694',
    },
  ],
} as const;

export const HERO_METRICS = [
  {
    target: 40,
    prefix: '',
    suffix: '%',
    display: '40%',
    label: 'Faster Deployment Pipeline',
    detail: 'Automated AWS ECS & Fargate workflow',
  },
  {
    target: 0.01,
    prefix: '<$',
    suffix: '',
    display: '<$0.01',
    label: 'Cost Per Cloud Deployment',
    detail: 'Containerized build & S3 release',
  },
  {
    target: 92,
    prefix: '',
    suffix: '%',
    display: '92%',
    label: 'Computer Vision Accuracy',
    detail: 'License plate recognition at IIT BBS',
  },
  {
    target: 15,
    prefix: '',
    suffix: '+ hrs',
    display: '15+ hrs',
    label: 'Saved Weekly via Python',
    detail: 'Automated enterprise reporting cycles',
  },
] as const;

const RAW_PORTRAITS: Array<Omit<PortraitFrame, 'src'> & { src?: string }> = [
  {
    id: 'campus',
    src: getPortraitUrl(import.meta.env.VITE_PORTRAIT_1, 'shriya-campus-portrait.jpg'),
    width: 767,
    height: 1024,
    alt: 'Shriya Mohanty portrait',
    caption: '',
    shortLabel: 'Portrait 1',
    objectPosition: '50% 18%',
  },
  {
    id: 'coastal',
    src: getPortraitUrl(import.meta.env.VITE_PORTRAIT_2, 'shriya-coastal-horizon.jpg'),
    width: 695,
    height: 1024,
    alt: 'Shriya Mohanty portrait',
    caption: '',
    shortLabel: 'Portrait 2',
    objectPosition: '50% 18%',
  },
  {
    id: 'odisha',
    src: getPortraitUrl(import.meta.env.VITE_PORTRAIT_3, 'shriya-odisha-waterfront.jpg'),
    width: 752,
    height: 684,
    alt: 'Shriya Mohanty portrait',
    caption: '',
    shortLabel: 'Portrait 3',
    objectPosition: '62% 14%',
  },
];

export const PORTRAITS: PortraitFrame[] = RAW_PORTRAITS.filter(
  (frame): frame is PortraitFrame => Boolean(frame.src)
);

export const ABOUT_DETAILS = {
  paragraphs: [
    'I am a final-year B.Tech Computer Science and Engineering student at Vellore Institute of Technology, Chennai (2022–2026, CGPA 8.23/10), based in Bengaluru. My core engineering focus is building reliable backend services, cloud-native deployment workflows, and automated data pipelines using Java (Spring Boot), Python, SQL, and AWS.',
    'Across internships at Bourntec Solutions, CSM Tech, and IIT Bhubaneswar, I worked directly with engineering and business teams to replace slow manual processes with measurable automation—cutting deployment and reporting cycles by 40–50%, saving 15+ hours of weekly analyst effort with Python, lowering LLM response latency by 25% using LangChain RAG, and reaching 92% accuracy on computer vision license plate models.',
    'I care deeply about strong computer science fundamentals—Data Structures, Algorithms, OOP, DBMS, and System Design—alongside clean code, reproducible CI/CD releases, and thorough technical documentation.',
  ],
  pillars: [
    {
      title: 'Backend & Cloud Systems',
      detail:
        'Java Spring Boot, Node.js, Docker microservices, Amazon ECS, AWS Fargate, ECR, S3, Redis, and RESTful APIs.',
    },
    {
      title: 'Automation & Applied AI',
      detail:
        'Python scripting, LangChain RAG pipelines, Google Gemini AI multimodal integration, and TensorFlow/Keras vision models.',
    },
    {
      title: 'Data & Analytics',
      detail:
        'Power BI (Import & DirectQuery tuning), SQL, MySQL, MongoDB, and real-time GIS + REST API reporting.',
    },
    {
      title: 'Engineering Practices',
      detail:
        'SDLC, CI/CD automation, Git/GitHub workflows, technical documentation, debugging, and mentoring junior interns.',
    },
  ],
} as const;

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'bourntec',
    role: 'Data Analyst Intern',
    company: 'Bourntec Solutions Inc.',
    location: 'Bhubaneswar, India',
    period: 'May 2025 – Jun 2025',
    highlightMetric: '40% faster reporting · 30% faster dashboard load',
    bullets: [
      'Developed real-time aviation analytics dashboards in Power BI, integrating REST API, Excel, and GIS data across 10+ routes.',
      'Automated manual dashboard refresh and reporting workflows, shortening report generation time by 40%.',
      'Optimized Import and DirectQuery data models, improving dashboard load performance by 30% for daily analyst use.',
      'Collaborated with 5+ business stakeholders, presenting findings that informed 2 route optimization decisions.',
    ],
    tags: ['Power BI', 'REST API', 'GIS Data', 'Import & DirectQuery', 'Workflow Automation'],
  },
  {
    id: 'csm',
    role: 'Data and AI Intern',
    company: 'CSM Tech',
    location: 'India',
    period: 'Jun 2024 – Jul 2024',
    highlightMetric: '15+ hrs/week saved · 25% lower LLM latency',
    bullets: [
      'Automated manual Python-based data processing workflows, saving 15+ hours of analyst effort weekly across reporting cycles.',
      'Built enterprise Power BI dashboards, compressing reporting turnaround time by 50% for cross-functional business teams.',
      'Developed LangChain-based Retrieval-Augmented Generation (RAG) pipelines, lowering LLM response latency by 25%.',
      'Documented 10+ engineering workflows while mentoring 3 junior interns, lifting overall team delivery velocity.',
    ],
    tags: ['Python', 'LangChain', 'RAG', 'Power BI', 'Technical Documentation'],
  },
  {
    id: 'iit-bbs',
    role: 'Research Intern',
    company: 'Indian Institute of Technology Bhubaneswar',
    location: 'Bhubaneswar, India',
    period: 'May 2024 – Jul 2024',
    highlightMetric: '92% recognition accuracy · 30% fewer false positives',
    bullets: [
      'Developed deep learning license plate recognition models, achieving 92% recognition accuracy across varied conditions.',
      'Integrated multi-sensor video analytics modules into the VISHLESHNAM platform, supporting 3+ research use cases.',
      'Analyzed and curbed false positive detections by 30% while processing 10,000+ video frames using graph-based evaluation techniques.',
      'Authored technical documentation for 2 research outputs, supporting future analytics platform development.',
    ],
    tags: ['TensorFlow', 'Keras', 'Deep Learning', 'Computer Vision', 'Graph Evaluation'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'deploy-platform',
    title: 'Vercel-like Deployment Platform',
    subtitle: 'Cloud-Native Frontend Build, Log Streaming & Subdomain Reverse Proxy',
    category: 'Cloud & Distributed Systems',
    stack: ['Java', 'Node.js', 'Docker', 'Amazon ECS', 'AWS Fargate', 'Amazon ECR', 'AWS S3', 'Redis', 'Socket.IO'],
    headlineMetric: '40% faster deployment · <$0.01 per deployment',
    summary:
      'Designed and built a cloud-native deployment platform automating frontend build and release steps from 50+ GitHub repositories—combining an API server (:9000), isolated AWS ECS/ECR Docker builders, Redis pub/sub log streaming to a Socket server, and an S3 reverse proxy (:8000) serving live preview subdomains.',
    bullets: [
      'Designed and built a cloud-native platform automating manual frontend build and release steps from 50+ GitHub repositories.',
      'Developed Docker-based microservices on Amazon ECS, AWS Fargate, Amazon ECR, and Amazon S3 for scalable delivery.',
      'Streamed real-time container build logs through Redis Pub/Sub and a WebSocket server directly to the Next.js deployment UI.',
      'Sped up deployment time by 40% while holding infrastructure cost below $0.01 per deployment, with documentation adopted by 3+ engineering teams.',
    ],
    architectureNodes: [
      'API Server (:9000)',
      'GitHub Repository',
      'AWS ECS / ECR Build Server',
      'Redis Pub/Sub',
      'Socket Server → UI Logs',
      'AWS S3 (dist/)',
      'S3 Reverse Proxy (:8000)',
    ],
    githubUrl: 'https://github.com/shriya-0802/vercel_clone',
    media: {
      diagramSrc: vercelSystemDesign,
      diagramWidth: 1024,
      diagramHeight: 598,
      diagramAlt:
        'System design diagram for the Vercel-like deployment platform showing API server on port 9000, GitHub source, AWS ECS and ECR Docker build containers, Redis pub/sub feeding a WebSocket log server, and static dist assets uploaded to AWS S3.',
      diagramCaption:
        'System design architecture: API server (:9000), Docker build containers on AWS ECS/ECR, Redis log bus → Socket server, and static bundle upload to S3.',
    },
  },
  {
    id: 'cursor-cli',
    title: 'Cursor IDE AI Frontend Project Generator',
    subtitle: 'Command-Line Natural Language Scaffolding Engine via Groq LLMs',
    category: 'Developer Tooling & CLI',
    stack: ['Node.js', 'React', 'Next.js', 'Vite', 'Groq LLM APIs'],
    headlineMetric: '~70% less boilerplate time · Adopted by 5+ hackathon teams',
    summary:
      'Launched an AI-powered Command-Line Interface (CLI) tool generating complete, runnable React, Next.js, and Vite frontend applications directly from natural language prompts using Groq LLM APIs.',
    bullets: [
      'Launched an AI-powered Command-Line Interface (CLI) tool generating frontend apps from natural language prompts via Groq LLM APIs (React, Next.js, Vite).',
      'Streams structured component trees, CSS stylesheets, and Vite configs directly into a runnable project workspace.',
      'Trimmed frontend boilerplate time by approximately 70%, driving adoption among 5+ student teams in 48-hour hackathons.',
    ],
    architectureNodes: [
      'Natural Language Prompt',
      'Node.js CLI Watcher',
      'Groq LLM API',
      'File Tree Synthesis',
      'Live Vite / React App',
    ],
    githubUrl: 'https://github.com/shriya-0802/Cursor_IDE',
    media: {
      diagramSrc: cursorSystemDesign,
      diagramWidth: 1024,
      diagramHeight: 598,
      diagramAlt:
        'System design architecture for Cursor IDE AI Frontend Project Generator showing Developer Prompt, Node.js CLI watcher, Groq LLM API, AST scaffold parser, generated-project directory tree, and Vite local dev server.',
      diagramCaption:
        'System design architecture: Natural language prompt watcher, Groq LLM inference, AST file-tree synthesis, and runnable generated project preview.',
    },
  },
  {
    id: 'research-assistant',
    title: 'Research Assistant',
    subtitle: 'Spring Boot REST Backend & Manifest V3 Chrome Extension',
    category: 'Full-Stack API & Browser Extension',
    stack: ['Java', 'Spring Boot', 'REST API', 'Chrome Extension (MV3)', 'Gemini AI'],
    headlineMetric: 'Text & image queries · Server-side API key security',
    summary:
      'Built a Java Spring Boot backend paired with a Manifest V3 Chrome Extension so users can ask research questions to Google Gemini AI directly from the browser.',
    bullets: [
      'Built a Spring Boot backend and a Chrome Extension (MV3) that lets users ask research questions to Google’s Gemini AI from the browser.',
      'Added support for text and image input, with the API key kept safely on the server.',
    ],
    architectureNodes: [
      'Chrome Extension (MV3)',
      'Text & Image Input',
      'Spring Boot REST API',
      'Server-Side Key Vault',
      'Gemini AI Response',
    ],
    githubUrl: 'https://github.com/shriya-0802/Research_Assistant_Backend',
    media: {
      diagramSrc: raSystemDesign,
      diagramWidth: 1024,
      diagramHeight: 598,
      diagramAlt:
        'System design architecture for Research Assistant showing Browser Client (Active Tab and Chrome Extension MV3) sending text and image queries to Java Spring Boot REST API with server-side GEMINI_API_KEY vault forwarding to Google Gemini AI.',
      diagramCaption:
        'System design architecture: Manifest V3 browser client isolated from API credentials, Spring Boot REST gateway (:8080), server key vault, and Gemini multimodal engine.',
    },
  },
];

export const SKILL_GROUPS: SkillCategoryGroup[] = [
  {
    id: 'Languages',
    label: 'Languages',
    items: ['Java', 'Python (Scripting & Automation)', 'C++', 'SQL', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'Frameworks',
    label: 'Frameworks',
    items: [
      'Spring Boot',
      'React.js',
      'Next.js',
      'React Native',
      'Node.js',
      'Express.js',
      'LangChain',
      'TensorFlow',
      'Keras',
      'Gemini AI',
    ],
  },
  {
    id: 'Databases & Data',
    label: 'Databases & Data',
    items: ['MySQL', 'MongoDB (NoSQL)', 'Redis (NoSQL)', 'Power BI'],
  },
  {
    id: 'Cloud & DevOps',
    label: 'Cloud & DevOps',
    items: ['AWS', 'AWS S3', 'Amazon ECS', 'AWS Fargate', 'Amazon ECR', 'Docker', 'CI/CD', 'Git', 'GitHub'],
  },
  {
    id: 'CS Fundamentals',
    label: 'CS Fundamentals',
    items: ['Data Structures', 'Algorithms', 'OOP', 'DBMS', 'System Design', 'RESTful APIs', 'Microservices'],
  },
  {
    id: 'Practices',
    label: 'Practices',
    items: [
      'SDLC',
      'Version Control',
      'Build & Deployment',
      'Automation',
      'Debugging & Troubleshooting',
      'Technical Documentation',
      'Agile/Scrum',
      'RAG',
      'NLP',
    ],
  },
];
