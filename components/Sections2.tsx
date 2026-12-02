"use client";
import { useState } from "react";
import Link from "next/link";
import { Reveal, EarlyAccess, Arrow } from "./ui";

const tabs = [
  { k: "Connect", big: "40+", label: "sources", q: "I had bloods in three portals and a DEXA in my inbox. Biovelu put it all in one timeline.", who: ["Early-access member", "Sample feedback"], h: "Bring every result into one place.", p: "Upload PDFs, photos of reports or sync directly. Units are matched, dates are aligned and duplicates are removed.", l: ["Blood panels from any lab", "DEXA, BMI and body composition", "Garmin, Apple Health, Oura, Whoop"] },
  { k: "Analyse", big: "128", label: "markers", q: "It flagged low ferritin that my 'normal' result had hidden for two years.", who: ["Early-access member", "Sample feedback"], h: "See what your numbers actually mean.", p: "Markers are scored against optimal ranges for your age, sex and goal, then linked to the habits likely driving them.", l: ["Optimal vs lab reference ranges", "Amino acid and micronutrient balance", "Cross-signal links: sleep, load, bloods"] },
  { k: "Plan", big: "7d", label: "rolling plan", q: "Meals, training and sleep targets all pointed at the same goal. No more guessing.", who: ["Early-access member", "Sample feedback"], h: "Get meal and workout plans built for you.", p: "Plans use your markers, preferences, schedule and equipment, then rebalance each week as new data arrives.", l: ["Meal plans with amino acid and micronutrient targets", "Periodised workout plans", "Evidence-graded supplement notes"] },
  { k: "Coach", big: "24/7", label: "guidance", q: "I asked why my HRV dropped and it connected it to a late-night training block.", who: ["Early-access member", "Sample feedback"], h: "Ask anything. Get an answer from your data.", p: "A coach that knows your history, cites the research and tells you when to see a clinician.", l: ["Answers grounded in your results", "Clear guidance on when to seek care", "Weekly check-in and retest reminders"] },
  { k: "Biovelu AI", soon: true, big: "AI", label: "predictive", q: "Predictive trends and what-if modelling are in development.", who: ["In development", "Join early access to be first"], h: "Model the change before you make it.", p: "See how a change in sleep, protein or training load is likely to move your markers, before you commit.", l: ["What-if scenarios", "Trend forecasting", "Retest timing suggestions"] },
];

export function Features() {
  const [t, setT] = useState(0);
  const f = tabs[t];
  return (
    <section className="feat section-md bg-white" id="platform">
      <div className="wrap">
        <Reveal as="h2"><h2 className="h-h2">Everything it takes to own your health.</h2></Reveal>
        <div className="pills" role="tablist">
          {tabs.map((x, i) => (
            <button key={x.k} role="tab" aria-selected={t === i} className={`pill ${t === i ? "active" : ""}`} onClick={() => setT(i)}>
              {x.k}{x.soon && <span className="soon">SOON</span>}
            </button>
          ))}
        </div>
        <div className="feat-stage" key={f.k}>
          <div className="feat-card glass fade-swap">
            <div>
              <div className="big">{f.big}</div>
              <div className="big-label">{f.label}</div>
            </div>
            <div>
              <q>{f.q}</q>
              <div className="who"><b>{f.who[0]}</b>{f.who[1]}</div>
            </div>
          </div>
          <div className="feat-card visual fade-swap">
            <span className="label-tag">{f.k}</span>
            <h3>{f.h}</h3>
            <p>{f.p}</p>
            <div className="feat-list">{f.l.map((x) => <span key={x}>{x}</span>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

const steps = [
  { k: "Connect", ico: "↑", h: "From scattered results to one timeline.", items: [["Upload your bloods", "Drop in a PDF from any lab. Every marker is extracted and checked."], ["Sync your wearables", "Apple Health, Garmin, Oura and Whoop flow in automatically."], ["Add scans and tests", "DEXA, BMI, VO2 max, genetics and gut tests live alongside everything else."]] },
  { k: "Analyse", ico: "◎", h: "Every marker, in context.", items: [["Optimal ranges", "Compare against ranges tied to performance and long-term health."], ["Amino acids and micronutrients", "See limiting amino acids, mineral status and vitamin balance."], ["Priority ranking", "The few changes that matter most are surfaced first."]] },
  { k: "Plan", ico: "✦", h: "A plan that fits your week.", items: [["Meal plans", "Targets for protein, amino acids, fibre and micronutrients, with real recipes."], ["Workout plans", "Strength, cardio and recovery sessions built around your schedule."], ["Sleep and recovery", "Wind-down, light and timing protocols driven by your own HRV."]] },
];
const rows = [
  ["Ferritin", "38 ng/mL", "low", "Low"],
  ["Vitamin D", "62 nmol/L", "watch", "Watch"],
  ["ApoB", "62 mg/dL", "ok", "Optimal"],
  ["HbA1c", "5.1 %", "ok", "Optimal"],
  ["Leucine", "118 µmol/L", "watch", "Watch"],
];

export function Platform() {
  const [t, setT] = useState(0);
  const [o, setO] = useState(0);
  const s = steps[t];
  return (
    <section className="smg section-md bg-accent">
      <div className="wrap">
        <div className="smg-head">
          <Reveal as="h2"><h2 className="h-h2">Connect it, analyse it, act on it. One account.</h2></Reveal>
          <Reveal delay={100}><p>Everything a health journey needs in one place.</p></Reveal>
        </div>
        <div className="smg-tabs">
          {steps.map((x, i) => (
            <button key={x.k} className={`smg-tab ${t === i ? "active" : ""}`} onClick={() => { setT(i); setO(0); }}>
              <i>{x.ico}</i>{x.k}
            </button>
          ))}
        </div>
        <div className="smg-stage" key={s.k}>
          <div className="smg-left fade-swap">
            <h3>{s.h}</h3>
            <div className="smg-items">
              {s.items.map(([h, p], i) => (
                <div key={h} className={`smg-item ${o === i ? "open" : ""}`} onClick={() => setO(i)}>
                  <b>{h}<span>{o === i ? "−" : "+"}</span></b>
                  <p>{p}</p>
                </div>
              ))}
            </div>
            <div className="smg-cta"><EarlyAccess variant="dark" /></div>
          </div>
          <div className="smg-right fade-swap">
            <div className="dash" aria-label="Product preview (illustrative)">
              <div className="dash-side">
                <div className="logo">biovelu<i /></div>
                {["Overview", "Biomarkers", "Nutrition", "Training", "Sleep", "Uploads"].map((x, i) => <span key={x} className={i === 1 ? "on" : ""}>{x}</span>)}
              </div>
              <div className="dash-main">
                <h5>Biomarkers · Latest panel</h5>
                <div className="trow th"><span>Marker</span><span>Result</span><span>Position</span><span>Status</span></div>
                {rows.map(([m, v, c, l], i) => (
                  <div className="trow" key={m}>
                    <b style={{ fontWeight: 600 }}>{m}</b>
                    <span>{v}</span>
                    <div className="mini-range"><i style={{ left: `${[12, 28, 52, 58, 33][i]}%` }} /></div>
                    <span className={`tag ${c}`}>{l}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="float-img"><span className="eyebrow">Today</span><b>2,640</b>kcal · 168 g protein</div>
          </div>
        </div>
      </div>
    </section>
  );
}

const sources = [
  ["Blood panels", 0], ["DEXA scans", 0], ["BMI & body comp", 0], ["Apple Health", 0], ["Garmin", 0], ["Oura", 0], ["Whoop", 0], ["Fitbit", 0], ["Strava", 0], ["Continuous glucose", 0], ["Hormone panels", 0], ["Genetics", 1], ["Gut microbiome", 1], ["Urinalysis", 0], ["Food diary", 0], ["Lab portals", 1],
] as const;
const sci = [
  ["Amino acids", "22", "Essential, conditional and derivative amino acids, matched to protein intake and training load.", true],
  ["Lipids", "apoB", "Beyond LDL: particle count, Lp(a), TG:HDL and the ratios that predict risk.", false],
  ["Micronutrients", "30+", "Vitamins and minerals scored against functional, not just deficiency, thresholds.", false],
  ["Hormones", "18", "Thyroid, sex hormones, cortisol and insulin, interpreted for age, sex and cycle.", false],
  ["Body composition", "DEXA", "Lean mass, fat mass, visceral fat and bone density tracked over time.", false],
  ["Recovery", "HRV", "Resting heart rate, HRV and sleep architecture tied to training load.", false],
  ["Metabolic", "HbA1c", "Fasting glucose, insulin, HOMA-IR and CGM variability in one view.", false],
  ["Inflammation", "hsCRP", "Markers of systemic stress, with the lifestyle levers most likely to move them.", true],
];

export function Sources() {
  return (
    <section className="sources section-md" id="science">
      <div className="wrap">
        <Reveal as="h2"><h2 className="h-h2">Every source. Every signal.</h2></Reveal>
        <Reveal delay={80}><p className="sub">Upload it, sync it or type it in. If it describes your body, Biovelu can read it.</p></Reveal>
        <div className="src-grid">
          {sources.map(([s, later], i) => (
            <Reveal key={s} delay={(i % 8) * 40}><span className={`src ${later ? "later" : ""}`}><i />{s}{later ? <span className="soon" style={{ background: "#eee" }}>SOON</span> : null}</span></Reveal>
          ))}
        </div>
        <div className="sci-grid">
          {sci.map(([h, n, p, dark], i) => (
            <Reveal key={h as string} delay={(i % 4) * 70}>
              <div className={`sci ${dark ? "dark" : ""}`}>
                <div><span className="eyebrow">{h}</span><h4>{n}</h4></div>
                <p>{p}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Security() {
  const c = [
    ["27001", "ISO 27001", "Working towards certification for information security management."],
    ["SOC2", "SOC 2 Type II", "Preparing for a Type II assessment. No audit report is available yet."],
    ["GDPR", "GDPR & Privacy Act", "Reviewing our practices against GDPR and the Australian Privacy Principles."],
    ["HIPAA", "HIPAA-ready design", "Built with encryption and access controls aligned to health-data standards."],
  ];
  return (
    <section className="sec section-md bg-white">
      <div className="wrap">
        <Reveal as="h2"><h2 className="h-h2">Security built for health data.</h2></Reveal>
        <Reveal delay={80}><p className="sub">Your results are among the most personal data you have. Biovelu is being built with that in mind.</p></Reveal>
        <div className="sec-grid">
          {c.map(([s, h, p], i) => (
            <Reveal key={h} delay={i * 80}>
              <div className="sec-card">
                <div className="top"><span className="seal">{s.length > 4 ? s.slice(0, 3) : s}</span><span className="badge">IN PROGRESS</span></div>
                <div><h4>{h}</h4><p>{p}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const quotes = [
  { hl: true, e: "Sample · Longevity", q: "I finally understand why my bloods look fine but I feel flat. It connected sleep, iron and training load.", n: "Early-access member", r: "Sample feedback", i: "EM" },
  { e: "Sample · Endurance", q: "My Garmin data and my bloods were never in the same room. Now every long run is fuelled around both.", n: "Early-access member", r: "Sample feedback", i: "EM" },
  { e: "Sample · Strength", q: "Protein targets were fine. Leucine and iron were not. The meal plan fixed it in six weeks.", n: "Early-access member", r: "Sample feedback", i: "EM" },
];
export function Testimonials() {
  return (
    <section className="tst-section section-md bg-white">
      <div className="wrap tst-head">
        <Reveal as="h2"><h2 className="h-h2" style={{ maxWidth: "10em" }}>What early members are saying.</h2></Reveal>
      </div>
      <div className="tst-track">
        {quotes.map((x) => (
          <div key={x.q} className={`tst ${x.hl ? "hl" : ""}`}>
            <div>
              <span className="eyebrow">{x.e}</span>
              <blockquote>&ldquo;{x.q}&rdquo;</blockquote>
            </div>
            <div>
              <div className="foot"><span className="avatar">{x.i}</span><div><b>{x.n}</b>{x.r}</div></div>
              <small className="note">Placeholder copy for the early-access preview. Replace with real member quotes before launch.</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const faqs = [
  ["What is Biovelu?", "Biovelu is a health intelligence platform. You upload or sync your blood tests, DEXA scans, BMI tests and wearable data. Biovelu compiles it, shows where you can improve and builds nutrition, sleep, training and supplement plans around your goal."],
  ["Is Biovelu a medical service?", "No. Biovelu is an educational and wellness tool and does not diagnose, treat or replace your doctor. When a result looks concerning, Biovelu will tell you to speak to a qualified clinician."],
  ["What can I upload?", "Blood panels, hormone panels, DEXA scans, BMI and body composition tests, genetics, gut tests and exports from Apple Health, Garmin, Oura, Whoop, Fitbit and Strava. PDFs and photos of reports are supported."],
  ["Does it go beyond calories and macros?", "Yes. Biovelu tracks amino acid balance, micronutrients, lipid particles, hormones, inflammation markers and more, then ties each one to specific nutrition, sleep and training changes."],
  ["How are the plans built?", "Plans combine your biomarkers, body composition, wearable trends, preferences, schedule and equipment with published research. Each recommendation shows its evidence grade and updates when your data does."],
  ["How do you handle my data?", "Your data is encrypted, never sold and only used to run your account. You can export or delete it at any time. We are working towards ISO 27001 and SOC 2 and will publish progress."],
  ["When can I get access?", "Biovelu is opening in waves. Join early access, choose your goal and we will let you know the moment your spot opens."],
];
export function Faq() {
  const [o, setO] = useState<number | null>(0);
  return (
    <section className="faq section-md bg-white" id="faq">
      <div className="wrap faq-grid">
        <Reveal><h2 className="h-h2" style={{ maxWidth: "7em" }}>Frequently asked questions</h2></Reveal>
        <div className="faq-list">
          {faqs.map(([q, a], i) => (
            <div key={q} className={`faq-item ${o === i ? "open" : ""}`}>
              <button aria-expanded={o === i} onClick={() => setO(o === i ? null : i)}>
                {q}<span className="plus"><svg width="12" height="12" viewBox="0 0 12 12"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg></span>
              </button>
              <div className="ans"><div><p>{a}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const posts = [
  ["g1", "Why ‘normal’ bloods can still leave you feeling flat", "Reference ranges flag disease. Optimal ranges flag opportunity. Here is the difference."],
  ["g2", "Amino acids explained: what your protein target is missing", "Leucine thresholds, limiting amino acids and why total grams is only half the story."],
  ["g3", "Wearable data vs bloods: which signal do you trust?", "HRV, resting heart rate and ferritin tell different stories. Here is how to read them together."],
];
const grads: Record<string, string> = {
  g1: "linear-gradient(150deg,#f0ee6a,#a8ea5e 60%,#7ee0a8)",
  g2: "linear-gradient(150deg,#9ad4fb,#7ee0a8 70%,#f0ee6a)",
  g3: "linear-gradient(150deg,#ffe7b0,#a8ea5e 80%,#4fd8c4)",
};
export function Blog() {
  return (
    <section className="blog section-md bg-white" id="resources">
      <div className="wrap">
        <div className="blog-head">
          <Reveal as="h2"><h2 className="h-h2" style={{ maxWidth: "8em" }}>From the Biovelu journal</h2></Reveal>
          <Link href="/waitlist" className="btn btn-ghost-dark">View all</Link>
        </div>
        <div className="blog-grid">
          {posts.map(([g, h, p], i) => (
            <Reveal key={g} delay={i * 90}>
              <Link href="/waitlist" className="post">
                <div className="thumb" style={{ background: grads[g] }} />
                <h3>{h}</h3>
                <p>{p}</p>
                <span className="more">Learn more <Arrow /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
