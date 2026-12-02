"use client";
import { useEffect, useState } from "react";

const scenes = [
  {
    ini: "AK", name: "Amara Khan", sub: "Goal: Longevity · Week 2",
    steps: [
      ["128 results organised", "Live"],
      ["Shown against lab ranges", "3 reports"],
      ["Sleep plan matched to routine", "0:34"],
      ["Meal plan ready", "7 days"],
    ],
    msgs: ["Reading your blood panel…", "Placing results next to lab ranges…", "Building your sleep routine…", "Building your nutrition plan…"],
    done: "Your plan is ready",
  },
  {
    ini: "MW", name: "Marcus Webb", sub: "Goal: Muscle & strength · Week 6",
    steps: [
      ["DEXA scan imported", "Live"],
      ["Lean mass tracked", "+1.4 kg"],
      ["Protein spread over 4 meals", "0:41"],
      ["Training block updated", "4 days"],
    ],
    msgs: ["Importing your DEXA scan…", "Comparing with your last scan…", "Planning your protein across the day…", "Updating your training block…"],
    done: "Your plan is updated",
  },
  {
    ini: "PN", name: "Priya Nair", sub: "Goal: Endurance · Week 11",
    steps: [
      ["Garmin sync complete", "Live"],
      ["Training load charted", "74 runs"],
      ["Fuelling plan adjusted", "1:18"],
      ["Race week plan ready", "Taper"],
    ],
    msgs: ["Syncing 14 months of Garmin data…", "Charting your training load…", "Adjusting long-run fuelling…", "Building your race week plan…"],
    done: "Your plan is ready",
  },
];

const STEP_MS = 1700;

export default function HeroDemo() {
  const [scene, setScene] = useState(0);
  const [i, setI] = useState(0);
  const [fade, setFade] = useState(false);
  const s = scenes[scene];
  const n = s.steps.length;

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    if (i < n) {
      t = setTimeout(() => setI((v) => v + 1), i === 0 ? 1100 : STEP_MS);
    } else {
      t = setTimeout(() => {
        setFade(true);
        setTimeout(() => {
          setScene((v) => (v + 1) % scenes.length);
          setI(0);
          setFade(false);
        }, 450);
      }, 3200);
    }
    return () => clearTimeout(t);
  }, [i, n, scene]);

  const complete = i >= n;
  const msg = complete ? s.done : s.msgs[Math.min(i, n - 1)];

  return (
    <div className={`hero-cards ${fade ? "out" : ""}`}>
      <div className="ui-card hc-1">
        <div className="who">
          <span className="avatar">{s.ini}</span>
          <div><b>{s.name}</b><small>{s.sub}</small></div>
        </div>
        <ul className="hc-list" aria-live="polite">
          {s.steps.slice(0, i).map(([label, detail], k) => {
            const live = k === i - 1 && !complete;
            return (
              <li key={`${scene}-${k}`} className="hc-step">
                <span className="hc-label">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden><circle cx="7" cy="7" r="7" fill={live ? "#b6e600" : "#33a61d"} /><path d="M4 7.2l2 2 4-4.2" stroke="#080808" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  {label}
                </span>
                {live ? <span className="live">Live</span> : <span className="hc-detail">{detail === "Live" ? "0:0" + (k + 1) : detail}</span>}
              </li>
            );
          })}
        </ul>
      </div>
      <div className={`ui-card hc-2 ${complete ? "ok" : ""}`}>
        {complete ? (
          <span className="dots3 tick"><svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2.5 6.2l2.4 2.4 4.6-4.8" stroke="#b6e600" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg></span>
        ) : (
          <span className="dots3"><b /><b /><b /></span>
        )}
        <span key={msg} className="hc-msg">{msg}</span>
      </div>
    </div>
  );
}
