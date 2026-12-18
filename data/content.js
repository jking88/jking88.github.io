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
          "Scaled the EHR integrations to over 100 pilot practices, bringing in over 150,000 new patients and driving $4M+ in new sales.",
          "Launched product ordering at 4 of the pilot practices, processing EHR-created orders through each practice's distributor and sending tracking back to the EHR.",
          "Built the screens eye care practices use to set up their EHR integration in Marlo, from configuring mappings to tracking patients that failed to sync.",
          "Improved the EHR sync pipeline that normalizes and maps patient, order, and prescription data into Marlo, reducing production incidents and sync times.",
        ],
      },
      {
        label: "Software Engineer II, contractor via Hoylu",
        dates: "Aug 2022 — Apr 2025",
        bullets: [
          "Built a product returns process (Kotlin, Spring Boot, React, AWS S3, Lambda, and SQS) designed to support an expected volume of around 10,000 returns per year.",
          "Improved auto-import so uploaded images trigger AI-driven data extraction that fills in user orders automatically.",
          "Expanded the Node.js price scraper to cover more retailers for more competitive pricing.",
          "Analyzed large-scale order data to quantify the Marlo platform's value for eye care providers, and used Datadog to track down and resolve production bugs.",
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
      "Delivered 50+ features in Angular, supporting the company's rapid growth in the data privacy market.",
      "Built a D3.js data lineage visualization showing data connections between tables defined within Cosmos DB.",
      "Raised unit test coverage from 0% to the team's 70% requirement.",
      "Demoed new features weekly to 30+ coworkers and used their feedback to refine them before release.",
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
