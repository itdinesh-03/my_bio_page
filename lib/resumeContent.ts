// Keep all resume text plain ASCII (no en/em dashes, pipes, or ampersands) so ATS parsers read it verbatim.
// Each category renders as its own bullet; skills within a category are comma-separated.
export const resumeSkills = [
  ["Programming Languages", "JavaScript, TypeScript, Python"],
  ["Frontend", "Angular, React.js, Next.js, PWA, SSR, HTML5, CSS3"],
  [
    "Backend",
    "Node.js, Express.js, NestJS, FastAPI, REST APIs, REST API Design, Microservices Architecture",
  ],
  [
    "AI",
    "AI-Powered Solutions, AI Agents, LangChain, LangGraph, Model Context Protocol (MCP), RAG, OpenAI, Gemini",
  ],
  [
    "Databases",
    "Database Management, MySQL, PostgreSQL, MongoDB, Redis, Elasticsearch, Vector Search",
  ],
  [
    "Cloud and DevOps",
    "AWS, Amazon S3, Docker, Docker Compose, Kubernetes, GitLab CI/CD Pipelines, GitLab, GitHub Actions, GitHub, CI/CD Pipelines",
  ],
  [
    "Architecture",
    "Microservices Architecture, Scalable Applications, Third-Party API Integration, Background Job Processing",
  ],
  [
    "Payment Gateways",
    "Payment Gateway Integration: Stripe, PayPal, Razorpay, Mollie",
  ],
  [
    "Soft Skills",
    "Technical Leadership, Cross-Functional Collaboration, Problem Solving, System Design and Architectural Thinking, Time Management",
  ],
] as const;

// Each soft skill renders as its own bullet: bold label, then a one-line proof point.
export const softSkills = [
  [
    "Technical Leadership",
    "Led upgrades of 3 Angular applications across 5 major versions and coordinated PWA and SSR releases",
  ],
  [
    "Cross-Functional Collaboration",
    "Delivered APIs supporting 5 stakeholder groups on a multi-vendor platform",
  ],
  [
    "Problem Solving",
    "Debugged and optimized complex systems across MySQL, PostgreSQL, MongoDB, Redis, and Elasticsearch",
  ],
  [
    "System Design and Architectural Thinking",
    "Designed microservices, 3-layer knowledge architecture, async image pipelines",
  ],
  [
    "Adaptability and Continuous Learning",
    "Moved from Angular and Node.js into AI agents (LangChain, LangGraph, MCP, RAG)",
  ],
  [
    "Ownership and Accountability",
    "Took features from design to deployment (Docker, AWS, CI/CD)",
  ],
  [
    "Time Management",
    "Handled multiple projects (COSMA, e-commerce, AI platforms) in parallel",
  ],
] as const;

// Add certificates as one line each, e.g. "AWS Certified Developer - Associate, Amazon Web Services (2024)".
// The section is hidden while this list is empty.
export const certifications: string[] = [];

export const experience = [
  "Designed REST APIs and built 6+ Node.js and Express.js microservices (100+ REST APIs) supporting 5 stakeholder groups on a scalable multi-vendor e-commerce platform using Microservices Architecture.",

  "Integrated 4 payment gateways (Stripe, PayPal, Razorpay, Mollie) into PWA and SSR e-commerce storefront checkouts.",

  "Developed COSMA, a 3-module aviation (aircraft fleet management) application on Angular 19, Node.js, and MySQL, with real-time dashboards and role-based access control (RBAC).",

  "Led upgrades of 3 Angular applications across 5 major versions (16 to 22), coordinating PWA and SSR releases.",

  "Handled database management and design across MySQL, PostgreSQL, MongoDB, and Redis, including query optimization and Elasticsearch product search.",

  "Developed 3 AI-powered solutions (digital twin, tool-calling agents, RAG) using Python, FastAPI, LangChain, LangGraph, and Model Context Protocol (MCP).",

  "Containerized services with Docker, deployed on AWS (S3, RDS), and automated builds and deployments with GitLab CI/CD Pipelines and GitHub Actions.",
];

export const projects = [
  {
    title: "MindBank AI - AI-Powered Digital Twin Platform",
    bullets: [
      "Delivered an AI digital twin platform integrating OpenAI, ElevenLabs, and Tavus for avatars and voice cloning.",

      "Reduced simulation development time by 25% with real-time AI avatar conversations.",

      "Designed a 3-layer knowledge architecture with vector search and contextual retrieval.",

      "Built Stripe subscription billing and organization management for B2B SaaS customers.",

      "Developed FastAPI backend services with PostgreSQL, integrating 3 external AI capabilities.",
    ],
    technologies:
      "Next.js, Python, FastAPI, PostgreSQL, OpenAI, Generative AI, LLMs, AI-Powered Solutions, Vector Search, RAG, ElevenLabs, Tavus, Stripe, REST APIs",
  },
  {
    title: "E-Commerce - Multi-Vendor Print-on-Demand Platform",
    bullets: [
      "Architected a multi-vendor commerce ecosystem: Angular admin and storefronts plus a Next.js product designer.",

      "Implemented an asynchronous image pipeline with Bull and Redis for automated campaign mockups.",

      "Created a Node.js image service with Sharp and AWS S3 for transformation and scalable storage.",

      "Launched a PWA and SSR storefront (Ophella) for faster performance and better accessibility.",

      "Developed scalable REST integrations with MongoDB, MySQL, Redis, and Elasticsearch for product search.",
    ],
    technologies:
      "Angular, Next.js, Node.js, Express.js, REST APIs, Microservices, MySQL, MongoDB, Redis, Elasticsearch, Bull, Sharp, AWS S3, Payment Gateways (Stripe, PayPal, Razorpay, Mollie), PWA, SSR",
  },
  {
    title: "AskNova AI - Tool-Calling AI Agent Platform",
    bullets: [
      "Created an AI agent combining Google Gemini, RAG retrieval, and MCP tool calling.",

      "Added short-term and long-term memory to keep context across AI conversations.",

      "Established 2 human-in-the-loop approval workflows for email sending and memory writes.",

      "Enabled real-time SSE streaming and file attachments for document-based questions.",

      "Automated multi-step agent workflows with LangChain and LangGraph, including tool execution and state.",
    ],
    technologies:
      "React.js, Node.js, LangChain, LangGraph, Model Context Protocol (MCP), Google Gemini, MongoDB, RAG, SSE, AI Agents, AI-Powered Solutions, Human-in-the-Loop (HITL)",
  },
];

export const resumeName = "Dinesh Bamaniya";

export const resumeRole =
  "Full Stack Developer - Angular, Node.js, Python, Microservices and AI-Powered Applications";

export const resumeLocation = "Ahmedabad, Gujarat, India";

// **double asterisks** mark bold runs (parsed by both the PDF and DOCX builders).
export const resumeSummary =
  "Experienced Full Stack Developer with **5+ years of full-stack development experience** building scalable e-commerce, aviation, and AI-powered applications using Angular, Node.js, Python, and modern technologies. Strong expertise in designing REST APIs and Microservices Architecture, with solid knowledge of database management (MySQL, PostgreSQL, MongoDB, Redis) and payment gateway integration. Delivered **100+ REST APIs**, integrated **4 payment gateways**, and shipped **3 AI-powered solutions** using LangChain, LangGraph, and MCP, with AWS, Docker, and GitLab CI/CD Pipelines.";

export const resumeJob = {
  title: "Full Stack Developer",
  company: "iFlair Web Technologies Pvt. Ltd",
  period: "May 2021 - Present, Ahmedabad, India",
};

export const resumeEducation = [
  {
    title: "Bachelor of Engineering (B.E.), Computer Engineering",
    detail: "Om Engineering College, Junagadh, 2017 - 2021, CGPA: 8.52",
  },
  {
    title: "Higher Secondary Certificate (HSC), Science",
    detail: "Samarth International School, Junagadh, 2017",
  },
  {
    title: "Secondary School Certificate (SSC)",
    detail: "Shree Maruti Vidhyalay School, Chorvad, 2015",
  },
];
