"use client";

import { LookShell } from "../look-shell";
import { profile, about, experience, projects } from "../data";

const pad = (n: number) => String(n + 1).padStart(2, "0");

export default function BlueprintLook() {
  return (
    <LookShell
      className="bp"
      tabWidth={64}
      renderTab={(i, label) => (
        <>
          <span className="bp-tab-num">
            {String.fromCharCode(65 + i)}
          </span>
          <span className="bp-tab-label vert">
            Sheet {pad(i)} — {label}
          </span>
        </>
      )}
      renderPanel={(i) => [<Home key="h" />, <About key="a" />, <Experience key="e" />, <Projects key="p" />][i]}
      overlay={<style>{css}</style>}
    />
  );
}

function TitleBlock({ sheet, title }: { sheet: number; title: string }) {
  return (
    <table className="bp-titleblock">
      <tbody>
        <tr>
          <td colSpan={2} className="bp-tb-title">
            {title}
          </td>
        </tr>
        <tr>
          <td>
            <small>Drawn by</small>I. Luddy
          </td>
          <td>
            <small>Location</small>Galway, IE
          </td>
        </tr>
        <tr>
          <td>
            <small>Scale</small>1:1
          </td>
          <td>
            <small>Sheet</small>
            {pad(sheet)} of 04
          </td>
        </tr>
        <tr>
          <td>
            <small>Rev</small>2026.12
          </td>
          <td>
            <small>Status</small>Approved ✓
          </td>
        </tr>
      </tbody>
    </table>
  );
}

function Sphere() {
  const meridians = [0, 1, 2, 3, 4, 5];
  const parallels = [-60, -30, 0, 30, 60];
  return (
    <svg className="bp-sphere" viewBox="-130 -130 260 260" aria-hidden>
      <circle r="100" />
      {meridians.map((m) => (
        <ellipse key={m} rx="100" ry="100">
          <animate
            attributeName="rx"
            values="100;0;100"
            keyTimes="0;0.5;1"
            dur="12s"
            begin={`${-m * 2}s`}
            repeatCount="indefinite"
          />
        </ellipse>
      ))}
      {parallels.map((lat) => {
        const r = 100 * Math.cos((lat * Math.PI) / 180);
        const y = -100 * Math.sin((lat * Math.PI) / 180);
        return <ellipse key={lat} cx="0" cy={y} rx={r} ry={r * 0.18} />;
      })}
      {/* dimension line */}
      <g className="bp-dim">
        <line x1="-100" y1="120" x2="100" y2="120" markerStart="url(#arr)" markerEnd="url(#arr)" />
        <line x1="-100" y1="104" x2="-100" y2="126" />
        <line x1="100" y1="104" x2="100" y2="126" />
        <text x="0" y="115" textAnchor="middle">
          Ø 200
        </text>
      </g>
      <line className="bp-center" x1="-125" y1="0" x2="125" y2="0" />
      <line className="bp-center" x1="0" y1="-125" x2="0" y2="125" />
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="currentColor" />
        </marker>
      </defs>
    </svg>
  );
}

function Home() {
  return (
    <div className="bp-page">
      <div className="bp-home">
        <div>
          <p className="bp-note">fig. 1 — the engineer</p>
          <h1 className="bp-name">
            {profile.first}
            <br />
            {profile.last}
          </h1>
          <div className="bp-dimline">
            <span>{profile.title}</span>
          </div>
          <p className="bp-lede">{profile.tagline}</p>
          <ul className="bp-specs">
            <li>
              <b>LOC</b> {profile.location}
            </li>
            <li>
              <b>STATUS</b> {profile.status}
            </li>
            <li>
              <b>MAIL</b> {profile.email}
            </li>
            <li>
              <b>SRC</b> {profile.github}
            </li>
            <li>
              <b>NET</b> {profile.linkedin}
            </li>
          </ul>
        </div>
        <div className="bp-figure">
          <Sphere />
          <p className="bp-note bp-callout">core: 18 yrs of production code ↙</p>
        </div>
      </div>
      <TitleBlock sheet={0} title="General Arrangement" />
    </div>
  );
}

function About() {
  return (
    <div className="bp-page">
      <h2 className="bp-h2">
        <span>B.</span> Specification
      </h2>
      <ol className="bp-notes">
        {about.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ol>
      <p className="bp-note bp-scribble">
        * all components built AI-first — see Claude Code, Claude Design, Conductor
      </p>
      <TitleBlock sheet={1} title="Specification Notes" />
    </div>
  );
}

function Experience() {
  return (
    <div className="bp-page">
      <h2 className="bp-h2">
        <span>C.</span> Revision History
      </h2>
      <div className="bp-tablewrap">
        <table className="bp-table">
          <thead>
            <tr>
              <th>Rev</th>
              <th>Date</th>
              <th>Company</th>
              <th>Role</th>
              <th>Description</th>
            </tr>
          </thead>
          <tbody>
            {experience.map((e, i) => (
              <tr key={e.company + e.date}>
                <td>{String.fromCharCode(69 - i)}</td>
                <td className="bp-nowrap">{e.date}</td>
                <td className="bp-strong">{e.company}</td>
                <td>{e.role}</td>
                <td>{e.blurb}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <TitleBlock sheet={2} title="Revision History" />
    </div>
  );
}

function Projects() {
  return (
    <div className="bp-page">
      <h2 className="bp-h2">
        <span>D.</span> Parts List
      </h2>
      <div className="bp-parts">
        {projects.map((p, i) => (
          <div key={p.title} className="bp-part">
            <span className="bp-balloon">{i + 1}</span>
            <div className="bp-part-box">
              <h3>{p.title}</h3>
              <p>{p.tagline}</p>
              <p className="bp-mat">
                <b>MATERIALS:</b> {p.stack.join(" · ")}
              </p>
              <p className="bp-url">{p.url} ↗</p>
            </div>
          </div>
        ))}
      </div>
      <TitleBlock sheet={3} title="Parts List" />
    </div>
  );
}

const css = `
.bp {
  --blue: #0f3b8c; --line: rgba(255,255,255,.92); --faint: rgba(255,255,255,.12); --fainter: rgba(255,255,255,.06);
  --pencil: #ffe58a;
  color: var(--line);
  font-family: "IBM Plex Mono", ui-monospace, monospace;
  background-color: var(--blue);
  background-image:
    linear-gradient(var(--faint) 1px, transparent 1px),
    linear-gradient(90deg, var(--faint) 1px, transparent 1px),
    linear-gradient(var(--fainter) 1px, transparent 1px),
    linear-gradient(90deg, var(--fainter) 1px, transparent 1px);
  background-size: 100px 100px, 100px 100px, 20px 20px, 20px 20px;
}
.bp .look-panel { border-bottom: 1.5px solid var(--line); }
.bp .look-tab { padding: 14px 18px; gap: 14px; align-items: center; }
.bp .bp-tab-num {
  width: 30px; height: 30px; flex: none; border: 1.5px solid var(--line); border-radius: 50%;
  display: grid; place-items: center; font-weight: 600; font-size: 13px;
}
.bp .bp-tab-label { font-size: 12px; text-transform: uppercase; letter-spacing: .16em; opacity: .75; }
.bp .look-panel.is-active .bp-tab-num { background: var(--line); color: var(--blue); }
.bp .look-panel:not(.is-active):hover { background: rgba(255,255,255,.06); }
.bp .look-panel:not(.is-active):hover .bp-tab-label { opacity: 1; }

.bp .bp-page { position: relative; padding: 32px 24px 48px; min-height: 100%; box-sizing: border-box; display: flex; flex-direction: column; }
.bp .bp-note, .bp .bp-scribble { font-family: "Architects Daughter", cursive; color: var(--pencil); font-size: 17px; margin: 0 0 8px; }
.bp .bp-name { font-weight: 600; font-size: clamp(56px, 8vw, 120px); line-height: .9; letter-spacing: -0.03em; text-transform: uppercase; margin: 0; color: transparent; -webkit-text-stroke: 1.5px var(--line); }
.bp .bp-dimline { position: relative; margin: 18px 0 18px; height: 22px; border-left: 1.5px solid var(--line); border-right: 1.5px solid var(--line); max-width: 420px; }
.bp .bp-dimline::before { content: ""; position: absolute; left: 0; right: 0; top: 50%; border-top: 1px solid var(--line); }
.bp .bp-dimline span { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); background: var(--blue); padding: 0 10px; font-size: 12px; text-transform: uppercase; letter-spacing: .2em; white-space: nowrap; }
.bp .bp-lede { font-size: 16px; line-height: 1.6; max-width: 38ch; margin: 0 0 20px; }
.bp .bp-specs { list-style: none; padding: 0; margin: 0; font-size: 13px; display: grid; gap: 6px; }
.bp .bp-specs b { display: inline-block; width: 72px; font-weight: 600; opacity: .6; }
.bp .bp-home { display: grid; gap: 32px; flex: 1; }
.bp .bp-figure { position: relative; display: grid; place-items: center; }
.bp .bp-sphere { width: min(100%, 380px); color: var(--line); overflow: visible; }
.bp .bp-sphere circle, .bp .bp-sphere ellipse { fill: none; stroke: var(--line); stroke-width: 1; }
.bp .bp-sphere circle { stroke-width: 1.6; }
.bp .bp-center { stroke: var(--line); stroke-width: .7; stroke-dasharray: 12 3 2 3; opacity: .6; }
.bp .bp-dim line { stroke: var(--line); stroke-width: .8; }
.bp .bp-dim text { fill: var(--line); font-size: 10px; font-family: "IBM Plex Mono", monospace; }
.bp .bp-callout { position: absolute; right: 0; top: 4%; display: none; transform: rotate(-4deg); }

.bp .bp-h2 { font-weight: 500; font-size: clamp(28px, 3.6vw, 48px); text-transform: uppercase; letter-spacing: .04em; margin: 0 0 28px; padding-bottom: 12px; border-bottom: 1.5px solid var(--line); }
.bp .bp-h2 span { font-family: "Architects Daughter", cursive; color: var(--pencil); margin-right: 8px; }
.bp .bp-notes { margin: 0 0 24px; padding-left: 28px; display: grid; gap: 18px; max-width: 70ch; font-size: 15px; line-height: 1.7; }
.bp .bp-notes li::marker { font-weight: 600; }
.bp .bp-scribble { transform: rotate(-1.5deg); max-width: 50ch; }

.bp .bp-tablewrap { overflow-x: auto; margin-bottom: 24px; }
.bp .bp-table { border-collapse: collapse; width: 100%; font-size: 13px; min-width: 640px; }
.bp .bp-table th, .bp .bp-table td { border: 1px solid var(--line); padding: 10px 12px; text-align: left; vertical-align: top; line-height: 1.5; }
.bp .bp-table th { text-transform: uppercase; letter-spacing: .12em; font-size: 11px; font-weight: 600; background: rgba(255,255,255,.08); }
.bp .bp-table td:first-child { text-align: center; font-weight: 600; }
.bp .bp-table tr:hover td { background: rgba(255,229,138,.08); }
.bp .bp-nowrap { white-space: nowrap; }
.bp .bp-strong { font-weight: 600; }

.bp .bp-parts { display: grid; gap: 28px; margin-bottom: 24px; }
.bp .bp-part { position: relative; padding-left: 52px; }
.bp .bp-balloon { position: absolute; left: 0; top: 10px; width: 34px; height: 34px; border: 1.5px solid var(--line); border-radius: 50%; display: grid; place-items: center; font-weight: 600; }
.bp .bp-balloon::after { content: ""; position: absolute; left: 34px; top: 16px; width: 18px; border-top: 1px solid var(--line); }
.bp .bp-part-box { border: 1.5px dashed var(--line); padding: 16px 18px; transition: border-style .1s, background .2s; cursor: pointer; }
.bp .bp-part-box:hover { border-style: solid; background: rgba(255,255,255,.06); }
.bp .bp-part h3 { margin: 0 0 4px; font-size: 22px; font-weight: 600; text-transform: uppercase; letter-spacing: .04em; }
.bp .bp-part p { margin: 0 0 6px; font-size: 14px; line-height: 1.5; }
.bp .bp-mat { opacity: .75; font-size: 12px !important; }
.bp .bp-url { font-family: "Architects Daughter", cursive; color: var(--pencil); font-size: 16px !important; }

.bp .bp-titleblock { margin-top: auto; align-self: flex-end; border-collapse: collapse; font-size: 12px; min-width: 300px; background: var(--blue); }
.bp .bp-titleblock td { border: 1.5px solid var(--line); padding: 6px 10px; }
.bp .bp-titleblock small { display: block; font-size: 9px; text-transform: uppercase; letter-spacing: .14em; opacity: .6; }
.bp .bp-tb-title { font-weight: 600; text-transform: uppercase; letter-spacing: .12em; font-size: 14px; padding: 10px !important; }

@media (min-width: 768px) {
  .bp .look-panel { border-bottom: 0; border-right: 1.5px solid var(--line); }
  .bp .look-panel:last-child { border-right: 0; }
  .bp .look-tab { padding: 20px 0; gap: 20px; }
  .bp .bp-page { padding: 48px 56px 40px; }
  .bp .bp-home { grid-template-columns: 1fr 1fr; align-items: center; }
  .bp .bp-callout { display: block; }
  .bp .bp-parts { grid-template-columns: repeat(2, 1fr); column-gap: 40px; }
}
`;
