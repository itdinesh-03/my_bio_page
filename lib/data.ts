export const EMAIL = "bamaniyadinesh204@gmail.com";
export const PHONE = "+91 7096398595";
export const LINKEDIN = "https://www.linkedin.com/in/dinesh-bamaniya-b9b84a204";
export const GITHUB = "https://github.com/itdinesh-03";

export const skills: Record<string, string[]> = {
  Languages: ["JavaScript", "TypeScript", "Python"],
  Frontend: ["Angular", "React.js", "Next.js"],
  Backend: [
    "Node.js",
    "Express.js",
    "NestJS",
    "Python",
    "REST APIs",
    "Microservices Architecture",
  ],
  "AI / Agents & Frameworks": [
    "AI Agents",
    "Agentic AI",
    "LangChain",
    "LangGraph",
    "MCP (Model Context Protocol)",
    "RAG (Retrieval-Augmented Generation)",
    "Multi-Agent Systems",
    "AI Workflows",
  ],
  "AI Models & Platforms": ["OpenAI", "Claude", "Gemini", "Grok"],
  "AI Development Tools": [
    "Cursor",
    "GitHub Copilot",
    "Lovable",
    "Claude Code",
  ],
  "Generative & Multimodal AI": [
    "ElevenLabs",
    "Tavus",
    "Text-to-Speech (TTS)",
    "Speech-to-Text (STT)",
    "Image Generation",
    "Video Generation",
  ],
  Database: [
    "PostgreSQL",
    "MySQL",
    "MariaDB",
    "MongoDB",
    "Redis",
    "Elasticsearch",
    "Database management",
  ],
  Tools: [
    "Docker",
    "Kubernetes",
    "AWS",
    "GitLab",
    "GitLab CI/CD",
    "GitHub",
    "GitHub Actions",
  ],
  "Payment Gateways": ["Stripe", "PayPal", "Razorpay", "Mollie"],
};

export const work = [
  "Delivered 6+ Node.js microservices and 100+ REST APIs for a multi-vendor commerce platform, consolidating admin, vendor, customer, scheduling, queue, and image-processing workflows across 5 stakeholder groups.",
  "Integrated 4 payment gateways—Stripe, PayPal, Razorpay, and Mollie—into PWA and SSR storefront checkouts, enabling 4 repeatable payment paths from shared integration workflows.",
  "Engineered COSMA, a 3-module aircraft fleet system on Angular 19 and Node.js, covering real-time dashboards, work orders, and role-based access control for 3 core operational areas.",
  "Modernized delivery across 3 Angular application types and 5 framework releases (16–22), coordinating PWA and SSR releases across 2 portal types and storefront applications.",
  "Shipped 3 AI products across digital-twin, tool-calling, and RAG use cases using Python, Node.js, React.js, LangChain, LangGraph, MCP, PostgreSQL, and MongoDB.",
];

export type Project = {
  name: string;
  slug: string;
  tag: string;
  stack: string[];
  points: string[];
  /** Short case-study intro for detail pages. */
  summary: string;
  /** Measurable or qualitative outcome. */
  outcome: string;
  url?: string;
  github?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    name: "E-Commerce",
    slug: "ecommerce",
    tag: "Multi-vendor Print-on-Demand",
    stack: [
      "Angular",
      "Node.js",
      "MongoDB",
      "MySQL",
      "Redis",
      "Bull",
      "Elasticsearch",
      "AWS S3",
    ],
    points: [
      "Designed a multi-vendor e-commerce ecosystem with Angular admin/vendor portals and storefronts, plus a Next.js product designer, supported by Node.js, Express.js, MySQL, and MongoDB",
      "Engineered an asynchronous image processing and mockup pipeline using Bull and Redis for automated campaign mockups and print-ready production files",
      "Built a dedicated Node.js image service with Sharp and AWS S3 for image transformation, optimization, and scalable cloud storage",
      "Launched a PWA and SSR-enabled storefront (Ophella) to improve performance, accessibility, and user experience",
      "Enabled secure checkout through 4 payment gateways—Stripe, PayPal, Razorpay, and Mollie",
      "Built scalable REST API integrations with MongoDB, MySQL, Redis, and Elasticsearch for commerce operations and product search",
    ],
    summary:
      "Designed a multi-vendor e-commerce ecosystem comprising 3 integrated applications: Angular-based admin/vendor portals and storefronts, and a Next.js-based product designer, supported by Node.js, Express.js REST APIs, MySQL, and MongoDB.",
    outcome:
      "Delivered scalable commerce operations with REST APIs, Redis/Bull background processing, Sharp-based image transformations, AWS S3 storage, PWA/SSR storefronts, and 4 payment gateways.",
  },
  {
    name: "MindBank AI",
    slug: "mindbank-ai",
    tag: "AI Digital Twin Platform",
    stack: [
      "React",
      "TypeScript",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "OpenAI",
      "ElevenLabs",
      "Tavus",
      "Stripe",
      "Redis",
      "pgvector",
    ],
    points: [
      "Delivered an AI digital twin platform using OpenAI for language and knowledge, ElevenLabs for voice cloning, and Tavus for video avatars.",

      "Enabled real-time voice and video conversations with AI digital twins.",

      "Structured a **3-layer knowledge architecture** (persona, learned knowledge, and documents) with pgvector search and contextual retrieval.",

      "Implemented Stripe subscriptions, minute-credit billing, and organization management for B2B customers.",

      "Built FastAPI backend services with PostgreSQL, integrating **3 external AI providers**.",
    ],
    summary:
      "An AI-powered digital twin platform using OpenAI for language and knowledge, ElevenLabs for voice cloning, and Tavus for video avatars, with real-time voice and video conversations.",
    outcome:
      "Delivered real-time twin conversations, a 3-layer knowledge architecture with pgvector retrieval, B2B organization management, and Stripe subscriptions with minute-credit billing.",
  },
  {
    name: "DocChat AI",
    slug: "docchat-ai",
    tag: "Document Q&A / RAG",
    stack: [
      "Angular",
      "Python",
      "FastAPI",
      "LangGraph",
      "PostgreSQL",
      "pgvector",
      "Gemini",
    ],
    points: [
      "Upload PDF/DOCX/TXT and ask grounded questions with source citations",
      "Hybrid dense + full-text retrieval, section-aware chunking, local BGE embeddings",
      "LangGraph specialist agents per document with SSE-streamed answers",
    ],
    summary:
      "Upload documents and ask grounded questions. Hybrid retrieval (dense + full-text), section-aware chunking, and LangGraph agents stream answers with citations.",
    outcome:
      "Production-ready RAG stack with citations, streaming, and per-document specialist agents.",
  },
  {
    name: "AskNova AI",
    slug: "asknova-ai",
    tag: "Tool-Calling Chat Agent",
    stack: [
      "React.js",
      "Node.js",
      "LangChain",
      "LangGraph",
      "MCP",
      "Gemini",
      "MongoDB",
      "RAG",
    ],
    points: [
      "Designed 1 AI agent integrating Google Gemini, RAG retrieval, and MCP tool calling for intelligent responses and external tool execution",
      "Implemented 2 memory layers—short-term conversational memory and long-term persistent memory—to maintain context across AI interactions",
      "Established 2 human-in-the-loop approval workflows for sensitive operations, including email execution and memory writes",
      "Enabled real-time SSE streaming and file attachment support for interactive AI conversations and document queries",
      "Automated agent orchestration using LangChain and LangGraph for multi-step workflows, tool execution, and state management",
    ],
    summary:
      "A tool-calling AI agent integrating Google Gemini, RAG retrieval, MCP tools, dual memory, SSE streaming, file attachments, and human-in-the-loop approvals.",
    outcome:
      "Enabled safer interactive AI conversations and multi-step tool workflows with contextual memory and gated execution for sensitive actions.",
  },
  {
    name: "AI Data Comparison Agent",
    slug: "ai-data-comparison",
    tag: "Document & Dataset Diff",
    stack: [
      "React.js",
      "Python",
      "FastAPI",
      "Gemini",
      "PostgreSQL",
      "sentence-transformers",
    ],
    points: [
      "Compare PDF/DOCX/TXT versions with Gemini analysis and encrypted storage",
      "JSON dataset deep-diff, duplicate detection, and semantic similarity matching",
      "Side-by-side / unified views plus signed PDF comparison reports",
    ],
    summary:
      "Compare document versions and JSON datasets with Gemini analysis, semantic matching, dual diff views, and signed PDF reports.",
    outcome:
      "Faster review cycles for document/dataset changes with exportable comparison reports.",
  },
  {
    name: "COSMA",
    slug: "cosma",
    tag: "Aircraft Fleet Management",
    stack: ["Angular 19", "Node.js", "TypeORM", "MySQL", "JWT", "Kendo UI"],
    points: [
      "Maintenance, component tracking, compliance",
      "Real-time analytics, work orders, RBAC",
      "Excel import/export, PDF generation, multi-language",
    ],
    summary:
      "Aircraft fleet management: maintenance, component tracking, compliance, work orders, RBAC, and real-time analytics on Angular + Node.",
    outcome:
      "Operational dashboards with multi-language support, Excel import/export, and PDF generation for field teams.",
  },
  {
    name: "MissingLink's Middleware",
    slug: "missinglink-middleware",
    tag: "Document Signing Integration",
    stack: ["Node.js", "React.js", "MySQL", "Clio", "Legalesign"],
    points: [
      "Legalesign ↔ Clio secure document flow",
      "Automated retrieval, status updates, and uploads",
      "React UI with search and filters",
    ],
    summary:
      "Middleware connecting Legalesign and Clio so signed documents flow securely with automated status updates and a searchable React UI.",
    outcome:
      "Reduced manual legal-ops handoffs between signing and practice-management systems.",
  },
  {
    name: "Movie Tickets Booking",
    slug: "movie-tickets",
    tag: "Booking UX",
    stack: ["Angular", "Bootstrap"],
    points: [
      "Seat selection with real-time availability",
      "Secure payment processing",
    ],
    summary:
      "Cinema booking UX with seat maps, live availability, and secure payment checkout built in Angular.",
    outcome: "Live booking experience with seat selection and payments.",
    url: "https://kinobox.si/",
  },
  {
    name: "Credit Card Management",
    slug: "credit-card-management",
    tag: "FinTech UI",
    stack: ["Angular", "Bootstrap"],
    points: [
      "Secure auth and encryption",
      "Transaction history and spending analysis",
    ],
    summary:
      "FinTech UI for card management: secure auth, encrypted data handling, transaction history and spending insights.",
    outcome:
      "Clear cardholder dashboard for balances, history, and spend analysis.",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** Best CV / PDF picks — together cover Angular, React, Node, Python, AI, and DBs. */
export const cvProjectSlugs = [
  "ecommerce",
  "mindbank-ai",
  "asknova-ai",
] as const;

export function getCvProjects(): Project[] {
  return cvProjectSlugs
    .map((slug) => getProject(slug))
    .filter((p): p is Project => Boolean(p));
}

export const education = [
  [
    "B.E. Computer Engineering",
    "Om Engineering College, Junagadh",
    "2021 · CGPA 8.52",
  ],
  ["HSC", "Samarth International, Junagadh", "2017"],
  ["SSC", "Shree Maruti Vidhyalay, Chorvad", "2015"],
];

export const PHONE_LINK = "tel:7096398595";
export const yearsOfExperience = () =>
  Math.floor(
    (Date.now() - new Date("2021-05-10").getTime()) / (365.25 * 864e5),
  );
