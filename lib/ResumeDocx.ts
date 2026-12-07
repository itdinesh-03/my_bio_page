import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  HeadingLevel,
  LevelFormat,
  Packer,
  Paragraph,
  TextRun,
} from "docx";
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

// ATS-friendly layout: single column, no tables, no images, no header/footer,
// left-aligned text, A4 page, one font (Arial) and 10pt body text.
const FONT = "Arial";
const BODY_SIZE = 20; // half-points => 10pt
const ACCENT = "1F4E79";
const MUTED = "444444";
const TEXT = "111111";
const MARGIN = 792; // twips => 0.55 in on every side
const A4 = { width: 11906, height: 16838 };

function runs(
  text: string,
  options: { color?: string; size?: number; bold?: boolean } = {},
) {
  // "**bold**" markers (shared with the PDF builder) become bold runs.
  return text
    .split(/(\*\*[^*]+\*\*)/g)
    .filter(Boolean)
    .map((part) => {
      const isBold = part.startsWith("**") && part.endsWith("**");
      return new TextRun({
        text: isBold ? part.slice(2, -2) : part,
        bold: isBold || options.bold,
        color: options.color,
        size: options.size,
      });
    });
}

function link(text: string, url: string) {
  return new ExternalHyperlink({
    link: url,
    children: [
      new TextRun({ text, color: ACCENT, underline: {}, size: BODY_SIZE }),
    ],
  });
}

function sectionTitle(text: string) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    keepNext: true,
    children: [new TextRun({ text })],
  });
}

function bullet(text: string) {
  return new Paragraph({
    numbering: { reference: "resume-bullets", level: 0 },
    spacing: { after: 20 },
    children: runs(text),
  });
}

function entryTitle(text: string) {
  return new Paragraph({
    keepNext: true,
    children: [new TextRun({ text, bold: true })],
  });
}

function meta(text: string) {
  return new Paragraph({
    spacing: { after: 40 },
    children: [new TextRun({ text, color: MUTED })],
  });
}

function contactLine(label: string, value: ExternalHyperlink | string) {
  return new Paragraph({
    spacing: { after: 10 },
    children: [
      new TextRun({ text: `${label}: `, color: MUTED }),
      typeof value === "string"
        ? new TextRun({ text: value, color: MUTED })
        : value,
    ],
  });
}

export async function buildResumeDocx(): Promise<Buffer> {
  const configuredUrl = getSiteUrl();
  const siteUrl = /^https?:\/\/(?:localhost|127\.0\.0\.1)(?::\d+)?$/i.test(
    configuredUrl,
  )
    ? SITE_URL_FALLBACK
    : configuredUrl;
  const portfolioUrl = siteUrl.replace(/\/+$/, "");
  const linkedin = LINKEDIN.replace(/^https:\/\/www\./, "https://");
  const stripProtocol = (url: string) => url.replace(/^https?:\/\//, "");

  const children: Paragraph[] = [
    new Paragraph({
      spacing: { after: 40 },
      children: [
        new TextRun({
          text: resumeName,
          bold: true,
          size: 44,
          color: ACCENT,
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 80 },
      children: [new TextRun({ text: resumeRole, bold: true, size: 23 })],
    }),

    sectionTitle("Contact Information"),
    contactLine("Location", resumeLocation),
    contactLine("Email", link(EMAIL, `mailto:${EMAIL}`)),
    contactLine("Phone", link(PHONE, PHONE_LINK)),
    contactLine("LinkedIn", link(stripProtocol(linkedin), linkedin)),
    contactLine("GitHub", link(stripProtocol(GITHUB), GITHUB)),
    contactLine("Portfolio", link(stripProtocol(portfolioUrl), portfolioUrl)),

    sectionTitle("Professional Summary"),
    new Paragraph({ spacing: { after: 40 }, children: runs(resumeSummary) }),

    sectionTitle("Skills"),
    ...resumeSkills.map(([label, value]) => bullet(`**${label}:** ${value}`)),

    // sectionTitle("Soft Skills"),
    // ...softSkills.map(([label, value]) => bullet(`**${label}:** ${value}`)),

    sectionTitle("Professional Experience"),
    new Paragraph({
      keepNext: true,
      children: [
        new TextRun({ text: `${resumeJob.title} - `, bold: true }),
        new TextRun({ text: resumeJob.company, bold: true }),
      ],
    }),
    meta(resumeJob.period),
    ...experience.map(bullet),

    sectionTitle("Education"),
    ...resumeEducation.flatMap((item) => [
      entryTitle(item.title),
      meta(item.detail),
    ]),
  ];

  if (certifications.length > 0) {
    children.push(
      sectionTitle("Certifications"),
      ...certifications.map(
        (cert) =>
          new Paragraph({ spacing: { after: 40 }, children: runs(cert) }),
      ),
    );
  }

  children.push(sectionTitle("Projects"));
  for (const project of projects) {
    children.push(
      entryTitle(project.title),
      ...project.bullets.map(bullet),
      new Paragraph({
        spacing: { before: 20, after: 80 },
        indent: { left: 360 },
        children: [
          new TextRun({ text: "Technologies: ", bold: true, color: MUTED }),
          new TextRun({ text: project.technologies, color: MUTED }),
        ],
      }),
    );
  }
  children.push(
    new Paragraph({
      spacing: { before: 40 },
      children: [
        new TextRun({ text: "More case studies: ", bold: true }),
        link(
          `${stripProtocol(portfolioUrl)}/projects`,
          `${portfolioUrl}/projects`,
        ),
      ],
    }),
  );

  const doc = new Document({
    creator: resumeName,
    title: `${resumeName} - ${resumeJob.title} Resume`,
    subject: `${resumeJob.title} Resume`,
    styles: {
      default: {
        document: {
          run: { font: FONT, size: BODY_SIZE, color: TEXT },
          paragraph: { alignment: AlignmentType.LEFT, spacing: { line: 264 } },
        },
        heading1: {
          run: { font: FONT, size: 23, bold: true, color: ACCENT },
          paragraph: {
            alignment: AlignmentType.LEFT,
            spacing: { before: 160, after: 60 },
            border: {
              bottom: {
                style: BorderStyle.SINGLE,
                size: 8,
                space: 2,
                color: "C9D3DD",
              },
            },
          },
        },
      },
    },
    numbering: {
      config: [
        {
          reference: "resume-bullets",
          levels: [
            {
              level: 0,
              format: LevelFormat.BULLET,
              text: "\u2022",
              alignment: AlignmentType.LEFT,
              style: { paragraph: { indent: { left: 360, hanging: 220 } } },
            },
          ],
        },
      ],
    },
    sections: [
      {
        properties: {
          page: {
            size: A4,
            margin: {
              top: MARGIN,
              bottom: MARGIN,
              left: MARGIN,
              right: MARGIN,
            },
          },
        },
        children,
      },
    ],
  });

  return Packer.toBuffer(doc);
}
