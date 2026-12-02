"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { startingUploads } from "@/lib/data";
import { useToast } from "@/components/toast";

type Up = { id: string; name: string; type: string; date: string; size: string; status: "reading" | "done"; found: string };

function kind(name: string) {
  const n = name.toLowerCase();
  if (/dexa|dxa/.test(n)) return ["DEXA", "42 measures"];
  if (/bmi|body/.test(n)) return ["BMI", "12 measures"];
  if (/garmin|fit|gpx|tcx/.test(n)) return ["Garmin", "60 sessions"];
  if (/health|apple|export\.xml/.test(n)) return ["Apple Health", "9 data types"];
  if (/gene|dna/.test(n)) return ["Genetics", "640 variants"];
  return ["Blood test", "96 markers"];
}
const fmt = (b: number) => (b > 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`);

export default function Uploads() {
  const toast = useToast();
  const [files, setFiles] = useState<Up[]>(startingUploads.map((u) => ({ ...u, status: "done" as const })));
  const [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  function add(list: FileList | null) {
    if (!list || list.length === 0) return;
    Array.from(list).forEach((f, i) => {
      const [type, found] = kind(f.name);
      const id = `${Date.now()}-${i}`;
      setFiles((p) => [{ id, name: f.name, type, date: "Today", size: fmt(f.size), status: "reading", found }, ...p]);
      setTimeout(() => {
        setFiles((p) => p.map((x) => (x.id === id ? { ...x, status: "done" } : x)));
        toast(`${f.name.length > 28 ? f.name.slice(0, 26) + "…" : f.name} processed`);
      }, 2200 + i * 500);
    });
  }

  return (
    <>
      <div className="p-head">
        <div><h1>Uploads</h1><p>Drop in bloods, DEXA, BMI tests, genetics or wearable exports. Biovelu reads every value, matches the units and shows your results against your lab&rsquo;s reference range.</p></div>
      </div>
      <div className="p-grid g-main">
        <div className="p-grid" style={{ alignContent: "start" }}>
          <div
            className={`drop ${over ? "over" : ""}`}
            onDragOver={(e) => { e.preventDefault(); setOver(true); }}
            onDragLeave={() => setOver(false)}
            onDrop={(e) => { e.preventDefault(); setOver(false); add(e.dataTransfer.files); }}
          >
            <div className="circ"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#080808" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 16V4m0 0l-4 4m4-4l4 4M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" /></svg></div>
            <h3>Drop your results here</h3>
            <p>PDFs, photos of reports, CSV and wearable exports are all supported.</p>
            <div className="type-chips">{["Blood tests", "DEXA", "BMI", "Genetics", "Garmin", "Apple Health"].map((t) => <span key={t}>{t}</span>)}</div>
            <button className="btn btn-dark" onClick={() => input.current?.click()}>Choose files</button>
            <input ref={input} type="file" multiple hidden onChange={(e) => { add(e.target.files); e.target.value = ""; }} />
          </div>
          <div className="card">
            <div className="card-head"><h3>Your files</h3><span className="pill-tag">{files.length} files</span></div>
            {files.length === 0 && <div className="empty"><b>No files yet</b>Upload your first result above.</div>}
            {files.map((f) => (
              <div className="file-row" key={f.id}>
                <span className="file-ico">{f.type.slice(0, 4).toUpperCase()}</span>
                <div><b>{f.name}</b><small>{f.type} · {f.date} · {f.size}</small></div>
                <div className="file-actions">
                  {f.status === "done" ? <span className="tag ok">{f.found}</span> : <span className="prog" role="progressbar" aria-label="Reading file"><i /></span>}
                  <button className="x-btn" aria-label={`Remove ${f.name}`} onClick={() => { setFiles((p) => p.filter((x) => x.id !== f.id)); toast("File removed"); }}>×</button>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="card" style={{ alignSelf: "start" }}>
          <div className="card-head"><h3>Wearables and apps</h3></div>
          <p className="soft">Get sleep, recovery and training data automatically from Whoop, Garmin, Fitbit, Oura, Strava, Apple Health and more.</p>
          <div style={{ marginTop: 16 }}><Link href="/dashboard/integrations" className="btn btn-dark">Manage connections</Link></div>
        </div>
      </div>
    </>
  );
}
