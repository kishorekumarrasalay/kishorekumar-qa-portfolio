/**
 * =============================================================================
 * PORTFOLIO CONTENT — edit this file to update your entire website
 * =============================================================================
 *
 * You do NOT need to change component files (.tsx) for content updates.
 * Just edit the values below, save, and refresh your browser.
 *
 * Tips:
 * - Profile photo: replace `public/profile.jpg`
 * - CV / cover letter: add `public/cv.pdf` and `public/cover-letter.pdf`
 * - To add a work job, portfolio project, or personal project: copy an existing
 *   item in the array and change the text
 * - To hide a nav link: remove that entry from `navLinks`
 * =============================================================================
 */

/** Returns the number of months since the given start date (default: first day as intern). */
export function getMonthsExperience(startDateStr = "2026-03-18"): number {
  const start = new Date(startDateStr);
  const now = new Date();
  const diffInDays = (now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
  return Math.max(1, Math.round(diffInDays / 30.4375));
}

export const portfolioData = {
  // ----- Site-wide (name, logo, SEO, footer) -----
  site: {
    name: "Kishore Kumar",
    role: "Quality Analyst",
    logo: "KK",
    profileImage: "/profile.jpg",
    copyrightYear: 2027,
    meta: {
      title: "Kishore Kumar | Manual QA Tester & Aspiring SDET | Hyderabad",
      description:
        "Manual QA Tester in Hyderabad. Functional, regression and API testing with Postman. Building Playwright + TypeScript automation toward an SDET role.",
    },
  },

  // ----- Top navigation -----
  navLinks: [
    { label: "Home", href: "/#home" },
    { label: "About", href: "/#about" },
    { label: "Experience", href: "/#experience" },
    { label: "Skills", href: "/#skills" },
    {
      label: "Personal Projects",
      mobileLabel: "Projects",
      href: "/#personal-projects",
    },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/#contact" },
  ],

  // ----- Social links (used in hero & contact) -----
  social: {
    linkedin: "https://www.linkedin.com/in/kishorekumarrasalay",
    github: "https://github.com/kishorekumarrasalay",
    email: "kishorekumarrasalay05@gmail.com",
  },

  // ----- Home / Hero section -----
  hero: {
    tagline: "Manual Tester | API Testing | Moving toward SDET",
    bio: "I test web applications at Ratnam Solutions Private Limited, including NSO Belgian Waffle, HiKode, and Burger King Mini Game, covering functional, regression, smoke, sanity and exploratory testing. I log and track defects in Google Sheets and test REST APIs with Postman. I am building Playwright + TypeScript automation skills through a personal project to grow into an SDET role.",
    roleCycle: [
      "Quality Analyst",
    ],
    typewriterLines: [
      "Testing... ✓ Passed",
      "Regression Suite... ✓ Passed",
      "Bug #247... 🔍 Investigating",
    ],
  },

  // ----- Metrics band (below hero) — computed dynamically where needed -----
  metrics: {
    items: [
      { label: "Bugs logged", value: 200, suffix: "+", prefix: "" },
      { label: "Test cases written", value: 250, suffix: "+", prefix: "" },
      { label: "Products tested", value: 3, suffix: "", prefix: "" },
      // NOTE: "Months experience" is rendered from getMonthsExperience() in MetricsBand
      { label: "Months experience", value: 10, suffix: "+", prefix: "" },
    ],
  },

  // ----- About section -----
  about: {
    sectionTitle: "About Me",
    whoIAm: {
      title: "Who I Am",
      paragraphs: [
        "I started my QA journey as an intern in March 2026 and moved into a full-time Quality Analyst role in June 2026. Day to day I run functional, regression, smoke, sanity and exploratory tests, write clear test cases, and report reproducible bugs. I test APIs manually with Postman and I am learning Playwright with TypeScript so I can automate the checks I run by hand.",
      ],
    },
    downloads: [
      {
        label: "Download CV",
        href: "/Kishore_Kumar_Resume.pdf",
        openInNewTab: true,
      },
    ],
    education: {
      title: "Education",
      degree:
        "Bachelor of Technology in Electronics and Communication Engineering",
      college:
        "Rajeev Gandhi Memorial College of Engineering and Technology",
      period: "2018 – 2022",
      summary:
        "Built a strong analytical and problem-solving foundation that carried into a career in software quality.",
    },
    coreCompetenciesTitle: "Core Competencies — Present & Future",
    coreCompetencies: [
      {
        label: "Functional, Regression, Exploratory, E2E & UAT Testing",
        horizon: "Present" as const,
      },
      {
        label: "Test Case Design (BVA / EP) & Clear Bug Reporting",
        horizon: "Present" as const,
      },
      {
        label: "REST API Testing (Postman), SQL & Tracking (JIRA / Sheets)",
        horizon: "Present" as const,
      },
      {
        label: "Playwright with TypeScript & Page Object Model (POM)",
        horizon: "Future" as const,
      },
      {
        label: "API Test Automation & CI/CD Pipelines (GitHub Actions)",
        horizon: "Future" as const,
      },
      {
        label: "Generative AI for Test Case, Data & QA Assistance",
        horizon: "Future" as const,
      },
    ],
  },

  // ----- Experience & Certifications -----
  experience: {
    sectionTitle: "Experience & Certifications",
    work: {
      title: "Work Experience",
      items: [
        {
          title: "Quality Analyst (Full-Time)",
          company: "Ratnam Solutions Private Limited",
          period: "Jun 2026 – Present",
          bullets: [
            "Perform functional, regression, smoke, sanity and exploratory testing on NSO Belgian Waffle, HiKode, and Burger King Mini Game web platforms.",
            "Test REST APIs manually using Postman.",
            "Write test cases and track defects and test documentation in Google Sheets.",
            // [TODO: add one real, measurable result here — e.g. "Reduced critical escapes by X% over N sprints"]
          ],
          description: "",
        },
        {
          title: "Quality Analyst Intern",
          company: "Ratnam Solutions Private Limited",
          period: "Mar 2026 – Jun 2026",
          bullets: [],
          description:
            "Learned core QA fundamentals including SDLC/STLC, test case writing, and defect lifecycle management while contributing to web application testing.",
        },
      ],
    },
    certifications: {
      title: "Certifications & Currently Learning",
      description:
        "Actively upskilling in Playwright with TypeScript automation, AI testing agents, and future-ready QA & SDET workflows.",
      tags: [
        "Playwright with TypeScript",
        "AI Testing Agents",
        "Future QA & SDET",
      ],
      items: [
        {
          title: "MasterClass Software Testing with Jira & Agile - Be a QA Lead",
          issuer: "Udemy",
          instructor: "Rahul Shetty Academy",
          date: "Nov 30, 2026",
          duration: "10.5 total hours",
          credentialId: "UC-f8cd6907-b1ca-4124-bb45-9644d4a2b2b4",
          credentialUrl:
            "https://ude.my/UC-f8cd6907-b1ca-4124-bb45-9644d4a2b2b4",
        },
        {
          title: "Learn Generative AI for Software Testing",
          issuer: "Udemy",
          instructor: "Pavan Kumar",
          date: "Aug 17, 2026",
          duration: "9 total hours",
          credentialId: "UC-d029426d-bcbd-4a57-bad6-1f0962aba653",
          credentialUrl:
            "https://ude.my/UC-d029426d-bcbd-4a57-bad6-1f0962aba653",
        },
      ],
    },
  },

  // ----- Technical Skills — three focused pillars -----
  skills: {
    sectionTitle: "Technical Skills",
    bentoCards: [
      {
        id: "testing",
        title: "Manual Testing",
        icon: "testing" as const,
        items: [
          "Functional Testing",
          "Regression Testing",
          "Smoke & Sanity Testing",
          "Exploratory Testing",
          "End-to-End Testing",
          "UI & Usability Testing",
          "UAT Testing",
          "Test Case Design (BVA / EP)",
          "Bug Reporting & Defect Lifecycle",
          "Test Documentation & Release Reports",
          "API Testing (Postman)",
          "REST APIs",
          "SQL",
          "JIRA",
          "Chrome DevTools",
          "Google Sheets & Excel",
        ],
      },
      {
        id: "playwright",
        title: "Automation",
        icon: "playwright" as const,
        items: [
          "Playwright with TypeScript",
          "Page Object Model (POM)",
          "E2E Test Automation",
          "Locators & Assertions",
          "Allure & HTML Reports",
          "Postman API Automation",
          "Git & GitHub",
          "VS Code",
        ],
      },
      {
        id: "learning",
        title: "Future — AI & SDET",
        icon: "learning" as const,
        learning: true,
        badge: "Future",
        items: [
          "Generative AI for Test Case Design",
          "AI-Assisted Test Data Generation",
          "AI Bug Reporting & Documentation",
          "AI Testing Agents & Script Assistance",
          "Advanced Playwright Frameworks",
          "CI/CD Pipelines (GitHub Actions)",
          "SOAP APIs & API Keys",
          "OAuth 2.0, JSONPath & Schema Validation",
        ],
      },
    ],
  },

  // ----- Projects (work products you tested) -----
  portfolio: {
    sectionTitle: "Projects",
    projects: [
      {
        title: "NSO — Belgian Waffle",
        slug: "nso-belgian-waffle",
        description:
          "End-to-end Supply Chain Management web application for Belgian Waffle Co., supporting store onboarding, billing, inventory movement, and POS data sync across outlets.",
        tag: "Web",
        bullets: [
          "Owned testing across Store Creation, Middleware integration, and Invoice calculation & GST modules.",
          "Covered Indent and Entries workflows including Local/Company Purchase, Wastage, and Return stock updates.",
          "Executed functional, regression, and sanity testing with structured test cases and defects tracked in Google Sheets.",
        ],
      },
      {
        title: "HiKode",
        slug: "hikode",
        description:
          "Job application and professional networking web platform connecting candidates and recruiters. Tested core user journeys and backend REST APIs to ensure stable release cycles.",
        tag: "Web",
        bullets: [
          "Tested user registration, login, profile management, job search, application submission, and networking flows.",
          "Executed manual REST API testing in Postman across GET, POST, PUT, and DELETE endpoints with status & payload validation.",
          "Performed functional, regression, smoke, sanity, and exploratory testing with QA release reports and defects tracked in Google Sheets.",
        ],
      },
      {
        title: "Burger King Mini Game",
        slug: "burger-king-mini-game",
        description:
          "Interactive in-store promotional web game (Burger Storm) integrated into the ordering flow — whenever a customer orders an item, the app navigates them into the game to play at the store while waiting for their order.",
        tag: "Web",
        bullets: [
          "Owned testing across Account and Registration, Parental Consent, Leaderboard, and Gameplay modules.",
          "Covered 14 worlds, scoring rules, power-ups, daily challenges, offline behaviour, and Settings & Privacy screens.",
          "Executed functional, exploratory, usability, and compliance testing with 100 test cases designed and 30 defects tracked in Google Sheets.",
        ],
      },
    ],
  },

  // ----- Testimonials -----
  testimonials: {
    sectionTitle: "Recommendations",
    items: [
      {
        quote:
          "Kishore is thorough, reliable, and always documents defects with clear steps to reproduce. A strong asset on release cycles.",
        name: "Manager (placeholder)",
        role: "Engineering Lead",
      },
      {
        quote:
          "He brings a calm, detail-oriented approach to exploratory testing and catches edge cases others miss.",
        name: "Colleague (placeholder)",
        role: "QA Peer",
      },
      {
        quote:
          "Great collaborator — communicates bug severity well and follows through until verification is complete.",
        name: "LinkedIn Recommendation (placeholder)",
        role: "Product Team",
      },
    ],
  },

  // ----- Personal Projects (your own builds) -----
  personalProjects: {
    sectionTitle: "Personal Projects",
    projects: [
      {
        title: "HiKode Test Automation Framework",
        status: "In Progress" as const,
        githubUrl:
          "https://github.com/kishorekumarrasalay/hikode-playwright-automation",
        description:
          "A self-driven automation testing project built on HiKode, a job application and professional networking platform. As a Manual Tester by profession, I started this project independently to build hands-on automation skills and work toward transitioning into an SDET role.",
        buildingTitle: "What I'm Building",
        building: [
          "End-to-end UI test automation using Playwright with TypeScript",
          "Framework structured around the Page Object Model (POM) for scalability and maintainability",
          "Covering key HiKode workflows such as login, registration, job search, and application flows",
          "Planning to extend into API testing using Playwright's request context",
        ],
        whyTitle: "Why This Project",
        why: "While my current role focuses on manual testing (functional, regression, smoke, and exploratory testing across web applications), I wanted to apply automation concepts to a real, practical application rather than just tutorials — so I chose HiKode as my testing ground.",
        currentFocusTitle: "Current Focus",
        currentFocus:
          "Actively adding new test cases, refining the framework structure, and improving reusability of components.",
        progressTitle: "Progress",
        // [TODO: To show the Progress block, provide real non-null values below:
        //  - testCasesAutomated: number of test cases automated (e.g. 25)
        //  - workflowsCovered: workflows covered (e.g. "Login, Registration, Job Search")
        //  - lastUpdated: last updated date (e.g. "October 2026")
        // The block is automatically hidden while any of these values remain null]
        progress: {
          testCasesAutomated: null as number | null, // test cases automated (add number here)
          workflowsCovered: null as string | null,   // workflows covered (add string here)
          lastUpdated: null as string | null,        // last updated (add string here)
        },
        techStackTitle: "Tech Stack",
        techStack: [
          "Playwright",
          "TypeScript",
          "Page Object Model",
          "API Testing (Planned)",
        ],
      },
    ],
  },

  // ----- Contact -----
  contact: {
    sectionTitle: "Get In Touch",
    subtitle:
      "Feel free to reach out for opportunities, collaborations, or a friendly hello.",
    emailCta: "Email Me",
    copyEmailLabel: "Copy Email",
    copyEmailSuccess: "Copied!",
    items: [
      {
        label: "Email",
        value: "kishorekumarrasalay05@gmail.com",
        href: "mailto:kishorekumarrasalay05@gmail.com",
        type: "email" as const,
        emoji: "📧",
      },
      {
        label: "Phone",
        value: "+91 94909 46159",
        href: "tel:+919490946159",
        type: "phone" as const,
        emoji: "📱",
      },
      {
        label: "LinkedIn",
        value: "kishorekumarrasalay",
        href: "https://www.linkedin.com/in/kishorekumarrasalay",
        type: "linkedin" as const,
        emoji: "💼",
      },
      {
        label: "GitHub",
        value: "kishorekumarrasalay",
        href: "https://github.com/kishorekumarrasalay",
        type: "github" as const,
        emoji: "🐙",
      },
      {
        label: "Location",
        value: "Hyderabad, Telangana, India",
        href: null,
        type: "location" as const,
        emoji: "📍",
      },
    ],
  },
} as const;

// Convenience exports (components use portfolioData directly)
export type PersonalProjectStatus = "In Progress" | "Completed" | "Planned";
