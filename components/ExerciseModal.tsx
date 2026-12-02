"use client";
import { useEffect, useState } from "react";
import ExerciseDemo from "./ExerciseDemo";
import type { Exercise } from "@/lib/exercises/data";

export default function ExerciseModal({ options, onClose }: { options: Exercise[]; onClose: () => void }) {
  const [i, setI] = useState(0);
  const ex = options[i];
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = prev; };
  }, [onClose]);

  return (
    <div className="xm-wrap" onMouseDown={onClose}>
      <div className="xm" role="dialog" aria-modal="true" aria-label={`${ex.name} demonstration`} onMouseDown={(e) => e.stopPropagation()}>
        <button className="wiz-x" aria-label="Close" onClick={onClose}>×</button>
        <div className="xm-demo">
          {options.length > 1 && (
            <div className="seg xm-tabs" role="tablist">
              {options.map((o, n) => <button key={o.id} role="tab" aria-selected={n === i} className={n === i ? "on" : ""} onClick={() => setI(n)}>{o.name}</button>)}
            </div>
          )}
          <ExerciseDemo key={ex.id} ex={ex} />
        </div>
        <div className="xm-info">
          <span className="eyebrow">{ex.kit}</span>
          <h3>{ex.name}</h3>
          <div className="xm-tags">{ex.muscles.map((m) => <span key={m}>{m}</span>)}<span className="lvl">{ex.level}</span></div>
          {ex.tempo && <p className="xm-line"><b>Tempo</b>{ex.tempo}</p>}
          <p className="xm-line"><b>Breathing</b>{ex.breathing}</p>
          <div className="xm-cues">
            <section><h5>Set up</h5><ul>{ex.cues.setup.map((c) => <li key={c}>{c}</li>)}</ul></section>
            <section><h5>Do</h5><ol>{ex.cues.do.map((c) => <li key={c}>{c}</li>)}</ol></section>
            <section className="avoid"><h5>Avoid</h5><ul>{ex.cues.avoid.map((c) => <li key={c}>{c}</li>)}</ul></section>
          </div>
          <div className="xm-prog"><div><small>Easier</small><b>{ex.easier}</b></div><div><small>Harder</small><b>{ex.harder}</b></div></div>
          <p className="disc" style={{ marginTop: 14 }}>General exercise guidance only. Stop if you feel pain, and check with your doctor before starting a new programme if you have a medical condition or injury.</p>
        </div>
      </div>
    </div>
  );
}
