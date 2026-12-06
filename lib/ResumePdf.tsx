import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { EMAIL, GITHUB, LINKEDIN, PHONE } from "@/lib/data";
import { getSiteUrl, SITE_URL_FALLBACK } from "@/lib/seo";

const resumeSkills = [
  ["Programming Languages", "JavaScript, TypeScript, Python"],
  [
    "Frontend Development",
    "Angular, React.js, Next.js, Progressive Web Applications (PWA), Server-Side Rendering (SSR), HTML5, CSS3",
  ],
  [
    "Backend Development",
    "Node.js, Express.js, FastAPI, RESTful APIs, Microservices Architecture, System Design",
  ],
  [
    "AI & Generative AI",
    "Generative AI, AI Agents, LangChain, LangGraph, Model Context Protocol (MCP), Retrieval-Augmented Generation (RAG), OpenAI, Google Gemini",
  ],
  [
    "Databases & Search",
    "MySQL, PostgreSQL, MongoDB, Redis, Elasticsearch, Database Management, Vector Search",
  ],
  [
    "Cloud & DevOps",
    "AWS, Amazon S3, Docker, GitLab, GitLab CI/CD, GitHub, CI/CD Pipelines",
  ],
  [
    "Architecture & Integrations",
    "Third-Party API Integration, Payment Gateway Integration, Asynchronous Processing, Background Job Processing",
  ],
  ["Payment Technologies", "Stripe, PayPal, Razorpay and Mollie"],
] as const;

const experience = [
  "Developed and delivered 6+ Node.js microservices and 100+ RESTful APIs for a multi-vendor e-commerce platform, integrating admin, vendor, customer, scheduling, background job processing, and image-processing workflows across 5 stakeholder groups.",

  "Connected 4 third-party payment gateways—Stripe, PayPal, Razorpay, and Mollie—to Progressive Web Application (PWA) and Server-Side Rendering (SSR) storefronts, enabling reusable payment workflows and secure checkout processes.",

  "Designed and delivered COSMA, an aircraft fleet management system comprising 3 core modules using Angular 19 and Node.js, delivering real-time operational dashboards, work order management, and Role-Based Access Control (RBAC).",

  "Led Angular application modernization across 3 application types, upgrading and maintaining applications across Angular versions 16–22 while coordinating PWA, Server-Side Rendering (SSR), and storefront deployments.",

  "Engineered 3 AI-powered products covering Digital Twin platforms, tool-calling AI agents, and Retrieval-Augmented Generation (RAG) solutions using Python, Node.js, React.js, LangChain, LangGraph, Model Context Protocol (MCP), PostgreSQL, and MongoDB.",
];

const projects = [
  {
    title: "MindBank AI – AI-Powered Digital Twin Platform",
    bullets: [
      "Engineered an AI-powered Digital Twin platform integrating 3 AI technologies—OpenAI, ElevenLabs, and Tavus—for photorealistic avatars, voice cloning, and video generation, reducing simulation development time by 25%.",

      "Designed a 3-layer knowledge architecture with vector search and contextual retrieval, enabling real-time AI avatar conversations through 1 unified conversational interface.",

      "Developed two core B2B SaaS capabilities—organization management and Stripe subscription billing—to support recurring payment workflows.",

      "Engineered backend services using Python and FastAPI with PostgreSQL, integrating 3 external AI capabilities for conversational avatar experiences.",
    ],
    technologies:
      "Next.js, Python, FastAPI, OpenAI, Generative AI, LLMs, Vector Search, RAG, ElevenLabs, Tavus, Stripe, REST APIs",
  },
  {
    title: "E-Commerce – Multi-Vendor Print-on-Demand Platform",
    bullets: [
      "Designed a multi-vendor e-commerce ecosystem comprising 3 integrated applications: Angular-based admin/vendor portals and storefronts, and a Next.js-based product designer, supported by Node.js, Express.js REST APIs, MySQL, and MongoDB.",

      "Engineered an **asynchronous image processing and mockup generation pipeline** using Bull and Redis, enabling automated generation of campaign mockups and print-ready production files.",

      "Built a dedicated Node.js image processing service using **Sharp and AWS S3** for image transformation, optimization, and scalable cloud storage.",

      "Launched a **Progressive Web Application (PWA) and Server-Side Rendering (SSR)**-enabled storefront (Ophella), improving storefront performance, accessibility, and user experience.",

      "Enabled secure payment processing and flexible checkout experiences through **4 payment gateways**—Stripe, PayPal, Razorpay, and Mollie.",

      "Built scalable backend integrations using RESTful APIs, MongoDB, MySQL, Redis, and Elasticsearch to support e-commerce operations and product search.",
    ],
    technologies:
      " Angular, Next.js, Node.js, Express.js, REST APIs, MySQL, Sharp, AWS S3, Stripe, PayPal, Razorpay, PWA, SSR",
  },
  {
    title: "AskNova AI – Tool-Calling AI Agent Platform",
    bullets: [
      "Designed 1 AI agent integrating 3 capabilities—Google Gemini, RAG retrieval, and MCP tool calling—for intelligent responses and external tool execution.",

      "Implemented 2 memory layers—short-term conversational memory and long-term persistent memory—to maintain context across AI interactions.",

      "Established 2 Human-in-the-Loop approval workflows for sensitive operations, including email execution and memory writes.",

      "Enabled real-time Server-Sent Events (SSE) streaming and file attachment support for interactive AI conversations and document-based queries using React.js and Node.js.",

      "Automated AI agent orchestration using LangChain and LangGraph to manage multi-step workflows, tool execution, and state management.",
    ],
    technologies:
      "React.js, Node.js, LangChain, LangGraph, Model Context Protocol (MCP), Google Gemini, RAG, SSE, AI Agents, Human-in-the-Loop (HITL)",
  },
];

const styles = StyleSheet.create({
  page: {
    paddingTop: 22,
    paddingBottom: 12,
    paddingHorizontal: 34,
    fontFamily: "Helvetica",
    fontSize: 9.3,
    lineHeight: 1.28,
    color: "#111111",
  },
  header: {
    marginBottom: 4,
  },
  name: {
    marginBottom: 2,
    fontSize: 21,
    lineHeight: 1.2,
    letterSpacing: 0.3,
    color: "#1f4e79",
  },
  role: {
    marginTop: 0,
    marginBottom: 4,
    fontSize: 11.5,
    fontFamily: "Helvetica-Bold",
  },
  contact: {
    marginBottom: 1,
    fontSize: 9.2,
    color: "#444444",
  },
  section: {
    marginBottom: 2,
  },
  sectionTitle: {
    marginTop: 5,
    marginBottom: 3,
    paddingBottom: 2,
    borderBottomWidth: 1.5,
    borderBottomColor: "#c9d3dd",
    fontSize: 10.5,
    fontFamily: "Helvetica-Bold",
    letterSpacing: 0,
    color: "#1f4e79",
  },
  paragraph: {
    marginBottom: 2,
  },
  skillRow: {
    flexDirection: "row",
    marginBottom: 2,
  },
  skillLabel: {
    width: 92,
    fontFamily: "Helvetica-Bold",
  },
  skillValue: {
    flex: 1,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
  },
  rowTitle: {
    flex: 1,
    fontFamily: "Helvetica-Bold",
  },
  meta: {
    fontFamily: "Helvetica",
    color: "#444444",
  },
  date: {
    marginLeft: 12,
    fontSize: 9.2,
    color: "#444444",
  },
  bulletRow: {
    flexDirection: "row",
    marginBottom: 1,
    paddingLeft: 16,
  },
  bullet: {
    width: 10,
  },
  bulletText: {
    flex: 1,
  },
  technology: {
    marginTop: 2,
    marginBottom: 2,
    fontSize: 9.4,
    color: "#444444",
  },
  project: {
    marginBottom: 2,
  },
});

function BoldText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);

  return (
    <>
      {parts.map((part, index) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <Text
            key={`${index}-${part}`}
            style={{ fontFamily: "Helvetica-Bold" }}
          >
            {part.slice(2, -2)}
          </Text>
        ) : (
          <Text key={`${index}-${part}`}>{part}</Text>
        ),
      )}
    </>
  );
}

function SectionTitle({ children }: { children: string }) {
  return <Text style={styles.sectionTitle}>{children}</Text>;
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <View>
      {items.map((item) => (
        <View style={styles.bulletRow} key={item}>
          <Text style={styles.bullet}>-</Text>
          <Text style={styles.bulletText}>
            <BoldText text={item} />
          </Text>
        </View>
      ))}
    </View>
  );
}

export default function ResumePdf() {
  const configuredUrl = getSiteUrl();
  const siteUrl = /^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?$/i.test(
    configuredUrl,
  )
    ? SITE_URL_FALLBACK
    : configuredUrl;
  const portfolioUrl = siteUrl.replace(/\/+$/, "");
  const linkedin = LINKEDIN.replace(/^https:\/\/www\./, "https://");

  return (
    <Document
      title="Dinesh Bamaniya - Full Stack Developer Resume"
      author="Dinesh Bamaniya"
      subject="Full Stack Developer Resume"
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>Dinesh Bamaniya</Text>
          <Text style={styles.role}>
            Full Stack Developer - Angular, Node.js, Microservices and Python
          </Text>
          <Text style={styles.contact}>Location: Ahmedabad, India</Text>
          <Text style={styles.contact}>Email: {EMAIL}</Text>
          <Text style={styles.contact}>Phone: {PHONE}</Text>
          <Text style={styles.contact}>LinkedIn: {linkedin}</Text>
          <Text style={styles.contact}>
            GitHub: {GITHUB} | Portfolio: {portfolioUrl}
          </Text>
        </View>

        <View style={styles.section}>
          <SectionTitle>Professional Summary</SectionTitle>
          <Text style={styles.paragraph}>
            <BoldText text="Full Stack Developer with **5+ years of experience** building and delivering scalable web applications across e-commerce, aviation, and Generative AI domains. Skilled in **Angular, React.js, Next.js, Node.js, Express.js, Python, FastAPI, and AWS**, with expertise in microservices architecture, REST API development, database management, and cloud integrations. Delivered **100+ REST APIs, integrated 4 payment gateways, and engineered 3 AI-powered products** using OpenAI, Gemini, LangChain, LangGraph, MCP, and RAG. Focused on optimizing high-performance applications, AI-driven solutions, and reliable backend systems using modern technologies and scalable architectures." />
          </Text>
        </View>

        <View style={styles.section}>
          <SectionTitle>Skills</SectionTitle>
          {resumeSkills.map(([label, value]) => (
            <View style={styles.skillRow} key={label}>
              <Text style={styles.skillLabel}>{label}:</Text>
              <Text style={styles.skillValue}>{value}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <SectionTitle>Work Experience</SectionTitle>
          <View style={styles.row}>
            <Text style={styles.rowTitle}>
              Full Stack Developer{" "}
              <Text style={styles.meta}>
                - iFlair Web Technologies Pvt. Ltd
              </Text>
            </Text>
            <Text style={styles.date}>May 2021 - Present</Text>
          </View>
          <BulletList items={experience} />
        </View>

        <View style={styles.section}>
          <SectionTitle>Projects</SectionTitle>
          {projects.map((project) => (
            <View style={styles.project} key={project.title} wrap={false}>
              <View style={styles.row}>
                <Text style={styles.rowTitle}>{project.title}</Text>
              </View>
              <BulletList items={project.bullets} />
              <Text style={styles.technology}>
                <Text style={{ fontFamily: "Helvetica-Bold" }}>
                  Technologies:
                </Text>{" "}
                {project.technologies}
              </Text>
            </View>
          ))}
          <Text style={styles.paragraph}>
            <Text style={{ fontFamily: "Helvetica-Bold", color: "#111111" }}>
              More case studies:
            </Text>{" "}
            <Text style={{ fontFamily: "Helvetica-Bold", color: "#1f4e79" }}>
              {portfolioUrl}/projects
            </Text>
          </Text>
        </View>

        <View style={styles.section}>
          <SectionTitle>Education</SectionTitle>
          <View style={styles.row}>
            <Text style={styles.rowTitle}>
              Bachelor of Engineering (B.E.), Computer Engineering{" "}
              <Text style={styles.meta}>
                - Om Engineering College, Junagadh
              </Text>
            </Text>
            <Text style={styles.date}>2017 - 2021</Text>
          </View>
          <Text style={styles.paragraph}>CGPA: 8.52</Text>
          <View style={styles.row}>
            <Text style={styles.rowTitle}>
              HSC{" "}
              <Text style={styles.meta}>- Samarth International, Junagadh</Text>
            </Text>
            <Text style={styles.date}>2017</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.rowTitle}>
              SSC{" "}
              <Text style={styles.meta}>- Shree Maruti Vidhyalay, Chorvad</Text>
            </Text>
            <Text style={styles.date}>2015</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}
