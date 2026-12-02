"use client";
import { useEffect, useState } from "react";
import { Reveal, EarlyAccess, Arrow, Chev } from "./ui";

const people = [
  ["Daniel", "Endurance athlete", "Train to your data, not your calendar.", "DM"],
  ["Sophie", "Busy parent", "Finally, all your results in one place.", "SO"],
  ["Marcus", "Strength lifter", "Train around your recovery and routine.", "MA"],
  ["Olivia", "Perimenopause", "Learn what each result measures, then plan your week.", "OL"],
  ["James", "Longevity-minded", "Track every signal and build habits that last.", "JA"],
  ["Amelia", "Founder", "Build sleep and stress habits around a busy schedule.", "AM"],
];

export function Band() {
  const row = [...people, ...people];
  return (
    <section className="logo-band">
      <div className="wrap band-top">
        <Reveal as="h2"><h2 style={{ margin: 0 }}>Everyone&rsquo;s biology is different. Your plan should be too.</h2></Reveal>
        <div className="persona-mask" aria-label="Who Biovelu is for">
          <div className="persona-track">
            {row.map(([n, r, t, i], k) => (
              <div className="persona" key={k} aria-hidden={k >= people.length}>
                <span className="avatar">{i}</span>
                <div><b>{n}</b><small>{r}</small><p>{t}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const typed = ["Uploading bloods…", "Syncing Garmin…", "Reading DEXA…", "Importing Apple Health…"];

function Typer() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  useEffect(() => {
    const full = typed[i];
    const t = setTimeout(() => {
      if (n < full.length) setN(n + 1);
      else setTimeout(() => { setI((i + 1) % typed.length); setN(0); }, 1400);
    }, n < full.length ? 70 : 0);
    return () => clearTimeout(t);
  }, [i, n]);
  return (
    <div className="type-in">
      <span>{typed[i].slice(0, n)}<span className="caret" /></span>
      <span className="go"><Arrow /></span>
    </div>
  );
}

export function Opportunity() {
  const dots = Array.from({ length: 48 }, (_, k) => (k % 7 === 0 ? "on" : k % 5 === 0 ? "mid" : ""));
  return (
    <section className="pshow on-dark section-md" id="how">
      <div className="wrap">
        <Reveal as="h2"><h2 className="h-h2">Your data is already there.</h2></Reveal>
        <Reveal delay={80}><p className="sub">Most of it is sitting in PDFs, portals and apps that never talk to each other. Biovelu brings it together and explains what each result measures.</p></Reveal>
        <div className="pcards">
          <Reveal className="pcard">
            <div className="pcard-vis"><Typer /></div>
            <h3>Bring everything in, in seconds</h3>
            <p>Drop in a blood panel, DEXA, BMI test or a Garmin export. Biovelu reads it and files it.</p>
          </Reveal>
          <Reveal delay={100} className="pcard">
            <div className="pcard-vis">
              <div className="ui-card bio-card">
                <div className="row"><span>Apolipoprotein B</span><span className="live">Live</span></div>
                <div className="big">62 <small style={{ fontSize: ".9rem" }}>mg/dL</small></div>
                <div className="range"><i /></div>
                <small style={{ display: "block", marginTop: 12 }}>Within example lab range · Illustrative</small>
                <div className="toast"><b>Protein intake</b>On target</div>
              </div>
            </div>
            <h3>See every result next to your lab&rsquo;s range</h3>
            <p>Biovelu shows each result against the reference range on your report, then explains what the marker measures in plain English.</p>
          </Reveal>
          <Reveal delay={200} className="pcard">
            <div className="pcard-vis">
              <div className="ui-card bio-card">
                <div className="row"><span>This week</span><span className="eyebrow" style={{ fontSize: ".62rem" }}>This week</span></div>
                <div className="dotgrid">{dots.map((c, k) => <b key={k} className={c} />)}</div>
                <small style={{ display: "block", marginTop: 12 }}>Sleep · Zone 2 · Protein spread · Walks</small>
              </div>
            </div>
            <h3>Turn your goals into a weekly plan</h3>
            <p>Meals, training and sleep habits built around your goal, and updated as your routine changes.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const goalList = [
  ["Longevity", "M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 5.5-7 10-7 10z"],
  ["Fat loss", "M4 18l5-6 4 3 7-9"],
  ["Muscle & strength", "M4 12h3M17 12h3M7 8v8M17 8v8M7 12h10"],
  ["Endurance", "M3 12h4l2-6 4 12 2-6h6"],
  ["Hormone health", "M12 3a6 6 0 0 0-6 6c0 5 6 12 6 12s6-7 6-12a6 6 0 0 0-6-6z"],
  ["Sleep & recovery", "M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"],
  ["Gut & digestion", "M6 4h12M6 20h12M8 4c-4 4 4 6 0 8s4 4 0 8M16 4c4 4-4 6 0 8s-4 4 0 8"],
  ["Heart & metabolic", "M3 12h4l2-6 4 12 2-6h6"],
  ["Women's health", "M12 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM12 13v8M9 18h6"],
  ["Brain & focus", "M9 4a3 3 0 0 0-3 3v1a3 3 0 0 0-2 3 3 3 0 0 0 2 3v1a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3v-1a3 3 0 0 0 2-3 3 3 0 0 0-2-3V7a3 3 0 0 0-3-3H9z"],
];
const chips = [
  { who: "Raj P.", what: "Uploaded a full blood panel", x: "54%", y: "30%" },
  { who: "Mei L.", what: "Synced 14 months of Garmin data", x: "22%", y: "52%" },
  { who: "Tom H.", what: "Added a DEXA scan", x: "58%", y: "64%" },
  { who: "Aisha R.", what: "Started a sleep protocol", x: "30%", y: "24%" },
];

export function Goals() {
  const [active, setActive] = useState(0);
  const [c, setC] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setC((v) => (v + 1) % chips.length), 3200);
    return () => clearInterval(t);
  }, []);
  return (
    <section className="goals" id="goals">
      <div className="wrap">
        <div className="goals-head">
          <Reveal as="h2"><h2 className="h-h2">Pick the goal you want to own.</h2></Reveal>
          <Reveal delay={100} className="copy">
            <p>Some goals are generic. Yours isn&rsquo;t. A runner chasing a marathon PB and a parent fixing exhaustion need different plans, built from different data.</p>
            <p>Biovelu maps your biology to your goal, shows what stands in the way and builds the plan to get there.</p>
            <div style={{ marginTop: 8 }}><EarlyAccess variant="dark" /></div>
          </Reveal>
        </div>
        <div className="goals-body">
          <Reveal className="picker">
            <small>What do you want to work on?</small>
            {goalList.map(([g, path], i) => (
              <button key={g} className={active === i ? "active" : ""} onMouseEnter={() => setActive(i)} onClick={() => setActive(i)}>
                <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
                {g}
                <span className="chev"><Chev /></span>
              </button>
            ))}
          </Reveal>
          <Reveal delay={120}>
            <div className="dotmap" aria-hidden>
              <div className="glow" />
              {chips.map((ch, i) => (
                <div key={i} className="chip" style={{ left: ch.x, top: ch.y, opacity: c === i ? 1 : 0, transform: c === i ? "translateY(0)" : "translateY(10px)" }}>
                  <b>{ch.who}</b><span>{ch.what}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <p className="coming">More goals and clinical pathways are coming soon.</p>
      </div>
    </section>
  );
}

const doors = [
  { c: "d1", h: "I want to understand my health.", b: "Get the full picture.", p: "Upload your bloods and scans. Biovelu shows every result against your lab\'s range and explains what each marker measures.", ui: ["Markers read", "128 / 128"] },
  { c: "d2", h: "I want to perform better.", b: "Train, fuel and recover on purpose.", p: "Connect Garmin, Apple Health or Whoop. Get training, nutrition and sleep plans that adapt as your routine changes.", ui: ["Recovery", "82%"] },
  { c: "d3", h: "I want to keep improving.", b: "Retest and see what moved.", p: "Compare every retest with the last, and keep a record to take to your healthcare professional.", ui: ["ApoB", "−18%"] },
];

export function Doors() {
  const scroll = (d: number) => document.getElementById("doors")?.scrollBy({ left: d * 450, behavior: "smooth" });
  return (
    <div className="doors">
      <div className="doors-track" id="doors">
        {doors.map((d) => (
          <div key={d.c} className={`door ${d.c}`}>
            <div>
              <h3>{d.h}</h3>
              <p><b>{d.b}</b>{d.p}</p>
            </div>
            <div className="art">
              <div className="orb" />
              <div className="ui-card">
                <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 600 }}><span>{d.ui[0]}</span><span>{d.ui[1]}</span></div>
                <div className="bar"><i style={{ width: d.c === "d1" ? "100%" : d.c === "d2" ? "82%" : "64%" }} /></div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="wrap doors-arrows">
        <button className="arrow-btn" aria-label="Previous" onClick={() => scroll(-1)}><Arrow dir="left" /></button>
        <button className="arrow-btn" aria-label="Next" onClick={() => scroll(1)}><Arrow /></button>
      </div>
    </div>
  );
}

export function Story() {
  return (
    <section className="section-md" style={{ paddingBottom: "clamp(2rem,4vw,4rem)" }}>
      <div className="wrap story-grid">
        <Reveal as="h2"><h2 className="h-h2" style={{ maxWidth: "9em" }}>200+ signals. One clear picture.</h2></Reveal>
        <Reveal delay={100} className="copy">
          <p>Built for people who want to understand their data, and to arrive at appointments better prepared.</p>
          <p><strong>Different bodies. Different goals. Same problem.</strong></p>
          <p>Your data is scattered. Biovelu makes sense of it.</p>
          <div style={{ marginTop: 8 }}><EarlyAccess variant="dark" /></div>
        </Reveal>
      </div>
    </section>
  );
}

export function Stats() {
  const s = [["128+", "Results organised per panel"], ["22", "Amino acids and derivatives tracked"], ["30+", "Wearable and lab sources"], ["1", "Plan that adapts to your routine"]];
  return (
    <section className="mkt on-dark section-md bg-primary">
      <div className="wrap">
        <div className="mkt-head">
          <Reveal as="h2"><h2 className="h-h2" style={{ maxWidth: "9em" }}>The depth is in the detail. The view is simple.</h2></Reveal>
          <Reveal delay={100}><p>Most people only see a handful of numbers from a blood test. Biovelu organises all of them, explains what each one measures and keeps every result on one timeline.<b>You stay informed. Your doctor stays in charge of what it means.</b></p></Reveal>
        </div>
        <div className="stats">
          {s.map(([n, l], i) => (
            <Reveal key={n} delay={i * 80} className="stat">
              <div className="n">{n}</div>
              <p>{l}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
