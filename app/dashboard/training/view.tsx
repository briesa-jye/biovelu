"use client";
import { useEffect, useRef, useState } from "react";
import { sessions } from "@/lib/data";
import { useLocal } from "@/lib/store";
import { useToast } from "@/components/toast";
import SourceBanner from "@/components/SourceBanner";
import ExerciseDemo from "@/components/ExerciseDemo";
import ExerciseModal from "@/components/ExerciseModal";
import { demosFor, type Exercise } from "@/lib/exercises/data";

function Thumb({ ex, onOpen }: { ex: Exercise; onOpen: () => void }) {
  const [hover, setHover] = useState(false);
  return (
    <button className="ex-thumb" onClick={onOpen} onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)} onFocus={() => setHover(true)} onBlur={() => setHover(false)} aria-label={`Watch how to do ${ex.name}`}>
      <ExerciseDemo ex={ex} controls={false} play={hover} fixedT={hover ? undefined : ex.rest} />
    </button>
  );
}

function RestTimer() {
  const [left, setLeft] = useState(0);
  const t = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => () => { if (t.current) clearInterval(t.current); }, []);
  function start(sec: number) {
    if (t.current) clearInterval(t.current);
    setLeft(sec);
    t.current = setInterval(() => setLeft((v) => { if (v <= 1) { if (t.current) clearInterval(t.current); return 0; } return v - 1; }), 1000);
  }
  const mm = String(Math.floor(left / 60)).padStart(1, "0");
  const ss = String(left % 60).padStart(2, "0");
  return (
    <span className="timer" aria-live="off">
      <span>Rest {left ? `${mm}:${ss}` : "timer"}</span>
      {left ? <button onClick={() => { if (t.current) clearInterval(t.current); setLeft(0); }}>Stop</button> : <><button onClick={() => start(60)}>1:00</button><button onClick={() => start(120)}>2:00</button></>}
    </span>
  );
}

export default function Training() {
  const toast = useToast();
  const [watch, setWatch] = useState<Exercise[] | null>(null);
  const [todayIdx, setTodayIdx] = useState(-1);
  const [day, setDay] = useState(0);
  const [done, setDone] = useLocal<Record<string, boolean>>("ex-done", {});
  const [finished, setFinished] = useLocal<Record<number, boolean>>("sess-done", {});
  useEffect(() => {
    const t = (new Date().getDay() + 6) % 7;
    setTodayIdx(t);
    setDay(t);
  }, []);
  const s = sessions[day];
  const total = sessions.reduce((a, x) => a + x.mins, 0);
  const strength = sessions.filter((x) => x.type === "strength").length;
  const cardio = sessions.filter((x) => x.type === "cardio").length;
  const key = (n: string) => `${day}-${n}`;
  const complete = s.exercises.filter((e) => done[key(e.name)]).length;
  const doneCount = Object.values(finished).filter(Boolean).length;

  return (
    <>
      <div className="p-head">
        <div><h1>Training</h1><p>A weekly plan periodised to your goal and recovery data. Tick off exercises as you go and finish the session to log it.</p></div>
        {s.type === "strength" && <RestTimer />}
      </div>
      <SourceBanner need="workouts" label="Training data from" />
      <div className="p-grid g3">
        <div className="card dark"><span className="eyebrow">This week</span><div className="stat-big">{Math.floor(total / 60)}h {total % 60}m</div><div className="delta">Planned training time</div>
          <div className="week-dots" aria-label={`${doneCount} of 6 sessions done`}>{sessions.filter((x) => x.type !== "rest").map((x) => <i key={x.day} className={finished[sessions.indexOf(x)] ? "on" : ""} title={x.day} />)}</div>
        </div>
        <div className="card"><span className="eyebrow">Strength sessions</span><div className="stat-big">{strength}</div><div className="delta">Push, pull, squat, hinge</div></div>
        <div className="card"><span className="eyebrow">Zone 2 + VO2</span><div className="stat-big">{cardio}</div><div className="delta good">{doneCount} of 6 sessions logged this week</div></div>
      </div>
      <div style={{ marginTop: 16 }}>
        <div className="day-tabs" role="tablist">
          {sessions.map((x, i) => <button key={x.day} role="tab" aria-selected={day === i} className={day === i ? "on" : ""} onClick={() => setDay(i)}>{x.day}<small>{finished[i] ? "DONE ✓" : i === todayIdx ? "TODAY" : x.type.toUpperCase().slice(0, 5)}</small></button>)}
        </div>
        <div className="card" key={day} style={{ animation: "swap .45s both" }}>
          <div className="card-head">
            <div><h3 style={{ fontSize: "1.4rem" }}>{s.title}</h3><small style={{ color: "var(--primary-semi-dark)" }}>{s.focus}{s.mins ? ` · ${s.mins} min` : ""}</small></div>
            <span className={`type-dot ${s.type}`}>{s.type}</span>
          </div>
          {s.exercises.length === 0 ? (
            <p style={{ padding: "18px 0 8px", color: "var(--primary-dark)" }}>Full rest day. Aim for plenty of sleep, a gentle walk and your usual protein. Recovery is when the adaptation happens.</p>
          ) : (
            <>
              {s.exercises.map((e) => (
                <div className="ex" key={e.name}>
                  <button className={`chk ${done[key(e.name)] ? "on" : ""}`} role="checkbox" aria-checked={!!done[key(e.name)]} aria-label={`Mark ${e.name} done`} onClick={() => setDone((p) => ({ ...p, [key(e.name)]: !p[key(e.name)] }))}>
                    {done[key(e.name)] && <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7.2l2.6 2.6L11 4.4" stroke="#080808" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                  </button>
                  <div style={{ textDecoration: done[key(e.name)] ? "line-through" : "none", opacity: done[key(e.name)] ? 0.55 : 1 }}><b>{e.name}</b>{e.note && <small>{e.note}</small>}</div>
                  {demosFor(e.name).length > 0 ? <Thumb ex={demosFor(e.name)[0]} onOpen={() => setWatch(demosFor(e.name))} /> : <span />}
                  <span className="sets">{e.sets}</span>
                  <span className="ld">{e.load}</span>
                </div>
              ))}
              <div className="meter lime" style={{ marginTop: 18 }}><i style={{ width: `${(complete / s.exercises.length) * 100}%` }} /></div>
              <div className="session-foot">
                <small style={{ color: "var(--primary-semi-dark)" }}>{complete} of {s.exercises.length} done</small>
                {finished[day]
                  ? <button className="btn btn-sm btn-ghost-dark" onClick={() => setFinished((p) => ({ ...p, [day]: false }))}>Logged. Undo</button>
                  : <button className="btn btn-dark" onClick={() => { setFinished((p) => ({ ...p, [day]: true })); setDone((p) => { const n = { ...p }; s.exercises.forEach((e) => (n[key(e.name)] = true)); return n; }); toast(`${s.title} logged. Nice work.`); }}>Finish session</button>}
              </div>
            </>
          )}
        </div>
      </div>
      {watch && <ExerciseModal options={watch} onClose={() => setWatch(null)} />}
      <p className="disc">Training suggestions are general guidance. Stop if you feel pain, dizziness or unwell, and check with your doctor before starting a new programme if you have a medical condition.</p>
    </>
  );
}
