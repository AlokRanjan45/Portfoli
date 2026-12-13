/**
 * Centralized, editable portfolio data sourced strictly from Alok Ranjan's resume
 * and verified user profile details.
 *
 * NOTE on skill levels:
 * - `level` is intentionally set to `null` by default so no proficiency percentages
 *   are invented. You can optionally enter a number (0-100) or keep `null` to display
 *   clean category tags without fabricated percentages.
 */

export const PROFILE = {
  name: 'Alok Ranjan',
  initials: 'AR',
  greeting: "Hi, I'm Alok Ranjan",
  headline: 'Building Intelligent Solutions Through Code.',
  roles: ['Software Developer', 'Full-Stack Developer', 'AI/ML Enthusiast'],
  tagline:
    'B.Tech CSE (AI & ML) student crafting resilient full-stack applications, RESTful architectures, and applied machine learning systems.',
  email: 'kunaltiwari2745@gmail.com',
  phone: '8092451350',
  location: 'Kolkata, West Bengal',
  githubUrl: 'https://github.com/AlokRanjan45',
  linkedinUrl: 'https://www.linkedin.com/in/alok-ranjan-56078328b',
  resumeUrl: '/Alok_Ranjan_Resume.pdf',
  resumeDownloadName: 'Alok_Ranjan_Resume.pdf',
  photoAlt: 'Portrait of Alok Ranjan',
  availability: 'Seeking Software Engineer, Web Developer & Data Analyst Opportunities',
};

export const ABOUT = {
  intro:
    'I am a B.Tech Computer Science and Engineering (AI & ML) undergraduate at Techno Main Salt Lake, Kolkata, with a strong foundation in Data Structures & Algorithms and hands-on experience turning ideas into production-ready applications.',
  details:
    'My work bridges full-stack engineering and applied artificial intelligence — from designing JWT-authenticated Node.js, Express.js, and FastAPI backends with MongoDB Atlas and MySQL, to building ML risk-prediction pipelines, RAG workflows, and Gemini-powered assistants. I enjoy solving real-world engineering problems with clean code, automation testing, and thoughtful user interfaces.',
  highlights: [
    {
      label: 'Degree Focus',
      value: 'B.Tech CSE (AI & ML)',
      sub: 'Techno Main Salt Lake',
    },
    {
      label: 'Core Engineering',
      value: 'Full-Stack & APIs',
      sub: 'React, Node.js, FastAPI, MongoDB',
    },
    {
      label: 'Applied AI & Data',
      value: 'ML, GenAI & RAG',
      sub: 'Scikit-learn, Pandas, Gemini API',
    },
    {
      label: 'Current GPA',
      value: '7.74 CGPA',
      sub: '09/2023 – Present',
    },
  ],
  coursework: [
    'Database Management',
    'Operating System',
    'Object-Oriented Programming',
    'Artificial Intelligence & Machine Learning',
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core DSA, OOP & analytical scripting',
    accent: 'cyan',
    skills: [
      { name: 'Java', tag: 'DSA & OOP', level: null },
      { name: 'Python', tag: 'AI/ML & FastAPI', level: null },
      { name: 'JavaScript', tag: 'ES6+ Full-Stack', level: null },
      { name: 'SQL', tag: 'Relational Queries', level: null },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    subtitle: 'Responsive, interactive web interfaces',
    accent: 'indigo',
    skills: [
      { name: 'React.js', tag: 'Component UI', level: null },
      { name: 'JavaScript', tag: 'DOM & Async', level: null },
      { name: 'HTML5', tag: 'Semantic Markup', level: null },
      { name: 'CSS3', tag: 'Modern Layouts', level: null },
      { name: 'Tailwind CSS', tag: 'Utility Design', level: null },
      { name: 'EJS', tag: 'Server Templates', level: null },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    subtitle: 'Scalable APIs, auth & business logic',
    accent: 'violet',
    skills: [
      { name: 'Node.js', tag: 'Runtime', level: null },
      { name: 'Express.js', tag: 'Web Framework', level: null },
      { name: 'FastAPI', tag: 'Python APIs', level: null },
      { name: 'REST APIs', tag: 'API Design', level: null },
      { name: 'JWT Auth', tag: 'Route Security', level: null },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    subtitle: 'Structured & cloud document storage',
    accent: 'emerald',
    skills: [
      { name: 'MySQL', tag: 'Relational DB', level: null },
      { name: 'MongoDB', tag: 'NoSQL', level: null },
      { name: 'MongoDB Atlas', tag: 'Cloud Clusters', level: null },
    ],
  },
  {
    id: 'aiml',
    title: 'AI & Machine Learning',
    subtitle: 'Predictive models, GenAI & analytics',
    accent: 'cyan',
    skills: [
      { name: 'Pandas', tag: 'Dataframes', level: null },
      { name: 'NumPy', tag: 'Numerical Computing', level: null },
      { name: 'Scikit-learn', tag: 'ML Pipelines', level: null },
      { name: 'Matplotlib', tag: 'Visualization', level: null },
      { name: 'Seaborn', tag: 'Statistical Plots', level: null },
      { name: 'GenAI & LLMs', tag: 'Applied AI', level: null },
      { name: 'RAG', tag: 'Retrieval Grounding', level: null },
      { name: 'Agentic AI', tag: 'Autonomous Workflows', level: null },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Technologies',
    subtitle: 'Analytics, testing & ecosystem integrations',
    accent: 'indigo',
    skills: [
      { name: 'Git & GitHub', tag: 'Version Control', level: null },
      { name: 'Power BI', tag: 'BI Dashboards', level: null },
      { name: 'PySpark', tag: 'Big Data Processing', level: null },
      { name: 'Gemini API', tag: 'Multimodal AI', level: null },
      { name: 'Automation Testing', tag: 'Quality Assurance', level: null },
      { name: 'API Integration', tag: 'Third-Party Sync', level: null },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'routepulse',
    title: 'RoutePulse (PulseRoot)',
    subtitle: 'Smart Road Monitoring & Intelligence System',
    previewType: 'routepulse',
    badge: 'AI + Full-Stack • Hackathon Build',
    description:
      'An AI-powered smart road monitoring and logistics tracking platform engineered to monitor road damage, blockages, vehicle movement, weather, and traffic across Northeast India.',
    highlights: [
      'ML-based road risk prediction combining real-time weather and road-condition telemetry into LOW / MEDIUM / HIGH risk classifications.',
      'Automated alerts for high-risk or blocked corridors paired with route recommendation and vehicle dispatch workflows.',
      'Interactive dashboard and live map integrating vehicle coordinates, weather data, and FastAPI backend endpoints.',
      'JWT-based authentication and authorization securing user logins and protected application routes.',
    ],
    techStack: ['Python', 'FastAPI', 'MongoDB', 'REST API', 'JWT', 'HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/AM-Coder51/NPN_Hackathon',
    liveDemoUrl: 'https://smart-road-c57k.onrender.com/',
  },
  {
    id: 'taskflow',
    title: 'TaskFlow',
    subtitle: 'Full-Stack Task Management Application',
    previewType: 'taskflow',
    badge: 'MERN Stack • Secure CRUD',
    description:
      'A full-stack task management platform engineered with role-aware route authorization, secure JWT authentication, REST API integration, and cloud persistence on MongoDB Atlas.',
    highlights: [
      'End-to-end authentication & authorization pipeline using JSON Web Tokens (JWT) and protected REST routes.',
      'Structured CRUD task workflows enabling status tracking, filtering, and real-time client state updates in React.js.',
      'Modular Node.js and Express.js backend connected to MongoDB Atlas for scalable cloud document storage.',
    ],
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'MongoDB Atlas', 'JWT', 'REST API'],
    githubUrl: 'https://github.com/AlokRanjan45/Taskflow-FullStack',
    liveDemoUrl: null,
  },
  {
    id: 'vrksha',
    title: 'Vrksha',
    subtitle: 'AI-Powered Agriculture Assistant',
    previewType: 'vrksha',
    badge: 'Generative AI • Multilingual',
    description:
      'An accessible AI agriculture assistant built to support farmers with real-time crop, soil, and advisory guidance via multilingual text chat and voice interaction powered by Google Gemini.',
    highlights: [
      'Integrates Google Gemini API to generate practical, context-aware agricultural recommendations.',
      'Supports multilingual chat and voice-assisted input/output to reduce language and literacy barriers for farmers.',
      'Clean, responsive Tailwind CSS interface designed for fast mobile usability in low-friction scenarios.',
    ],
    techStack: ['HTML', 'Tailwind CSS', 'JavaScript', 'Gemini API', 'Voice UI'],
    githubUrl: 'https://github.com/AlokRanjan45/Vrksha',
    liveDemoUrl: null,
  },
];

export const EXPERIENCE_ITEMS = [
  {
    id: 'hackathon',
    category: 'Hackathon & Real-World Build',
    title: 'RoutePulse / PulseRoot — Smart Road Intelligence',
    period: 'Hackathon Project (NPN_Hackathon)',
    description:
      'Co-engineered an AI-driven road condition and logistics monitoring platform for Northeast India using Python, FastAPI, MongoDB, weather data, and ML risk classification with interactive map dispatch.',
    tags: ['Hackathon', 'FastAPI', 'ML Risk Prediction', 'REST APIs'],
  },
  {
    id: 'dsa',
    category: 'Coding Practice & Problem Solving',
    title: 'Data Structures, Algorithms & Analytical Thinking',
    period: 'Ongoing • Java & Python',
    description:
      'Consistent problem-solving practice in Data Structures & Algorithms using Java and Python, focusing on algorithmic efficiency, OOP design, and structured debugging across academic and development challenges.',
    tags: ['DSA', 'Java', 'Python', 'Analytical Thinking'],
  },
  {
    id: 'fullstack-qa',
    category: 'Engineering Craft',
    title: 'Full-Stack Architecture, Auth & Automation Testing',
    period: 'Project & Practical Experience',
    description:
      'Hands-on experience handling real-world customer data flows, JWT authentication and protected routes, REST API integration across MERN and FastAPI stacks, and automation testing workflows.',
    tags: ['JWT Auth', 'API Integration', 'Automation Testing', 'Data Flow'],
  },
  {
    id: 'ai-learning',
    category: 'AI / ML & Data Exploration',
    title: 'Generative AI, RAG, Agentic AI & Data Analytics',
    period: 'B.Tech Specialization & Self-Driven Labs',
    description:
      'Building practical intuition across data preprocessing, statistical analysis, Power BI, PySpark, Scikit-learn, Retrieval-Augmented Generation (RAG), LLMs, and multimodal Gemini integrations.',
    tags: ['GenAI & RAG', 'Agentic AI', 'Scikit-learn', 'Power BI & PySpark'],
  },
];

export const EDUCATION = [
  {
    id: 'btech',
    degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
    institution: 'Techno Main Salt Lake',
    location: 'Kolkata, West Bengal',
    period: '09/2023 – Present',
    scoreLabel: 'CGPA',
    scoreValue: '7.74',
    highlights: [
      'Specialization in Artificial Intelligence & Machine Learning',
      'Core Coursework: Database Management, Operating System, Object-Oriented Programming, AI & ML',
    ],
    current: true,
  },
  {
    id: 'class12',
    degree: 'Class XII (CBSE)',
    institution: 'N.S D.A.V Public School',
    location: 'Sitamarhi, Bihar',
    period: '04/2021 – 04/2022',
    scoreLabel: 'Percentage',
    scoreValue: '85.4%',
    highlights: ['Senior Secondary CBSE Curriculum'],
    current: false,
  },
  {
    id: 'class10',
    degree: 'Class X (CBSE)',
    institution: 'N.S D.A.V Public School',
    location: 'Sitamarhi, Bihar',
    period: '04/2019 – 04/2020',
    scoreLabel: 'Percentage',
    scoreValue: '90.2%',
    highlights: ['Secondary CBSE Curriculum'],
    current: false,
  },
];
