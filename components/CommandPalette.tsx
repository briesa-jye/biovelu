"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { markers } from "@/lib/data";

const pages: [string, string, string][] = [
  ["Overview", "/dashboard", "Page"], ["Biomarkers", "/dashboard/biomarkers", "Page"], ["Uploads", "/dashboard/uploads", "Page"], ["Connections: wearables & apps", "/dashboard/integrations", "Page"],
  ["Nutrition & meal plan", "/dashboard/nutrition", "Page"], ["Training plan", "/dashboard/training", "Page"], ["Sleep & recovery", "/dashboard/sleep", "Page"],
  ["Velu: AI wellness coach", "/dashboard/velu", "Page"], ["Ask Velu a question", "/dashboard/velu", "Action"], ["Settings", "/dashboard/settings", "Page"], ["Upload a blood test", "/dashboard/uploads", "Action"], ["Connect Whoop, Garmin, Fitbit, Oura or Strava", "/dashboard/integrations", "Action"],
  ["Privacy & my data", "/dashboard/settings#privacy", "Action"],
];

export default function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const items = useMemo(() => {
    const all = [...pages, ...markers.map((m) => [m.name, `/dashboard/biomarkers?m=${m.id}`, m.cat] as [string, string, string])];
    const s = q.trim().toLowerCase();
    return (s ? all.filter(([n, , t]) => n.toLowerCase().includes(s) || t.toLowerCase().includes(s)) : all.slice(0, 10)).slice(0, 12);
  }, [q]);

  useEffect(() => { if (open) { setQ(""); setI(0); setTimeout(() => input.current?.focus(), 30); } }, [open]);
  useEffect(() => setI(0), [q]);

  function go(href: string) { onClose(); router.push(href); }
  if (!open) return null;
  return (
    <div className="cmd-wrap" onMouseDown={onClose}>
      <div className="cmd" role="dialog" aria-label="Search" onMouseDown={(e) => e.stopPropagation()}>
        <input
          ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search pages, biomarkers and actions…" aria-label="Search"
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setI((v) => Math.min(items.length - 1, v + 1)); }
            else if (e.key === "ArrowUp") { e.preventDefault(); setI((v) => Math.max(0, v - 1)); }
            else if (e.key === "Enter" && items[i]) go(items[i][1]);
            else if (e.key === "Escape") onClose();
          }}
        />
        <ul>
          {items.length === 0 && <li className="cmd-empty">No results for &ldquo;{q}&rdquo;</li>}
          {items.map(([n, h, t], k) => (
            <li key={n + h}><button className={k === i ? "on" : ""} onMouseEnter={() => setI(k)} onClick={() => go(h)}><span>{n}</span><small>{t}</small></button></li>
          ))}
        </ul>
        <div className="cmd-foot"><span>↑↓ to move</span><span>↵ to open</span><span>esc to close</span></div>
      </div>
    </div>
  );
}
