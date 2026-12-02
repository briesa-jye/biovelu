"use client";

export function Ring({ value, max = 100, size = 150, stroke = 12, color = "#b6e600", track = "rgba(255,255,255,.14)", label = "#fff" }: { value: number; max?: number; size?: number; stroke?: number; color?: string; track?: string; label?: string }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img" aria-label={`Score ${value} out of ${max}`} style={{ flex: "none" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - value / max)} transform={`rotate(-90 ${size / 2} ${size / 2})`} style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(.2,.8,.2,1)" }} />
      <text x="50%" y="50%" textAnchor="middle" dominantBaseline="central" fill={label} style={{ fontFamily: "var(--font-heading)", fontSize: size * 0.3, fontWeight: 600, letterSpacing: "-0.04em" }}>{value}</text>
    </svg>
  );
}

export function LineChart({ data, unit = "", height = 180 }: { data: { d: string; v: number }[]; unit?: string; height?: number }) {
  const w = 520;
  const pad = 28;
  const vs = data.map((x) => x.v);
  const min = Math.min(...vs) - 6;
  const max = Math.max(...vs) + 6;
  const x = (i: number) => pad + (i * (w - pad * 2)) / (data.length - 1);
  const y = (v: number) => height - 26 - ((v - min) / (max - min)) * (height - 52);
  const pts = data.map((p, i) => `${x(i)},${y(p.v)}`).join(" ");
  const area = `${pad},${height - 26} ${pts} ${x(data.length - 1)},${height - 26}`;
  return (
    <svg className="chart" viewBox={`0 0 ${w} ${height}`} role="img" aria-label="Trend chart">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b6e600" stopOpacity=".45" /><stop offset="1" stopColor="#b6e600" stopOpacity="0" /></linearGradient>
      </defs>
      {[0.25, 0.5, 0.75].map((t) => <line key={t} x1={pad} x2={w - pad} y1={26 + t * (height - 52)} y2={26 + t * (height - 52)} stroke="#ececea" />)}
      <polygon points={area} fill="url(#lg)" />
      <polyline points={pts} fill="none" stroke="#080808" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {data.map((p, i) => (
        <g key={p.d}>
          <circle cx={x(i)} cy={y(p.v)} r={i === data.length - 1 ? 6 : 4} fill={i === data.length - 1 ? "#b6e600" : "#fff"} stroke="#080808" strokeWidth="2" />
          <text x={x(i)} y={height - 6} textAnchor="middle">{p.d}</text>
          {(i === 0 || i === data.length - 1) && <text x={x(i)} y={y(p.v) - 12} textAnchor="middle" style={{ fill: "#080808", fontWeight: 600 }}>{p.v}{unit}</text>}
        </g>
      ))}
    </svg>
  );
}

export function Spark({ data, w = 120, h = 36 }: { data: number[]; w?: number; h?: number }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const pts = data.map((v, i) => `${(i * (w - 8)) / (data.length - 1) + 4},${h - 6 - ((v - min) / span) * (h - 12)}`);
  const last = pts[pts.length - 1].split(",");
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden>
      <polyline points={pts.join(" ")} fill="none" stroke="#080808" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last[0]} cy={last[1]} r="4" fill="#b6e600" stroke="#080808" strokeWidth="1.6" />
    </svg>
  );
}

export function Bars({ data, max, height = 150, color = "#080808" }: { data: { d: string; v: number }[]; max: number; height?: number; color?: string }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${data.length}, 1fr)`, gap: 10, alignItems: "end", height }}>
      {data.map((b, i) => (
        <div key={b.d} style={{ display: "grid", gap: 6, justifyItems: "center", height: "100%", alignContent: "end" }}>
          <small style={{ fontFamily: "var(--font-mono)", fontSize: ".68rem", color: "var(--primary-semi-dark)" }}>{b.v}</small>
          <div style={{ width: "100%", height: `${(b.v / max) * (height - 44)}px`, background: i === data.length - 1 ? "var(--secondary)" : color, borderRadius: 10, transition: "height .8s cubic-bezier(.2,.8,.2,1)" }} />
          <small style={{ fontFamily: "var(--font-mono)", fontSize: ".68rem", color: "var(--primary-semi-dark)" }}>{b.d}</small>
        </div>
      ))}
    </div>
  );
}
