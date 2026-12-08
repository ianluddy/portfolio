const timeline = [
  {
    date: "May 2025",
    endDate: "Present",
    role: "Senior Web Engineer",
    company: "Fin (formerly Intercom)",
    url: "https://fin.ai/",
    description: "Building out high-performance experiences across both Intercom — the best-in-class customer service platform — and its major AI pivot to Fin, an AI agent product that now powers millions of customer interactions. Work spans CMS integration, localisation for global markets, answer engine optimisation (AEO) to get Fin cited by AI search, full-stack observability tooling, on-call incident response, high-velocity feature shipping, and creating and maintaining Claude skills to maximise engineering workflow efficiency. The Fin pivot was capped by Salesforce's $3.6B acquisition of the company.",
  },
  {
    date: "Dec 2019",
    endDate: "May 2025",
    role: "Senior Web Engineer",
    company: "Zendesk",
    url: "http://www.zendesk.com/",
    description: "Led the experimentation program across marketing sites attracting 2M visitors monthly, running 400+ A/B tests and personalisation campaigns. Collaborated with product and design to build out high-performance experiences and reusable design system components. Localised the site into 16 languages, managed full observability tooling including synthetic testing, and held lead responsibilities across engineering teams in EMEA and APAC.",
  },
  {
    date: "Dec 2018",
    endDate: "Dec 2019",
    role: "Senior Full Stack Developer",
    company: "Total Digital",
    url: "http://www.totaldigital.ie/",
    description: "Lead developer across diverse client projects from initial concept through to production, including Enterprise Ireland and DPD. Handled the full stack, mentored junior engineers, and managed ongoing client support.",
  },
  {
    date: "Jun 2016",
    endDate: "Dec 2018",
    role: "Senior Full Stack Developer",
    company: "Software Design",
    url: "http://www.softwaredesign.ie/",
    description: "Full stack development at the agency later rebranded as Total Digital — building and maintaining a wide variety of client projects across the full stack, from greenfield builds to production support.",
  },
  {
    date: "Jan 2016",
    endDate: "Jun 2016",
    role: "Senior Back End Developer",
    company: "Qualio",
    url: "http://www.qualio.com",
    description: "Lead Python developer on Qualio's SaaS Quality Management platform, built on Pyramid for pharma and life sciences organisations navigating FDA and ISO compliance. Refactored legacy code, developed a new API, and maintained high uptime on AWS.",
  },
  {
    date: "Oct 2012",
    endDate: "Jan 2016",
    role: "Lead Developer",
    company: "Arts Alliance Media",
    url: "http://www.artsalliancemedia.com/",
    description: "Led the Screenwriter team for three years — a Python Theatre Management System running on 45,000+ cinema screens globally, integrating with projection systems, POS, IP cameras, and onsite hardware. Responsible for hiring, training, worldwide deployments, and customer support.",
  },
  {
    date: "Aug 2011",
    endDate: "Oct 2012",
    role: "Python Developer",
    company: "Arts Alliance Media",
    url: "http://www.artsalliancemedia.com/",
    description: "Joined AAM as a Python developer on the Screenwriter project, building and maintaining features for a theatre management system deployed in cinemas worldwide. Promoted to team lead after a year.",
  },
  {
    date: "May 2011",
    endDate: "Aug 2011",
    role: "Back End Developer",
    company: "Avaeon",
    url: "http://www.avaeon.com/",
    description: "First role after graduating — C# developer enhancing an eCommerce platform facilitating insurance sales across the United States.",
  },
  {
    date: "Sep 2008",
    endDate: "May 2011",
    role: "BSc. (Hons) Software Development",
    company: "ATU",
    url: "http://www.atu.ie",
    description: "Graduated with First-Class Honours and won the Student of the Year award.",
  },
];


export function PanelExperience() {
  return (
    <div className="px-6 pt-1 pb-10 md:px-14 md:pt-10 md:pb-14">
      {/* On mobile the tab row is the heading, so this is desktop-only */}
      <div className="rule rule-b rule-md [--rule:2px] [--d:200ms] md:pb-4">
        <h2 className="sr-only md:not-sr-only font-black text-[clamp(56px,9vw,140px)] leading-[0.85] tracking-[-0.055em]">
          Experience
        </h2>
      </div>

      <ol>
        {timeline.map((item, i) => (
          <li
            key={i}
            className="rise rule rule-b grid gap-1 py-5 md:grid-cols-[150px_240px_1fr] md:gap-x-8 md:gap-y-1.5"
            style={{ "--d": `${300 + i * 70}ms` } as React.CSSProperties}
          >
            <span className="label text-subtle tabular-nums md:row-span-2 md:pt-2">
              {item.date} — {item.endDate}
            </span>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[22px] font-extrabold leading-tight tracking-[-0.02em] hover:text-accent transition-colors md:row-span-2"
            >
              {item.company}
            </a>
            <span className="text-sm font-medium text-accent md:pt-1.5">{item.role}</span>
            {item.description && (
              <p className="text-sm leading-[1.55] text-muted max-w-[68ch]">{item.description}</p>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
