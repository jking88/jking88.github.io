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
          "Led an engineering team as it grew from 3 to 8 developers, onboarding and mentoring engineers, guiding architecture, and reviewing code while keeping delivery on schedule.",
          "Scaled electronic health record (EHR) integrations for the Marlo eye care platform, including RevolutionEHR and Eyefinity Encompass, to 100+ pilot practices, adding 150,000+ new patients and $4M+ in new sales.",
          "Strengthened Python-based EHR sync services on AWS (Lambda, SQS, EventBridge, API Gateway, ECS/Fargate) by improving retry logic and resolving root causes of failed patient syncs.",
          "Launched a pilot routing 400+ EHR product orders through Marlo to distributors, then cut the order failure rate by ~66% through improved product matching and patient/prescription syncing.",
          "Implemented automated order failure classification backed by a custom MongoDB collection for stakeholder reporting, paired with structured Datadog logging across Lambda and ECS to accelerate debugging.",
        ],
      },
      {
        label: "Software Engineer II, contractor via Hoylu",
        dates: "Aug 2022 — Apr 2025",
        bullets: [
          "Built a product returns process with Kotlin, Spring Boot, React, and AWS (S3, Lambda, SQS), designed for ~10,000 returns per year.",
          "Helped build an auto import workflow that uses AI data extraction to populate user orders from uploaded images.",
          "Expanded the Node.js price scraper to additional retailers for more competitive pricing.",
          "Analyzed 1M+ orders to quantify Marlo's value to eye care practices, using criteria such as total sales and orders placed outside office hours.",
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
      "Delivered 50+ Angular features, including data subject access request (DSAR) and data redaction tools.",
      "Wrote Jasmine unit tests that helped raise coverage across the application from 0% to 70%.",
      "Created a D3.js data lineage visualization that lets users trace how data connects across tables.",
    ],
    tech: ["Angular", "TypeScript", "RxJS", "D3.js", "Jasmine"],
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
