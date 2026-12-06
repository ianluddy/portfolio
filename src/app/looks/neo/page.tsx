"use client";

import { LookShell } from "../look-shell";
import { profile, about, experience, projects } from "../data";

const emoji = ["✦", "☺", "⚑", "◆"];

export default function NeoLook() {
  return (
    <LookShell
      className="neo"
      tabWidth={76}
      renderTab={(i, label) => (
        <>
          <span className="nb-tab-icon">{emoji[i]}</span>
          <span className="nb-tab-label vert">{label}</span>
        </>
      )}
      renderPanel={(i) => [<Home key="h" />, <About key="a" />, <Experience key="e" />, <Projects key="p" />][i]}
      overlay={<style>{css}</style>}
    />
  );
}

function Home() {
  return (
    <div className="nb-page">
      <div className="nb-badge nb-tilt-l">👋 Hello there</div>
      <h1 className="nb-hero">
        I&apos;m <span className="nb-mark">{profile.first}</span>
        <br />
        {profile.last}.
      </h1>
      <p className="nb-lede">{profile.tagline}</p>
      <div className="nb-row">
        <span className="nb-chip nb-yellow">📍 {profile.location}</span>
        <span className="nb-chip nb-green">
          <span className="nb-pulse" /> {profile.status}
        </span>
      </div>
      <div className="nb-row nb-ctas">
        <a className="nb-btn nb-pink" href={`mailto:${profile.email}`}>
          Say hi →
        </a>
        <a className="nb-btn nb-white" href={`https://${profile.github}`}>
          GitHub
        </a>
        <a className="nb-btn nb-white" href={`https://${profile.linkedin}`}>
          LinkedIn
        </a>
      </div>
      <div className="nb-sticker nb-tilt-r">
        Software
        <br />
        Engineer
        <br />
        ★★★
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="nb-page">
      <h2 className="nb-h2">About me</h2>
      <div className="nb-cards">
        {about.map((p, i) => (
          <div key={p} className={`nb-card ${["nb-yellow", "nb-cyan", "nb-pink"][i]}`}>
            <span className="nb-card-num">0{i + 1}</span>
            <p>{p}</p>
          </div>
        ))}
      </div>
      <div className="nb-row">
        {["Claude Code", "Claude Design", "Conductor", "☕ Coffee", "🪕 Banjo", "🐕 Dog walks"].map((t) => (
          <span key={t} className="nb-chip nb-white">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function Experience() {
  return (
    <div className="nb-page">
      <h2 className="nb-h2">Where I&apos;ve been</h2>
      <div className="nb-timeline">
        {experience.map((e, i) => (
          <div key={e.company + e.date} className="nb-card nb-white nb-job">
            <span className={`nb-chip nb-sm ${["nb-purple", "nb-green", "nb-yellow", "nb-cyan", "nb-pink"][i]}`}>{e.date}</span>
            <h3>{e.company}</h3>
            <p className="nb-role">{e.role}</p>
            <p>{e.blurb}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Projects() {
  const colours = ["nb-yellow", "nb-pink", "nb-cyan", "nb-purple", "nb-green"];
  return (
    <div className="nb-page">
      <h2 className="nb-h2">Stuff I made</h2>
      <div className="nb-grid">
        {projects.map((p, i) => (
          <a key={p.title} className="nb-card nb-project" href="#">
            <div className={`nb-thumb ${colours[i]}`}>
              <span>{p.title[0]}</span>
            </div>
            <h3>{p.title}</h3>
            <p>{p.tagline}</p>
            <div className="nb-row nb-tight">
              {p.stack.map((s) => (
                <span key={s} className="nb-chip nb-sm nb-white">
                  {s}
                </span>
              ))}
            </div>
            <span className="nb-link">{p.url} ↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}

const css = `
.neo {
  --ink: #111; --cream: #fff6e0;
  --yellow: #ffd93d; --pink: #ff7eb6; --cyan: #5ce1e6; --purple: #b69cff; --green: #7ee787;
  --shadow: 5px 5px 0 var(--ink);
  background: var(--cream); color: var(--ink);
  font-family: "Space Grotesk", system-ui, sans-serif;
}
.neo .nb-yellow { background: var(--yellow); }
.neo .nb-pink { background: var(--pink); }
.neo .nb-cyan { background: var(--cyan); }
.neo .nb-purple { background: var(--purple); }
.neo .nb-green { background: var(--green); }
.neo .nb-white { background: #fff; }

.neo .look-panel { border-bottom: 3px solid var(--ink); }
.neo .look-panel-0 .look-tab { background: var(--yellow); }
.neo .look-panel-1 .look-tab { background: var(--pink); }
.neo .look-panel-2 .look-tab { background: var(--cyan); }
.neo .look-panel-3 .look-tab { background: var(--purple); }
.neo .look-tab { padding: 14px 18px; gap: 14px; align-items: center; transition: filter .15s; }
.neo .look-panel:not(.is-active) .look-tab:hover { filter: brightness(1.08); }
.neo .nb-tab-icon {
  width: 36px; height: 36px; display: grid; place-items: center; flex: none;
  background: #fff; border: 3px solid var(--ink); border-radius: 50%; font-size: 16px;
  box-shadow: 3px 3px 0 var(--ink);
}
.neo .nb-tab-label { font-family: "Archivo Black", sans-serif; font-size: 18px; text-transform: uppercase; letter-spacing: .02em; }

.neo .nb-page { position: relative; padding: 32px 24px 64px; box-sizing: border-box; min-height: 100%; }
.neo .nb-hero, .neo .nb-h2, .neo h3 { font-family: "Archivo Black", sans-serif; font-weight: 400; }
.neo .nb-hero { font-size: clamp(56px, 9vw, 132px); line-height: .95; margin: 20px 0 20px; letter-spacing: -0.02em; }
.neo .nb-mark { background: var(--yellow); border: 3px solid var(--ink); box-shadow: var(--shadow); padding: 0 .12em; border-radius: 14px; display: inline-block; transform: rotate(-2deg); }
.neo .nb-lede { font-size: clamp(18px, 1.8vw, 24px); font-weight: 500; max-width: 30ch; margin: 0 0 24px; }
.neo .nb-h2 { font-size: clamp(40px, 6vw, 84px); margin: 0 0 28px; letter-spacing: -0.02em; }

.neo .nb-row { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 16px; }
.neo .nb-tight { gap: 6px; margin: 12px 0; }
.neo .nb-chip {
  display: inline-flex; align-items: center; gap: 8px; border: 2.5px solid var(--ink);
  border-radius: 999px; padding: 6px 14px; font-weight: 700; font-size: 14px; box-shadow: 3px 3px 0 var(--ink);
}
.neo .nb-sm { font-size: 12px; padding: 3px 10px; box-shadow: 2px 2px 0 var(--ink); border-width: 2px; }
.neo .nb-pulse { width: 10px; height: 10px; border-radius: 50%; background: var(--ink); animation: nbPulse 1.2s ease-in-out infinite; }
@keyframes nbPulse { 50% { transform: scale(.5); opacity: .5; } }

.neo .nb-ctas { margin-top: 28px; gap: 14px; }
.neo .nb-btn {
  font-family: "Archivo Black", sans-serif; font-size: 18px; color: var(--ink); text-decoration: none;
  border: 3px solid var(--ink); border-radius: 12px; padding: 14px 24px; box-shadow: var(--shadow);
  transition: transform .08s ease, box-shadow .08s ease;
}
.neo .nb-btn:hover { transform: translate(-2px, -2px); box-shadow: 7px 7px 0 var(--ink); }
.neo .nb-btn:active { transform: translate(5px, 5px); box-shadow: 0 0 0 var(--ink); }

.neo .nb-badge { display: inline-block; background: var(--green); border: 3px solid var(--ink); border-radius: 10px; padding: 6px 14px; font-weight: 700; box-shadow: var(--shadow); }
.neo .nb-tilt-l { transform: rotate(-3deg); }
.neo .nb-tilt-r { transform: rotate(8deg); }
.neo .nb-sticker {
  display: none; position: absolute; right: 64px; top: 72px; width: 170px; height: 170px; border-radius: 50%;
  background: var(--pink); border: 3px solid var(--ink); box-shadow: var(--shadow);
  place-content: center; text-align: center; font-family: "Archivo Black", sans-serif; font-size: 20px; line-height: 1.1;
  animation: nbSpin 18s linear infinite;
}
@keyframes nbSpin { from { rotate: 0deg; } to { rotate: 360deg; } }

.neo .nb-card { border: 3px solid var(--ink); border-radius: 18px; padding: 22px; box-shadow: var(--shadow); }
.neo .nb-card p { margin: 0; font-size: 16px; line-height: 1.55; }
.neo .nb-cards { display: grid; gap: 20px; margin-bottom: 28px; }
.neo .nb-card-num { display: inline-block; font-family: "Archivo Black", sans-serif; font-size: 13px; background: #fff; border: 2px solid var(--ink); border-radius: 6px; padding: 2px 8px; margin-bottom: 12px; }

.neo .nb-timeline { display: grid; gap: 18px; }
.neo .nb-job h3 { font-size: 26px; margin: 12px 0 2px; }
.neo .nb-role { font-weight: 700; margin-bottom: 8px !important; }

.neo .nb-grid { display: grid; gap: 22px; }
.neo .nb-project { display: block; background: #fff; color: inherit; text-decoration: none; transition: transform .1s, box-shadow .1s; }
.neo .nb-project:hover { transform: translate(-3px, -3px) rotate(-.6deg); box-shadow: 9px 9px 0 var(--ink); }
.neo .nb-thumb { height: 120px; border: 3px solid var(--ink); border-radius: 12px; display: grid; place-items: center; margin-bottom: 16px; }
.neo .nb-thumb span { font-family: "Archivo Black", sans-serif; font-size: 64px; -webkit-text-stroke: 3px var(--ink); color: #fff; text-shadow: 4px 4px 0 var(--ink); }
.neo .nb-project h3 { font-size: 26px; margin: 0 0 6px; }
.neo .nb-link { font-weight: 700; text-decoration: underline; text-decoration-thickness: 3px; text-underline-offset: 4px; }

@media (min-width: 768px) {
  .neo .look-panel { border-bottom: 0; border-right: 3px solid var(--ink); }
  .neo .look-panel:last-child { border-right: 0; }
  .neo .look-tab { padding: 20px 0; gap: 22px; }
  .neo .look-panel.is-active .look-tab { border-right: 3px solid var(--ink); }
  .neo .look-content { left: calc(var(--tab-w) + 3px); }
  .neo .nb-page { padding: 48px 56px 80px; }
  .neo .nb-sticker { display: grid; }
  .neo .nb-cards { grid-template-columns: repeat(3, 1fr); }
  .neo .nb-cards .nb-card:nth-child(2) { transform: translateY(24px) rotate(1deg); }
  .neo .nb-timeline { grid-template-columns: repeat(2, 1fr); }
  .neo .nb-grid { grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); }
}
`;
