"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo, EarlyAccess, Chev } from "./ui";

const platform = [
  { h: "Connect", items: [["Upload anything", "Bloods, DEXA, BMI, genetics, gut. PDFs, photos or lab portals."], ["Wearable sync", "Apple Health, Garmin, Oura, Whoop, Fitbit and CGMs."], ["Smart extraction", "Every value read, unit-matched and dated automatically."]] },
  { h: "Understand", items: [["Biomarker library", "100+ markers shown against your lab's reference range."], ["Amino acids & micronutrients", "Track intake against general reference targets."], ["Trends over time", "Compare every retest, wearable trend and scan."]] },
  { h: "Act", items: [["Meal plans", "Built to your goals, preferences and training week."], ["Training plans", "Strength, zone 2, VO2 and recovery, periodised to your goal."], ["Sleep & recovery", "Routines that adapt to your wearable data."]] },
];
const goals = [
  ["Longevity", "Track the habits and signals that matter over time."],
  ["Fat loss", "Body composition, not just body weight."],
  ["Muscle & strength", "Protein intake, training load and recovery."],
  ["Endurance", "Fuelling, training load and recovery data."],
  ["Hormone health", "Learn what hormone results measure."],
  ["Sleep & stress", "Sleep stages, HRV and daily routines."],
];

export default function Header({ light = false }: { light?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<null | "platform" | "goals">(null);
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const hdrState = menu ? "" : scrolled ? "scrolled" : light ? "light" : "";
  return (
    <>
      <header className={`hdr ${hdrState}`} onMouseLeave={() => setOpen(null)}>
        <div className="wrap hdr-in">
          <div className="hdr-left">
            <Link href="/" aria-label="Biovelu home" onClick={() => setMenu(false)}>
              <Logo />
            </Link>
            <nav aria-label="Main">
              <div onMouseEnter={() => setOpen("platform")}>
                <button aria-expanded={open === "platform"} onFocus={() => setOpen("platform")}>
                  Platform <Chev down />
                </button>
              </div>
              <div onMouseEnter={() => setOpen("goals")}>
                <button aria-expanded={open === "goals"} onFocus={() => setOpen("goals")}>
                  Goals <Chev down />
                </button>
              </div>
              <div onMouseEnter={() => setOpen(null)}><Link href="/pricing">Pricing</Link></div>
              <div onMouseEnter={() => setOpen(null)}><Link href="/#science">Science</Link></div>
              <div onMouseEnter={() => setOpen(null)}><Link href="/#faq">About</Link></div>
            </nav>
          </div>
          <div className="hdr-cta">
            <Link href="/signin" className="btn btn-sm hdr-signin">Sign in</Link>
            <EarlyAccess size="md" />
          </div>
          <button className="hdr-burger" aria-label="Menu" onClick={() => setMenu(!menu)}>
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menu ? <path d="M6 6l14 14M20 6L6 20" /> : <path d="M4 9h18M4 17h18" />}
            </svg>
          </button>
        </div>
        <div className={`mega ${open === "platform" ? "open" : ""}`}>
          {platform.map((c) => (
            <div key={c.h}>
              <h6>{c.h}</h6>
              {c.items.map(([t, d]) => (
                <Link key={t} href="/#platform" onClick={() => setOpen(null)}>
                  <b>{t}</b>
                  <span>{d}</span>
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className={`mega mega-goals ${open === "goals" ? "open" : ""}`}>
          {goals.map(([t, d]) => (
            <Link key={t} href="/signup" onClick={() => setOpen(null)}>
              <b>{t}</b>
              <span>{d}</span>
            </Link>
          ))}
        </div>
      </header>
      <div className={`mobile-menu ${menu ? "open" : ""}`}>
        {[["Platform", "/#platform"], ["Goals", "/#goals"], ["Pricing", "/pricing"], ["Science", "/#science"], ["FAQ", "/#faq"]].map(([t, h]) => (
          <Link key={t} href={h} onClick={() => setMenu(false)}>{t}</Link>
        ))}
        <div style={{ marginTop: 20, display: "flex", gap: 10 }}><Link href="/signin" className="btn btn-lg btn-ghost-light" onClick={() => setMenu(false)}>Sign in</Link><EarlyAccess size="lg" /></div>
      </div>
    </>
  );
}
