import {
  Document,
  Font,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import { EMAIL, GITHUB, LINKEDIN, PHONE, PHONE_LINK } from "@/lib/data";
import {
  certifications,
  experience,
  projects,
  resumeEducation,
  resumeJob,
  resumeLocation,
  resumeName,
  resumeRole,
  resumeSkills,
  resumeSummary,
  // softSkills,
} from "@/lib/resumeContent";
import { getSiteUrl, SITE_URL_FALLBACK } from "@/lib/seo";

// Disable automatic hyphenation so words like "Elasticsearch" or "MongoDB"
// are never split with a hyphen across lines (ATS keyword matching would miss them).
Font.registerHyphenationCallback((word) => [word]);

// Uniform 40pt (~0.55 in) margins on all sides, within the 0.5-1 in ATS range.
// Body text is 10pt or larger for readability and ATS compatibility.
const styles = StyleSheet.create({
  page: {
    paddingTop: 40,
    paddingBottom: 40,
    paddingHorizontal: 40,
    fontFamily: "Helvetica",
    fontSize: 10,
    lineHeight: 1.3,
    color: "#111111",
  },
  header: {
    marginBottom: 4,
  },
  name: {
    marginBottom: 2,
    fontSize: 22,
    fontFamily: "Helvetica-Bold",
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
    fontSize: 10,
    color: "#444444",
  },
  section: {
    marginBottom: 2,
  },
  sectionTitle: {
    marginTop: 8,
    marginBottom: 3,
    paddingBottom: 2,
    borderBottomWidth: 1.5,
    borderBottomColor: "#c9d3dd",
    fontSize: 11.5,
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
  company: {
    fontFamily: "Helvetica-Bold",
    color: "#111111",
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
    fontSize: 10,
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
  // minPresenceAhead moves the heading to the next page when there isn't room
  // for the content after it, so a heading is never stranded at a page bottom.
  return (
    <Text style={styles.sectionTitle} minPresenceAhead={60}>
      {children}
    </Text>
  );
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
          <Text style={styles.name}>{resumeName}</Text>
          <Text style={styles.role}>{resumeRole}</Text>
        </View>

        <View style={styles.section}>
          <SectionTitle>Contact Information</SectionTitle>
          {/* One labeled contact per line in a single column so ATS parsers
              and copy/paste keep each detail separate. */}
          <Text style={styles.contact}>Location: {resumeLocation}</Text>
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
            <BoldText text={resumeSummary} />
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

        {/* <View style={styles.section}>
          <SectionTitle>Soft Skills</SectionTitle>
          <BulletList
            items={softSkills.map(([label, value]) => `**${label}:** ${value}`)}
          />
        </View> */}

        {/* Title, company, and dates stay in one text flow; a right-aligned
            date column is extracted out of order by ATS parsers. */}
        <View style={styles.section}>
          <SectionTitle>Professional Experience</SectionTitle>
          <Text style={styles.entryTitle}>
            {resumeJob.title} -{" "}
            <Text style={styles.company}>{resumeJob.company}</Text>
          </Text>
          <Text style={[styles.meta, styles.paragraph]}>
            {resumeJob.period}
          </Text>
          <BulletList items={experience} />
        </View>

        <View style={styles.section}>
          <SectionTitle>Education</SectionTitle>
          {resumeEducation.map((item) => (
            <View key={item.title} wrap={false}>
              <Text style={styles.entryTitle}>{item.title}</Text>
              <Text style={[styles.meta, styles.paragraph]}>{item.detail}</Text>
            </View>
          ))}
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
