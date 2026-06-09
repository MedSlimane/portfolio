export type Project = {
  slug: string;
  name: string;
  href?: string;
  meta: string;
  summary: string;
  year: string;
  role: string;
  stack: string[];
  overview: string;
  highlights: string[];
};

export const projects: Project[] = [
  {
    slug: "samops",
    name: "SamOps",
    href: "https://samops.app",
    meta: "Next.js, Go, Node.js, Python, LLMs, AWS, Vercel",
    summary:
      "Agentic cloud FinOps platform that ingests cloud cost and usage signals, detects anomalies, and scans code or Terraform for optimization opportunities.",
    year: "2025",
    role: "Founder, full-stack engineer",
    stack: ["Next.js", "Go", "Node.js", "Python", "LLMs", "AWS", "Vercel"],
    overview:
      "SamOps is an agentic cloud FinOps platform. It ingests cloud cost and usage signals, detects spending anomalies as they happen, and scans application code and Terraform for concrete optimization opportunities, turning raw billing data into actionable engineering work.",
    highlights: [
      "Cost and usage ingestion pipeline across AWS accounts with anomaly detection on spend signals.",
      "LLM-powered agents that scan code and Terraform to surface optimization opportunities.",
      "Polyglot backend with Go and Node.js services and Python analysis workers.",
      "Next.js dashboard deployed on Vercel for visibility into spend and recommendations.",
    ],
  },
  {
    slug: "scribo",
    name: "Scribo",
    meta: "SwiftUI, Kotlin Jetpack Compose, NestJS, LLMs",
    summary:
      "Mobile lecture assistant for recording concepts, transcript chunking, idea highlighting, summaries, quizzes, and revision materials.",
    year: "2025",
    role: "Mobile and backend engineer",
    stack: ["SwiftUI", "Kotlin Jetpack Compose", "NestJS", "LLMs"],
    overview:
      "Scribo is a mobile lecture assistant for students. It records lectures, chunks transcripts into concepts, highlights key ideas, and generates summaries, quizzes, and revision materials so studying starts from structured notes instead of raw audio.",
    highlights: [
      "Native iOS app in SwiftUI and native Android app in Kotlin Jetpack Compose.",
      "Transcript chunking and idea highlighting driven by LLM workflows.",
      "Automatic generation of summaries, quizzes, and revision materials.",
      "NestJS backend coordinating recording, processing, and content generation.",
    ],
  },
  {
    slug: "dotenv-share",
    name: "dotenv-share",
    href: "https://dotenv-share.vercel.app",
    meta: "Next.js, Convex",
    summary:
      "Tool for securely sharing environment secrets with hashing and a local PIN layer.",
    year: "2024",
    role: "Designer and developer",
    stack: ["Next.js", "Convex"],
    overview:
      "dotenv-share is a small, focused tool for securely sharing environment secrets between developers. Secrets are hashed and protected behind a local PIN layer, so .env values never travel through chat apps in plain text.",
    highlights: [
      "Secure sharing flow with hashing and a local PIN layer on top.",
      "Real-time data layer built on Convex.",
      "Minimal Next.js interface designed to make the safe path the fast path.",
    ],
  },
  {
    slug: "confero",
    name: "Confero",
    meta: "Symfony, JavaFX",
    summary:
      "Web and desktop platform for professionals organizing seminars, bookings, transport, catering, and event services.",
    year: "2024",
    role: "Full-stack developer",
    stack: ["Symfony", "JavaFX"],
    overview:
      "Confero is a web and desktop platform for professionals organizing seminars. It covers the full event workflow: bookings, transport, catering, and supporting event services, in one coordinated system.",
    highlights: [
      "Web application built with Symfony covering bookings and event services.",
      "Companion JavaFX desktop client sharing the same domain model.",
      "End-to-end workflow from seminar setup to transport and catering logistics.",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: Project | undefined;
  next: Project | undefined;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return { previous: undefined, next: undefined };
  return {
    previous: projects[index - 1],
    next: projects[index + 1],
  };
}
