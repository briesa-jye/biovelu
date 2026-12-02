"use client";
import { useState } from "react";
import Link from "next/link";
import { Logo, Reveal } from "./ui";

export const goalOptions = ["Longevity", "Fat loss", "Muscle & strength", "Endurance", "Hormone health", "Sleep & stress", "Gut health", "Heart & metabolic"];

export function Cta() {
  const [sel, setSel] = useState<string[]>([]);
  const toggle = (g: string) => setSel((s) => (s.includes(g) ? s.filter((x) => x !== g) : [...s, g]));
  return (
    <section className="cta on-dark section-lg bg-primary">
      <div className="wrap">
        <div>
          <Reveal as="h2"><h2>Pick a goal. We handle the rest.</h2></Reveal>
          <Reveal delay={80}><p className="sub">Create your account, upload your first results and get a plan built around what you want to improve.</p></Reveal>
        </div>
        <Reveal delay={120}>
          <div className="cta-form">
            <h4>Choose your goals.</h4>
            <p className="hint">You can change these any time.</p>
            <div className="chips">
              {goalOptions.map((g) => (
                <button type="button" key={g} className={`chip-btn ${sel.includes(g) ? "on" : ""}`} onClick={() => toggle(g)}>{g}</button>
              ))}
            </div>
            <div style={{ marginTop: 22, display: "flex", gap: 10, flexWrap: "wrap" }}>
              <Link className="btn btn-lime btn-lg" href={`/signup${sel.length ? `?goal=${encodeURIComponent(sel[0])}` : ""}`}>Sign up</Link>
              <Link className="btn btn-ghost-light btn-lg" href="/signin">Sign in</Link>
            </div>
            <p className="fine">No credit card needed.</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const cols = [
    ["Platform", [["Upload & sync", "/#platform"], ["Biomarker library", "/#platform"], ["Meal plans", "/#platform"], ["Workout plans", "/#platform"], ["Meet Velu", "/#platform"], ["Clinical Intelligence (in development)", "/#modules"]]],
    ["Goals", [["Longevity", "/signup"], ["Fat loss", "/signup"], ["Muscle & strength", "/signup"], ["Endurance", "/signup"], ["All goals", "/#goals"]]],
    ["Company", [["About", "/#faq"], ["Pricing", "/pricing"], ["Science", "/#science"], ["Journal", "/#resources"], ["Sign up", "/signup"]]],
    ["Resources", [["FAQ", "/#faq"], ["Data sources", "/#science"], ["Security", "/#faq"], ["Contact", "/signup"]]],
  ] as const;
  return (
    <>
      <section className="trust on-dark">
        <div className="wrap"><span>Working towards recognised security and privacy standards.</span><span>GDPR review in progress · ISO 27001:2022 in progress</span></div>
      </section>
      <footer className="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div><Logo /><p className="blurb">Health intelligence for people who want to understand their bodies and act on it.</p></div>
            {cols.map(([h, l]) => (
              <div key={h}>
                <h6>{h}</h6>
                <ul>{l.map(([t, href]) => <li key={t}><Link href={href}>{t}</Link></li>)}</ul>
              </div>
            ))}
          </div>
          <div className="footer-bottom">
            <span>© 2026 Biovelu. All rights reserved.</span>
            <nav><Link href="/">Privacy</Link><Link href="/">Terms</Link></nav>
          </div>
          <p className="disclaimer">Biovelu provides general health and wellness information and is not a substitute for professional medical advice, diagnosis or treatment. It does not diagnose, treat, cure or prevent any condition. Reference ranges shown vary by laboratory and individual circumstances. Always speak to your doctor or another qualified health professional before changing your diet, training, supplements or medication, and about any result outside the reference range.</p>
        </div>
        <div className="footer-mark" aria-hidden><span>biovelu</span></div>
      </footer>
    </>
  );
}
