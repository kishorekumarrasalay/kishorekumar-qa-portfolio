import { portfolioData } from "@/data/portfolio";

export interface QaLink {
  label: string;
  href: string;
  download?: boolean;
}

export interface QaProjectCard {
  title: string;
  tags: string[];
  href: string;
  hrefLabel: string;
}

export interface QaMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  codeSnippet?: string;
  links?: QaLink[];
  cards?: QaProjectCard[];
  scrollTo?: string;
  /** Streamed LLM reply — skip typewriter animation */
  live?: boolean;
}

export interface Suggestion {
  label: string;
  query: string;
}

export const SUGGESTIONS: Suggestion[] = [
  { label: "👨 About Kishore", query: "Tell me about Kishore" },
  { label: "💼 Experience", query: "Tell me about Kishore's experience" },
  { label: "🛠️ Skills", query: "What are Kishore's skills?" },
  { label: "📁 Projects", query: "Show Kishore's projects" },
  { label: "🧇 Belgian Waffle", query: "Tell me about the NSO Belgian Waffle project" },
  { label: "🍔 Burger King Mini Game", query: "Tell me about the Burger King Mini Game project" },
  { label: "🤖 Automation Framework", query: "Tell me about Kishore's automation projects" },
  { label: "🎓 Education", query: "What is Kishore's educational background?" },
  { label: "🏆 Certifications", query: "What certifications does Kishore have?" },
  { label: "🌟 Why Hire Kishore?", query: "Why should I hire Kishore?" },
  { label: "🗺️ Learning Roadmap", query: "What is Kishore's learning roadmap?" },
  { label: "📄 Download Resume", query: "Download resume" },
  { label: "🕐 Availability", query: "Is Kishore available for work?" },
  { label: "📬 Contact", query: "How do I contact Kishore?" },
];

import { KB } from "@/data/kishore-knowledge";

const { site, about, experience, skills, portfolio, personalProjects, social } =
  portfolioData;

const PHONE_NUMBER = "+91 94909 46159";
const PHONE_HREF = "tel:+919490946159";

const PROJECT_TAGS: Record<string, string[]> = {
  "NSO — Belgian Waffle": ["Functional", "Regression", "Sanity"],
  HiKode: ["Manual Testing", "API Testing", "Bug Reports"],
  "Burger King Mini Game": ["Functional", "Exploratory", "Child Safety"],
};

function professionalCards(): QaProjectCard[] {
  return portfolio.projects.map((p) => ({
    title: p.title,
    tags: PROJECT_TAGS[p.title] ?? [p.tag],
    href: "#portfolio",
    hrefLabel: "View Project",
  }));
}

export function getWelcomeMessage(): QaMessage {
  return {
    id: "welcome",
    role: "assistant",
    text: `👋 Hi! I'm Kishore's Portfolio Assistant.\n\nI can answer questions about:\n✅ Professional Experience   ✅ QA Skills & Tools\n✅ Projects & Automation      ✅ Education & Certifications\n✅ Resume & Contact Details\n\nFeel free to type a question or click any suggestion below!`,
  };
}

export function getOutroMessage(): QaMessage {
  return {
    id: crypto.randomUUID(),
    role: "assistant",
    text: `Have a question or career opportunity for Kishore?\nFeel free to reach out via Email or LinkedIn.`,
    links: [
      { label: "📧 Email Kishore", href: `mailto:${social.email}` },
      { label: "💼 LinkedIn Profile", href: social.linkedin },
    ],
  };
}

function reply(
  text: string,
  extras?: Partial<Omit<QaMessage, "id" | "role" | "text">>
): QaMessage {
  return { id: crypto.randomUUID(), role: "assistant", text, ...extras };
}

// ── Extended Intent responses ──
const RESPONSES: Record<string, () => QaMessage> = {
  playwright: () =>
    reply(
      `Kishore builds E2E web automation using Playwright & TypeScript with the Page Object Model (POM).\nHere is a sample spec structure from his codebase:`,
      {
        codeSnippet: `// tests/e2e/checkout.spec.ts\nimport { test, expect } from '@playwright/test';\n\ntest('Verify cart checkout discount formula', async ({ page }) => {\n  await page.goto('/checkout');\n  await page.fill('#promo-code', 'WAFFLE20');\n  await page.click('#apply-btn');\n  await expect(page.locator('.cart-total')).toHaveText('₹599.97');\n});`,
        links: [
          { label: "View Skills", href: "#skills" },
          { label: "View Personal Projects", href: "#personal-projects" },
        ],
      }
    ),
  api: () =>
    reply(
      `Kishore performs robust API testing using Postman — verifying REST & SOAP endpoints, HTTP status codes, JSONPath schema assertions, and Bearer Token auth.\nSample test assertion:`,
      {
        codeSnippet: `// Postman Tests Tab\npm.test("Status code is 200 OK", function () {\n    pm.response.to.have.status(200);\n    pm.expect(pm.response.json().status).to.eql("success");\n});`,
        links: [
          { label: "View Skills", href: "#skills" },
        ],
      }
    ),
  manual: () =>
    reply(
      `Manual testing is Kishore's core expertise. He executes functional, regression, smoke, sanity, and exploratory testing across web applications, logging defects with full step-by-step documentation in Google Sheets.`,
      {
        links: [
          { label: "View Projects", href: "#portfolio" },
          { label: "View Skills", href: "#skills" },
        ],
      }
    ),

  skills: () => {
    const learning = skills.bentoCards
      .find((c) => c.id === "learning")
      ?.items.join(", ");
    return reply(
      `Kishore's core technical skills:\n\n• Testing Expertise: Manual, Functional, Regression, Smoke, Sanity, Exploratory, Integration, System, UAT, Test Case Design, Bug Reporting, Test Documentation\n• Programming: TypeScript\n• API & Data Validation: API Testing, Postman, REST/SOAP APIs, JSONPath, JSON Schema Validation, Bearer Token, OAuth 2.0, API Keys\n• Playwright Automation: Playwright with TypeScript, Page Object Model (POM), Test Automation, Automated Test Execution, Locators and Assertions, Test Reporting\n• Tools: Jira, Git, GitHub, VS Code, Google Sheets, Microsoft Excel\n\nCurrently learning: ${learning}`,
      { links: [{ label: "View Skills", href: "#skills" }] }
    );
  },
  automation: () => {
    const p = personalProjects.projects[0];
    const github = "githubUrl" in p && p.githubUrl ? p.githubUrl : social.github;
    return reply(
      `${p.title} (${p.status})\n\n${p.description}\n\nTech: ${p.techStack.join(", ")}`,
      {
        cards: [
          {
            title: p.title,
            tags: p.techStack.slice(0, 4),
            href: github,
            hrefLabel: "View GitHub Repo",
          },
        ],
      }
    );
  },
  personalProjects: () => {
    const p = personalProjects.projects[0];
    const github = "githubUrl" in p && p.githubUrl ? p.githubUrl : social.github;
    return reply(
      `${p.title} (${p.status})\n\n${p.description}`,
      {
        cards: [
          {
            title: p.title,
            tags: p.techStack.slice(0, 4),
            href: github,
            hrefLabel: "View Project",
          },
        ],
      }
    );
  },
  projects: () =>
    reply(`Here are the web applications Kishore has tested at Ratnam Solutions:`, {
      cards: professionalCards(),
      links: [{ label: "Personal Projects", href: "#personal-projects" }],
    }),
  certifications: () => {
    const certList =
      "items" in experience.certifications &&
      Array.isArray(experience.certifications.items)
        ? experience.certifications.items
            .map((c) => `🏆 ${c.title} (${c.issuer} — ${c.date})`)
            .join("\n")
        : "";
    return reply(
      `Completed Certifications:\n${certList}\n\n${experience.certifications.description}\n\nUpskilling Focus:\n• ${experience.certifications.tags.join("\n• ")}`,
      { links: [{ label: "View Experience & Certifications", href: "#experience" }] }
    );
  },
  phone: () =>
    reply(`Phone: ${PHONE_NUMBER}`, {
      links: [{ label: "Call Kishore", href: PHONE_HREF }],
    }),
  email: () =>
    reply(`Email: ${social.email}`, {
      links: [{ label: "Send Email", href: `mailto:${social.email}` }],
    }),
  github: () =>
    reply(
      `Kishore uses Git & GitHub for version control and automation repositories.\n\nGitHub Profile: ${social.github}`,
      { links: [{ label: "Open GitHub", href: social.github }] }
    ),
  jira: () =>
    reply(
      `Kishore uses Google Sheets daily for defect lifecycle management — writing detailed bug reports (Steps to reproduce, Expected vs Actual, Severity, Screenshots) and maintaining test logs.`,
      { links: [{ label: "View Skills", href: "#skills" }] }
    ),
  linkedin: () =>
    reply(`LinkedIn Profile: ${social.linkedin}`, {
      links: [{ label: "Open LinkedIn", href: social.linkedin }],
    }),
  contact: () =>
    reply(
      `I'd be happy to connect with you!\n\n📧 Email: ${social.email}\n💼 LinkedIn: Visit profile below\n💻 GitHub: Explore repositories\n\nKishore is actively open to Quality Analyst and SDET roles.`,
      {
        links: [
          { label: "📧 Email Me", href: `mailto:${social.email}` },
          { label: "💼 LinkedIn", href: social.linkedin },
          { label: "💻 GitHub", href: social.github },
          { label: "📄 Open CV (PDF)", href: "/cv.pdf" },
          { label: "⬇ Download CV", href: "/cv.pdf", download: true },
        ],
      }
    ),
  resume: () => {
    return reply(
      `Certainly! Here is Kishore Kumar R's resume (Quality Analyst with 6+ months experience at Ratnam Solutions):\n\n📄 **Kishore Kumar R — Quality Analyst Resume**\n• Current Role: Quality Analyst at Ratnam Solutions (Hyderabad)\n• Tested platforms: NSO Belgian Waffle, HiKode & Burger King Mini Game\n• Core Skills: Manual Testing, API Testing (Postman), Test Design, JIRA, SQL, Playwright + TS\n\nYou can click below to open the PDF directly in a new tab, or download it immediately to your device:`,
      {
        links: [
          { label: "📄 Open / View CV (PDF)", href: "/cv.pdf" },
          { label: "⬇ Download CV (PDF)", href: "/cv.pdf", download: true },
          { label: "Go to About Section", href: "#about" },
        ],
      }
    );
  },
  experience: () => {
    const jobs = experience.work.items
      .map((j) => `• ${j.title} @ ${j.company} (${j.period})\n  ${j.description}`)
      .join("\n\n");
    return reply(`Kishore's work experience (6 months total):\n\n${jobs}`, {
      links: [{ label: "View Experience", href: "#experience" }],
    });
  },
  education: () =>
    reply(
      `${about.education.degree}\n${about.education.college}\n${about.education.period}\n\n${about.education.summary}`,
      { links: [{ label: "View About", href: "#about" }] }
    ),
  about: () =>
    reply(
      `${site.name} is a ${site.role} at Ratnam Solutions Private Limited with hands-on experience in manual testing, specializing in functional, regression, smoke, sanity, and exploratory testing. Tested NSO Belgian Waffle (Supply Chain Management), HiKode (job application platform), and Burger King Mini Game (children's promotional web game). Continuously enhancing skills in REST API testing, Playwright, and TypeScript to build scalable automation solutions and advance toward an SDET role.`,
      {
        links: [
          { label: "View About", href: "#about" },
          { label: "Contact", href: "#contact" },
        ],
      }
    ),
  whyHire: () =>
    reply(
      `Here's why you should consider Kishore:\n\n${KB.whyHire.map((w) => `• ${w}`).join("\n")}`,
      {
        links: [
          { label: "📄 Open CV (PDF)", href: "/cv.pdf" },
          { label: "⬇ Download CV", href: "/cv.pdf", download: true },
          { label: "📬 Contact", href: "#contact" },
        ],
      }
    ),
  availability: () =>
    reply(
      `${KB.availability}\n\nBest ways to reach Kishore:\n📧 ${KB.email}\n💼 LinkedIn below`,
      {
        links: [
          { label: "📧 Email Kishore", href: `mailto:${KB.email}` },
          { label: "💼 LinkedIn", href: KB.linkedin },
        ],
      }
    ),
  learningRoadmap: () =>
    reply(
      `Kishore's current learning roadmap (SDET path):\n\n${KB.learningRoadmap
        .map((r) => `🔹 ${r.skill} [${r.status}]\n   Goal: ${r.goal}`)
        .join("\n\n")}`,
      { links: [{ label: "View Skills", href: "#skills" }] }
    ),
  belgianWaffle: () =>
    reply(
      `🧇 NSO — Belgian Waffle Supply Chain Management\n\nKishore owns testing across key modules for Belgian Waffle Co.:\n• Modules Tested: Store Creation, Middleware, and Invoice modules — plus Indent and Entries (Local/Company Purchase, Wastage, Return).\n• Testing Types: Functional, Regression, and Sanity testing.\n• Defect Tracking: Meticulous test cases and defect tracking in Google Sheets.\n• Automation: Playwright E2E cart checkout & discount logic validation.`,
      {
        links: [
          { label: "View in Portfolio", href: "#portfolio" },
        ],
      }
    ),
  hikode: () =>
    reply(
      `💼 HiKode Platform Testing & Automation\n\nHiKode is a job application and professional networking platform:\n• Manual Testing: Functional and exploratory testing on the web application.\n• API Testing: Validating endpoints and payload responses with Postman.\n• Automation Framework: Kishore is developing an independent E2E test automation framework using Playwright with TypeScript structured around the Page Object Model (POM).`,
      {
        links: [
          { label: "View in Portfolio", href: "#portfolio" },
          { label: "HiKode Automation Repo", href: "https://github.com/kishorekumarrasalay/hikode-playwright-automation" },
        ],
      }
    ),
  burgerKing: () =>
    reply(
      `🍔 Burger King Mini Game (Burger Storm)\n\nChildren's promotional web game played in stores while waiting for an order:\n• Modules Tested: Account & Registration, Recovery & Withdrawal, Parental Consent, Gameplay (14 worlds, scoring rules, power-ups, daily challenge), and Profile & Leaderboard.\n• Testing Types: Functional, exploratory, usability, offline behaviour, and child-safety compliance testing.\n• Track Record: 100 test cases designed, 30 defects logged, and 100+ manual game plays tracked in Google Sheets.`,
      {
        links: [
          { label: "View Case Study", href: "/projects/burger-king-mini-game" },
          { label: "View in Portfolio", href: "#portfolio" },
        ],
      }
    ),
  metrics: () =>
    reply(
      `📊 Kishore's QA Track Record & Metrics:\n\n• 🐞 Bugs Logged: ${KB.stats.bugsLogged}+ documented with clear reproduction steps & severity\n• 📋 Test Cases Written: ${KB.stats.testCasesWritten}+ covering positive, negative, and edge scenarios\n• 🚀 Products Tested: ${KB.stats.productsTested} live commercial web applications (NSO Belgian Waffle, HiKode & Burger King Mini Game)\n• ⏳ Experience: ${KB.stats.monthsExperience}+ months of hands-on QA experience at Ratnam Solutions`,
      {
        links: [
          { label: "View Experience", href: "#experience" },
          { label: "📄 Open CV (PDF)", href: "/cv.pdf" },
          { label: "⬇ Download CV", href: "/cv.pdf", download: true },
        ],
      }
    ),
  sampleBugReport: () =>
    reply(
      `🐞 Sample Bug Report\n\n**Bug ID:** BUG-042\n**Title:** Login fails with valid credentials on Safari\n\n**Description:**\nThe login form does not authenticate users with valid email/password on Safari v17.\n\n**Steps to Reproduce:**\n1. Open the app on Safari browser\n2. Enter a valid registered email\n3. Enter the correct password\n4. Click the 'Sign In' button\n\n**Expected Result:** User is redirected to the dashboard\n**Actual Result:** Page refreshes — no error shown, user not logged in\n\n**Severity:** High\n**Priority:** P1\n**Environment:** Safari 17.0, macOS Ventura 13.5\n**Reporter:** Kishore Kumar\n**Status:** Open`,
      { links: [{ label: "View Projects", href: "#portfolio" }] }
    ),
  sampleTestCases: () =>
    reply(
      `📋 Sample Test Cases — Login Feature\n\n| ID | Test Case | Type | Expected Result |\n|-----|-----------|------|----------------|\n| TC-01 | Valid email + valid password | Positive | Redirect to dashboard |\n| TC-02 | Valid email + wrong password | Negative | Show 'Incorrect password' error |\n| TC-03 | Unregistered email | Negative | Show 'Account not found' error |\n| TC-04 | Empty email field | Negative | Show 'Email is required' validation |\n| TC-05 | Empty password field | Negative | Show 'Password is required' validation |\n| TC-06 | SQL injection in email field | Edge | No crash; show generic error |\n| TC-07 | 300-char password input | Edge | Input capped or shows length error |\n| TC-08 | Login with caps-lock on | Edge | Show caps-lock warning (if applicable) |`,
      { links: [{ label: "View Projects", href: "#portfolio" }] }
    ),
};

// ── Intent definitions (priority order) ──
interface Intent {
  id: string;
  phrases?: string[];
  keywords?: string[];
}

const INTENTS: Intent[] = [
  { id: "playwright", keywords: ["playwright", "e2e", "cypress", "selenium"] },
  { id: "api", phrases: ["api testing"], keywords: ["api", "postman", "rest", "soap", "json"] },
  {
    id: "manual",
    phrases: ["manual testing"],
    keywords: ["manual", "functional", "regression", "smoke", "sanity", "exploratory"],
  },
  { id: "belgianWaffle", phrases: ["belgian waffle", "nso", "supply chain"], keywords: ["waffle", "nso"] },
  { id: "hikode", phrases: ["hikode", "job application platform"], keywords: ["hikode"] },
  { id: "burgerKing", phrases: ["burger king", "burger storm", "mini game"], keywords: ["burger"] },
  { id: "metrics", phrases: ["how many bugs", "track record", "statistics", "bugs logged", "test cases written", "stats"], keywords: ["metrics", "stats", "statistics", "numbers"] },
  { id: "jira", keywords: ["jira", "bug", "bugs", "defect", "defects", "ticket", "kanban"] },
  {
    id: "skills",
    phrases: ["what tools", "which tools", "tech stack", "tools does", "skills does", "what skills"],
    keywords: ["tools", "tool", "skills", "skill", "stack", "toolkit", "technologies"],
  },
  { id: "automation", phrases: ["automation framework", "show automation"], keywords: ["automation", "framework", "sdet"] },
  { id: "personalProjects", phrases: ["personal project", "personal projects", "own project", "side project", "own build"] },
  { id: "projects", phrases: ["qa projects", "show projects", "your projects", "tested projects"], keywords: ["projects", "project", "portfolio"] },
  { id: "certifications", keywords: ["certification", "certifications", "certificate", "certificates", "certified"] },
  { id: "experience", phrases: ["work experience"], keywords: ["experience", "career", "companies"] },
  { id: "education", keywords: ["education", "college", "degree", "study", "studied", "graduation"] },
  { id: "phone", phrases: ["contact number", "phone number"], keywords: ["phone", "mobile", "call", "whatsapp"] },
  { id: "email", keywords: ["email", "gmail", "mail"] },
  { id: "github", phrases: ["git hub", "git and github"], keywords: ["github", "git", "repo", "repository"] },
  { id: "linkedin", phrases: ["linked in"], keywords: ["linkedin"] },
  { id: "contact", phrases: ["contact details", "get in touch", "how to reach"], keywords: ["contact", "reach"] },
  { id: "resume", phrases: ["download resume", "download cv"], keywords: ["resume", "cv"] },
  { id: "whyHire", phrases: ["why hire", "why should i hire", "reason to hire"], keywords: ["hire"] },
  { id: "availability", phrases: ["available for work", "open to work", "job search"], keywords: ["availability", "available", "open"] },
  { id: "learningRoadmap", phrases: ["learning roadmap", "learning path", "study plan", "career roadmap"], keywords: ["roadmap", "learning", "plan"] },
  { id: "sampleBugReport", phrases: ["sample bug report", "example bug report", "bug report format"], keywords: [] },
  { id: "sampleTestCases", phrases: ["sample test cases", "example test cases", "test case format"], keywords: [] },
  {
    id: "about",
    phrases: ["about kishore", "about you", "tell me about", "who is kishore", "background"],
    keywords: ["about", "background", "intro", "summary", "profile"],
  },
];

const GREETINGS = new Set([
  "hi", "hii", "hiii", "hiya", "hey", "heyy", "hello", "helo", "yo", "sup", "greetings", "namaste",
]);

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp = Array.from({ length: m + 1 }, () => new Array<number>(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function isGreeting(norm: string, tokens: string[]): boolean {
  if (norm.startsWith("good morning") || norm.startsWith("good evening") || norm.startsWith("good afternoon")) {
    return true;
  }
  if (tokens.length > 3) return false;
  return tokens.some((t) => {
    if (GREETINGS.has(t)) return true;
    if (t.length >= 4 && levenshtein(t, "hello") <= 1) return true;
    return false;
  });
}

function scoreIntent(norm: string, tokens: string[], intent: Intent): number {
  let score = 0;
  for (const p of intent.phrases ?? []) {
    if (norm.includes(p)) score += 3;
  }
  const tokenSet = new Set(tokens);
  for (const k of intent.keywords ?? []) {
    if (tokenSet.has(k)) score += 1;
  }
  return score;
}

export function getAssistantReply(input: string): QaMessage {
  const norm = input.toLowerCase().trim();
  const tokens = norm.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);

  let bestId: string | null = null;
  let bestScore = 0;
  for (const intent of INTENTS) {
    const score = scoreIntent(norm, tokens, intent);
    if (score > bestScore) {
      bestScore = score;
      bestId = intent.id;
    }
  }

  if (bestId && bestScore > 0) {
    return RESPONSES[bestId]();
  }

  if (isGreeting(norm, tokens) || tokens.includes("help")) {
    return reply(
      `👋 Hi! Welcome to ${site.name}'s QA Portfolio.\nI can answer questions about my experience, QA skills, projects, certifications, or resume.`
    );
  }

  return reply(
    `Sorry, I can't answer questions outside ${site.name}'s portfolio. I'm here to help you explore my professional experience, QA skills, projects, resume, and contact details.`,
    {
      links: [
        { label: "About", href: "#about" },
        { label: "Skills", href: "#skills" },
        { label: "Projects", href: "#portfolio" },
        { label: "Contact", href: "#contact" },
      ],
    }
  );
}
