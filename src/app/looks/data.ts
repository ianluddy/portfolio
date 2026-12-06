// Shared sample content for the look & feel mock-ups (subset of the real site).

export const profile = {
  first: "Ian",
  last: "Luddy",
  title: "Software Engineer",
  tagline: "Building software at the speed of thought with AI",
  location: "Galway, Ireland",
  status: "Available for contract work",
  email: "ianluddy@gmail.com",
  github: "github.com/ianluddy",
  linkedin: "linkedin.com/in/ianluddy",
};

export const about = [
  "I'm a full-stack engineer from Galway who's been coding since 2008. I build across the stack, from backend systems to the interfaces people use.",
  "These days I work AI-first. I use Claude Code for engineering, Claude Design for UI, and Conductor to orchestrate a fleet of agents in parallel across different tasks. Directing that work frees me to go deeper on architecture and on finding the right solution to the problem.",
  "Outside work I'm usually hanging out with the family, dialling in coffee, playing the banjo, or walking the dog.",
];

export const experience = [
  { date: "2025 — Now", role: "Senior Web Engineer", company: "Fin (formerly Intercom)", blurb: "High-performance experiences across Intercom and its AI pivot to Fin — CMS, localisation, AEO, observability and Claude skills." },
  { date: "2019 — 2025", role: "Senior Web Engineer", company: "Zendesk", blurb: "Led experimentation across sites with ~2M monthly visitors: 400+ A/B tests, 16 languages, EMEA & APAC leadership." },
  { date: "2016 — 2019", role: "Senior Full Stack Developer", company: "Total Digital", blurb: "Lead developer on client projects from concept to production, including Enterprise Ireland and DPD." },
  { date: "2015 — 2016", role: "Senior Back End Developer", company: "Qualio", blurb: "Lead Python developer on a SaaS Quality Management platform for pharma and life sciences." },
  { date: "2011 — 2015", role: "Lead Developer", company: "Arts Alliance Media", blurb: "Led the Screenwriter team — a theatre management system running on 40,000+ cinema screens." },
];

export const projects = [
  { title: "Cuplift", url: "cuplift.app", tagline: "AI-powered filter coffee brewing companion", stack: ["NextJS", "Claude AI", "Neon", "Drizzle"] },
  { title: "Fin", url: "fin.ai", tagline: "Marketing site for Intercom's AI agent product", stack: ["NextJS", "Vercel", "Sanity", "Eppo"] },
  { title: "Intercom", url: "intercom.com", tagline: "Marketing site for the leading customer service platform", stack: ["NextJS", "Contentful", "Datadog"] },
  { title: "Zendesk", url: "zendesk.com", tagline: "2M monthly visitors across 16 languages", stack: ["NextJS", "Optimizely", "AWS"] },
  { title: "Screenwriter", url: "artsalliancemedia.com", tagline: "Theatre management on 40,000+ cinema screens", stack: ["Python", "Postgres", "Hardware"] },
];

export const panels = ["Home", "About", "Experience", "Projects"] as const;
