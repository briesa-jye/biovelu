"use client";
import { useEffect, useState } from "react";
import { aminoTargets, macroTargets, mealPlan, microTargets } from "@/lib/data";

export default function Nutrition() {
  const [todayIdx, setTodayIdx] = useState(-1);
  const [day, setDay] = useState(0);
  useEffect(() => {
    const t = (new Date().getDay() + 6) % 7;
    setTodayIdx(t);
    setDay(t);
  }, []);
  const d = mealPlan[day];
  const kcal = d.meals.reduce((a, m) => a + m.kcal, 0);
  const protein = d.meals.reduce((a, m) => a + m.p, 0);
  return (
    <>
      <div className="p-head">
        <div><h1>Nutrition</h1><p>A 7-day plan built from your markers, training week and preferences. Beyond macros: amino acid and micronutrient targets tied to your results.</p></div>
      </div>
      <div className="card dark">
        <span className="eyebrow">Daily targets</span>
        <div className="macro-row" style={{ marginTop: 14 }}>
          <div><b>{macroTargets.kcal.toLocaleString()}</b><small>kcal</small></div>
          <div><b>{macroTargets.protein} g</b><small>protein</small></div>
          <div><b>{macroTargets.carbs} g</b><small>carbs</small></div>
          <div><b>{macroTargets.fat} g</b><small>fat</small></div>
          <div><b>{macroTargets.fibre} g</b><small>fibre</small></div>
        </div>
      </div>

      <div className="p-grid g-main" style={{ marginTop: 16 }}>
        <div>
          <div className="day-tabs">
            {mealPlan.map((m, i) => <button key={m.day} className={day === i ? "on" : ""} onClick={() => setDay(i)}>{m.day}<small>{i === todayIdx ? "TODAY" : `DAY ${i + 1}`}</small></button>)}
          </div>
          <div className="card" key={day} style={{ animation: "swap .45s both" }}>
            <div className="card-head"><h3>{["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][day]}</h3><span className="pill-tag">{kcal} kcal · {protein} g protein</span></div>
            {d.meals.map((m) => (
              <div className="meal" key={m.slot}>
                <span className="slot">{m.slot}</span>
                <div><b>{m.name}</b><p>{m.note}</p></div>
                <div className="macros">{m.kcal} kcal<small>{m.p} g protein</small></div>
              </div>
            ))}
          </div>
        </div>
        <div className="p-grid" style={{ alignContent: "start" }}>
          <div className="card">
            <div className="card-head"><h3>Amino acids</h3><span className="pill-tag">Daily avg</span></div>
            {aminoTargets.map((a) => (
              <div className="tgt" key={a.n}>
                <div><b>{a.n}</b><small>{a.have} / {a.target} {a.unit}</small></div>
                <div className={`meter ${a.have < a.target * 0.8 ? "warn" : "lime"}`}><i style={{ width: `${Math.min(100, (a.have / a.target) * 100)}%` }} /></div>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="card-head"><h3>Micronutrients</h3></div>
            {microTargets.map((a) => (
              <div className="tgt" key={a.n}>
                <div><b>{a.n}</b><small>{a.have} / {a.target} {a.unit}</small></div>
                <div className={`meter ${a.have < a.target * 0.8 ? "warn" : "lime"}`}><i style={{ width: `${Math.min(100, (a.have / a.target) * 100)}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="disc">Meal plans are educational suggestions. Speak to your doctor or a registered dietitian before making major dietary changes or starting supplements, especially if you have a medical condition.</p>
    </>
  );
}
