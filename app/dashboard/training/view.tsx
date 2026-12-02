"use client";
import { useEffect, useState } from "react";
import { sessions } from "@/lib/data";

export default function Training() {
  const [todayIdx, setTodayIdx] = useState(-1);
  const [day, setDay] = useState(0);
  useEffect(() => {
    const t = (new Date().getDay() + 6) % 7;
    setTodayIdx(t);
    setDay(t);
  }, []);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const s = sessions[day];
  const total = sessions.reduce((a, x) => a + x.mins, 0);
  const strength = sessions.filter((x) => x.type === "strength").length;
  const cardio = sessions.filter((x) => x.type === "cardio").length;
  const key = (n: string) => `${day}-${n}`;
  const complete = s.exercises.filter((e) => done[key(e.name)]).length;
  return (
    <>
      <div className="p-head">
        <div><h1>Training</h1><p>A weekly plan periodised to your goal, your recovery data and the equipment you have. It rebalances when your HRV or results change.</p></div>
      </div>
      <div className="p-grid g3">
        <div className="card dark"><span className="eyebrow">This week</span><div className="stat-big">{Math.floor(total / 60)}h {total % 60}m</div><div className="delta">Planned training time</div></div>
        <div className="card"><span className="eyebrow">Strength sessions</span><div className="stat-big">{strength}</div><div className="delta">Push, pull, squat, hinge</div></div>
        <div className="card"><span className="eyebrow">Zone 2 + VO2</span><div className="stat-big">{cardio}</div><div className="delta good">HRV trending up: load is safe</div></div>
      </div>
      <div style={{ marginTop: 16 }}>
        <div className="day-tabs">
          {sessions.map((x, i) => <button key={x.day} className={day === i ? "on" : ""} onClick={() => setDay(i)}>{x.day}<small>{i === todayIdx ? "TODAY" : x.type.toUpperCase().slice(0, 5)}</small></button>)}
        </div>
        <div className="card" key={day} style={{ animation: "swap .45s both" }}>
          <div className="card-head">
            <div><h3 style={{ fontSize: "1.4rem" }}>{s.title}</h3><small style={{ color: "var(--primary-semi-dark)" }}>{s.focus}{s.mins ? ` · ${s.mins} min` : ""}</small></div>
            <span className={`type-dot ${s.type}`}>{s.type}</span>
          </div>
          {s.exercises.length === 0 ? (
            <p style={{ padding: "18px 0 8px", color: "var(--primary-dark)" }}>Full rest day. Aim for 8 hours of sleep, a gentle walk and your usual protein. Recovery is when the adaptation happens.</p>
          ) : (
            <>
              {s.exercises.map((e) => (
                <div className="ex" key={e.name}>
                  <button className={`chk ${done[key(e.name)] ? "on" : ""}`} aria-label={`Mark ${e.name} done`} aria-pressed={!!done[key(e.name)]} onClick={() => setDone((p) => ({ ...p, [key(e.name)]: !p[key(e.name)] }))}>
                    {done[key(e.name)] && <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7.2l2.6 2.6L11 4.4" stroke="#080808" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                  </button>
                  <div style={{ textDecoration: done[key(e.name)] ? "line-through" : "none", opacity: done[key(e.name)] ? 0.55 : 1 }}><b>{e.name}</b>{e.note && <small>{e.note}</small>}</div>
                  <span className="sets">{e.sets}</span>
                  <span className="ld">{e.load}</span>
                </div>
              ))}
              <div className="meter lime" style={{ marginTop: 18 }}><i style={{ width: `${(complete / s.exercises.length) * 100}%` }} /></div>
              <small style={{ color: "var(--primary-semi-dark)", display: "block", marginTop: 8 }}>{complete} of {s.exercises.length} done</small>
            </>
          )}
        </div>
      </div>
      <p className="disc">Training suggestions are general guidance. Stop if you feel pain, dizziness or unwell, and check with your doctor before starting a new programme if you have a medical condition.</p>
    </>
  );
}
