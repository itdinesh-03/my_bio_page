import {
  Document,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import { EMAIL, GITHUB, LINKEDIN, PHONE, PHONE_LINK } from "@/lib/data";
import { getSiteUrl, SITE_URL_FALLBACK } from "@/lib/seo";

// Keep all resume text plain ASCII (no en/em dashes, pipes, or ampersands) so ATS parsers read it verbatim.
// Each category renders as its own bullet; skills within a category are comma-separated.
const resumeSkills = [
  ["Programming Languages", "JavaScript, TypeScript, Python"],
  ["Frontend", "Angular, React.js, Next.js, PWA, SSR, HTML5, CSS3"],
  ["Backend", "Node.js, Express.js, FastAPI, REST APIs, Microservices"],
  [
    "AI",
    "AI Agents, LangChain, LangGraph, Model Context Protocol (MCP), RAG, OpenAI, Gemini",
  ],
  [
    "Databases",
    "MySQL, PostgreSQL, MongoDB, Redis, Elasticsearch, Vector Search",
  ],
  [
    "Cloud and DevOps",
    "AWS, Amazon S3, Docker, Docker Compose, Kubernetes, GitLab CI/CD, GitHub Actions, GitHub, CI/CD Pipelines",
  ],
  [
    "Architecture",
    "Third-Party API and Payment Gateway Integration, Background Job Processing",
  ],
  ["Payments", "Stripe, PayPal, Razorpay, Mollie"],
] as const;

// Add certificates as one line each, e.g. "AWS Certified Developer - Associate, Amazon Web Services (2024)".
// The section is hidden while this list is empty.
const certifications: string[] = [];

const experience = [
  "Built 6+ Node.js microservices and 100+ REST APIs supporting 5 stakeholder groups on a multi-vendor commerce platform.",

  "Designed scalable system architectures and implemented CI/CD pipelines using GitLab CI/CD and GitHub Actions to automate deployments.",

  "Integrated 4 payment gateways (Stripe, PayPal, Razorpay, Mollie) into PWA and SSR storefront checkouts.",

  "Designed COSMA, a 3-module aircraft fleet system on Angular 19 and Node.js, with real-time dashboards and RBAC.",

  "Led upgrades of 3 Angular applications across 5 major versions (16 to 22), coordinating PWA and SSR releases.",

  "Engineered 3 AI products (digital twin, tool-calling agents, RAG) using Python, LangGraph, and MCP.",
];

const projects = [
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
      "Next.js, Python, FastAPI, OpenAI, Generative AI, LLMs, Vector Search, RAG, ElevenLabs, Tavus, Stripe, REST APIs",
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
      "Angular, Next.js, Node.js, Express.js, REST APIs, MySQL, Sharp, AWS S3, Stripe, PayPal, Razorpay, PWA, SSR",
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
  entryTitle: {
    fontFamily: "Helvetica-Bold",
  },
  meta: {
    fontFamily: "Helvetica",
    color: "#444444",
  },
  // The bullet glyph lives in the same Text run as its content; a separate
  // bullet element gets extracted out of order by ATS parsers.
  bulletItem: {
    marginBottom: 1,
    paddingLeft: 20,
    textIndent: -6,
  },
  technology: {
    marginTop: 1,
    marginBottom: 2,
    paddingLeft: 14,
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
        <Text style={styles.bulletItem} key={item}>
          {"• "}
          <BoldText text={item} />
        </Text>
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
  // Plain-text display (no protocol) for ATS; Link keeps each item clickable.
  const stripProtocol = (url: string) => url.replace(/^https?:\/\//, "");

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
        </View>

        <View style={styles.section}>
          <SectionTitle>Contact Information</SectionTitle>
          {/* One labeled contact per line in a single column so ATS parsers
              and copy/paste keep each detail separate. */}
          <Text style={styles.contact}>Location: Ahmedabad, India</Text>
          <Text style={styles.contact}>
            {"Email: "}
            <Link src={`mailto:${EMAIL}`}>{EMAIL}</Link>
          </Text>
          <Text style={styles.contact}>
            {"Phone: "}
            <Link src={PHONE_LINK}>{PHONE}</Link>
          </Text>
          <Text style={styles.contact}>
            {"LinkedIn: "}
            <Link src={linkedin}>{stripProtocol(linkedin)}</Link>
          </Text>
          <Text style={styles.contact}>
            {"GitHub: "}
            <Link src={GITHUB}>{stripProtocol(GITHUB)}</Link>
          </Text>
          <Text style={styles.contact}>
            {"Portfolio: "}
            <Link src={portfolioUrl}>{stripProtocol(portfolioUrl)}</Link>
          </Text>
        </View>

        <View style={styles.section}>
          <SectionTitle>Professional Summary</SectionTitle>
          <Text style={styles.paragraph}>
            <BoldText text="Full Stack Developer with **5+ years** building scalable web applications in e-commerce, aviation, and Generative AI. Delivered **100+ REST APIs**, integrated **4 payment gateways**, and shipped **3 AI-powered products**. Focused on reliable backend systems and AI-driven products." />
          </Text>
        </View>

        <View style={styles.section}>
          <SectionTitle>Skills</SectionTitle>
          <BulletList
            items={resumeSkills.map(
              ([label, value]) => `**${label}:** ${value}`,
            )}
          />
        </View>

        {/* Title, company, and dates stay in one text flow; a right-aligned
            date column is extracted out of order by ATS parsers. */}
        <View style={styles.section}>
          <SectionTitle>Professional Experience</SectionTitle>
          <Text style={styles.entryTitle}>
            Full Stack Developer -{" "}
            <Text style={styles.meta}>iFlair Web Technologies Pvt. Ltd</Text>
          </Text>
          <Text style={[styles.meta, styles.paragraph]}>
            May 2021 - Present, Ahmedabad, India
          </Text>
          <BulletList items={experience} />
        </View>

        <View style={styles.section}>
          <SectionTitle>Education</SectionTitle>
          <Text style={styles.entryTitle}>
            Bachelor of Engineering (B.E.), Computer Engineering
          </Text>
          <Text style={[styles.meta, styles.paragraph]}>
            Om Engineering College, Junagadh, 2017 - 2021, CGPA: 8.52
          </Text>
          <Text style={styles.entryTitle}>
            Higher Secondary Certificate (HSC), Science
          </Text>
          <Text style={[styles.meta, styles.paragraph]}>
            Samarth International School, Junagadh, 2017
          </Text>
          <Text style={styles.entryTitle}>
            Secondary School Certificate (SSC)
          </Text>
          <Text style={[styles.meta, styles.paragraph]}>
            Shree Maruti Vidhyalay School, Chorvad, 2015
          </Text>
        </View>

        {certifications.length > 0 && (
          <View style={styles.section}>
            <SectionTitle>Certifications</SectionTitle>
            {certifications.map((cert) => (
              <Text key={cert} style={styles.paragraph}>
                {cert}
              </Text>
            ))}
          </View>
        )}

        <View style={styles.section}>
          <SectionTitle>Projects</SectionTitle>
          {projects.map((project) => (
            <View style={styles.project} key={project.title} wrap={false}>
              <Text style={styles.entryTitle}>{project.title}</Text>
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
            <Link
              src={`${portfolioUrl}/projects`}
              style={{ fontFamily: "Helvetica-Bold", color: "#1f4e79" }}
            >
              {stripProtocol(portfolioUrl)}/projects
            </Link>
          </Text>
        </View>
      </Page>
    </Document>
  );
}
