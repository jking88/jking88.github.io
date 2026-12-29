// All site content lives here. Edit this file to update the website.
// TODO: replace every placeholder below with your real information.

export const profile = {
  name: "Jonathan King",
  role: "Software Engineer",
  pitch: "Full-stack engineer with 6+ years of experience building web and mobile products, from data privacy software to eye care commerce.",
  footer: `© ${new Date().getFullYear()} Jonathan King`,
};

// `logo` (optional, on experience and project entries) is a path to an image,
// e.g. "assets/logos/alcon.svg". Leave it out to show a monogram tile.

// Each entry is one company. Give it either `role` + `bullets`, or `stages`
// (each with its own label, dates, and bullets) when your role changed within
// the company. Stages are shown newest first.
export const experience = [
  {
    company: "Alcon",
    logo: "assets/logos/alcon.png",
    dates: "Aug 2022 — Present",
    stages: [
      {
        label: "Senior Software Engineer & Team Lead",
        dates: "May 2025 — Present",
        bullets: [
          "Led a team that grew from 3 to 8 developers integrating the Marlo eye care platform with electronic health record (EHR) systems, including RevolutionEHR and Eyefinity Encompass.",
          "Mentored engineers on technical decisions, reviewed their pull requests, and kept feature delivery on schedule.",
          "Scaled EHR integrations to 100+ pilot practices, adding 150,000+ new patients and $4M+ in new sales.",
          "Evolved and expanded the architecture of Python-based EHR integration services using AWS Lambda, SQS, EventBridge, API Gateway, and ECS/Fargate to sync patient, order, and prescription data across platforms.",
          "Launched a pilot routing 400+ EHR product orders through Marlo to distributors, then cut the order failure rate by ~66% through improved product matching and patient/prescription syncing.",
        ],
      },
      {
        label: "Software Engineer II, contractor via Hoylu",
        dates: "Aug 2022 — Apr 2025",
        bullets: [
          "Built a product returns process with Kotlin, Spring Boot, React, and AWS (S3, Lambda, SQS), designed for ~10,000 returns per year.",
          "Improved auto import functionality, enabling image uploads that trigger AI-driven data extraction, automatically populating user orders with the extracted information.",
          "Expanded the Node.js price scraper to additional retailers for more competitive pricing.",
          "Analyzed 1M+ orders and aggregated dollar values across key criteria to quantify Marlo's total value for eye care providers.",
          "Wrote Kotlin migration scripts to update data stored in MongoDB across all environments.",
        ],
      },
    ],
    tech: ["Python", "TypeScript", "React", "MongoDB", "Node.js", "AWS", "Kotlin", "Spring Boot", "Datadog", "Git", "GitLab", "Docker", "Jira", "Confluence"],
  },
  {
    role: "Software Engineer",
    company: "OneTrust",
    logo: "assets/logos/onetrust.png",
    dates: "Jul 2019 — Jun 2022",
    bullets: [
      "Delivered 50+ Angular features, contributing to the company's fast growth in the data privacy market.",
      "Raised unit test coverage across the application from 0% to 70%.",
      "Built a D3.js data lineage visualization that lets users trace how data connects across tables.",
      "Demoed features weekly to 30+ coworkers to gather feedback before deploying to production.",
    ],
    tech: ["Angular", "TypeScript", "RxJS", "D3.js"],
  },
];

export const projects = [
  {
    name: "DraftDay",
    logo: "assets/logos/draftday.png",
    dates: "Sep 2024 — Jan 2025",
    description:
      "An iOS fantasy football app where 300+ users compete weekly. I built new features and the scoring logic that runs weekly player drafts and accumulates scores to crown a winner at the end of the NFL season.",
    tech: ["TypeScript", "Node.js", "Firebase", "SwiftUI"],
    href: "", // TODO: link to repo or App Store page (leave empty to hide)
  },
];

// Shown as icon buttons in the hero.
// Entries with an empty `href` are hidden.
export const links = [
  { label: "Email", icon: "email", href: "mailto:jwking2112@gmail.com" },
  { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/in/jonathan-king-a77913111/" },
  { label: "GitHub", icon: "github", href: "https://github.com/jking88" },
];
