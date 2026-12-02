import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "./ui";

export default function AuthShell({ children, title, sub, alt, wide = false, aside }: { children: ReactNode; title: string; sub: string; alt: ReactNode; wide?: boolean; aside?: ReactNode }) {
  return (
    <div className="auth">
      <aside className="auth-side on-dark">
        <div className="auth-glow" />
        <Link href="/" aria-label="Biovelu home"><Logo /></Link>
        <div className="auth-quote">
          {aside ?? (
            <>
              <h2>Every signal. One clear plan.</h2>
              <p>Bloods, DEXA, Garmin and Apple Health in one place, explained in plain English, with nutrition, training and sleep plans built around your goals.</p>
              <div className="auth-pills"><span>Biomarker library</span><span>Amino acid tracking</span><span>Meal plans</span><span>Workout plans</span></div>
            </>
          )}
        </div>
        <small>General wellness information only. Not medical advice.</small>
      </aside>
      <main className="auth-main">
        <div className={`auth-card ${wide ? "wide" : ""}`}>
          <h1>{title}</h1>
          <p className="auth-sub">{sub}</p>
          {children}
          <p className="auth-alt">{alt}</p>
        </div>
      </main>
    </div>
  );
}
