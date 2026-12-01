export interface FaqItem {
  question: string;
  answer: string;
}

export interface LinkItem {
  label: string;
  url: string;
  sub?: string;
  category: 'page' | 'live' | 'github' | 'social' | 'coding' | 'cert' | 'resume';
  external?: boolean;
}

export interface CaseStudy {
  title: string;
  subtitle: string;
  problem: string;
  action: string;
  result: string;
  tags: string[];
  links?: { label: string; url: string }[];
}

export interface ProjectItem {
  category: string;
  title: string;
  description: string;
  bullets: string[];
  tags: string[];
  links: { label: string; url: string; kind?: 'live' | 'github' | 'docs' }[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  companyUrl?: string;
  duration: string;
  description: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  institutionUrl?: string;
  duration: string;
  description: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  badge: string;
  link: string;
  secondaryLink?: { label: string; url: string };
}

export interface ExpertiseCard {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link?: { label: string; url: string };
}

export const portfolioData = {
  about: {
    name: "Debajyoti Dutta",
    initials: "DD",
    title: "Senior Full Stack Developer & Cloud Engineer",
    subtitle: "5+ Years Experience · MERN / PERN · React Native · Microservices · Azure & AWS",
    availability: "Senior Full Stack Engineer · Open to high-impact roles & collabs",
    headlineLead: "Building Full Stack",
    headlineAccent: "Systems & Cloud",
    headlineTail: "That Scale.",
    heroSummary:
      "Senior Full Stack Developer & Cloud/DevOps Engineer with 5+ years of experience building scalable MERN/PERN web apps, React Native mobile products, and cloud-native backends serving 50K+ users.",
    description:
      "I'm Debajyoti Dutta — a Senior Full Stack Developer & Software Engineer at Kibbcom India Pvt. Ltd. in Bangalore with 5+ years of experience designing, building, and scaling enterprise web, mobile, and cloud systems.",
    descriptionSecondary:
      "From architecting multi-tenant HRMS platforms, high-concurrency OTT streaming serving 20K–50K users, and healthcare order routing handling ~5M prescriptions to cutting API latency by ~50% through caching and optimizing cloud infrastructure across AWS, GCP, and Azure — I bridge product engineering and DevOps.",
    resumeUrl: "/docs/DebajyotiDutta_MERN_React_Node.pdf",
    image: "/images/debajyoti-dutta.webp",
    highlights: [
      { title: "MERN / PERN & Mobile", sub: "React, Next.js, React Native, Node.js" },
      { title: "3× Azure Certified", sub: "AZ-400 Expert, AZ-204, AZ-900" },
      { title: "High-Scale Systems", sub: "20K–50K users · ~5M orders routed" },
      { title: "500+ DSA & 5★ Coder", sub: "LeetCode, HackerRank, CodeChef 3★" },
    ],
  },

  metrics: [
    { value: "~50%", label: "API Latency Reduced" },
    { value: "50K+", label: "Peak Platform Users" },
    { value: "99.9%", label: "Delivery & Uptime" },
    { value: "3×", label: "Azure Certifications" },
  ],

  caseStudies: [
    {
      title: "Workforce & HRMS Platform",
      subtitle: "Swedish Enterprise · Kibbcom",
      problem:
        "Growing enterprise workforce tracking needed secure multi-role access (RBAC), fast payroll/LOP calculations, and reliable email/SMS alerts for 1K–2K employees.",
      action:
        "Architected complete Node.js/Express backend & database schemas with indexing, built RBAC, added caching layers, containerized with Docker, and integrated AWS SES & SNS with retry queues.",
      result:
        "~50% lower API latency, 35% faster DB queries, 99.9% notification delivery reliability, 40% faster payroll processing, and ~20% lower infrastructure cost.",
      tags: ["Node.js", "Express", "React", "RBAC", "AWS SES/SNS", "Docker"],
    },
    {
      title: "Full-Scale OTT Streaming Platform",
      subtitle: "Leading Pharma · 20K–50K Users",
      problem:
        "High-concurrency webinars, series, and video-on-demand content suffered from buffering spikes, slow reporting, and high cloud streaming bills.",
      action:
        "Led end-to-end development integrating MUX adaptive streaming, built real-time analytics pipelines on BigQuery, added CleverTap push notifications, and tuned cloud usage.",
      result:
        "~30% less buffering, 50% faster analytics reporting, +25% user engagement/retention, and ~18% lower streaming & infrastructure costs.",
      tags: ["React", "Node.js", "MUX", "BigQuery", "CleverTap", "Cloud"],
    },
    {
      title: "Prescription Order Routing Engine",
      subtitle: "US Pharma Enterprise · ~5M Orders",
      problem:
        "Legacy prescription systems created order processing bottlenecks and lacked real-time operational visibility across 20K+ daily users.",
      action:
        "Engineered high-throughput backend middleware bridging legacy and modern APIs, optimized queuing & request handling, and built a real-time analytics dashboard.",
      result:
        "Handled ~5M prescription orders with 45% lower processing delays, +50% request throughput, and ~25% reduction in infrastructure & processing costs.",
      tags: ["Node.js", "Microservices", "PostgreSQL", "Queues", "Analytics"],
    },
    {
      title: "Survey Analytics & Public Health Platforms",
      subtitle: "GCP & Govt. of India · 10K–30K Users",
      problem:
        "Field medical reps and public health campaigns needed responsive dashboards, automated scheduling, and multi-channel donor outreach without cloud bloat.",
      action:
        "Built dynamic React dashboards, tuned backend APIs, deployed cost-efficient scaling on GCP, and wired SMS & WhatsApp notification workflows.",
      result:
        "40% faster API response times, 22% GCP cost reduction, +35% donor participation, 50% less manual coordination, and 99.9% uptime.",
      tags: ["React", "GCP", "Firebase", "REST APIs", "SMS/WhatsApp"],
    },
  ] as CaseStudy[],

  expertise: [
    {
      id: "frontend",
      title: "Frontend & Mobile Engineering",
      description:
        "Production React, Next.js, TypeScript, and cross-platform React Native apps with responsive layouts, accessible UI, and real-time dashboards.",
      tags: ["React", "Next.js", "React Native", "TypeScript", "SASS"],
      link: { label: "View File Sharing App", url: "https://file.debajyotidutta.com/" },
    },
    {
      id: "backend",
      title: "Backend & Microservices",
      description:
        "High-throughput REST APIs and middleware in Node.js, Express, Fastify, Python (Flask/FastAPI), and Rust (Actix) with RBAC and caching.",
      tags: ["Node.js", "Express", "Fastify", "Python", "Rust"],
      link: { label: "API Benchmarks on GitHub", url: "https://github.com/Debajyoti1/actix-rust-performance" },
    },
    {
      id: "databases",
      title: "Databases & Data Pipelines",
      description:
        "Schema design, indexing, and query optimization across MongoDB, PostgreSQL, MySQL, SQLite, Firebase, and BigQuery real-time analytics.",
      tags: ["MongoDB", "PostgreSQL", "MySQL", "BigQuery", "Firebase"],
      link: { label: "Habit Tracker App", url: "https://ht.debajyotidutta.com/" },
    },
    {
      id: "cloud",
      title: "Cloud & DevOps Automation",
      description:
        "Docker containerization, Azure DevOps CI/CD (AZ-400), AWS (RDS, SES, SNS), GCP scaling, Nginx reverse proxy, and Linux server operations.",
      tags: ["Docker", "Azure DevOps", "AWS", "GCP", "Nginx", "Linux"],
      link: { label: "AZ-400 Expert Credential", url: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/11BF394A62E6AF17?sharingId=D15F131B26E97A56" },
    },
    {
      id: "security",
      title: "Security, Auth & Performance",
      description:
        "JWT authentication, Role-Based Access Control (RBAC), caching strategies (-50% latency), rate/queue tuning, and multi-language benchmarking.",
      tags: ["JWT", "RBAC", "Caching", "Benchmarking", "CI/CD"],
      link: { label: "PortScanner in Rust", url: "https://github.com/Debajyoti1/PortScanner-Rust" },
    },
    {
      id: "dsa",
      title: "DSA & Problem Solving",
      description:
        "500+ algorithmic problems solved across LeetCode, GeeksforGeeks, and CodeChef (3★ · 1630 max rating), plus 5★ Python & Java on HackerRank.",
      tags: ["500+ Solved", "LeetCode", "HackerRank 5★", "CodeChef 3★", "GFG"],
      link: { label: "LeetCode Profile", url: "https://leetcode.com/u/debajyoti1/" },
    },
    {
      id: "streaming",
      title: "OTT Streaming & Engagement",
      description:
        "Adaptive video streaming with MUX (~30% less buffering) for 20K–50K users, CleverTap push notifications (+25% retention), and automated SMS/WhatsApp workflows.",
      tags: ["MUX", "Adaptive Video", "CleverTap", "SMS/WhatsApp", "VOD"],
      link: { label: "View OTT Case Study", url: "/impact/" },
    },
    {
      id: "architecture",
      title: "System Design & Legacy Bridging",
      description:
        "High-throughput middleware bridging legacy and modern systems (~5M prescription orders), queue tuning (+50% throughput), and schema indexing (+35% DB speed).",
      tags: ["System Design", "Middleware", "Queues", "Indexing", "Cost Opt"],
      link: { label: "Try Architecture Sandbox", url: "/impact/#sandbox" },
    },
    {
      id: "leadership",
      title: "Engineering Leadership & SDLC",
      description:
        "Supervised a team of 3 developers (+25% velocity), conducted 50+ peer code reviews (-20% production defects), authored technical specs, and drove Jira agile delivery.",
      tags: ["Team Lead", "50+ Code Reviews", "Mentorship", "Jira", "SDLC"],
      link: { label: "See Career Timeline", url: "/experience/" },
    },
  ] as ExpertiseCard[],

  subjectProficiencies: [
    {
      group: "Languages & Runtimes",
      items: ["JavaScript (ES6+)", "TypeScript", "Python", "Rust", "SQL", "Java"],
    },
    {
      group: "Frontend & Mobile",
      items: ["React", "Next.js", "React Native", "HTML5 & CSS3", "SASS", "Jinja2", "EJS"],
    },
    {
      group: "Backend & APIs",
      items: ["Node.js", "Express.js", "Fastify", "Flask", "FastAPI", "Actix", "REST APIs", "RBAC", "JWT"],
    },
    {
      group: "Databases & Analytics",
      items: ["MongoDB", "Mongoose", "PostgreSQL", "MySQL", "SQLite", "Firebase", "Google BigQuery"],
    },
    {
      group: "Cloud, DevOps & Streaming",
      items: ["Microsoft Azure (AZ-400/204/900)", "AWS (RDS, SES, SNS)", "GCP", "Docker", "Nginx", "Linux", "Grafana", "MUX", "CleverTap"],
    },
    {
      group: "CS Fundamentals",
      items: ["Data Structures & Algorithms", "Object-Oriented Programming", "DBMS", "Operating Systems", "Computer Networks", "Microservices"],
    },
  ],

  skills: [
    { name: "JavaScript / TypeScript", progress: 92, color: "#FFBE0B" },
    { name: "Node.js & Express.js", progress: 92, color: "#FB5607" },
    { name: "React & Next.js", progress: 85, color: "#3A86FF" },
    { name: "MongoDB & Mongoose", progress: 85, color: "#8338EC" },
    { name: "PostgreSQL & MySQL", progress: 80, color: "#FF006E" },
    { name: "Python (Flask / FastAPI)", progress: 85, color: "#FFBE0B" },
    { name: "Docker & Linux / Nginx", progress: 90, color: "#3A86FF" },
    { name: "Azure, AWS & GCP", progress: 85, color: "#8338EC" },
    { name: "React Native", progress: 78, color: "#FB5607" },
  ],

  experience: [
    {
      role: "Senior Full Stack Developer & Software Engineer",
      company: "Kibbcom India Pvt. Ltd., Bangalore",
      duration: "January 2026 – Present",
      description:
        "Leading end-to-end architecture and development of an enterprise workforce tracking & HRMS platform across React Web and Node.js/Express microservices with AWS RDS, SES, SNS, Docker, and Azure DevOps CI/CD.",
      highlights: [
        "Designed complete backend architecture, DB schemas & RBAC permissions",
        "Reduced API latency by ~50% via caching strategies & query tuning",
        "Integrated AWS SES & SNS retry workflows for 99.9% notification delivery",
        "Containerized builds with Docker & automated CI/CD via Azure DevOps",
      ],
    },
    {
      role: "Full Stack Developer & Software Engineer",
      company: "DJ Interactive Labs Pvt. Ltd., Pune",
      duration: "August 2024 – December 2025",
      description:
        "Engineered cross-platform React Web and React Native applications powered by Node.js, Express, Firebase, and Google Cloud Platform, delivering 8+ major feature releases.",
      highlights: [
        "Built OTT streaming (20K–50K users), BigQuery analytics & survey dashboards",
        "Reduced critical production bugs by 35% with structured QA & Jira tracking",
        "Deployed cost-efficient GCP scaling cutting cloud spend by ~22%",
      ],
    },
    {
      role: "Associate Software Engineer",
      company: "Cognizant Technology Solutions, Kolkata",
      duration: "October 2023 – July 2024",
      description:
        "Delivered 10+ enterprise MERN stack user stories, supervised a team of 3 developers (+25% team efficiency), and reduced post-deployment defects by 20%.",
      highlights: [
        "Supervised 3 developers, improving delivery velocity by 25%",
        "Reduced post-deployment issues by 20% via logging & code standards",
      ],
    },
    {
      role: "Junior Software Engineer",
      company: "Cognizant Technology Solutions, Kolkata",
      duration: "September 2022 – September 2023",
      description:
        "Built 15+ full-stack features with React, Node.js, and MongoDB (+10% app performance) and conducted 50+ peer code reviews (-20% production defects).",
      highlights: [
        "Shipped 15+ features improving performance by 10% & load time by 5%",
        "Conducted 50+ code reviews cutting production defects by 20%",
      ],
    },
    {
      role: "Programmer Analyst Trainee",
      company: "Cognizant Technology Solutions, Kolkata",
      duration: "September 2021 – September 2022",
      description:
        "Analyzed, debugged, and resolved 100+ production issues in enterprise MERN stack web applications, improving system stability by 15%.",
      highlights: [
        "Resolved 100+ production bugs improving stability by 15%",
      ],
    },
    {
      role: "Application Development Intern",
      company: "Cognizant Technology Solutions, Kolkata",
      duration: "March 2021 – June 2021",
      description:
        "Completed intensive full-stack engineering training in MERN Stack, REST APIs, Postman, DBMS, React.js, and microservices architecture.",
      highlights: [
        "End-to-end MERN & microservices capstone training",
      ],
    },
  ] as ExperienceItem[],

  education: [
    {
      degree: "Bachelor of Technology (B.Tech) — Computer Science & Engineering",
      institution: "B.P. Poddar Institute of Management & Technology, Kolkata",
      institutionUrl: "http://www.bppimt.ac.in/",
      duration: "August 2017 – July 2021",
      description:
        "Focused on Data Structures & Algorithms, Operating Systems, DBMS, Object-Oriented Programming, and Computer Networks.",
    },
    {
      degree: "Higher Secondary (10+2)",
      institution: "Dhadka N.C.L Vidyamandir, Asansol",
      duration: "May 2015 – June 2017",
      description: "Completed Higher Secondary education in Science & Mathematics.",
    },
    {
      degree: "High School (10th)",
      institution: "Eastern Railway Higher Secondary School, Asansol",
      duration: "January 2014 – April 2015",
      description: "Completed Secondary School education.",
    },
  ] as EducationItem[],

  projects: [
    {
      category: "Live Full Stack App",
      title: "File Sharing Platform",
      description:
        "Production file-sharing platform with JWT authentication, secure upload/download/share flows, separate React frontend & Node.js/Express backend services, and Docker containerization.",
      bullets: [
        "JWT auth (sign in / sign up) & protected file sharing links",
        "Split frontend & backend microservices deployed in Docker",
        "MongoDB + Mongoose persistence with live custom subdomain hosting",
      ],
      tags: ["React", "Node.js", "Express", "JWT", "MongoDB", "Docker"],
      links: [
        { label: "Live App", url: "https://file.debajyotidutta.com/", kind: "live" },
        { label: "Live API", url: "https://fileudbe.debajyotidutta.com/", kind: "live" },
        { label: "Frontend Repo", url: "https://github.com/Debajyoti1/file-ud-fe", kind: "github" },
        { label: "Backend Repo", url: "https://github.com/Debajyoti1/file-ud-be", kind: "github" },
      ],
    },
    {
      category: "Live Full Stack App",
      title: "Habit Tracker",
      description:
        "Weekly habit management web application enabling users to define, track, and review daily/weekly streaks, containerized and self-hosted on Ubuntu Linux with Docker.",
      bullets: [
        "Weekly habit tracking with create, toggle, and delete workflows",
        "Express MVC + EJS + React variant repositories on GitHub",
        "Containerized MongoDB + Node.js deployment on self-hosted Docker",
      ],
      tags: ["Node.js", "Express", "MongoDB", "Mongoose", "EJS", "Docker"],
      links: [
        { label: "Live App", url: "https://ht.debajyotidutta.com/", kind: "live" },
        { label: "Express Repo", url: "https://github.com/Debajyoti1/Habit-Tracker", kind: "github" },
        { label: "React Repo", url: "https://github.com/Debajyoti1/react-habit-tracker", kind: "github" },
      ],
    },
    {
      category: "Live Web Service",
      title: "URL Shortener",
      description:
        "Fast Python & Flask URL shortening service converting long URLs into compact shareable links with SQLite persistence and Dockerized deployment.",
      bullets: [
        "Instant short-slug generation and HTTP redirection",
        "Lightweight Python/Flask + SQLite + Jinja2 + Bootstrap stack",
        "Self-hosted Docker container live at url.debajyotidutta.com",
      ],
      tags: ["Python", "Flask", "SQLite", "Jinja2", "Docker"],
      links: [
        { label: "Live App", url: "https://url.debajyotidutta.com/", kind: "live" },
        { label: "GitHub (URLShortner)", url: "https://github.com/Debajyoti1/URLShortner", kind: "github" },
        { label: "GitHub (url-shortner)", url: "https://github.com/Debajyoti1/url-shortner", kind: "github" },
      ],
    },
    {
      category: "AI Microservices Platform",
      title: "Resume AI Platform",
      description:
        "Multi-service AI resume platform decomposed into dedicated frontend, API gateway, background worker, and meta orchestration repositories.",
      bullets: [
        "Decoupled architecture: Frontend, API, and async Worker services",
        "Clean microservice boundaries for scalable resume processing",
        "Full multi-repo codebase open-sourced under Debajyoti1",
      ],
      tags: ["Microservices", "API", "Worker", "Frontend", "Full Stack"],
      links: [
        { label: "Meta Repo", url: "https://github.com/Debajyoti1/resume-ai-platform", kind: "github" },
        { label: "Frontend", url: "https://github.com/Debajyoti1/resume-ai-frontend", kind: "github" },
        { label: "API", url: "https://github.com/Debajyoti1/resume-ai-api", kind: "github" },
        { label: "Worker", url: "https://github.com/Debajyoti1/resume-ai-worker", kind: "github" },
      ],
    },
    {
      category: "Systems & Security",
      title: "PortScanner in Rust",
      description:
        "High-performance multi-threaded TCP port scanner built in Rust to rapidly probe target domains and IP addresses with memory safety.",
      bullets: [
        "Multi-threaded TCP port scanning for fast network diagnostics",
        "Zero-cost abstractions and memory safety with Rust",
        "Accepts hostnames or IP targets from CLI",
      ],
      tags: ["Rust", "Networking", "Systems", "CLI", "Concurrency"],
      links: [
        { label: "View on GitHub", url: "https://github.com/Debajyoti1/PortScanner-Rust", kind: "github" },
      ],
    },
    {
      category: "Backend Benchmarking Suite",
      title: "Multi-Runtime API Benchmarks",
      description:
        "Containerized performance benchmark suite comparing Actix (Rust), Fastify (Node.js), FastAPI (Python), and Express (Node.js) under identical Dockerized loads.",
      bullets: [
        "Apples-to-apples Dockerfiles for 4 backend frameworks",
        "Compares throughput, latency, and container overhead",
        "Also includes Team Task Tracker & Polling System APIs",
      ],
      tags: ["Rust Actix", "Fastify", "FastAPI", "Express", "Docker"],
      links: [
        { label: "Actix (Rust)", url: "https://github.com/Debajyoti1/actix-rust-performance", kind: "github" },
        { label: "Fastify (Node)", url: "https://github.com/Debajyoti1/fastify-node-performance", kind: "github" },
        { label: "FastAPI (Python)", url: "https://github.com/Debajyoti1/fastapi-python-performance", kind: "github" },
        { label: "Express (Node)", url: "https://github.com/Debajyoti1/express-node-performance", kind: "github" },
      ],
    },
    {
      category: "Backend Services",
      title: "Team Task Tracker & Polling APIs",
      description:
        "Production-structured REST backend services for collaborative task management, real-time polling, authentication starters, and social feeds.",
      bullets: [
        "Role-based task workflows in Node.js, Express, and MongoDB",
        "Dedicated Polling System API & reusable NodeJS-Auth-Starter",
        "Clean MVC separation and RESTful endpoint design",
      ],
      tags: ["Node.js", "Express", "MongoDB", "REST API", "Auth"],
      links: [
        { label: "Task Tracker BE", url: "https://github.com/Debajyoti1/team_task_tracker_be", kind: "github" },
        { label: "Polling System API", url: "https://github.com/Debajyoti1/Polling-System-API", kind: "github" },
        { label: "Auth Starter", url: "https://github.com/Debajyoti1/NodeJS-Auth-Starter", kind: "github" },
        { label: "SocialApp MVC", url: "https://github.com/Debajyoti1/SocialApp", kind: "github" },
      ],
    },
    {
      category: "Full Stack Apps",
      title: "Marketplace, Meal & Portfolio Suite",
      description:
        "End-to-end web applications spanning e-commerce marketplace frontend/backend services, public API integrations, and this Next.js static-exported portfolio.",
      bullets: [
        "Decoupled Marketplace frontend & backend services",
        "TheMealApp dynamic recipe explorer using external REST APIs",
        "Static Next.js 16 portfolio with 3D Canvas tour & SEO graph",
      ],
      tags: ["Next.js", "React", "JavaScript", "REST APIs", "Full Stack"],
      links: [
        { label: "Portfolio Source", url: "https://github.com/Debajyoti1/debajyoti_dutta_portfolio_next", kind: "github" },
        { label: "Marketplace FE", url: "https://github.com/Debajyoti1/marketplacefe", kind: "github" },
        { label: "Marketplace BE", url: "https://github.com/Debajyoti1/MarketPlaceBE", kind: "github" },
        { label: "TheMealApp", url: "https://github.com/Debajyoti1/TheMealApp", kind: "github" },
      ],
    },
  ] as ProjectItem[],

  certifications: [
    {
      title: "Azure DevOps Engineer Expert (AZ-400)",
      issuer: "Microsoft Certified",
      badge: "Expert",
      link: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/11BF394A62E6AF17?sharingId=D15F131B26E97A56",
    },
    {
      title: "Azure Developer Associate (AZ-204)",
      issuer: "Microsoft Certified",
      badge: "Associate",
      link: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/A09C85D5DABF928B?sharingId=D15F131B26E97A56",
    },
    {
      title: "Azure Fundamentals (AZ-900)",
      issuer: "Microsoft Certified",
      badge: "Fundamentals",
      link: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/89FF0026CFC489D6?sharingId=D15F131B26E97A56",
    },
    {
      title: "5 Star Coder in Python & Java",
      issuer: "HackerRank",
      badge: "5★ Gold",
      link: "https://www.hackerrank.com/profile/debajyotidutta_2",
    },
    {
      title: "3 Star Coder (Max Rating: 1630)",
      issuer: "CodeChef",
      badge: "3★ · 1630",
      link: "https://www.codechef.com/users/debajyotidutta",
    },
    {
      title: "500+ Algorithmic Problems Solved",
      issuer: "LeetCode, GeeksforGeeks & CodeChef",
      badge: "500+ DSA",
      link: "https://leetcode.com/u/debajyoti1/",
      secondaryLink: {
        label: "GeeksforGeeks",
        url: "https://auth.geeksforgeeks.org/user/debajyotidutta",
      },
    },
    {
      title: "Full Stack Web Development (MERN Stack)",
      issuer: "CodingNinjas",
      badge: "MERN",
      link: "https://drive.google.com/file/d/1WTVjZyQ30_dD9GQEYRhHnsQ2WU6_jUjd/view?usp=sharing",
    },
    {
      title: "Programming, Data Structures & Algorithms Using Python",
      issuer: "NPTEL",
      badge: "IIT / NPTEL",
      link: "https://drive.google.com/file/d/1ITh8BJD8or9ZOTrwPhQqSk8MP25dMlz4/view?usp=drive_link",
    },
    {
      title: "HTML, CSS, and JavaScript for Web Developers",
      issuer: "Coursera · Johns Hopkins",
      badge: "Verified",
      link: "https://www.coursera.org/account/accomplishments/verify/U4DJ9NPMS384",
    },
    {
      title: "Workshop on Data Structures & Algorithms",
      issuer: "GeeksforGeeks",
      badge: "DSA",
      link: "https://media.geeksforgeeks.org/courses/certificates/d26a39df49760f713ab91e479e7ee2fb.pdf",
    },
    {
      title: "Enhanced Soft Skills & Personality Development + All Certificates",
      issuer: "NPTEL & Credential Vault",
      badge: "Vault",
      link: "https://drive.google.com/drive/folders/1rGIapVnfa49lyv7G8LosbCCY-euaQ9wE?usp=sharing",
    },
  ] as CertificationItem[],

  allLinks: [
    // Portfolio Pages
    { label: "Home — Full Stack Overview", url: "/", sub: "debajyotidutta.com/", category: "page", external: false },
    { label: "About — Skills, Education & Bio", url: "/about/", sub: "debajyotidutta.com/about/", category: "page", external: false },
    { label: "Impact — Enterprise Case Studies & Sandbox", url: "/impact/", sub: "debajyotidutta.com/impact/", category: "page", external: false },
    { label: "Projects — Live Apps & Open Source", url: "/projects/", sub: "debajyotidutta.com/projects/", category: "page", external: false },
    { label: "Experience — 5+ Years Career Timeline", url: "/experience/", sub: "debajyotidutta.com/experience/", category: "page", external: false },
    { label: "Blog — React, Next.js, Node & Express", url: "/blog/", sub: "debajyotidutta.com/blog/", category: "page", external: false },
    { label: "Article — React Rendering Optimization", url: "/blog/react-performance-rendering-optimization/", sub: "debajyotidutta.com/blog/react-performance...", category: "page", external: false },
    { label: "Article — Next.js App Router SEO & Export", url: "/blog/nextjs-app-router-seo-static-export-architecture/", sub: "debajyotidutta.com/blog/nextjs-app-router...", category: "page", external: false },
    { label: "Article — Node.js API Latency Optimization", url: "/blog/nodejs-api-latency-caching-event-loop/", sub: "debajyotidutta.com/blog/nodejs-api-latency...", category: "page", external: false },
    { label: "Article — Production Express Architecture", url: "/blog/express-production-architecture-rbac-security/", sub: "debajyotidutta.com/blog/express-production...", category: "page", external: false },
    { label: "Article — Nginx Reverse Proxy Setup", url: "/blog/nginx-reverse-proxy-production-setup/", sub: "debajyotidutta.com/blog/nginx-reverse-proxy...", category: "page", external: false },
    { label: "Article — Why Nginx Is Faster Than Apache", url: "/blog/why-nginx-is-faster-than-apache/", sub: "debajyotidutta.com/blog/why-nginx-is-faster...", category: "page", external: false },
    { label: "Article — Python vs Node.js Speed", url: "/blog/python-vs-nodejs-performance-benchmark-comparison/", sub: "debajyotidutta.com/blog/python-vs-nodejs...", category: "page", external: false },
    { label: "Article — Rust vs C++ & Linux Kernel", url: "/blog/why-rust-competes-with-cpp-linux-kernel/", sub: "debajyotidutta.com/blog/why-rust-competes...", category: "page", external: false },
    { label: "Links — Complete Directory & Certs", url: "/links/", sub: "debajyotidutta.com/links/", category: "page", external: false },
    { label: "Contact — Email, Profiles & FAQ", url: "/contact/", sub: "debajyotidutta.com/contact/", category: "page", external: false },

    // Live Deployed Apps
    { label: "Main Portfolio", url: "https://debajyotidutta.com/", sub: "debajyotidutta.com", category: "live", external: true },
    { label: "File Sharing App", url: "https://file.debajyotidutta.com/", sub: "file.debajyotidutta.com", category: "live", external: true },
    { label: "File Sharing API", url: "https://fileudbe.debajyotidutta.com/", sub: "fileudbe.debajyotidutta.com", category: "live", external: true },
    { label: "Habit Tracker App", url: "https://ht.debajyotidutta.com/", sub: "ht.debajyotidutta.com", category: "live", external: true },
    { label: "URL Shortener App", url: "https://url.debajyotidutta.com/", sub: "url.debajyotidutta.com", category: "live", external: true },

    // Social & Direct Contact
    { label: "LinkedIn Profile", url: "https://www.linkedin.com/in/debajyoti-dutta/", sub: "linkedin.com/in/debajyoti-dutta", category: "social", external: true },
    { label: "GitHub Profile", url: "https://github.com/Debajyoti1", sub: "github.com/Debajyoti1", category: "social", external: true },
    { label: "Facebook Profile", url: "https://www.facebook.com/debajyoti.dutta.1/", sub: "facebook.com/debajyoti.dutta.1", category: "social", external: true },
    { label: "Email Me", url: "mailto:debajyotidutta.50@gmail.com", sub: "debajyotidutta.50@gmail.com", category: "social", external: false },
    { label: "Call / WhatsApp", url: "tel:+918617603395", sub: "+91 8617603395", category: "social", external: false },

    // Resume
    { label: "Resume — Debajyoti Dutta (MERN / React / Node)", url: "/docs/DebajyotiDutta_MERN_React_Node.pdf", sub: "Official PDF Resume", category: "resume", external: true },

    // Coding & DSA Profiles
    { label: "LeetCode (500+ Problems)", url: "https://leetcode.com/u/debajyoti1/", sub: "leetcode.com/u/debajyoti1", category: "coding", external: true },
    { label: "HackerRank (5★ Python & Java)", url: "https://www.hackerrank.com/profile/debajyotidutta_2", sub: "hackerrank.com/debajyotidutta_2", category: "coding", external: true },
    { label: "CodeChef (3★ · 1630 Rating)", url: "https://www.codechef.com/users/debajyotidutta", sub: "codechef.com/users/debajyotidutta", category: "coding", external: true },
    { label: "GeeksforGeeks Profile", url: "https://auth.geeksforgeeks.org/user/debajyotidutta", sub: "geeksforgeeks.org/user/debajyotidutta", category: "coding", external: true },

    // Certifications
    { label: "Microsoft AZ-400 (DevOps Expert)", url: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/11BF394A62E6AF17?sharingId=D15F131B26E97A56", sub: "Official MS Learn Credential", category: "cert", external: true },
    { label: "Microsoft AZ-204 (Azure Developer)", url: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/A09C85D5DABF928B?sharingId=D15F131B26E97A56", sub: "Official MS Learn Credential", category: "cert", external: true },
    { label: "Microsoft AZ-900 (Azure Fundamentals)", url: "https://learn.microsoft.com/api/credentials/share/en-us/DebajyotiDutta-0691/89FF0026CFC489D6?sharingId=D15F131B26E97A56", sub: "Official MS Learn Credential", category: "cert", external: true },
    { label: "CodingNinjas MERN Stack Cert", url: "https://drive.google.com/file/d/1WTVjZyQ30_dD9GQEYRhHnsQ2WU6_jUjd/view?usp=sharing", sub: "Full Stack MERN Verification", category: "cert", external: true },
    { label: "NPTEL Python DSA Certificate", url: "https://drive.google.com/file/d/1ITh8BJD8or9ZOTrwPhQqSk8MP25dMlz4/view?usp=drive_link", sub: "Data Structures & Algorithms", category: "cert", external: true },
    { label: "Coursera Web Dev Certificate", url: "https://www.coursera.org/account/accomplishments/verify/U4DJ9NPMS384", sub: "HTML, CSS & JavaScript", category: "cert", external: true },
    { label: "GFG DSA Workshop Certificate", url: "https://media.geeksforgeeks.org/courses/certificates/d26a39df49760f713ab91e479e7ee2fb.pdf", sub: "GeeksforGeeks PDF", category: "cert", external: true },
    { label: "NPTEL & All Certificates Folder", url: "https://drive.google.com/drive/folders/1rGIapVnfa49lyv7G8LosbCCY-euaQ9wE?usp=sharing", sub: "Google Drive Archive", category: "cert", external: true },

    // GitHub Repositories
    { label: "repo: file-ud-fe", url: "https://github.com/Debajyoti1/file-ud-fe", sub: "File Sharing React Frontend", category: "github", external: true },
    { label: "repo: file-ud-be", url: "https://github.com/Debajyoti1/file-ud-be", sub: "File Sharing Node/Express Backend", category: "github", external: true },
    { label: "repo: Habit-Tracker", url: "https://github.com/Debajyoti1/Habit-Tracker", sub: "Express + EJS + MongoDB", category: "github", external: true },
    { label: "repo: react-habit-tracker", url: "https://github.com/Debajyoti1/react-habit-tracker", sub: "React Habit Tracker", category: "github", external: true },
    { label: "repo: URLShortner", url: "https://github.com/Debajyoti1/URLShortner", sub: "Python Flask URL Shortener", category: "github", external: true },
    { label: "repo: PortScanner-Rust", url: "https://github.com/Debajyoti1/PortScanner-Rust", sub: "Multi-threaded Rust Port Scanner", category: "github", external: true },
    { label: "repo: resume-ai-platform", url: "https://github.com/Debajyoti1/resume-ai-platform", sub: "AI Resume Platform Meta Repo", category: "github", external: true },
    { label: "repo: resume-ai-api", url: "https://github.com/Debajyoti1/resume-ai-api", sub: "Resume AI Backend API", category: "github", external: true },
    { label: "repo: resume-ai-frontend", url: "https://github.com/Debajyoti1/resume-ai-frontend", sub: "Resume AI Frontend", category: "github", external: true },
    { label: "repo: resume-ai-worker", url: "https://github.com/Debajyoti1/resume-ai-worker", sub: "Resume AI Background Worker", category: "github", external: true },
    { label: "repo: team_task_tracker_be", url: "https://github.com/Debajyoti1/team_task_tracker_be", sub: "Team Task Tracker Backend", category: "github", external: true },
    { label: "repo: actix-rust-performance", url: "https://github.com/Debajyoti1/actix-rust-performance", sub: "Rust Actix Docker Benchmark", category: "github", external: true },
    { label: "repo: fastify-node-performance", url: "https://github.com/Debajyoti1/fastify-node-performance", sub: "Fastify Node Docker Benchmark", category: "github", external: true },
    { label: "repo: fastapi-python-performance", url: "https://github.com/Debajyoti1/fastapi-python-performance", sub: "FastAPI Python Docker Benchmark", category: "github", external: true },
    { label: "repo: express-node-performance", url: "https://github.com/Debajyoti1/express-node-performance", sub: "Express Node Docker Benchmark", category: "github", external: true },
    { label: "repo: Polling-System-API", url: "https://github.com/Debajyoti1/Polling-System-API", sub: "Node.js + MongoDB Polling API", category: "github", external: true },
    { label: "repo: NodeJS-Auth-Starter", url: "https://github.com/Debajyoti1/NodeJS-Auth-Starter", sub: "Reusable Node.js Auth Boilerplate", category: "github", external: true },
    { label: "repo: SocialApp", url: "https://github.com/Debajyoti1/SocialApp", sub: "Express MVC + MongoDB Social App", category: "github", external: true },
    { label: "repo: marketplacefe", url: "https://github.com/Debajyoti1/marketplacefe", sub: "Marketplace React Frontend", category: "github", external: true },
    { label: "repo: MarketPlaceBE", url: "https://github.com/Debajyoti1/MarketPlaceBE", sub: "Marketplace Backend Service", category: "github", external: true },
    { label: "repo: TheMealApp", url: "https://github.com/Debajyoti1/TheMealApp", sub: "JavaScript + TheMealDB API App", category: "github", external: true },
    { label: "repo: debajyoti_dutta_portfolio_next", url: "https://github.com/Debajyoti1/debajyoti_dutta_portfolio_next", sub: "This Next.js Portfolio Source", category: "github", external: true },
  ] as LinkItem[],

  faqs: [
    {
      question: "What roles and opportunities is Debajyoti Dutta open to?",
      answer:
        "Debajyoti Dutta is a Senior Full Stack Developer (5+ years of experience) open to Senior Full Stack Engineer, Tech Lead, Backend/Platform Engineer, and Cloud/DevOps roles in Bangalore, hybrid, or remote worldwide.",
    },
    {
      question: "What is Debajyoti Dutta's primary technology stack?",
      answer:
        "MERN & PERN stacks (MongoDB, PostgreSQL, Express.js, React, Next.js, Node.js), TypeScript, React Native, Python (Flask/FastAPI), Rust (Actix), Docker, Nginx, and cloud infrastructure across AWS, Google Cloud Platform, and Microsoft Azure.",
    },
    {
      question: "What measurable impact has Debajyoti delivered in production?",
      answer:
        "Reduced API latency by ~50% through caching and database indexing, achieved 99.9% notification delivery reliability on AWS SES/SNS, scaled an OTT streaming platform to 20K–50K users with ~30% less buffering, and routed ~5M prescription orders with +50% throughput.",
    },
    {
      question: "Which Microsoft and coding credentials does Debajyoti hold?",
      answer:
        "Microsoft Certified Azure DevOps Engineer Expert (AZ-400), Azure Developer Associate (AZ-204), Azure Fundamentals (AZ-900), 5-Star Coder in Python & Java on HackerRank, 3-Star (1630) on CodeChef, and 500+ algorithmic problems solved across LeetCode and GeeksforGeeks.",
    },
    {
      question: "How can recruiters or teams reach Debajyoti fastest?",
      answer:
        "Via LinkedIn (linkedin.com/in/debajyoti-dutta), email at debajyotidutta.50@gmail.com, or phone at +91 8617603395. My official MERN/Full Stack PDF resume is also available directly on the site.",
    },
  ] as FaqItem[],

  contact: {
    address: "Bangalore, Karnataka, India",
    availabilityNote: "Open to remote, hybrid & Bangalore roles worldwide",
    email: "debajyotidutta.50@gmail.com",
    phone: "+91 8617603395",
    socials: {
      github: "https://github.com/Debajyoti1",
      linkedin: "https://www.linkedin.com/in/debajyoti-dutta/",
      facebook: "https://www.facebook.com/debajyoti.dutta.1/",
      leetcode: "https://leetcode.com/u/debajyoti1/",
      hackerrank: "https://www.hackerrank.com/profile/debajyotidutta_2",
      codechef: "https://www.codechef.com/users/debajyotidutta",
      geeksforgeeks: "https://auth.geeksforgeeks.org/user/debajyotidutta",
    },
  },
};
