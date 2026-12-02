"use client";
import { sleepNights, sleepProtocol } from "@/lib/data";
import { Bars, LineChart, Ring } from "@/components/charts";
import SourceBanner from "@/components/SourceBanner";

export default function Sleep() {
  const avg = +(sleepNights.reduce((a, n) => a + n.h, 0) / sleepNights.length).toFixed(1);
  const deep = Math.round(sleepNights.reduce((a, n) => a + n.deep, 0) / sleepNights.length);
  const rem = Math.round(sleepNights.reduce((a, n) => a + n.rem, 0) / sleepNights.length);
  const hrv = Math.round(sleepNights.reduce((a, n) => a + n.hrv, 0) / sleepNights.length);
  const score = Math.round(Math.min(100, (avg / 8) * 55 + (deep / 100) * 25 + (rem / 110) * 20));
  return (
    <>
      <div className="p-head">
        <div><h1>Sleep &amp; recovery</h1><p>Your last 7 nights, tied to HRV and training load, with a protocol that adapts as your data changes.</p></div>
      </div>
      <SourceBanner need="sleep" label="Sleep data from" />
      <div className="p-grid g-main">
        <div className="card dark">
          <div className="ring-wrap">
            <Ring value={score} />
            <div>
              <span className="eyebrow">Sleep score · 7 night avg</span>
              <h3 style={{ fontSize: "1.5rem", marginTop: 6, maxWidth: "14em", lineHeight: 1.15 }}>Solid sleep, with one weak night to fix.</h3>
              <p style={{ marginTop: 10, color: "rgba(255,255,255,.7)", fontSize: ".9rem", maxWidth: "26em" }}>Wednesday was your lowest: late dinner and a late session. The protocol below targets exactly that.</p>
            </div>
          </div>
        </div>
        <div className="p-grid g2" style={{ alignContent: "start" }}>
          <div className="card"><span className="eyebrow">Avg duration</span><div className="stat-big">{avg}<small> h</small></div></div>
          <div className="card"><span className="eyebrow">Avg HRV</span><div className="stat-big">{hrv}<small> ms</small></div></div>
          <div className="card"><span className="eyebrow">Deep sleep</span><div className="stat-big">{deep}<small> min</small></div></div>
          <div className="card"><span className="eyebrow">REM sleep</span><div className="stat-big">{rem}<small> min</small></div></div>
        </div>
      </div>
      <div className="p-grid g2" style={{ marginTop: 16 }}>
        <div className="card"><div className="card-head"><h3>Hours slept</h3><span className="pill-tag">Target 7.5 h+</span></div><Bars data={sleepNights.map((n) => ({ d: n.d, v: n.h }))} max={9} /></div>
        <div className="card"><div className="card-head"><h3>HRV (ms)</h3><span className="pill-tag">Rising</span></div><LineChart data={sleepNights.map((n) => ({ d: n.d, v: n.hrv }))} /></div>
      </div>
      <div className="card" style={{ marginTop: 16 }}>
        <div className="card-head"><h3>Your sleep protocol</h3></div>
        <div className="steps">
          {sleepProtocol.map((s, i) => (
            <div className="step" key={s.t}><span className="num">{i + 1}</span><div><b>{s.t}</b><p>{s.d}</p></div><span className="pill-tag">{s.when}</span></div>
          ))}
        </div>
      </div>
      <p className="disc">If you regularly struggle to sleep, snore heavily or wake unrefreshed, speak to your doctor. Biovelu is not a diagnostic tool.</p>
    </>
  );
}
