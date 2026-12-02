"use client";
import { useEffect, useMemo, useState } from "react";
import { aminoTargets, macroTargets, mealPlan, microTargets } from "@/lib/data";
import { useLocal } from "@/lib/store";

const full = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const shopping: [string, [string, string][]][] = [
  ["Protein", [["Chicken breast", "1.2 kg"], ["Salmon fillets", "4"], ["Lean beef mince", "600 g"], ["Eggs", "18"], ["Greek yoghurt", "1 kg"], ["Whey protein", "1 tub"], ["Prawns", "400 g"]]],
  ["Produce", [["Spinach", "3 bags"], ["Broccoli", "2 heads"], ["Sweet potato", "1 kg"], ["Berries", "500 g"], ["Avocados", "4"], ["Lemons and oranges", "6"], ["Peppers", "4"]]],
  ["Pantry", [["Rolled oats", "1 kg"], ["Quinoa", "500 g"], ["Lentils", "2 cans"], ["Brown rice", "1 kg"], ["Olive oil", "1 bottle"], ["Walnuts and almonds", "300 g"]]],
];

export default function Nutrition() {
  const [todayIdx, setTodayIdx] = useState(-1);
  const [day, setDay] = useState(0);
  const [view, setView] = useState<"plan" | "shop">("plan");
  const [eaten, setEaten] = useLocal<Record<string, boolean>>("eaten", {});
  const [bought, setBought] = useLocal<Record<string, boolean>>("bought", {});
  useEffect(() => {
    const t = (new Date().getDay() + 6) % 7;
    setTodayIdx(t);
    setDay(t);
  }, []);
  const d = mealPlan[day];
  const kcal = d.meals.reduce((a, m) => a + m.kcal, 0);
  const protein = d.meals.reduce((a, m) => a + m.p, 0);
  const eatenKcal = useMemo(() => d.meals.filter((m) => eaten[`${day}-${m.slot}`]).reduce((a, m) => a + m.kcal, 0), [d, eaten, day]);
  const eatenP = useMemo(() => d.meals.filter((m) => eaten[`${day}-${m.slot}`]).reduce((a, m) => a + m.p, 0), [d, eaten, day]);

  return (
    <>
      <div className="p-head">
        <div><h1>Nutrition</h1><p>A 7-day plan built around your goals, training week and preferences. Track amino acid and micronutrient intake against general reference targets alongside macros.</p></div>
        <div className="seg" role="group" aria-label="View">
          <button className={view === "plan" ? "on" : ""} onClick={() => setView("plan")}>Meal plan</button>
          <button className={view === "shop" ? "on" : ""} onClick={() => setView("shop")}>Shopping list</button>
        </div>
      </div>

      <div className="card dark">
        <span className="eyebrow">{view === "plan" ? `${full[day]} · eaten so far` : "Daily targets"}</span>
        <div className="macro-row" style={{ marginTop: 14 }}>
          <div><b>{view === "plan" ? eatenKcal.toLocaleString() : macroTargets.kcal.toLocaleString()}</b><small>{view === "plan" ? `of ${kcal.toLocaleString()} kcal` : "kcal"}</small></div>
          <div><b>{view === "plan" ? `${eatenP} g` : `${macroTargets.protein} g`}</b><small>{view === "plan" ? `of ${protein} g protein` : "protein"}</small></div>
          <div><b>{macroTargets.carbs} g</b><small>carbs</small></div>
          <div><b>{macroTargets.fat} g</b><small>fat</small></div>
          <div><b>{macroTargets.fibre} g</b><small>fibre</small></div>
        </div>
        {view === "plan" && (
          <div className="prog-line"><div><span>Day progress</span><span>{Math.round((eatenKcal / kcal) * 100)}%</span></div><div className="meter lime"><i style={{ width: `${(eatenKcal / kcal) * 100}%` }} /></div></div>
        )}
      </div>

      <div className="p-grid g-main" style={{ marginTop: 16 }}>
        {view === "plan" ? (
          <div>
            <div className="day-tabs" role="tablist">
              {mealPlan.map((m, i) => <button key={m.day} role="tab" aria-selected={day === i} className={day === i ? "on" : ""} onClick={() => setDay(i)}>{m.day}<small>{i === todayIdx ? "TODAY" : `DAY ${i + 1}`}</small></button>)}
            </div>
            <div className="card" key={day} style={{ animation: "swap .45s both" }}>
              <div className="card-head"><h3>{full[day]}</h3><span className="pill-tag">{kcal} kcal · {protein} g protein</span></div>
              {d.meals.map((m) => {
                const k = `${day}-${m.slot}`;
                return (
                  <div className={`meal ${eaten[k] ? "eaten" : ""}`} key={m.slot}>
                    <span className="slot">{m.slot}</span>
                    <div className="meal-main">
                      <button className={`chk eat ${eaten[k] ? "on" : ""}`} role="checkbox" aria-checked={!!eaten[k]} aria-label={`Mark ${m.slot} eaten`} onClick={() => setEaten((p) => ({ ...p, [k]: !p[k] }))}>
                        {eaten[k] && <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7.2l2.6 2.6L11 4.4" stroke="#080808" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                      </button>
                      <div><b>{m.name}</b><p>{m.note}</p></div>
                    </div>
                    <div className="macros">{m.kcal} kcal<small>{m.p} g protein</small></div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="card">
            <div className="card-head"><h3>This week&rsquo;s shopping list</h3><span className="pill-tag">{Object.values(bought).filter(Boolean).length} / {shopping.flatMap(([, i]) => i).length} in basket</span></div>
            {shopping.map(([cat, items]) => (
              <div key={cat}>
                <div className="shop-cat">{cat}</div>
                {items.map(([n, q]) => (
                  <div key={n} className={`shop-item ${bought[n] ? "done" : ""}`}>
                    <button className={`chk ${bought[n] ? "on" : ""}`} role="checkbox" aria-checked={!!bought[n]} aria-label={`Got ${n}`} onClick={() => setBought((p) => ({ ...p, [n]: !p[n] }))}>
                      {bought[n] && <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7.2l2.6 2.6L11 4.4" stroke="#080808" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                    </button>
                    <span>{n}</span><small>{q}</small>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
        <div className="p-grid" style={{ alignContent: "start" }}>
          <div className="card">
            <div className="card-head"><h3>Amino acid intake</h3><span className="pill-tag">vs general targets</span></div>
            {aminoTargets.map((a) => (
              <div className="tgt" key={a.n}>
                <div><b>{a.n}</b><small>{a.have} / {a.target} {a.unit}</small></div>
                <div className={`meter ${a.have < a.target * 0.8 ? "warn" : "lime"}`}><i style={{ width: `${Math.min(100, (a.have / a.target) * 100)}%` }} /></div>
              </div>
            ))}
          </div>
          <div className="card">
            <div className="card-head"><h3>Micronutrient intake</h3><span className="pill-tag">vs general targets</span></div>
            {microTargets.map((a) => (
              <div className="tgt" key={a.n}>
                <div><b>{a.n}</b><small>{a.have} / {a.target} {a.unit}</small></div>
                <div className={`meter ${a.have < a.target * 0.8 ? "warn" : "lime"}`}><i style={{ width: `${Math.min(100, (a.have / a.target) * 100)}%` }} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="disc">Meal plans are general suggestions. Speak to your doctor or an accredited practising dietitian before making major dietary changes or starting supplements, especially if you have a medical condition or allergy.</p>
    </>
  );
}
