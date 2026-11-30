/**
 * Single source of truth for Kishore Kumar's verified profile, experience,
 * and resume details across the UI, resume section, and Spark AI chatbot.
 */
export const PROFILE = {
  name: "Kishore Kumar",
  role: "Quality Analyst",
  company: "Ratnam Solutions Private Limited",
  location: "Hyderabad",
  resumeHref: "/Kishore_Kumar_Resume.pdf",
  resumeFileName: "Kishore_Kumar_Resume.pdf",
  experience: {
    role: "Quality Analyst, Ratnam Solutions Private Limited (Hyderabad)",
    internPeriod: "18 Mar 2026 – 18 Jun 2026",
    fullTimePeriod: "18 Jun 2026 – Present",
    productsTested: [
      "HiKode (job application/professional networking platform)",
      "Vasista Matrimony (web + mobile)",
      "NSO/Belgian Waffle (Supply Chain Management web app)",
      "Vidyarthi Vikas Academy (EdTech web app)",
      "Burger King Mini Game",
    ],
    focus:
      "Manual testing, API testing (Postman), test design, JIRA, SQL, Playwright + TypeScript (upskilling toward SDET)",
  },
} as const;
