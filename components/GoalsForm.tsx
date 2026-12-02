"use client";
import { useEffect, useState } from "react";
import { fitnessLabels, goalChoices, kgToLb, lbToKg, paceInfo, timeframes, useProfile, type Profile } from "@/lib/profile";
import { saveUser, useUser } from "@/lib/auth";
import { useToast } from "@/components/toast";

const num = (s: string) => { const n = parseFloat(s); return Number.isFinite(n) ? n : null; };

export default function GoalsForm() {
  const toast = useToast();
  const { user } = useUser();
  const [p, setP, ready] = useProfile();
  const [d, setD] = useState({ weight: "", target: "", height: "", days: 4, mins: 45, timeframe: "12 weeks", goal: "Longevity", fitNow: 2, fitTarget: 4, equipment: "", diet: "" });
  const imperial = p.units === "imperial";
  const wu = imperial ? "lb" : "kg";
  const showW = (kg: number | null) => (kg ? String(imperial ? Math.round(kgToLb(kg)) : Math.round(kg * 10) / 10) : "");

  useEffect(() => {
    if (!ready) return;
    setD({ weight: showW(p.weightKg), target: showW(p.targetKg), height: p.heightCm ? String(imperial ? Math.round(p.heightCm / 2.54) : p.heightCm) : "", days: p.trainDays, mins: p.sessionMins, timeframe: p.timeframe, goal: user?.goal ?? p.goals[0] ?? "Longevity", fitNow: p.fitnessNow, fitTarget: p.fitnessTarget, equipment: p.equipment, diet: p.diet });
  }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps

  const toKg = (s: string) => { const n = num(s); return n === null ? null : imperial ? lbToKg(n) : n; };
  const preview = paceInfo({ weightKg: toKg(d.weight), targetKg: toKg(d.target), timeframe: d.timeframe });

  function save(e: React.FormEvent) {
    e.preventDefault();
    const hn = num(d.height);
    const next: Profile = { ...p, weightKg: toKg(d.weight) ? Math.round((toKg(d.weight) as number) * 10) / 10 : null, targetKg: toKg(d.target) ? Math.round((toKg(d.target) as number) * 10) / 10 : null, heightCm: hn === null ? null : Math.round(imperial ? hn * 2.54 : hn), trainDays: d.days, sessionMins: d.mins, timeframe: d.timeframe, fitnessNow: d.fitNow, fitnessTarget: d.fitTarget, equipment: d.equipment, diet: d.diet, goals: [d.goal, ...p.goals.filter((g) => g !== d.goal)].slice(0, 3), startKg: p.startKg ?? toKg(d.weight) };
    setP(next);
    if (user) saveUser({ ...user, goal: d.goal });
    toast("Goals and body details saved");
  }

  return (
    <form className="card set-form" onSubmit={save} style={{ maxWidth: 720 }}>
      <label style={{ marginTop: 0 }}>Main goal</label>
      <div className="chips" style={{ marginTop: 0 }}>{goalChoices.map((g) => <button type="button" key={g} className={`chip-btn ${d.goal === g ? "on" : ""}`} aria-pressed={d.goal === g} onClick={() => setD({ ...d, goal: g })}>{g}</button>)}</div>

      <div className="gf-row">
        <div><label htmlFor="gw">Current weight ({wu})</label><input id="gw" inputMode="decimal" value={d.weight} onChange={(e) => setD({ ...d, weight: e.target.value })} /></div>
        <div><label htmlFor="gt">Goal weight ({wu})</label><input id="gt" inputMode="decimal" value={d.target} onChange={(e) => setD({ ...d, target: e.target.value })} /></div>
        <div><label htmlFor="gh">Height ({imperial ? "in" : "cm"})</label><input id="gh" inputMode="decimal" value={d.height} onChange={(e) => setD({ ...d, height: e.target.value })} /></div>
      </div>
      {preview && preview.diff !== 0 && (
        <p className="gf-note">{preview.diff < 0 ? "Losing" : "Gaining"} {Math.abs(imperial ? kgToLb(preview.diff) : preview.diff).toFixed(1)} {wu}{preview.weeks ? ` over ${preview.weeks} weeks` : ""}.{preview.fast ? " That is faster than the pace commonly suggested for sustainable change. A longer timeframe is usually easier to keep up, and it is worth checking with your doctor." : ""}</p>
      )}

      <div className="gf-row">
        <div><label htmlFor="gtf">By when</label><select id="gtf" className="select" value={d.timeframe} onChange={(e) => setD({ ...d, timeframe: e.target.value })}>{timeframes.map(([l]) => <option key={l}>{l}</option>)}</select></div>
        <div><label>Training days a week</label><div className="seg" role="group" aria-label="Training days">{[2, 3, 4, 5, 6].map((n) => <button type="button" key={n} className={d.days === n ? "on" : ""} onClick={() => setD({ ...d, days: n })}>{n}</button>)}</div></div>
        <div><label>Session length</label><div className="seg" role="group" aria-label="Session length">{[30, 45, 60, 90].map((n) => <button type="button" key={n} className={d.mins === n ? "on" : ""} onClick={() => setD({ ...d, mins: n })}>{n}</button>)}</div></div>
      </div>

      <div className="gf-row">
        <div><label htmlFor="gfn">Fitness today</label><input id="gfn" type="range" min={1} max={5} value={d.fitNow} onChange={(e) => setD({ ...d, fitNow: +e.target.value })} style={{ padding: 0, accentColor: "#080808" }} /><small className="gf-s">{fitnessLabels[d.fitNow - 1]}</small></div>
        <div><label htmlFor="gft">Fitness target</label><input id="gft" type="range" min={1} max={5} value={d.fitTarget} onChange={(e) => setD({ ...d, fitTarget: +e.target.value })} style={{ padding: 0, accentColor: "#080808" }} /><small className="gf-s">{fitnessLabels[d.fitTarget - 1]}</small></div>
        <div><label htmlFor="geq">Equipment</label><select id="geq" className="select" value={d.equipment} onChange={(e) => setD({ ...d, equipment: e.target.value })}><option value="">Select</option><option>Full gym</option><option>Home gym</option><option>Minimal</option><option>None</option></select></div>
      </div>
      <div style={{ marginTop: 20 }}><button className="btn btn-dark" type="submit">Save changes</button></div>
    </form>
  );
}
