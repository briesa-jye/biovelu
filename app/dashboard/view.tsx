"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useUser } from "@/lib/auth";
import { useLocal } from "@/lib/store";
import { bodyComp, dataTypes, macroTargets, markers, sleepNights, status, statusLabel, wellnessFocus } from "@/lib/data";
import { LineChart, Ring } from "@/components/charts";
import { useToast } from "@/components/toast";
import SourceBanner from "@/components/SourceBanner";
import { fitnessLabels, kgToLb, useProfile } from "@/lib/profile";

const steps = [
  { id: "bloods", t: "Upload your bloods", d: "Add a blood panel to see results next to your lab's range.", href: "/dashboard/uploads" },
  { id: "wearable", t: "Connect a wearable", d: "Sync Whoop, Garmin, Fitbit, Oura or Apple Health.", href: "/dashboard/integrations" },
  { id: "plan", t: "Review your meal plan", d: "Check this week's meals and targets.", href: "/dashboard/nutrition" },
  { id: "coach", t: "Say hello to Velu", d: "Ask what a marker measures, or what to eat today.", href: "/dashboard/velu" },
];
const modules = [
  { n: "Health Intelligence", s: "Active", d: "Collect, organise and explain your health data.", on: true },
  { n: "AI Wellness Coach", s: "Active", d: "Meet Velu: nutrition, training, sleep and lifestyle coaching for your goals.", on: true },
  { n: "Clinical Intelligence", s: "In development", d: "Advanced interpretation. Will launch only after regulatory assessment.", on: false },
];

export default function Overview() {
  const { user } = useUser();
  const [prof, , profReady] = useProfile();
  const toast = useToast();
  const [greet, setGreet] = useState("Welcome back");
  const [done, setDone] = useLocal<string[]>("onboarding", ["bloods"]);
  const [hide, setHide] = useLocal<boolean>("onboarding-hide", false);
  useEffect(() => {
    const hour = new Date().getHours();
    setGreet(hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening");
  }, []);
  const first = user?.name.split(" ")[0] ?? "";
  const pct = Math.round((done.length / steps.length) * 100);
  const complete = Math.round((dataTypes.filter((d) => d.have).length / dataTypes.length) * 100);
  const outside = markers.filter((m) => status(m) !== "within");
  const hrv = sleepNights.map((n) => ({ d: n.d, v: n.hrv }));

  return (
    <>
      <div className="p-head">
        <div>
          <h1>{greet}{first ? `, ${first}` : ""}.</h1>
          <p>Your goal is <b>{(user?.goal ?? "longevity").toLowerCase()}</b>. Here is your health profile, this week&rsquo;s plan and the habits to focus on.</p>
        </div>
      </div>

      <SourceBanner />

      {!hide && pct < 100 && (
        <div className="card onboard">
          <div className="head">
            <div><h3>Get set up</h3><small style={{ color: "var(--primary-semi-dark)" }}>{done.length} of {steps.length} done · {pct}%</small></div>
            <button className="btn btn-sm btn-ghost-dark" onClick={() => { setHide(true); toast("Checklist hidden."); }}>Dismiss</button>
          </div>
          <div className="meter lime" style={{ marginTop: 12 }}><i style={{ width: `${pct}%` }} /></div>
          <div className="onboard-steps">
            {steps.map((s) => {
              const ok = done.includes(s.id);
              return (
                <Link key={s.id} href={s.href} className={`ob ${ok ? "done" : ""}`} onClick={() => !ok && setDone((p) => [...p, s.id])}>
                  <span className="tick">{ok && <svg width="12" height="12" viewBox="0 0 14 14" fill="none"><path d="M3 7.2l2.6 2.6L11 4.4" stroke="#080808" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}</span>
                  <div><b>{s.t}</b><small>{s.d}</small></div>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {profReady && prof.targetKg && prof.weightKg && (() => {
        const imp = prof.units === "imperial";
        const show = (kg: number) => `${imp ? Math.round(kgToLb(kg)) : Math.round(kg * 10) / 10} ${imp ? "lb" : "kg"}`;
        const start = prof.startKg ?? prof.weightKg;
        const total = start - prof.targetKg;
        const pctW = total === 0 ? 100 : Math.max(4, Math.min(100, ((start - prof.weightKg) / total) * 100));
        return (
          <div className="p-grid g2" style={{ marginBottom: 16 }}>
            <div className="card">
              <div className="card-head"><h3>Your target</h3><Link href="/dashboard/settings#goals">Edit</Link></div>
              <div className="tgt-row"><div><small>Now</small><b>{show(prof.weightKg)}</b></div><span className="arr">→</span><div><small>Goal</small><b>{show(prof.targetKg)}</b></div><div><small>By</small><b>{prof.timeframe}</b></div></div>
              <div className="meter lime" style={{ marginTop: 16 }}><i style={{ width: `${pctW}%` }} /></div>
              <small style={{ display: "block", marginTop: 8, color: "var(--primary-semi-dark)" }}>{Math.abs(prof.weightKg - prof.targetKg) < 0.05 ? "You are at your goal weight." : `${show(Math.abs(prof.weightKg - prof.targetKg))} to go`}</small>
            </div>
            <div className="card">
              <div className="card-head"><h3>Your plan setup</h3><Link href="/dashboard/settings#goals">Edit</Link></div>
              <div className="row-item"><span>Training</span><b>{prof.trainDays} days × {prof.sessionMins} min{prof.equipment ? ` · ${prof.equipment}` : ""}</b></div>
              <div className="row-item"><span>Fitness</span><b>{fitnessLabels[prof.fitnessNow - 1]} → {fitnessLabels[prof.fitnessTarget - 1]}</b></div>
              {prof.achieve.length > 0 && <div className="row-item"><span>Focus</span><b style={{ textAlign: "right", maxWidth: "60%" }}>{prof.achieve.slice(0, 2).join(", ")}{prof.achieve.length > 2 ? ` +${prof.achieve.length - 2}` : ""}</b></div>}
            </div>
          </div>
        );
      })()}

      <div className="modules">
        {modules.map((m) => (
          <div key={m.n} className={`module ${m.on ? "" : "off"}`}>
            <div><b>{m.n}</b><span className={`pill-tag ${m.on ? "live-tag" : ""}`}>{m.s}</span></div>
            <p>{m.d}</p>
          </div>
        ))}
      </div>

      <div className="p-grid g-main">
        <div className="card dark">
          <div className="ring-wrap">
            <Ring value={complete} />
            <div style={{ flex: 1, minWidth: 220 }}>
              <span className="eyebrow">Health profile · {complete}% complete</span>
              <h3 style={{ fontSize: "1.6rem", marginTop: 6, lineHeight: 1.15 }}>Your health data, in one place.</h3>
              <div className="dtypes">
                {dataTypes.map((d) => <span key={d.n} className={d.have ? "have" : ""}>{d.have ? "✓" : "+"} {d.n}</span>)}
              </div>
            </div>
          </div>
        </div>
        <div className="card lime">
          <div className="card-head"><span className="eyebrow">Today&rsquo;s plan</span></div>
          <Link href="/dashboard/nutrition" className="today-item"><span className="ico">🍳</span><div><b>{macroTargets.kcal.toLocaleString()} kcal · {macroTargets.protein} g protein</b><small>Four meals, spread through the day</small></div></Link>
          <Link href="/dashboard/training" className="today-item"><span className="ico">🏋️</span><div><b>Upper strength · 55 min</b><small>Bench, pull-ups, rows</small></div></Link>
          <Link href="/dashboard/sleep" className="today-item"><span className="ico">🌙</span><div><b>Lights out by 10:30 pm</b><small>Last coffee before 1 pm</small></div></Link>
        </div>
      </div>

      <div className="p-grid g4" style={{ marginTop: 16 }}>
        <div className="card"><span className="eyebrow">Sleep (7 night avg)</span><div className="stat-big">7.5 <small>h</small></div><div className="delta">Target 7.5 h</div></div>
        <div className="card"><span className="eyebrow">HRV (7 day)</span><div className="stat-big">62 <small>ms</small></div><div className="delta">Up 7 ms vs last month</div></div>
        <div className="card"><span className="eyebrow">Steps (7 day avg)</span><div className="stat-big">9,240</div><div className="delta">Goal 8,000</div></div>
        <div className="card"><span className="eyebrow">Body fat (DEXA)</span><div className="stat-big">{bodyComp[0].v}</div><div className="delta">{bodyComp[0].d}</div></div>
      </div>

      <div className="p-grid g-main" style={{ marginTop: 16 }}>
        <div className="p-grid" style={{ alignContent: "start" }}>
          <div className="card">
            <div className="card-head"><h3>Habits to focus on this week</h3><Link href="/dashboard/velu">Ask Velu</Link></div>
            <div className="prio">
              {wellnessFocus.map((p, i) => (
                <Link href={p.href} key={p.id}>
                  <span className="n">{i + 1}</span>
                  <div><b>{p.title}</b><p>{p.body}</p></div>
                  <span className="pill-tag">{p.tag}</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="card appt">
            <div className="card-head"><h3>For your next appointment</h3><Link href="/dashboard/biomarkers">All results</Link></div>
            <p className="appt-lead">Results shown outside the example laboratory range. Consider discussing these with your GP.</p>
            {outside.map((m) => (
              <Link key={m.id} href={`/dashboard/biomarkers?m=${m.id}`} className="row-item">
                <div><b>{m.name}</b><small>{m.value} {m.unit} · {statusLabel[status(m)].toLowerCase()} ({m.lo}–{m.hi})</small></div>
                <span className="tag watch">{statusLabel[status(m)]}</span>
              </Link>
            ))}
            <p className="appt-foot">Biovelu can&rsquo;t say what a result means for you. Your doctor can.</p>
          </div>
        </div>
        <div className="p-grid" style={{ alignContent: "start" }}>
          <div className="card">
            <div className="card-head"><h3>HRV this week</h3><span className="pill-tag">ms</span></div>
            <LineChart data={hrv} />
          </div>
          <div className="card retest">
            <div className="card-head"><h3>Your reminders</h3><Link href="/dashboard/settings">Edit</Link></div>
            <div className="row-item"><span>Repeat blood panel</span><span className="due soon">in 6 weeks</span></div>
            <div className="row-item"><span>DEXA scan</span><span className="due">in 6 months</span></div>
            <div className="row-item"><span>Update body measurements</span><span className="due">monthly</span></div>
          </div>
        </div>
      </div>
      <p className="disc">Demo data shown for illustration. Biovelu provides general health and wellness information. It does not diagnose, treat or prevent any condition and is not a substitute for professional medical advice.</p>
    </>
  );
}
