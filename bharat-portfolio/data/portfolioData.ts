export interface Skill {
  name: string;
  level: number; // 0 to 100
  tag?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  description: string;
  skills: Skill[];
}

export interface Project {
  id: string;
  title: string;
  category: "All" | "AI/ML" | "Web Development" | "Data Engineering" | "Cloud";
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  accentGradient: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId: string;
  verificationUrl?: string;
  skills: string[];
  badgeColor: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  highlights: string[];
  keyCourses: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  description: string;
  deliverables: string[];
}

export const personalInfo = {
  name: "Bharat Pratap Singh",
  tagline: "B.Tech CSE | AIML Student | Web Developer",
  shortBio:
    "I am a B.Tech CSE student specializing in Artificial Intelligence and Machine Learning at GLA University, Mathura. Passionate about AI/ML, full-stack web development, and modern cloud technologies. Constantly building projects, refining skills, and creating impactful technical solutions.",
  aboutDetailed: [
    "Hello! I am Bharat Pratap Singh, currently pursuing my B.Tech in Computer Science and Engineering with a focused specialization in Artificial Intelligence and Machine Learning (AIML) at GLA University, Mathura.",
    "My technical journey bridges the gap between intelligent algorithms and modern software engineering. With a solid foundation in Python, Java, JavaScript, Web Development, and SQL/DBMS, I specialize in crafting full-stack web applications, architecting clean database systems, and building predictive Machine Learning models.",
    "Having completed a 6-month internship in Web Development and Data Engineering alongside earning certifications in Microsoft Azure (AZ-900) and Full Stack Development, I am actively seeking exciting internship and entry-level software engineering opportunities where I can contribute, solve complex challenges, and grow with forward-thinking teams."
  ],
  educationBrief: "B.Tech CSE (AIML) at GLA University, Mathura",
  internshipBrief: "6 Months Internship in Web Development & Data Engineering",
  location: "Mathura, Uttar Pradesh, India",
  email: "singhbharat7954@gmail.com",
  github: "https://github.com/mrbharat007",
  linkedin: "https://www.linkedin.com/in/bharat-pratap-singh-bab7b3277/",
  availability: "Open to Internships & Full-Time Opportunities",
  profileImage: "/profile.jpg",
  resumeUrl: "#contact", // Connect or download
  stats: [
    { label: "Internship Experience", value: "6 Months", subtext: "Web Dev & Data Eng" },
    { label: "Core Technical Skills", value: "12+", subtext: "AI/ML, Web, Cloud & DB" },
    { label: "Certifications", value: "2", subtext: "Microsoft Azure & Full Stack" },
    { label: "Academic Specialization", value: "AIML", subtext: "GLA University, Mathura" },
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    icon: "Code",
    description: "Core languages for algorithmic problem solving and software development",
    skills: [
      { name: "Python", level: 90, tag: "AI/ML & Backend" },
      { name: "Java", level: 85, tag: "OOP & DSA" },
      { name: "JavaScript", level: 88, tag: "Web & Scripting" },
    ],
  },
  {
    id: "web-dev",
    title: "Web Development",
    icon: "Globe",
    description: "Modern frontend and full-stack development technologies",
    skills: [
      { name: "HTML5", level: 95, tag: "Semantic Markup" },
      { name: "CSS3 / Tailwind CSS", level: 92, tag: "Responsive Design" },
      { name: "JavaScript (ES6+)", level: 88, tag: "Modern Web" },
      { name: "Web Development", level: 90, tag: "Full-Stack Architecture" },
    ],
  },
  {
    id: "aiml",
    title: "Artificial Intelligence & ML",
    icon: "Brain",
    description: "Intelligent systems, data modeling, and predictive analytics",
    skills: [
      { name: "Artificial Intelligence", level: 86, tag: "Core Concepts" },
      { name: "Machine Learning", level: 88, tag: "Supervised & Unsupervised" },
      { name: "Python for AI/ML", level: 90, tag: "NumPy, Pandas, Scikit-Learn" },
    ],
  },
  {
    id: "database",
    title: "Database & Management",
    icon: "Database",
    description: "Relational database design, query optimization, and management",
    skills: [
      { name: "SQL", level: 88, tag: "Querying & Joins" },
      { name: "DBMS", level: 87, tag: "Schema Design & Normalization" },
      { name: "Relational Databases", level: 85, tag: "Data Integrity & ACID" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud Computing",
    icon: "Cloud",
    description: "Cloud infrastructure, serverless utilities, and deployments",
    skills: [
      { name: "Microsoft Azure", level: 82, tag: "AZ-900 Certified" },
      { name: "Cloud Fundamentals", level: 85, tag: "Storage, Compute, Security" },
    ],
  },
  {
    id: "tools",
    title: "Data Engineering & Tools",
    icon: "Cpu",
    description: "Data pipelines, version control, and developer tooling",
    skills: [
      { name: "Data Engineering", level: 84, tag: "Pipelines & ETL" },
      { name: "Git & GitHub", level: 88, tag: "Version Control" },
      { name: "VS Code & Development Tools", level: 92, tag: "IDE & Tooling" },
    ],
  },
];

export const educationData: EducationItem[] = [
  {
    id: "btech-aiml",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Computer Science and Engineering (Specialization in Artificial Intelligence & Machine Learning)",
    institution: "GLA University",
    location: "Mathura, Uttar Pradesh, India",
    period: "2022 - 2026",
    status: "Pursuing / Active Degree",
    highlights: [
      "Rigorous coursework covering Data Structures & Algorithms, Object-Oriented Programming, Artificial Intelligence, Machine Learning, and Database Management Systems.",
      "Hands-on project work developing real-world AI models, full-stack web applications, and database-driven solutions.",
      "Active participant in technical workshops, peer coding sessions, and continuous self-driven learning."
    ],
    keyCourses: [
      "Artificial Intelligence",
      "Machine Learning",
      "Data Structures & Algorithms",
      "Database Management Systems (DBMS)",
      "Object-Oriented Programming (Java/Python)",
      "Web Technologies",
      "Operating Systems & Computer Networks"
    ]
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: "internship-web-data",
    role: "Internship in Data & Web Development",
    company: "Techhnnessine, Bharat (ISO 27001 | UAF | MSME)",
    location: "Bharat / Remote",
    period: "03-02-2025 to 31-07-2025 (6 Months)",
    type: "Certified Internship",
    description: [
      "Successfully completed a 6-month intensive hands-on internship in Data & Web Development at Techhnnessine, Bharat.",
      "Engineered responsive and accessible user interfaces utilizing HTML5, CSS3, JavaScript, and modular web architecture.",
      "Collaborated on backend database operations, crafting optimized SQL queries and maintaining relational database schemas (DBMS).",
      "Contributed to data engineering workflows, assisting in data extraction, routine cleaning, and pipeline automation tasks."
    ],
    technologies: ["Data Engineering", "Web Development", "HTML5", "CSS3", "JavaScript", "SQL", "DBMS", "Python"]
  }
];

export const certificationsData: Certification[] = [
  {
    id: "az-900",
    title: "Microsoft Certified: Azure Fundamentals",
    issuer: "Microsoft & Certiport (Satya Nadella, CEO)",
    issueDate: "May 18, 2026",
    credentialId: "42oa-XMSn",
    verificationUrl: "https://verify.certiport.com",
    skills: ["Azure Cloud Concepts", "Azure Architecture & Services", "Security, Privacy & Compliance", "Cloud Pricing & Support"],
    badgeColor: "from-blue-600 to-cyan-500"
  },
  {
    id: "techhnnessine-internship",
    title: "Certificate of Internship: Data & Web Development",
    issuer: "Techhnnessine, Bharat (ISO 27001 | UAF | MSME Certified)",
    issueDate: "03-02-2025 to 31-07-2025 (6 Months)",
    credentialId: "TECH-INTERN-VERIFIED",
    verificationUrl: "#experience",
    skills: ["Data Engineering", "Web Development", "SQL Database Management", "Frontend & Backend Systems"],
    badgeColor: "from-emerald-600 to-teal-500"
  }
];

export const projectsData: Project[] = [
  {
    id: "ai-disease-smart-system",
    title: "AI-Powered Smart Disease & Health Analytics System",
    category: "AI/ML",
    description:
      "A Machine Learning diagnostic assistance platform trained on biomedical datasets that predicts disease likelihood from health parameters with feature importance analysis and confidence scores.",
    technologies: ["Python", "Machine Learning", "Scikit-Learn", "HTML/CSS/JS", "SQL", "Flask/REST API"],
    githubUrl: "https://github.com/mrbharat007",
    liveUrl: "https://demo-ai-health.example.com",
    featured: true,
    accentGradient: "from-indigo-500/20 via-purple-500/10 to-transparent"
  },
  {
    id: "fullstack-portfolio-engine",
    title: "Modern Developer Portfolio & Showcase Engine",
    category: "Web Development",
    description:
      "A high-performance, fully responsive developer portfolio built with Next.js, TypeScript, and Tailwind CSS. Features dynamic dark/light theming, clean glassmorphic components, and smooth interactive navigation.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Lucide Icons", "Responsive UI"],
    githubUrl: "https://github.com/mrbharat007",
    liveUrl: "#home",
    featured: true,
    accentGradient: "from-cyan-500/20 via-blue-500/10 to-transparent"
  },
  {
    id: "data-pipeline-etl-dashboard",
    title: "Automated Data Engineering Pipeline & SQL Dashboard",
    category: "Data Engineering",
    description:
      "An automated ETL data pipeline processing raw structured data, performing validation and transformations, and storing analytics-ready records into a normalized SQL database with live query insights.",
    technologies: ["Python", "SQL", "DBMS", "Data Engineering", "PostgreSQL", "ETL"],
    githubUrl: "https://github.com/mrbharat007",
    liveUrl: "https://demo-data-pipeline.example.com",
    featured: true,
    accentGradient: "from-emerald-500/20 via-teal-500/10 to-transparent"
  },
  {
    id: "cloud-azure-smart-app",
    title: "Azure Cloud Integrated Web Application",
    category: "Cloud",
    description:
      "Cloud-native web solution leveraging Microsoft Azure services for scalable asset management, structured SQL database queries, and secure cloud storage workflows.",
    technologies: ["Microsoft Azure", "SQL", "Python", "Web Development", "Cloud Architecture"],
    githubUrl: "https://github.com/mrbharat007",
    liveUrl: "https://demo-azure-app.example.com",
    featured: false,
    accentGradient: "from-blue-500/20 via-indigo-500/10 to-transparent"
  },
];

export const servicesData: ServiceItem[] = [
  {
    id: "web-dev-service",
    title: "Web Development",
    icon: "Code2",
    description:
      "Crafting clean, responsive, and performance-optimized modern web applications using HTML, CSS, JavaScript, TypeScript, and modern frameworks.",
    deliverables: [
      "Responsive Single Page & Multi Page Websites",
      "Clean, Modular & Maintainable Codebase",
      "RESTful API Integration & Dynamic UI",
      "Cross-Device & Cross-Browser Compatibility"
    ]
  },
  {
    id: "aiml-service",
    title: "AI/ML Projects",
    icon: "BrainCircuit",
    description:
      "Developing Machine Learning models and intelligent algorithmic workflows in Python for classification, predictive analytics, and automated decision making.",
    deliverables: [
      "Data Preprocessing & Exploratory Data Analysis",
      "Predictive Machine Learning Modeling",
      "Model Evaluation & Hyperparameter Tuning",
      "Integration with Web Backends and APIs"
    ]
  },
  {
    id: "website-design-service",
    title: "Website Design",
    icon: "Layout",
    description:
      "Designing user-centric, modern, and accessible website interfaces with dark/light themes, smooth transitions, and intuitive user experiences.",
    deliverables: [
      "Modern Glassmorphism & High-Contrast Layouts",
      "Intuitive UX Architecture & Navigation",
      "Mobile-First Responsive Layouts",
      "Interactive Components & Micro-Animations"
    ]
  },
  {
    id: "data-solutions-service",
    title: "Data-Related Solutions",
    icon: "Database",
    description:
      "Designing relational database schemas (DBMS), crafting optimized SQL queries, and setting up automated data processing pipelines.",
    deliverables: [
      "Relational Schema Design & Normalization",
      "SQL Query Optimization & Indexing",
      "Automated Data Cleaning & Transformation",
      "Data Pipeline Setup & Monitoring"
    ]
  }
];

export const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Experience", href: "#experience" },
  { name: "Certifications", href: "#certifications" },
  { name: "Projects", href: "#projects" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];
