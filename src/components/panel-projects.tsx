"use client";

import { useState, useEffect } from "react";
import { MetricText } from "./metric-text";
import { ProjectPreview } from "./project-preview";

// Screenshot shown beside the cursor when a project row is hovered (desktop).
const previews: Record<string, string> = {
  Zendesk: "/image/zen-xs.webp",
  "Enterprise Ireland": "/image/adv-xs.webp",
  "Weir & Sons": "/image/weir-xs.webp",
  Qualio: "/image/qual-xs.webp",
  DPD: "/image/dpd-xs.webp",
  "Health Connect": "/image/hc-xs.webp",
  Screenwriter: "/image/tms-xs.webp",
  Cuplift: "/image/cuplift-xs.webp",
  "Dylan Luddy": "/image/dylan-xs.webp",
  "Ian & Claire": "/image/wed-xs.webp",
  "Baked Goodes": "/image/baked-xs.webp",
  "Health Services Staffs Credit Union": "/image/hss-xs.webp",
  "Member First Credit Union": "/image/mfcu-xs.webp",
  Sparebace: "/image/bare-xs.webp",
};

interface Project {
  title: string;
  url: string;
  urlLabel: string;
  tagline: string;
  /** Headline figure, shown on its own line under the tagline */
  metric?: string;
  description: string[];
  stack: string[];
}

const projects: Project[] = [
  {
    title: "Zendesk",
    url: "https://www.zendesk.com",
    urlLabel: "zendesk.com",
    tagline: "Marketing site for Zendesk",
    metric: "2M monthly visitors across 16 languages",
    description: [
      "Next.js marketing site for Zendesk's customer service and CRM platform, attracting 2 million monthly visitors across 16 localised languages — running on AWS, experimentation and personalisation via Optimizely, analytics via Hotjar, with full observability via Datadog and Sentry.",
    ],
    stack: ["Claude Code", "Cursor", "NextJS", "React", "Optimizely", "Adobe Target", "Storybook", "Hotjar", "AWS", "Docker"],
  },
  {
    title: "Intercom",
    url: "https://www.intercom.com",
    urlLabel: "intercom.com",
    tagline: "Marketing site for the leading customer service platform",
    metric: "600k monthly visitors",
    description: [
      "Next.js marketing site for Intercom's customer service platform, attracting 600k monthly visitors — high-velocity feature shipping with Claude Code and Conductor, experimentation with Eppo, content management through Contentful, hosted and deployed on Vercel, with full observability via Datadog and Sentry.",
    ],
    stack: ["Claude Code", "Conductor", "NextJS", "Vercel", "Tailwind", "Eppo", "Datadog", "Sentry", "Contentful"],
  },
  {
    title: "Fin",
    url: "https://fin.ai",
    urlLabel: "fin.ai",
    tagline: "Marketing site for Intercom's AI agent",
    metric: "200k monthly visitors",
    description: [
      "Next.js marketing site for Intercom's AI agent product, attracting 200k monthly visitors — high-velocity feature shipping with Claude Code and Conductor, experimentation with Eppo, Sanity for flexible content management, localisation for global markets through Lokalise and Lilt, and answer engine optimisation (AEO) so Fin is surfaced and cited by AI search tools like ChatGPT, Perplexity and Google AI Overviews. Hosted and deployed on Vercel, with full observability via Datadog and Sentry.",
    ],
    stack: ["Claude Code", "Conductor", "NextJS", "Vercel", "Tailwind", "Eppo", "Datadog", "Sentry", "Sanity", "Lokalise", "Lilt"],
  },
  {
    title: "Enterprise Ireland",
    url: "https://www.enterprise-ireland.com/",
    urlLabel: "enterprise-ireland.com",
    tagline: "WordPress marketing site for Enterprise Ireland",
    metric: "150k monthly visitors",
    description: [
      "WordPress marketing site for Enterprise Ireland, designed to promote Ireland's export strengths and connect Irish businesses with international markets.",
    ],
    stack: ["PHP", "WordPress", "WPML", "WPEngine", "AWS", "Docker"],
  },
  {
    title: "Weir & Sons",
    url: "https://weirandsons.ie",
    urlLabel: "weirandsons.ie",
    tagline: "eCommerce for a renowned Irish jeweller",
    metric: "60k monthly visitors",
    description: [
      "eCommerce site for weirandsons.ie, a renowned Irish jewellery retailer, combining WordPress for the frontend with Magento for the backend.",
    ],
    stack: ["PHP", "WordPress", "WPEngine", "Magento"],
  },
  {
    title: "Qualio",
    url: "https://www.qualio.com/",
    urlLabel: "qualio.com",
    tagline: "SaaS Quality Management for pharma and life sciences",
    metric: "40k monthly active users",
    description: [
      "SaaS Quality Management platform built on the Pyramid framework for organisations in regulated industries like Pharma and Life Sciences.",
    ],
    stack: ["Python", "Pyramid", "PostgreSQL", "Gunicorn", "Nginx", "CircleCI", "AWS", "Docker"],
  },
  {
    title: "DPD",
    url: "https://dpd.ie/",
    urlLabel: "dpd.ie",
    tagline: "Delivery management portal",
    metric: "25k monthly visitors",
    description: [
      "Delivery management web app integrated with DPD's portal backend — now used by thousands of people every week.",
    ],
    stack: [".NET", "Microsoft IIS", "SQL Server", "Postman"],
  },
  {
    title: "Health Connect",
    url: "https://healthconnect.ie",
    urlLabel: "healthconnect.ie",
    tagline: "Healthcare access platform for minority communities in Ireland",
    metric: "2k monthly visitors",
    description: [
      "Health Connect is a multilingual WordPress platform making healthcare services accessible to minority and vulnerable communities across Ireland, with WPML-powered support for Polish, Chinese, Russian, and Arabic, plus Google Maps integration for service locations.",
    ],
    stack: ["PHP", "WordPress", "Bootstrap", "Fontawesome", "AWS", "Docker"],
  },
  {
    title: "Screenwriter",
    url: "https://www.artsalliancemedia.com/",
    urlLabel: "artsalliancemedia.com",
    tagline: "Theatre Management System",
    metric: "40,000+ cinema screens",
    description: [
      "Arts Alliance Media's flagship product — a Theatre Management System running on over 40,000 digital screens globally. I led the team for three years on this Python application with a browser-based front end, integrating with all major projection and audio systems, POS systems, IP cameras, and other cinema hardware.",
    ],
    stack: ["Python", "MongoDB", "Bootstrap", "AWS", "Docker", "Flask", "Django", "SQLAlchemy", "Handlebars"],
  },
  {
    title: "Cuplift",
    url: "https://cuplift.app/",
    urlLabel: "cuplift.app",
    tagline: "AI-powered filter coffee brewing companion",
    description: [
      "A filter coffee companion app — import coffees by pasting a roaster URL or photographing the bag (Claude vision reads the label), then brew, score, and let the recipe engine dial in your parameters over time. Supports AeroPress, V60, Orea, Chemex and more; tracks grind, dose, temperature, water profile, and every sensory note across your brew history.",
    ],
    stack: ["Claude Code", "Conductor", "NextJS", "React", "Capacitor iOS", "Tailwind CSS", "Neon Postgres", "Drizzle ORM", "Claude AI", "Vercel"],
  },
  {
    title: "Dylan Luddy",
    url: "https://www.dylanluddy.com",
    urlLabel: "dylanluddy.com",
    tagline: "Portfolio site for a digital marketer in London",
    description: [
      "Portfolio site for Dylan Luddy, a digital marketer based in London, showcasing his experience across SEO, paid media, and growth strategy — built with Next.js, Tailwind CSS, and Sanity CMS on Vercel.",
    ],
    stack: ["Claude Code", "Claude Design", "NextJS", "React", "Tailwind CSS", "Sanity CMS", "Vercel"],
  },
  {
    title: "Ian & Claire",
    url: "https://ianandclaire.vercel.app/",
    urlLabel: "ianandclaire.com",
    tagline: "Wedding website with Google Forms RSVP",
    description: [
      "Wedding website built with Next.js, Google Fonts, and imagery from Etsy, with Google Forms handling guest RSVPs.",
    ],
    stack: ["NextJS", "React", "Google Fonts", "Google Forms", "Etsy"],
  },
  {
    title: "Baked Goodes",
    url: "https://bakedgoodes.vercel.app/",
    urlLabel: "bakedgoodes.ie",
    tagline: "E-commerce site for my wife's baking business",
    description: [
      "Fast, responsive Next.js site for a baking business, with Formik-powered order and inquiry forms and Sentry for error tracking.",
    ],
    stack: ["NextJS", "React", "Google Fonts", "Google Maps", "Sentry", "Formik", "Etsy"],
  },
  {
    title: "Health Services Staffs Credit Union",
    url: "https://www.hsscu.ie/",
    urlLabel: "hsscu.ie",
    tagline: "WordPress site for Health Services Staffs Credit Union",
    description: [
      "Modern WordPress platform for the Health Services Staffs Credit Union, covering online banking, loan calculators, and financial resources, with SEO and analytics setup.",
    ],
    stack: ["PHP", "WordPress", "WPEngine", "Bootstrap", "Slick Slider", "AWS", "Docker"],
  },
  {
    title: "Member First Credit Union",
    url: "https://www.mfcu.ie",
    urlLabel: "mfcu.ie",
    tagline: "Custom WordPress theme with loan calculator",
    description: [
      "Modern WordPress site for Member First Credit Union, with a custom loan calculator and AWS hosting for speed, scalability, and security.",
    ],
    stack: ["PHP", "WordPress", "Bootstrap", "AWS", "Docker"],
  },
  {
    title: "Sparebace",
    url: "https://sparebace.vercel.app/",
    urlLabel: "sparebace.vercel.app",
    tagline: "Voice-enabled salon booking app",
    description: [
      "Built in response to a Barespace challenge — 'Transform the way salon bookings are made' — Sparebace is a voice-enabled chatbot booking experience built with Next.js 14, Prisma, PostgreSQL, and Stripe, deployed on Vercel with NeonDB for serverless database hosting.",
    ],
    stack: ["Claude Code", "Cursor", "Vercel", "NextJS", "React", "Prisma", "NeonDB", "PostgreSQL", "Stripe"],
  },
];

// Red metrics, switching to the background colour on hover so they stay
// legible against the red row highlight.
const metricClass = (isOpen: boolean) =>
  isOpen ? "text-accent" : "text-accent group-hover:text-background transition-colors";

export function PanelProjects({ isActive }: { isActive?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const previewIndex = isActive && hovered !== null && hovered !== selected ? hovered : null;
  const previewSrc = previewIndex !== null ? previews[projects[previewIndex].title] ?? null : null;

  // Collapse any open project once the panel has closed.
  useEffect(() => {
    if (isActive) return;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const timer = setTimeout(() => setSelected(null), isMobile ? 270 : 390);
    return () => clearTimeout(timer);
  }, [isActive]);

  return (
    <div className="px-6 pt-1 pb-10 md:px-14 md:pt-10 md:pb-14">
      {/* On mobile the tab row is the heading, so this is desktop-only */}
      <div className="rule rule-b rule-md [--rule:2px] [--d:200ms] md:pb-4">
        <h2 className="sr-only md:not-sr-only font-black text-[clamp(56px,9vw,140px)] leading-[0.85] tracking-[-0.055em]">
          Projects
        </h2>
      </div>

      <ol>
        {projects.map((project, i) => {
          const isOpen = selected === i;
          return (
            <li
              key={project.title}
              className="rise rule rule-b rule-md"
              style={{ "--d": `${300 + i * 55}ms` } as React.CSSProperties}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered((h) => (h === i ? null : h))}
            >
              <button
                className={`group w-full grid grid-cols-[1fr_auto] md:grid-cols-[64px_minmax(0,1.1fr)_1fr_32px] md:items-baseline gap-x-3 md:gap-x-6 py-4 text-left cursor-pointer transition-[padding,background-color,color] duration-200 ${
                  isOpen ? "" : "hover:bg-accent hover:text-background hover:px-3"
                }`}
                onClick={() => setSelected(isOpen ? null : i)}
                aria-expanded={isOpen}
              >
                <span className={`hidden md:block text-sm font-black tabular-nums ${isOpen ? "text-accent" : "text-accent group-hover:text-background"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-[clamp(28px,3.6vw,52px)] font-black leading-[0.95] tracking-[-0.045em]">
                  {project.title}
                </span>
                <span className="hidden md:block text-sm font-medium">
                  {project.tagline}
                  {project.metric && (
                    <MetricText text={project.metric} className="block" metricClassName={metricClass(isOpen)} />
                  )}
                </span>
                <span
                  className={`row-span-2 self-center md:row-span-1 md:self-auto text-2xl font-medium leading-none justify-self-end transition-transform duration-300 ${isOpen ? "rotate-45 text-accent" : ""}`}
                  aria-hidden
                >
                  +
                </span>
                {/* Mobile: one-line description under the title, visible while collapsed */}
                <span className="md:hidden col-start-1 mt-1.5 text-sm font-medium leading-snug">
                  {project.tagline}
                  {project.metric && (
                    <MetricText text={project.metric} className="block" metricClassName={metricClass(isOpen)} />
                  )}
                </span>
              </button>

              <div
                style={{
                  display: "grid",
                  gridTemplateRows: isOpen ? "1fr" : "0fr",
                  transition: "grid-template-rows 0.21s ease",
                }}
              >
                <div className="overflow-hidden">
                  <div className="grid gap-5 pb-4 md:pb-8 md:grid-cols-[64px_minmax(0,1.1fr)_1fr_32px] md:gap-x-6">
                    <div className="space-y-4 md:col-start-2 md:col-span-3">
                      {project.description.map((p, j) => (
                        <p key={j} className="text-sm leading-[1.6] text-muted max-w-[62ch]">
                          {p}
                        </p>
                      ))}
                    </div>
                    <dl className="text-sm md:col-start-2 md:col-span-3 md:max-w-[62ch]">
                      <div className="grid grid-cols-[72px_1fr] border-foreground md:border-t py-2.5">
                        <dt className="label text-subtle pt-0.5">Stack</dt>
                        <dd className="text-sm font-medium">{project.stack.join(" / ")}</dd>
                      </div>
                      <div className="grid grid-cols-[72px_1fr] border-foreground md:border-y py-2.5">
                        <dt className="label text-subtle pt-0.5">Visit</dt>
                        <dd className="text-sm font-medium">
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent hover:text-foreground transition-colors"
                          >
                            {project.urlLabel} <span aria-hidden>↗&#xFE0E;</span>
                          </a>
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <ProjectPreview
        src={previewSrc}
        alt={previewIndex !== null ? `${projects[previewIndex].title} screenshot` : ""}
      />
    </div>
  );
}
