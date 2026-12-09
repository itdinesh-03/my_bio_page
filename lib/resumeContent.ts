// Keep all resume text plain ASCII (no en/em dashes, pipes, or ampersands) so ATS parsers read it verbatim.
// Each category renders as its own bullet; skills within a category are comma-separated.
export const resumeSkills = [
  ["Programming Languages", "JavaScript, TypeScript, Python"],

  ["Frontend Development", "Angular, React.js, Next.js, HTML5, CSS3"],

  [
    "Backend Development",
    "Node.js, Express.js, NestJS, FastAPI, Python, REST APIs, Microservices",
  ],

  [
    "AI / Agents & Frameworks",
    "AI Agents, Agentic AI, LangChain, LangGraph, MCP (Model Context Protocol), RAG (Retrieval-Augmented Generation), Multi-Agent Systems, AI Workflows",
  ],

  [
    "AI Models & Platforms",
    "OpenAI, Claude (Anthropic), Gemini (Google), Grok (xAI)",
  ],

  ["AI Development Tools", "Cursor, GitHub Copilot, Lovable, Claude Code"],

  [
    "Generative & Multimodal AI",
    "ElevenLabs, Tavus, Text-to-Speech (TTS), Speech-to-Text (STT), Image Generation, Video Generation",
  ],

  [
    "Databases & Search",
    "PostgreSQL, MySQL, MariaDB, MongoDB, Redis, Elasticsearch, pgvector, Vector Search, Database Management",
  ],

  [
    "Cloud & DevOps",
    "AWS, Amazon S3, Docker, Docker Compose, Kubernetes, GitLab CI/CD, GitHub Actions, CI/CD Pipelines",
  ],

  ["Version Control", "Git, GitHub, GitLab"],

  [
    "Software Architecture",
    "Microservices Architecture, Scalable Applications, Third-Party API Integration, Background Job Processing, System Design",
  ],

  ["Payment Gateway Integration", "Stripe, PayPal, Razorpay, Mollie"],

  [
    "Professional Skills",
    "Technical Leadership, Cross-Functional Collaboration, Problem-Solving, Time Management, Technical Communication",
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
    "Delivered APIs supporting 5 stakeholder groups on a multivendor platform",
  ],
  [
    "Problem-Solving",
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
  "Built **100+ REST APIs** across **6+ Node.js and Express.js microservices** for a multivendor e-commerce platform, serving **5 stakeholder groups** (admin, vendor, customer, scheduling, and image workflows) on a single Microservices Architecture.",

  "Integrated **4 payment gateways** into PWA and SSR storefront checkouts, giving shoppers **4 payment options** from one shared integration.",

  "Developed COSMA, a **3-module** aircraft fleet management application on Angular 19, Node.js, and MySQL, covering real-time dashboards, work orders, and role-based access across **3 operational areas**.",

  "Led upgrades of **3 Angular applications** across **5 major versions** (16 to 22), coordinating PWA and SSR releases for **2 portal types** and the storefront.",

  "Optimized schemas and queries across **4 databases** (MySQL, PostgreSQL, MongoDB, and Redis) and powered catalog search with Elasticsearch.",

  "Engineered **3 AI-powered solutions** (digital twin, tool-calling agents, and RAG) using Python, FastAPI, LangChain, LangGraph, and Model Context Protocol (MCP), cutting digital-twin simulation development time by **25%**.",

  "Automated builds and deployments for **6+ services** by containerizing each service with Docker, hosting on AWS (S3, RDS), and running GitLab CI/CD Pipelines and GitHub Actions.",
];

export const projects = [
  {
    title: "MindBank AI - AI-Powered Digital Twin Platform",
    bullets: [
      "Delivered an AI digital twin platform using OpenAI for language and knowledge, ElevenLabs for voice cloning, and Tavus for video avatars.",

      "Enabled real-time voice and video conversations with AI digital twins.",

      "Structured a **3-layer knowledge architecture** (persona, learned knowledge, and documents) with pgvector search and contextual retrieval.",

      "Implemented Stripe subscriptions, minute-credit billing, and organization management for B2B customers.",

      "Built FastAPI backend services with PostgreSQL and Celery, integrating **3 external AI providers**.",
    ],
    technologies:
      "React, TypeScript, Python, FastAPI, PostgreSQL, pgvector, OpenAI, Generative AI, LLMs, Vector Search, ElevenLabs, Tavus, Stripe, Redis, REST APIs",
  },
  {
    title: "E-Commerce - Multivendor Print-on-Demand Platform",
    bullets: [
      "Architected a multivendor commerce ecosystem with Angular admin and storefronts plus a Next.js product customization tool.",

      "Implemented an asynchronous image pipeline with Bull and Redis for automated campaign mockups.",

      "Created a Node.js image service with Sharp and AWS S3 for transformation and scalable storage.",

      "Launched a **PWA and SSR storefront** (Ophella) for faster performance and better accessibility.",

      "Integrated scalable REST services with MongoDB, MySQL, Redis, and Elasticsearch to deliver fast product search.",
    ],
    technologies:
      "Angular, Next.js, Node.js, Express.js, REST APIs, Microservices, MySQL, MongoDB, Redis, Elasticsearch, Bull, Sharp, AWS S3, Payment Gateways, PWA, SSR",
  },
  {
    title: "AskNova AI - Tool-Calling AI Agent Platform",
    bullets: [
      "Created an AI agent combining Google Gemini, RAG retrieval, and MCP tool calling.",

      "Added short-term and long-term memory to keep context across AI conversations.",

      "Established **2 human-in-the-loop approval workflows** for email sending and memory writes.",

      "Enabled real-time SSE streaming and file attachments for document-based questions.",

      "Orchestrated multistep agent workflows with graph-based state management and tool execution.",
    ],
    technologies:
      "React.js, Node.js, Google Gemini, MongoDB, SSE, AI Agents, Human-in-the-Loop (HITL)",
  },
];

export const resumeName = "Dinesh Bamaniya";

export const resumeRole =
  "Full Stack Developer - Angular, Node.js, Python, Microservices and AI-Powered Applications";

export const resumeLocation = "Ahmedabad, Gujarat, India";

// **double asterisks** mark bold runs (parsed by both the PDF and DOCX builders).
export const resumeSummary =
  "Experienced Full Stack Developer with **5+ years of full-stack development experience** building scalable e-commerce, aviation, and AI-powered applications using Angular, Node.js, Python, and modern technologies. Strong expertise in building REST APIs and Microservices Architecture, with solid knowledge of database optimization and payment gateway integration. Delivered **100+ REST APIs**, integrated **4 payment gateways**, and shipped **3 AI-powered solutions**, with AWS, Docker, and GitLab CI/CD Pipelines.";

export const resumeJob = {
  title: "Full Stack Developer",
  company: "iFlair Web Technologies Pvt. Ltd.",
  period: "May 2021 - Present, Ahmedabad, India",
};

export const resumeEducation = [
  {
    title: "Bachelor of Engineering (BE), Computer Engineering",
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
