"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { fk, L, sample, type Joints, type Pt, type Resolved } from "@/lib/exercises/engine";
import type { Exercise, Hl, Item } from "@/lib/exercises/data";

const INK = "#080808", FAR = "#6f7466", LIME = "#b6e600";
const W = { torso: 11.5, thigh: 9, shin: 7.2, foot: 5.4, uArm: 6.6, fArm: 5.6 } as const;

/* two-bone IK used by the bike (knee forward, elbow down) */
function ik(h: Pt, p: Pt, l1: number, l2: number, pick: (a: Pt, b: Pt) => Pt): Pt {
  const dx = p[0] - h[0], dy = p[1] - h[1];
  const d = Math.min(l1 + l2 - 0.01, Math.max(Math.abs(l1 - l2) + 0.01, Math.hypot(dx, dy)));
  const a = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d));
  const base = Math.atan2(dy, dx);
  const c = (s: number): Pt => [h[0] + l1 * Math.cos(base + s * a), h[1] + l1 * Math.sin(base + s * a)];
  return pick(c(1), c(-1));
}
const BB: Pt = [6, -24];
function bikeJoints(t: number): Joints & { pedal: Pt; fPedal: Pt } {
  const hip: Pt = [-9, -59];
  const ph = 2 * Math.PI * t;
  const pedal: Pt = [BB[0] + 8.5 * Math.cos(ph), BB[1] + 8.5 * Math.sin(ph)];
  const fPedal: Pt = [BB[0] + 8.5 * Math.cos(ph + Math.PI), BB[1] + 8.5 * Math.sin(ph + Math.PI)];
  const legOf = (pd: Pt) => {
    const ankle: Pt = [pd[0] - 5, pd[1] - 4];
    const knee = ik(hip, ankle, L.thigh, L.shin, (a, b) => (a[0] > b[0] ? a : b));
    return { knee, ankle, toe: [ankle[0] + 9, ankle[1] + 0.8] as Pt };
  };
  const n = legOf(pedal), f = legOf(fPedal);
  const ta = (130 * Math.PI) / 180;
  const shoulder: Pt = [hip[0] + Math.sin(ta) * L.torso, hip[1] + Math.cos(ta) * L.torso];
  const grip: Pt = [34, -64];
  const elbow = ik(shoulder, grip, L.uArm, L.fArm, (a, b) => (a[1] > b[1] ? a : b));
  const head: Pt = [shoulder[0] + 9, shoulder[1] - 6];
  return { hip, shoulder, head, elbow, wrist: grip, knee: n.knee, ankle: n.ankle, toe: n.toe, fElbow: elbow, fWrist: grip, fKnee: f.knee, fAnkle: f.ankle, fToe: f.toe, pedal, fPedal };
}

function Line({ a, b, w, c, o = 1 }: { a: Pt; b: Pt; w: number; c: string; o?: number }) {
  return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={c} strokeWidth={w} strokeLinecap="round" opacity={o} />;
}

function Scene({ items, j, t, layer }: { items: Item[]; j: Joints; t: number; layer: "back" | "front" }) {
  const at = (k: "wrist" | "shoulder" | "hip"): Pt => j[k];
  const back: React.ReactNode[] = [];
  const front: React.ReactNode[] = [];
  items.forEach((it, i) => {
    switch (it.k) {
      case "bench":
        back.push(<g key={i}><rect x={it.x1} y={it.top} width={it.x2 - it.x1} height={7} rx={3.5} fill="#d6d9cb" stroke="#b4b8a8" strokeWidth={1} />
          <line x1={it.x1 + 6} y1={it.top + 7} x2={it.x1 + 6} y2={0} stroke="#9a9e90" strokeWidth={3} strokeLinecap="round" /><line x1={it.x2 - 6} y1={it.top + 7} x2={it.x2 - 6} y2={0} stroke="#9a9e90" strokeWidth={3} strokeLinecap="round" /></g>);
        break;
      case "pad": {
        back.push(<g key={i}><line x1={it.p1[0]} y1={it.p1[1]} x2={it.p2[0]} y2={it.p2[1]} stroke="#d6d9cb" strokeWidth={it.w ?? 10} strokeLinecap="round" />
          {(it.legs ?? []).map((x, n) => <line key={n} x1={x} y1={it.p1[1] + (it.p2[1] - it.p1[1]) * ((x - it.p1[0]) / (it.p2[0] - it.p1[0] || 1)) + 5} x2={x} y2={0} stroke="#9a9e90" strokeWidth={3} strokeLinecap="round" />)}</g>);
        break;
      }
      case "backrest":
        back.push(<line key={i} x1={it.x} y1={it.y1} x2={it.x} y2={it.y2} stroke="#d6d9cb" strokeWidth={8} strokeLinecap="round" />);
        break;
      case "box":
        back.push(<g key={i}><rect x={it.x1} y={it.top} width={it.x2 - it.x1} height={-it.top} rx={3} fill="#e4e7d9" stroke="#a9ad9d" strokeWidth={1.2} /><rect x={it.x1 + 4} y={it.top + 4} width={it.x2 - it.x1 - 8} height={5} rx={2} fill="#cdd1c1" /></g>);
        break;
      case "pbar":
        back.push(<g key={i}><line x1={it.x - 38} y1={it.y} x2={it.x + 38} y2={it.y} stroke="#9a9e90" strokeWidth={0} /><line x1={it.x + 4} y1={it.y} x2={it.x + 4} y2={it.y - 20} stroke="#9a9e90" strokeWidth={4} strokeLinecap="round" /><circle cx={it.x} cy={it.y} r={3.6} fill="#404040" /></g>);
        break;
      case "cable": {
        const w = j.wrist;
        back.push(<g key={i}><line x1={it.from[0]} y1={it.from[1]} x2={w[0]} y2={w[1]} stroke="#7d8174" strokeWidth={1.6} /><circle cx={it.from[0]} cy={it.from[1]} r={5} fill="#404040" /><circle cx={it.from[0]} cy={it.from[1]} r={2} fill={LIME} />
          <line x1={it.from[0]} y1={it.from[1] + 5} x2={it.from[0]} y2={0} stroke="#bfc3b4" strokeWidth={5} strokeLinecap="round" opacity={0.6} /></g>);
        break;
      }
      case "plate": {
        const p = at(it.at);
        front.push(<g key={i}><circle cx={p[0] + (it.dx ?? 0)} cy={p[1] + (it.dy ?? 0)} r={it.r} fill="#222" stroke="#080808" strokeWidth={1} /><circle cx={p[0] + (it.dx ?? 0)} cy={p[1] + (it.dy ?? 0)} r={Math.round(it.r * 62) / 100} fill="none" stroke={LIME} strokeWidth={1.6} /><circle cx={p[0] + (it.dx ?? 0)} cy={p[1] + (it.dy ?? 0)} r={1.7} fill={LIME} /></g>);
        if (it.at === "hip" && it.dy) back.push(<line key={`c${i}`} x1={p[0]} y1={p[1]} x2={p[0]} y2={p[1] + it.dy} stroke="#7d8174" strokeWidth={1.2} />);
        break;
      }
      case "db":
        front.push(<g key={i}><circle cx={j.wrist[0]} cy={j.wrist[1]} r={it.r} fill="#222" /><circle cx={j.wrist[0]} cy={j.wrist[1]} r={it.r * 0.45} fill={LIME} /></g>);
        break;
      case "stripes": {
        const off = (t * 40) % 20;
        back.push(<g key={i} opacity={0.5}>{Array.from({ length: 9 }, (_, n) => <rect key={n} x={-80 + n * 20 - off} y={3} width={9} height={2.2} rx={1} fill="#080808" opacity={0.3} />)}</g>);
        break;
      }
      case "bike": {
        const b = j as ReturnType<typeof bikeJoints>;
        back.push(<g key={i} fill="none" stroke="#404040" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
          <circle cx={-34} cy={-18} r={18} /><circle cx={44} cy={-18} r={18} />
          <path d={`M-34,-18 L${BB[0]},${BB[1]} L-12,-52 L-34,-18 M-12,-52 L30,-56 L${BB[0]},${BB[1]} M30,-56 L44,-18 M30,-56 L33,-64 M-12,-52 L-12,-58`} />
          <line x1={BB[0]} y1={BB[1]} x2={b.pedal[0]} y2={b.pedal[1]} stroke="#080808" /><line x1={BB[0]} y1={BB[1]} x2={b.fPedal[0]} y2={b.fPedal[1]} stroke="#6f7466" />
          <circle cx={BB[0]} cy={BB[1]} r={2.4} fill={LIME} stroke="none" /></g>);
        break;
      }
    }
  });
  return <g>{layer === "back" ? back : front}</g>;
}

export function Figure({ ex, t }: { ex: Exercise; t: number }) {
  const { j, hl } = useMemo(() => {
    // Round every coordinate so server and client markup match exactly.
    const rnd = <T extends Joints>(o: T): T => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, (v as number[]).map((n) => Math.round(n * 100) / 100)])) as unknown as T;
    if (ex.id === "bike") return { j: rnd(bikeJoints(t)), hl: ex.hl };
    const { r, hip } = sample(ex.motion!, t);
    return { j: rnd(fk(r as Resolved, hip)), hl: ex.hl };
  }, [ex, t]);
  const has = (s: Hl) => hl.includes(s);
  const near = (
    <>
      <Line a={j.hip} b={j.knee} w={W.thigh} c={INK} /><Line a={j.knee} b={j.ankle} w={W.shin} c={INK} /><Line a={j.ankle} b={j.toe} w={W.foot} c={INK} />
    </>
  );
  return (
    <g>
      <Scene items={ex.scene} j={j} t={t} layer="back" />
      {/* far limbs */}
      <Line a={j.hip} b={j.fKnee} w={W.thigh} c={FAR} /><Line a={j.fKnee} b={j.fAnkle} w={W.shin} c={FAR} /><Line a={j.fAnkle} b={j.fToe} w={W.foot} c={FAR} />
      <Line a={j.shoulder} b={j.fElbow} w={W.uArm} c={FAR} /><Line a={j.fElbow} b={j.fWrist} w={W.fArm} c={FAR} />
      {/* muscle glow */}
      {has("thigh") && <Line a={j.hip} b={j.knee} w={W.thigh + 7} c={LIME} o={0.85} />}
      {has("shin") && <Line a={j.knee} b={j.ankle} w={W.shin + 7} c={LIME} o={0.85} />}
      {has("torso") && <Line a={j.hip} b={j.shoulder} w={W.torso + 7} c={LIME} o={0.85} />}
      {has("uArm") && <Line a={j.shoulder} b={j.elbow} w={W.uArm + 7} c={LIME} o={0.85} />}
      {has("fArm") && <Line a={j.elbow} b={j.wrist} w={W.fArm + 7} c={LIME} o={0.85} />}
      {/* body */}
      <Line a={j.hip} b={j.shoulder} w={W.torso} c={INK} />
      {near}
      <Line a={j.shoulder} b={j.head} w={4} c={INK} />
      <Line a={j.shoulder} b={j.elbow} w={W.uArm} c={INK} /><Line a={j.elbow} b={j.wrist} w={W.fArm} c={INK} />
      <circle cx={j.head[0]} cy={j.head[1]} r={6.6} fill={INK} />
      <circle cx={j.wrist[0]} cy={j.wrist[1]} r={3} fill={INK} />
      <Scene items={ex.scene} j={j} t={t} layer="front" />
    </g>
  );
}

export default function ExerciseDemo({ ex, play = true, controls = true, className = "", fixedT, onTime }: { ex: Exercise; play?: boolean; controls?: boolean; className?: string; fixedT?: number; onTime?: (t: number) => void }) {
  const [t, setT] = useState(fixedT ?? ex.rest);
  const [running, setRunning] = useState(play);
  const [speed, setSpeed] = useState(1);
  const [visible, setVisible] = useState(true);
  const host = useRef<HTMLDivElement>(null);
  const reduce = useRef(false);

  useEffect(() => { reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches; if (reduce.current) setRunning(false); }, []);
  useEffect(() => { setRunning(play && !reduce.current); }, [play]);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (fixedT !== undefined) { setT(fixedT); return; }
    if (!running || !visible) return;
    let raf = 0, last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000; last = now;
      setT((v) => { const n = (v + (dt * speed) / ex.secs) % 1; onTime?.(n); return n; });
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [running, visible, speed, ex.secs, fixedT, onTime]);

  const view = ex.view ?? [-75, -122, 150, 132];
  return (
    <div className={`xd ${className}`} ref={host}>
      <svg viewBox={`${view[0]} ${view[1]} ${view[2]} ${view[3]}`} role="img" aria-label={`${ex.name} demonstration`} preserveAspectRatio="xMidYMax meet">
        <rect x={view[0]} y={0} width={view[2]} height={view[1] + view[3] + 1} fill="rgba(8,8,8,.05)" />
        <line x1={view[0]} y1={0} x2={view[0] + view[2]} y2={0} stroke="rgba(8,8,8,.28)" strokeWidth={1} />
        <Figure ex={ex} t={t} />
      </svg>
      {controls && (
        <div className="xd-bar">
          <button type="button" className="xd-play" onClick={() => setRunning((r) => !r)} aria-label={running ? "Pause" : "Play"}>
            {running ? <svg width="14" height="14" viewBox="0 0 14 14"><rect x="2.5" y="2" width="3" height="10" rx="1" fill="currentColor" /><rect x="8.5" y="2" width="3" height="10" rx="1" fill="currentColor" /></svg> : <svg width="14" height="14" viewBox="0 0 14 14"><path d="M3.5 2l8 5-8 5z" fill="currentColor" /></svg>}
          </button>
          <input className="xd-scrub" type="range" min={0} max={1} step={0.005} value={t} aria-label="Scrub through the movement" onChange={(e) => { setRunning(false); setT(+e.target.value); }} />
          <div className="xd-speeds" role="group" aria-label="Speed">
            {[0.5, 1].map((s) => <button type="button" key={s} className={speed === s ? "on" : ""} onClick={() => setSpeed(s)}>{s === 0.5 ? "0.5×" : "1×"}</button>)}
          </div>
        </div>
      )}
    </div>
  );
}
