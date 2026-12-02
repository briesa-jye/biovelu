"use client";
import { useState } from "react";
import Link from "next/link";
import { Logo, Reveal } from "./ui";

export const goalOptions = ["Longevity", "Fat loss", "Muscle & strength", "Endurance", "Hormone health", "Sleep & stress", "Gut health", "Heart & metabolic"];

export function Cta() {
  const [sel, setSel] = useState<string[]>([]);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const toggle = (g: string) => setSel((s) => (s.includes(g) ? s.filter((x) => x !== g) : [...s, g]));
  return (
    <section className="cta on-dark section-lg bg-primary">
      <div className="wrap">
        <div>
          <Reveal as="h2"><h2>Pick a goal. We handle the rest.</h2></Reveal>
          <Reveal delay={80}><p className="sub">Join the early-access queue, choose what you want to improve and we will tell you the moment Biovelu opens for you.</p></Reveal>
        </div>
        <Reveal delay={120}>
          <form className="cta-form" onSubmit={(e) => { e.preventDefault(); if (email.includes("@")) setDone(true); }}>
            <h4>Choose your goals.</h4>
            <p className="hint">Be first to know as access becomes available.</p>
            <div className="chips">
              {goalOptions.map((g) => (
                <button type="button" key={g} className={`chip-btn ${sel.includes(g) ? "on" : ""}`} onClick={() => toggle(g)}>{g}</button>
              ))}
            </div>
            {done ? (
              <p className="cta-ok">You&rsquo;re on the list. We&rsquo;ll be in touch.</p>
            ) : (
              <>
                <div className="email-row">
                  <input type="email" required placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email" />
                  <button className="btn btn-lime" type="submit">Join early access</button>
                </div>
                <p className="fine">No credit card to join.</p>
              </>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const cols = [
    ["Platform", [["Upload & sync", "/#platform"], ["Biomarker analysis", "/#platform"], ["Meal plans", "/#platform"], ["Workout plans", "/#platform"], ["Biovelu AI (soon)", "/#platform"]]],
    ["Goals", [["Longevity", "/waitlist"], ["Fat loss", "/waitlist"], ["Muscle & strength", "/waitlist"], ["Endurance", "/waitlist"], ["All goals", "/#goals"]]],
    ["Company", [["About", "/#faq"], ["Pricing", "/pricing"], ["Science", "/#science"], ["Journal", "/#resources"], ["Early access", "/waitlist"]]],
    ["Resources", [["FAQ", "/#faq"], ["Data sources", "/#science"], ["Security", "/#faq"], ["Contact", "/waitlist"]]],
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
          <p className="disclaimer">Biovelu provides educational and wellness information. It is not a medical device and does not diagnose, treat, cure or prevent any condition. It does not replace advice from a qualified health professional. Always speak to your doctor before changing your diet, training, supplements or medication.</p>
        </div>
        <div className="footer-mark" aria-hidden><span>biovelu</span></div>
      </footer>
    </>
  );
}
