import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import { EMAIL, GITHUB, LINKEDIN, PHONE } from "@/lib/data";
import { getSiteUrl, SITE_URL_FALLBACK } from "@/lib/seo";

const resumeSkills = [
  ["Languages", "JavaScript, TypeScript, Python"],
  ["Frontend", "Angular, React.js, Next.js, PWA, SSR"],
  ["Backend", "Node.js, Express.js, FastAPI, REST APIs, Microservices Architecture, System Design"],
  ["AI / Agents", "AI-powered solutions, LangChain, LangGraph, MCP, RAG"],
  ["Database", "Database management, MySQL, PostgreSQL, MongoDB, Redis, Elasticsearch"],
  ["Cloud & Tools", "AWS, Docker, GitLab, GitLab CI/CD, GitHub"],
] as const;

const experience = [
  "Delivered 6+ Node.js microservices and 100+ REST APIs for a multi-vendor commerce platform, consolidating admin, vendor, customer, scheduling, queue, and image-processing workflows across 5 stakeholder groups.",
  "Integrated 5 payment gateways—Stripe, PayPal, Razorpay, Mollie, and CCAvenue—into PWA and SSR storefront checkouts, enabling 5 repeatable payment paths from a shared integration workflow.",
  "Engineered COSMA, a 3-module aircraft fleet system on Angular 19 and Node.js, covering real-time dashboards, work orders, and role-based access control for 3 core operational areas.",
  "Modernized delivery across 3 Angular application types and 5 framework releases (16–22), coordinating PWA and SSR releases across 2 portal types and storefront applications.",
  "Shipped 3 AI products across digital-twin, tool-calling, and RAG use cases using Python, Node.js, React.js, LangChain, LangGraph, MCP, PostgreSQL, and MongoDB.",
];

const projects = [
  {
    title: "E-Commerce - Multi-vendor Print-on-Demand Platform",
    bullets: [
      "Developed 3 connected commerce application surfaces—Angular portals/storefronts and a Next.js designer app—backed by Express REST APIs, MySQL, and MongoDB.",
      "Engineered an async image/mockup pipeline for 2 output types—campaign mockups and print files—using Bull + Redis and a dedicated Node.js Sharp/S3 service.",
      "Built PWA/SSR storefront (Ophella) with 5 payment gateways: Stripe, PayPal, Razorpay, Mollie, CCAvenue.",
    ],
    technologies:
      "Angular, Node.js, MongoDB, MySQL, Redis, Bull, Elasticsearch, AWS S3",
  },
  {
    title: "MindBank AI - AI Digital Twin Platform",
    url: "https://my.mindbank.ai",
    bullets: [
      "Constructed a live AI digital-twin product, integrating photorealistic avatars and voice/video cloning, leading to a 25% reduction in simulation development time for the team.",
      "Designed a 3-layer knowledge architecture with vector search and human-readable context, enabling real-time avatar conversations across 1 unified conversation experience.",
      "Established 2 core B2B capabilities—organization management and Stripe billing—to support paid subscription flows.",
    ],
    technologies:
      "Python, FastAPI, PostgreSQL, OpenAI, ElevenLabs, Tavus, Stripe",
  },
  {
    title: "AskNova AI - Tool-Calling Chat Agent",
    bullets: [
      "Built 1 AI agent with 3 integrations—Gemini, RAG retrieval, and MCP tools—supporting SSE streaming and file attachments.",
      "Enforced 2 memory layers—short-term and long-term—with human-in-the-loop approvals across 2 sensitive action types: email and memory writes.",
    ],
    technologies:
      "React.js, Node.js, LangChain, LangGraph, MCP, Gemini, MongoDB, RAG",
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

function SectionTitle({ children }: { children: string }) {
  return <Text style={styles.sectionTitle}>{children}</Text>;
}

function BulletList({ items }: { items: readonly string[] }) {
  return (
    <View>
      {items.map((item) => (
        <View style={styles.bulletRow} key={item}>
          <Text style={styles.bullet}>-</Text>
          <Text style={styles.bulletText}>{item}</Text>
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
            Full Stack Developer with 5+ years of experience leading the delivery of e-commerce, aviation, and AI products using Angular, Node.js, Python, and AWS. Strong problem-solving and communication skills, with ownership of 100+ REST APIs, 5 payment gateways, and 3 AI products.
          </Text>
        </View>

        <View style={styles.section}>
          <SectionTitle>Technical Skills</SectionTitle>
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
                {project.url && (
                  <Text style={styles.date}>URL: {project.url}</Text>
                )}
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
            More case studies: {portfolioUrl}/projects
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
