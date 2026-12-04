import type { Metadata } from "next";
import { EMAIL, GITHUB, LINKEDIN } from "@/lib/data";

export const SITE_URL_FALLBACK = "https://dinesh-bamaniya.vercel.app";

/** Canonical site origin — set NEXT_PUBLIC_SITE_URL (or SITE_URL) in production. */
export function getSiteUrl(): string {
  const fromEnv = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    ""
  ).replace(/\/$/, "");
  if (fromEnv) return fromEnv;

  const vercel =
    process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, "")}`;

  return SITE_URL_FALLBACK;
}

export const SITE_NAME = "Dinesh Bamaniya";
/** Aim for ~50–60 chars so SERP titles fill the slot without truncation. */
export const SITE_TITLE_DEFAULT =
  "Dinesh Bamaniya — Full Stack & AI Developer in Ahmedabad";
/** Aim for ~150–160 chars for SERP snippets and SEO auditors. */
export const SITE_DESCRIPTION =
  "Dinesh Bamaniya is a Full Stack & AI Developer in Ahmedabad — Angular, React, Node.js, Python, LangGraph. Hire for web apps, AI agents, and RAG projects.";

export const SITE_KEYWORDS = [
  "Dinesh Bamaniya",
  "Full Stack Developer",
  "AI Developer",
  "Angular",
  "React",
  "Node.js",
  "Python",
  "FastAPI",
  "LangGraph",
  "LangChain",
  "Ahmedabad",
  "Freelance Developer",
];

/** Square avatar used in UI (~288×288 WebP, retina-ready). */
export const PROFILE_IMAGE = "/profile-v2.webp";
/** Open Graph / Twitter share image (1200×630 PNG for broad crawler support). */
export const OG_IMAGE = "/og-image.png";

export function pageMetadata({
  title,
  description,
  path = "/",
  noIndex = false,
}: {
  title: string;
  description: string;
  path?: string;
  noIndex?: boolean;
}): Metadata {
  const url = path === "/" ? "/" : path;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      // Single-locale site: declare en + x-default so hreflang audits pass.
      languages: {
        en: url,
        "x-default": url,
      },
    },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: [
        {
          url: OG_IMAGE,
          width: 1200,
          height: 630,
          alt: SITE_NAME,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE],
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

/** Person + WebSite JSON-LD for rich results. */
export function personJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: { "@id": `${siteUrl}/#person` },
        inLanguage: "en",
        sameAs: [LINKEDIN, GITHUB],
        // Real on-site action (no search UI) — contact CTA rather than a fake SearchAction.
        potentialAction: {
          "@type": "CommunicateAction",
          name: "Contact Dinesh Bamaniya",
          target: `${siteUrl}/#contact`,
        },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: SITE_NAME,
        url: siteUrl,
        image: `${siteUrl}${PROFILE_IMAGE}`,
        email: EMAIL,
        jobTitle: "Full Stack & AI Developer",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Ahmedabad",
          addressCountry: "IN",
        },
        sameAs: [LINKEDIN, GITHUB],
        knowsAbout: [
          "Full-stack web development",
          "Angular",
          "React",
          "Node.js",
          "Python",
          "FastAPI",
          "AI agents",
          "RAG",
          "LangGraph",
          "LangChain",
        ],
      },
    ],
  };
}
