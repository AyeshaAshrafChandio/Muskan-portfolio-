export interface SkillCategory {
  id: string;
  group: 'ai' | 'backend' | 'frontend';
  title: string;
  skills: string[];
}

export type ProjectCategory = 'ai' | 'fullstack' | 'web';

export interface ProjectItem {
  id: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  featured?: boolean;
  shortDescription: string;
  highlights: string[];
  verifiedStack?: string[];
  liveUrl?: string;
  image?: string;
  visualVariant:
    | 'ecotrack'
    | 'rescue'
    | 'agent'
    | 'robotics'
    | 'portfolio'
    | 'webflow'
    | 'marketplace'
    | 'tasks'
    | 'horror'
    | 'gamesage';
}

export const PERSONAL_INFO = {
  fullName: 'muskan Muhammad Ashraf Chandio',
  shortName: 'muskan Muhammad Ashraf Chandio',
  headline:
    'AI ENGINEER | AI AUTOMATION ENGINEER | FULL STACK DEVELOPER | PROMPT ENGINEER | AI AGENT DEVELOPER',
  roles: [
    'AI Engineer',
    'AI Automation Engineer',
    'Full Stack Developer',
    'Prompt Engineer',
    'AI Agent Developer',
  ],
  email: 'hybelabeljungkook@gmail.com',
  whatsappDisplay: '+92 341 2883779',
  whatsappUrl: 'https://wa.me/923412883779',
  location: 'Karachi, Pakistan',
  githubUrl: 'https://github.com/muskanBP',
  linkedinUrl: 'https://www.linkedin.com/in/lisabpdeveloper/',
  existingPortfolioUrl: 'https://professional-portfolio-t15d.vercel.app',
};

export const PROFESSIONAL_SUMMARY = [
  'Aspiring AI Engineer with hands-on experience in Artificial Intelligence, AI Automation, AI Agents, Full Stack Development, Prompt Engineering, and Generative AI.',
  'Skilled in building AI-powered applications, intelligent automation systems, Retrieval-Augmented Generation (RAG) solutions, AI chatbots, REST APIs, and modern web applications.',
  'Passionate about solving real-world problems through Artificial Intelligence while continuously learning emerging technologies, contributing to open-source communities, and participating in national and international hackathons.',
];

export const CAREER_OBJECTIVE =
  'To obtain a challenging position as an AI Engineer, AI Automation Engineer, AI Agent Developer, Prompt Engineer, Full Stack Developer, or Software Engineer, where I can apply my technical expertise, continue learning cutting-edge AI technologies, collaborate with innovative teams, and contribute to building intelligent digital products that create real-world impact.';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'ai-llms',
    group: 'ai',
    title: 'Artificial Intelligence & LLMs',
    skills: [
      'Artificial Intelligence (AI)',
      'Prompt Engineering',
      'Generative AI',
      'Large Language Models (LLMs)',
      'Google Gemini',
      'Anthropic Claude',
      'Meta Llama',
    ],
  },
  {
    id: 'ai-agents',
    group: 'ai',
    title: 'AI Frameworks & Agent Development',
    skills: [
      'OpenAI Agents SDK',
      'Model Context Protocol (MCP)',
      'Agent-to-Agent (A2A)',
      'AI Agents',
      'Multi-Agent Systems',
    ],
  },
  {
    id: 'ai-engineering',
    group: 'ai',
    title: 'AI Engineering',
    skills: [
      'Function Calling',
      'Tool Calling',
      'Context Engineering',
      'Prompt Chaining',
      'AI Workflow Automation',
      'AI Chatbots',
    ],
  },
  {
    id: 'rag-vectors',
    group: 'ai',
    title: 'RAG & Vector Databases',
    skills: ['Retrieval-Augmented Generation (RAG)'],
  },
  {
    id: 'languages',
    group: 'frontend',
    title: 'Programming Languages',
    skills: ['Python', 'TypeScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    group: 'backend',
    title: 'Backend Development',
    skills: [
      'FastAPI',
      'Pydantic',
      'AsyncIO',
      'REST APIs',
      'JSON',
      'WebSockets',
      'JWT Authentication',
      'OAuth',
    ],
  },
  {
    id: 'frontend',
    group: 'frontend',
    title: 'Frontend Development',
    skills: ['React', 'Next.js', 'Tailwind CSS'],
  },
  {
    id: 'databases',
    group: 'backend',
    title: 'Databases',
    skills: ['PostgreSQL', 'Firebase'],
  },
  {
    id: 'cloud-devops',
    group: 'backend',
    title: 'Cloud & DevOps',
    skills: ['Docker', 'Google Cloud Platform (GCP)'],
  },
  {
    id: 'tools',
    group: 'frontend',
    title: 'Developer Tools',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ecotrack',
    title: 'EcoTrack',
    category: 'fullstack',
    categoryLabel: 'Featured Showcase · Sustainability Web Application',
    featured: true,
    shortDescription:
      'Interactive environmental tracking web application focused on accessible sustainability monitoring and clean user experience.',
    highlights: [
      'Deployed live interactive web experience accessible via AI Studio.',
      'Designed around clear environmental awareness and responsive interface structure.',
    ],
    liveUrl: 'https://ecotrack-9513.ai.studio',
    image: '/src/assets/images/project_ecotrack_showcase_1796298283871.jpg',
    visualVariant: 'ecotrack',
  },
  {
    id: 'rescue-student-project',
    title: 'Rescue Student Project',
    category: 'fullstack',
    categoryLabel: 'Featured Showcase · Student Support Application',
    featured: true,
    shortDescription:
      'Student-focused support and coordination web application built for clear navigation and timely assistance.',
    highlights: [
      'Deployed live interactive web application accessible via AI Studio.',
      'Structured for straightforward usability and rapid access to student support workflows.',
    ],
    liveUrl: 'https://rescue-student-project.ai.studio',
    image: '/src/assets/images/project_rescue_student_showcase_1796298290372.jpg',
    visualVariant: 'rescue',
  },
  {
    id: 'ai-personal-agent-system',
    title: 'AI Personal Agent System',
    category: 'ai',
    categoryLabel: 'AI Agents & Automation',
    shortDescription:
      'Developed an AI-powered personal assistant using Claude AI and OpenAI Agents SDK with multi-platform workflow automation.',
    highlights: [
      'Built AI workflow automation, AI chatbot, email automation, social media automation, and multi-platform communication.',
      'Implemented AI Agent integration using Prompt Engineering and intelligent workflows.',
    ],
    verifiedStack: ['Claude AI', 'OpenAI Agents SDK', 'Prompt Engineering', 'AI Workflows'],
    image: '/src/assets/images/project_agent_system_1796298285379.jpg',
    visualVariant: 'agent',
  },
  {
    id: 'physical-ai-humanoid-robotics',
    title: 'Physical AI & Humanoid Robotics',
    category: 'ai',
    categoryLabel: 'Educational AI & Robotics',
    shortDescription:
      'Developed an educational project exploring Physical AI, Embodied Intelligence, and Humanoid Robotics.',
    highlights: [
      'Explores foundational concepts in Physical AI and Embodied Intelligence.',
      'Presents structured learning resources on Humanoid Robotics.',
    ],
    liveUrl: 'https://2025q4.vercel.app',
    image: '/src/assets/images/project_physical_ai_robotics_1796298285453.jpg',
    visualVariant: 'robotics',
  },
  {
    id: 'portfolio-demo-design',
    title: 'Portfolio Demo Design Website',
    category: 'web',
    categoryLabel: 'Responsive Web Design',
    shortDescription:
      'Developed a responsive portfolio website highlighting projects, technical expertise, and professional achievements.',
    highlights: [
      'Structured to present technical capabilities, project demos, and professional profile cleanly across devices.',
    ],
    liveUrl: 'https://professional-portfolio-t15d.vercel.app',
    visualVariant: 'portfolio',
  },
  {
    id: 'webflow-project',
    title: 'Webflow Project',
    category: 'web',
    categoryLabel: 'Marketplace Website · Webflow',
    shortDescription:
      'Designed and deployed a responsive marketplace website using Webflow with modern UI/UX principles.',
    highlights: [
      'Built and published in Webflow with responsive layout structure and clean marketplace presentation.',
    ],
    verifiedStack: ['Webflow', 'UI/UX Design'],
    liveUrl: 'https://snikei.webflow.io',
    visualVariant: 'webflow',
  },
  {
    id: 'marketplace-project',
    title: 'Marketplace Project',
    category: 'fullstack',
    categoryLabel: 'E-Commerce & Marketplace Architecture',
    shortDescription:
      'Developed a responsive marketplace application with modern UI and scalable architecture.',
    highlights: [
      'Engineered with responsive storefront layouts and scalable application architecture.',
    ],
    liveUrl:
      'https://marketplace-technical-foun-git-9115bf-ayeshas-projects-d225c2ac.vercel.app',
    visualVariant: 'marketplace',
  },
  {
    id: 'manage-your-tasks-efficiently',
    title: 'Manage Your Tasks Efficiently',
    category: 'fullstack',
    categoryLabel: 'Productivity Application',
    shortDescription:
      'Built a task management application for organizing daily activities and improving productivity.',
    highlights: [
      'Focused on streamlined daily activity organization and practical productivity workflows.',
    ],
    liveUrl: 'https://frontend-nine-inky-32.vercel.app',
    visualVariant: 'tasks',
  },
  {
    id: 'horror-game',
    title: 'Horror Game',
    category: 'web',
    categoryLabel: 'Interactive Web Game',
    shortDescription:
      'Interactive browser-based horror game experience built for direct web play.',
    highlights: [
      'Deployed online as a playable interactive web application.',
    ],
    liveUrl: 'https://horror-game-bice.vercel.app',
    visualVariant: 'horror',
  },
  {
    id: 'game-sage',
    title: 'Game Sage',
    category: 'web',
    categoryLabel: 'Interactive Gaming Web App',
    shortDescription:
      'Interactive gaming web application deployed on the web with responsive layout and intuitive navigation.',
    highlights: [
      'Deployed online as an interactive web experience.',
    ],
    liveUrl: 'https://game-sage-xi-40.vercel.app',
    visualVariant: 'gamesage',
  },
];

export const EDUCATION = {
  institution: 'Government Degree Girls College, Karachi',
  qualification: 'Intermediate',
};

export const CERTIFICATIONS = [
  {
    title: 'Governor Initiative for Artificial Intelligence, Web 3.0 & Metaverse (GIAIC)',
    issuer: 'GIAIC',
  },
  {
    title: 'Information Technology Certificate',
    issuer: 'Open University',
  },
  {
    title: 'Artificial Intelligence Certificate',
    issuer: 'Open University',
  },
];

export const HACKATHONS_AND_COMMUNITIES = [
  'Participated in multiple National and International AI Hackathons.',
  'Built AI-powered applications and intelligent automation solutions.',
  'Google Developer Community Member.',
  'Active learner in Artificial Intelligence, Full Stack Development, and Emerging Technologies.',
];
