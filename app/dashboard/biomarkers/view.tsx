"use client";
import { useEffect, useMemo, useState } from "react";
import { askByCat, band, categories, markers, position, status, statusLabel } from "@/lib/data";
import { Spark } from "@/components/charts";
import Dropdown from "@/components/Dropdown";

type Filter = "all" | "outside" | "within";
type Sort = "outside" | "name" | "category";
const tagCls = { within: "ok", low: "watch", high: "watch" } as const;

export default function Biomarkers() {
  const [cat, setCat] = useState<(typeof categories)[number]>("All");
  const [f, setF] = useState<Filter>("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("category");
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get("m");
    if (id && markers.some((m) => m.id === id)) {
      setOpen(id); setCat("All");
      setTimeout(() => document.getElementById(`mk-${id}`)?.scrollIntoView({ block: "center", behavior: "smooth" }), 400);
    }
  }, []);

  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    const l = markers.filter((m) => (cat === "All" || m.cat === cat) && (f === "all" || (f === "within") === (status(m) === "within")) && (!s || m.name.toLowerCase().includes(s) || m.cat.toLowerCase().includes(s)));
    if (sort === "outside") l.sort((a, b) => Number(status(a) === "within") - Number(status(b) === "within"));
    if (sort === "name") l.sort((a, b) => a.name.localeCompare(b.name));
    return l;
  }, [cat, f, q, sort]);

  const summary = categories.filter((c) => c !== "All").map((c) => {
    const ms = markers.filter((m) => m.cat === c);
    return { c, ms, within: ms.filter((m) => status(m) === "within").length, out: ms.filter((m) => status(m) !== "within").length };
  });
  const outsideCount = markers.filter((m) => status(m) !== "within").length;

  return (
    <>
      <div className="p-head">
        <div>
          <h1>Biomarkers</h1>
          <p>Your latest panel from 12 Nov 2026, shown against the example laboratory range. Open any marker to learn what it measures and what can influence it.</p>
        </div>
        <button className="btn btn-sm btn-ghost-dark" onClick={() => window.print()}>Print or save as PDF</button>
      </div>

      <div className="cat-sum">
        {summary.map((s) => (
          <button key={s.c} className={cat === s.c ? "on" : ""} onClick={() => setCat(cat === s.c ? "All" : (s.c as (typeof categories)[number]))}>
            <b>{s.c}</b>
            <div className="bars">{s.ms.map((m) => <i key={m.id} style={{ background: status(m) === "within" ? "var(--secondary)" : "#f5a524" }} />)}</div>
            <small>{s.within} within range{s.out ? ` · ${s.out} outside` : ""}</small>
          </button>
        ))}
      </div>

      <div className="toolbar">
        <label className="field">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search markers, e.g. ferritin" aria-label="Search markers" />
        </label>
        <Dropdown variant="pill" label="Category" value={cat} onChange={(v) => setCat(v as (typeof categories)[number])} options={categories.map((c) => ({ value: c, label: c === "All" ? "All categories" : c }))} />
        <Dropdown variant="pill" label="Status" value={f} onChange={(v) => setF(v as Filter)} options={[{ value: "all", label: `All (${markers.length})` }, { value: "outside", label: `Outside range (${outsideCount})` }, { value: "within", label: `Within range (${markers.length - outsideCount})` }]} />
        <Dropdown variant="pill" label="Sort" value={sort} onChange={(v) => setSort(v as Sort)} options={[{ value: "category", label: "By category" }, { value: "outside", label: "Outside range first" }, { value: "name", label: "A to Z" }]} />
        {(cat !== "All" || f !== "all" || q) && <button className="linkbtn" onClick={() => { setCat("All"); setF("all"); setQ(""); }}>Clear filters</button>}
      </div>

      <div className="card mk-table">
        <div className="mk-row th"><span>Marker</span><span>Result</span><span>Example lab range</span><span>Status</span><span /></div>
        {list.length === 0 && <div className="empty"><b>No markers match</b>Try clearing the search or filters.</div>}
        {list.map((m, idx) => {
          const s = status(m);
          const b = band(m);
          const isOpen = open === m.id;
          const delta = +(m.value - m.prev).toFixed(1);
          const showGroup = sort === "category" && (idx === 0 || list[idx - 1].cat !== m.cat);
          return (
            <div key={m.id} id={`mk-${m.id}`} className={isOpen ? "open" : ""}>
              {showGroup && <div className="group-h">{m.cat}</div>}
              <button className="mk-row" onClick={() => setOpen(isOpen ? null : m.id)} aria-expanded={isOpen}>
                <span><b>{m.name}</b><small>{m.cat}</small></span>
                <span><b>{m.value}</b> <small style={{ display: "inline" }}>{m.unit}</small></span>
                <span className="rng"><i className="opt" style={{ left: `${b.left}%`, width: `${b.width}%` }} /><i className="dot" style={{ left: `${position(m)}%` }} /></span>
                <span className={`tag ${tagCls[s]}`}>{statusLabel[s]}</span>
                <svg className="chev-r" width="14" height="14" viewBox="0 0 12 12" fill="none" aria-hidden><path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              {isOpen && (
                <div className="mk-detail">
                  <div>
                    <h5>What it measures</h5>
                    <p>{m.measures}</p>
                    <h5 style={{ marginTop: 14 }}>General factors that can influence it</h5>
                    <p>{m.factors}</p>
                    <div className="hist">
                      <Spark data={[m.prev, m.value]} />
                      <span>Previous {m.prev} → now {m.value} {m.unit} ({delta === 0 ? "no change" : `${delta > 0 ? "+" : ""}${delta}`})</span>
                    </div>
                    <p style={{ marginTop: 10, color: "var(--primary-semi-dark)", fontSize: ".82rem" }}>Example laboratory range: {m.lo}–{m.hi} {m.unit}. Ranges vary by laboratory, so check the range on your own report.</p>
                  </div>
                  <div className="box">
                    <h5>Questions to discuss with your healthcare professional</h5>
                    {s !== "within" && <p style={{ marginBottom: 8 }}><b>This result is {s === "low" ? "below" : "above"} the example laboratory range shown.</b> Consider discussing it with your GP.</p>}
                    <p>{askByCat[m.cat]}</p>
                    <p style={{ marginTop: 8, fontSize: ".78rem", color: "var(--primary-semi-dark)" }}>Biovelu shares general education only and can&rsquo;t say what a result means for you.</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <p className="disc">Example data and example laboratory ranges, shown for illustration. Reference ranges vary by laboratory and individual circumstances. Biovelu provides general health and wellness information, is not a substitute for professional medical advice, diagnosis or treatment, and does not interpret results for diagnosis.</p>
    </>
  );
}
