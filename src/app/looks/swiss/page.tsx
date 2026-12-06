"use client";

import { LookShell } from "../look-shell";
import { profile, about, experience, projects } from "../data";

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function SwissLook() {
  return (
    <LookShell
      className="swiss"
      tabWidth={72}
      renderTab={(i, label) => (
        <>
          <span className="sw-tab-num">{pad(i)}</span>
          <span className="sw-tab-label vert">{label}</span>
        </>
      )}
      renderPanel={(i) => [<Home key="h" />, <About key="a" />, <Experience key="e" />, <Projects key="p" />][i]}
      overlay={<style>{css}</style>}
    />
  );
}

function Meta({ items }: { items: [string, string][] }) {
  return (
    <dl className="sw-meta">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function Home() {
  return (
    <div className="sw-page sw-home">
      <div className="sw-topline">
        <span>Portfolio</span>
        <span>Vol. 18 — Since 2008</span>
        <span>{profile.location}</span>
      </div>
      <h1 className="sw-giant">
        {profile.first}
        <br />
        {profile.last}
        <span className="sw-dot">.</span>
      </h1>
      <div className="sw-grid">
        <p className="sw-lede">{profile.tagline}</p>
        <Meta
          items={[
            ["Role", profile.title],
            ["Status", profile.status],
            ["Email", profile.email],
            ["Elsewhere", `${profile.github} / ${profile.linkedin}`],
          ]}
        />
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="sw-page">
      <h2 className="sw-h2">About</h2>
      <div className="sw-grid">
        <p className="sw-pull">
          Full-stack engineer.
          <br />
          <span className="sw-red">AI-first</span> since it mattered.
        </p>
        <div className="sw-body">
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

function Experience() {
  return (
    <div className="sw-page">
      <h2 className="sw-h2">Experience</h2>
      <ol className="sw-table">
        {experience.map((e) => (
          <li key={e.company + e.date}>
            <span className="sw-date">{e.date}</span>
            <span className="sw-company">{e.company}</span>
            <span className="sw-role">{e.role}</span>
            <span className="sw-blurb">{e.blurb}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Projects() {
  return (
    <div className="sw-page">
      <h2 className="sw-h2">Projects</h2>
      <ol className="sw-index">
        {projects.map((p, i) => (
          <li key={p.title}>
            <span className="sw-idx">{pad(i)}</span>
            <span className="sw-ptitle">{p.title}</span>
            <span className="sw-ptag">{p.tagline}</span>
            <span className="sw-purl">{p.url} ↗</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

const css = `
.swiss {
  --paper: #f1efe9; --ink: #0d0d0d; --red: #e2231a; --grey: #8a8780;
  background: var(--paper); color: var(--ink);
  font-family: "Inter Tight", "Helvetica Neue", Helvetica, Arial, sans-serif;
}
.swiss .look-panel { border-bottom: 2px solid var(--ink); }
.swiss .look-tab { padding: 18px 20px; gap: 16px; align-items: baseline; }
.swiss .sw-tab-num { font-weight: 900; font-size: 28px; line-height: 1; letter-spacing: -0.04em; }
.swiss .sw-tab-label { font-weight: 500; font-size: 13px; text-transform: uppercase; letter-spacing: .08em; }
.swiss .look-panel.is-active .sw-tab-num { color: var(--red); }
.swiss .look-panel:not(.is-active):hover { background: var(--ink); color: var(--paper); }

.swiss .sw-page { padding: 32px 24px 64px; min-height: 100%; box-sizing: border-box; }
.swiss .sw-topline { display: flex; justify-content: space-between; gap: 16px; font-size: 11px; font-weight: 500; text-transform: uppercase; letter-spacing: .1em; border-bottom: 2px solid var(--ink); padding-bottom: 10px; }
.swiss .sw-giant { font-weight: 900; font-size: clamp(72px, 15vw, 230px); line-height: .82; letter-spacing: -0.045em; margin: 28px 0 40px -0.04em; text-transform: none; }
.swiss .sw-dot, .swiss .sw-red { color: var(--red); }
.swiss .sw-grid { display: grid; grid-template-columns: 1fr; gap: 32px; border-top: 2px solid var(--ink); padding-top: 20px; }
.swiss .sw-lede { font-size: clamp(22px, 2.4vw, 34px); font-weight: 500; line-height: 1.1; letter-spacing: -0.02em; max-width: 14ch; margin: 0; }
.swiss .sw-meta { margin: 0; display: grid; gap: 0; }
.swiss .sw-meta > div { display: grid; grid-template-columns: 110px 1fr; border-bottom: 1px solid var(--ink); padding: 9px 0; font-size: 14px; }
.swiss .sw-meta dt { color: var(--grey); font-weight: 500; text-transform: uppercase; font-size: 11px; letter-spacing: .1em; padding-top: 2px; }
.swiss .sw-meta dd { margin: 0; font-weight: 500; }

.swiss .sw-h2 { font-weight: 900; font-size: clamp(56px, 9vw, 140px); letter-spacing: -0.06em; line-height: .85; margin: 0 0 32px; border-bottom: 2px solid var(--ink); padding-bottom: 16px; }
.swiss .sw-pull { margin: 0; font-size: clamp(28px, 3.2vw, 48px); font-weight: 800; line-height: 1; letter-spacing: -0.035em; }
.swiss .sw-body p { margin: 0 0 1em; font-size: 16px; line-height: 1.55; max-width: 56ch; }

.swiss .sw-table, .swiss .sw-index { list-style: none; margin: 0; padding: 0; }
.swiss .sw-table li { display: grid; grid-template-columns: 1fr; gap: 4px; padding: 16px 0; border-bottom: 1px solid var(--ink); }
.swiss .sw-date { font-size: 12px; font-weight: 500; color: var(--grey); text-transform: uppercase; letter-spacing: .08em; font-variant-numeric: tabular-nums; }
.swiss .sw-company { font-weight: 800; font-size: 22px; letter-spacing: -0.02em; }
.swiss .sw-role { font-size: 14px; font-weight: 500; color: var(--red); }
.swiss .sw-blurb { font-size: 14px; line-height: 1.5; max-width: 60ch; }

.swiss .sw-index li { display: grid; grid-template-columns: 48px 1fr; column-gap: 12px; padding: 18px 0; border-bottom: 1px solid var(--ink); cursor: pointer; transition: padding .2s ease; }
.swiss .sw-idx { font-weight: 900; font-size: 14px; color: var(--red); padding-top: 8px; }
.swiss .sw-ptitle { font-weight: 900; font-size: clamp(32px, 4.5vw, 64px); letter-spacing: -0.05em; line-height: .95; }
.swiss .sw-ptag, .swiss .sw-purl { grid-column: 2; font-size: 14px; font-weight: 500; }
.swiss .sw-purl { color: var(--grey); }
.swiss .sw-index li:hover { background: var(--red); color: var(--paper); padding-left: 12px; }
.swiss .sw-index li:hover .sw-idx, .swiss .sw-index li:hover .sw-purl { color: var(--paper); }

@media (min-width: 768px) {
  .swiss .look-panel { border-bottom: 0; border-right: 2px solid var(--ink); }
  .swiss .look-panel:last-child { border-right: 0; }
  .swiss .look-tab { padding: 24px 0; gap: 24px; align-items: center; }
  .swiss .sw-page { padding: 40px 56px 80px; }
  .swiss .sw-grid { grid-template-columns: 5fr 7fr; gap: 48px; }
  .swiss .sw-table li { grid-template-columns: 140px 220px 1fr; grid-template-rows: auto auto; column-gap: 32px; }
  .swiss .sw-date { grid-row: span 2; padding-top: 6px; }
  .swiss .sw-company { grid-row: span 2; }
  .swiss .sw-index li { grid-template-columns: 64px minmax(0, 1fr) 1fr 160px; align-items: baseline; }
  .swiss .sw-ptag, .swiss .sw-purl { grid-column: auto; }
  .swiss .sw-purl { text-align: right; }
}
`;
