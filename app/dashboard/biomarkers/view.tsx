"use client";
import { useState } from "react";
import { band, categories, counts, markers, position, status, statusLabel } from "@/lib/data";

const cls = { optimal: "ok", watch: "watch", out: "low" } as const;

export default function Biomarkers() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const [open, setOpen] = useState<string | null>("fer");
  const list = markers.filter((m) => cat === "All" || m.cat === cat);
  const c = counts();
  return (
    <>
      <div className="p-head">
        <div>
          <h1>Biomarkers</h1>
          <p>Every marker from your latest panel, scored against optimal ranges (green band), not just lab reference ranges.</p>
        </div>
        <div className="legend" style={{ display: "flex", gap: 16 }}>
          <span><i className="i-ok" />{c.optimal} optimal</span><span><i className="i-watch" />{c.watch} watch</span><span><i className="i-out" />{c.out} out of range</span>
        </div>
      </div>
      <div className="filters">
        {categories.map((x) => <button key={x} className={cat === x ? "on" : ""} onClick={() => setCat(x)}>{x}</button>)}
      </div>
      <div className="card mk-table">
        <div className="mk-row th"><span>Marker</span><span>Result</span><span>Position</span><span>Status</span><span /></div>
        {list.map((m) => {
          const s = status(m);
          const b = band(m);
          const isOpen = open === m.id;
          const delta = m.value - m.prev;
          return (
            <div key={m.id} className={isOpen ? "open" : ""}>
              <button className="mk-row" onClick={() => setOpen(isOpen ? null : m.id)} aria-expanded={isOpen}>
                <span><b>{m.name}</b><small>{m.cat}</small></span>
                <span><b>{m.value}</b> <small style={{ display: "inline" }}>{m.unit}</small></span>
                <span className="rng"><i className="opt" style={{ left: `${b.left}%`, width: `${b.width}%` }} /><i className="dot" style={{ left: `${position(m)}%` }} /></span>
                <span className={`tag ${cls[s]}`}>{statusLabel[s]}</span>
                <svg className="chev-r" width="14" height="14" viewBox="0 0 12 12" fill="none"><path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              {isOpen && (
                <div className="mk-detail">
                  <div>
                    <h5>What it means</h5>
                    <p>{m.why}</p>
                    <p style={{ marginTop: 10, color: "var(--primary-semi-dark)", fontSize: ".82rem" }}>
                      Lab range {m.lo}–{m.hi} {m.unit} · Optimal {m.optLo}–{m.optHi} {m.unit} · Previous {m.prev} ({delta === 0 ? "no change" : `${delta > 0 ? "+" : ""}${+delta.toFixed(1)}`})
                    </p>
                  </div>
                  <div className="box"><h5>What to do</h5><p>{m.fix}</p></div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <p className="disc">Optimal ranges are educational targets drawn from published research and may differ from your lab&rsquo;s reference range. Discuss any result outside the reference range with your doctor.</p>
    </>
  );
}
