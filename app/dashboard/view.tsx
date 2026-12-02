"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useUser } from "@/lib/auth";
import { apobTrend, bodyComp, counts, priorities, macroTargets } from "@/lib/data";
import { LineChart, Ring } from "@/components/charts";

export default function Overview() {
  const { user } = useUser();
  const c = counts();
  const total = c.optimal + c.watch + c.out;
  const score = Math.round(((c.optimal + c.watch * 0.55) / total) * 100);
  const [greet, setGreet] = useState("Welcome back");
  useEffect(() => {
    const hour = new Date().getHours();
    setGreet(hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening");
  }, []);
  const first = user?.name.split(" ")[0] ?? "";

  return (
    <>
      <div className="p-head">
        <div>
          <h1>{greet}, {first}.</h1>
          <p>Here is where you stand against your goal of <b>{user?.goal.toLowerCase()}</b>, and the few things that will move it most.</p>
        </div>
      </div>

      <div className="p-grid g-main">
        <div className="card dark">
          <div className="ring-wrap">
            <Ring value={score} />
            <div style={{ flex: 1, minWidth: 220 }}>
              <span className="eyebrow">Biovelu score</span>
              <h3 style={{ fontSize: "1.6rem", marginTop: 6, lineHeight: 1.15 }}>You are in good shape, with three clear gains available.</h3>
              <div className="legend" style={{ marginTop: 16, color: "rgba(255,255,255,.85)" }}>
                <span><i className="i-ok" />{c.optimal} markers optimal</span>
                <span><i className="i-watch" />{c.watch} to watch</span>
                <span><i className="i-out" />{c.out} out of range</span>
              </div>
            </div>
          </div>
        </div>
        <div className="card lime">
          <div className="card-head"><span className="eyebrow">Today&rsquo;s plan</span></div>
          <div className="today-item"><span className="ico">🍳</span><div><b>{macroTargets.kcal.toLocaleString()} kcal · {macroTargets.protein} g protein</b><small>Leucine at every meal</small></div></div>
          <div className="today-item"><span className="ico">🏋️</span><div><b>Upper strength · 55 min</b><small>Bench, pull-ups, rows</small></div></div>
          <div className="today-item"><span className="ico">🌙</span><div><b>Lights out by 10:30 pm</b><small>Last coffee before 1 pm</small></div></div>
        </div>
      </div>

      <div className="p-grid g4" style={{ marginTop: 16 }}>
        <div className="card"><span className="eyebrow">ApoB</span><div className="stat-big">62 <small>mg/dL</small></div><div className="delta good">↓ 14% since January</div></div>
        <div className="card"><span className="eyebrow">HRV (7 day)</span><div className="stat-big">62 <small>ms</small></div><div className="delta good">↑ 7 ms vs last month</div></div>
        <div className="card"><span className="eyebrow">VO2 max</span><div className="stat-big">51 <small>ml/kg</small></div><div className="delta good">Top 10% for your age</div></div>
        <div className="card"><span className="eyebrow">Body fat</span><div className="stat-big">{bodyComp[0].v}</div><div className="delta good">{bodyComp[0].d}</div></div>
      </div>

      <div className="p-grid g-main" style={{ marginTop: 16 }}>
        <div className="card">
          <div className="card-head"><h3>What to change first</h3><Link href="/dashboard/biomarkers">All biomarkers</Link></div>
          <div className="prio">
            {priorities.map((p, i) => (
              <Link href={p.href} key={p.id}>
                <span className="n">{i + 1}</span>
                <div><b>{p.title}</b><p>{p.body}</p></div>
                <span className={`pill-tag ${p.impact.toLowerCase()}`}>{p.impact} impact</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="p-grid">
          <div className="card">
            <div className="card-head"><h3>ApoB over time</h3><span className="pill-tag">Optimal ≤ 80</span></div>
            <LineChart data={apobTrend} />
          </div>
          <div className="card">
            <div className="card-head"><h3>Recent activity</h3><Link href="/dashboard/uploads">Uploads</Link></div>
            <div className="row-item"><div>Blood panel analysed<small>12 Nov · 128 markers</small></div><span className="tag ok">Done</span></div>
            <div className="row-item"><div>Garmin synced<small>2 Nov · 74 sessions</small></div><span className="tag ok">Done</span></div>
            <div className="row-item"><div>DEXA scan added<small>28 Oct · 42 measures</small></div><span className="tag ok">Done</span></div>
          </div>
        </div>
      </div>
      <p className="disc">Demo data shown for illustration. Biovelu provides educational wellness information and does not diagnose, treat or replace advice from a qualified health professional.</p>
    </>
  );
}
