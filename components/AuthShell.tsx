import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "./ui";

export default function AuthShell({ children, title, sub, alt }: { children: ReactNode; title: string; sub: string; alt: ReactNode }) {
  return (
    <div className="auth">
      <aside className="auth-side on-dark">
        <div className="auth-glow" />
        <Link href="/" aria-label="Biovelu home"><Logo /></Link>
        <div className="auth-quote">
          <h2>Every signal. One clear plan.</h2>
          <p>Bloods, DEXA, Garmin and Apple Health in one place, with nutrition, training and sleep built around your goal.</p>
          <div className="auth-pills"><span>128 biomarkers</span><span>Amino acids</span><span>Meal plans</span><span>Workout plans</span></div>
        </div>
        <small>Educational wellness information only. Not medical advice.</small>
      </aside>
      <main className="auth-main">
        <div className="auth-card">
          <h1>{title}</h1>
          <p className="auth-sub">{sub}</p>
          {children}
          <p className="auth-alt">{alt}</p>
        </div>
      </main>
    </div>
  );
}
