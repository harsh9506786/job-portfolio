/**
 * Single source of truth for site-wide settings.
 * Replace the placeholder values below (or set the matching env vars) before launch.
 */

/** Digits only, with country code, no "+" — e.g. "919876543210". */
const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "917225037332";

const WHATSAPP_MESSAGE =
  "Hi Harshvardhan, I came across your portfolio and would like to connect.";

export const siteConfig = {
  name: "Harshvardhan",
  fullName: "Harshvardhan Sharma",
  jobTitle: "QA Engineer",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com").replace(
    /\/$/,
    "",
  ),
  locale: "en_IN",
  title:
    "Harshvardhan Sharma — QA Engineer | Manual & API Testing, SQL, CI/CD (JavaScript/TypeScript, Playwright)",
  description:
    "QA Engineer with hands-on manual functional, regression and UI testing, API testing with Postman, SQL data validation and CI/CD with GitHub Actions, plus JavaScript/TypeScript test automation with Playwright, on top of a full-stack background in React, Next.js and Node.js. Open to full-time roles.",
  keywords: [
    "QA Engineer",
    "manual testing",
    "API testing",
    "SQL",
    "CI/CD",
    "JavaScript",
    "TypeScript",
    "Playwright",
    "test automation",
    "manual tester",
    "software tester",
    "full stack developer",
    "React developer",
    "Node.js developer",
  ],
  whatsapp: {
    number: WHATSAPP_NUMBER,
    message: WHATSAPP_MESSAGE,
    /** True once the placeholder digits have been replaced. */
    isConfigured: !WHATSAPP_NUMBER.includes("X"),
  },
  /** Leave a value empty ("") to hide that contact option. */
  contact: {
    email:
      process.env.NEXT_PUBLIC_CONTACT_EMAIL ??
      "sharmaharshvardhan2805@gmail.com",
  },
  socials: [
    { label: "GitHub", href: "https://github.com/harsh9506786" },
    {
      label: "LinkedIn",
      href:
        process.env.NEXT_PUBLIC_LINKEDIN_URL ??
        "https://www.linkedin.com/in/harshvardhan-sharma-9782a7189",
    },
    { label: "Instagram", href: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "" },
  ].filter((s) => s.href.length > 0),
} as const;

export function getWhatsAppUrl(): string {
  const { number, message } = siteConfig.whatsapp;
  // encodeURIComponent leaves "'" untouched; encode it so the URL matches the spec exactly.
  const text = encodeURIComponent(message).replace(/'/g, "%27");
  return `https://wa.me/${number}?text=${text}`;
}