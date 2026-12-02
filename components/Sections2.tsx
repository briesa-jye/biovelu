"use client";
import { useState } from "react";
import Link from "next/link";
import { Reveal, EarlyAccess, Arrow } from "./ui";

const tabs = [
  { k: "Connect", big: "40+", label: "sources", q: "I had bloods in three portals and a DEXA in my inbox. Biovelu put it all in one timeline.", who: ["Biovelu member", "Sample feedback"], h: "Bring every result into one place.", p: "Upload PDFs, photos of reports or sync directly. Units are matched, dates are aligned and duplicates are removed.", l: ["Blood panels from any lab", "DEXA, BMI and body composition", "Garmin, Apple Health, Oura, Whoop"] },
  { k: "Analyse", big: "128", label: "markers", q: "Seeing each result next to my lab's range, with a plain-English explainer, made my appointment so much easier.", who: ["Biovelu member", "Sample feedback"], h: "Understand what each number measures.", p: "Every result is shown against your lab's reference range, with a plain-English guide to what the marker is and what can generally influence it.", l: ["Results next to lab reference ranges", "Amino acid and micronutrient intake tracking", "Questions to take to your healthcare professional"] },
  { k: "Plan", big: "7d", label: "rolling plan", q: "Meals, training and sleep targets all pointed at the same goal. No more guessing.", who: ["Biovelu member", "Sample feedback"], h: "Get meal and workout plans built for you.", p: "Plans use your goals, preferences, schedule, equipment and wearable data, then update each week as your routine changes.", l: ["Meal plans with amino acid and micronutrient intake targets", "Periodised workout plans", "Sleep and recovery routines"] },
  { k: "Velu", big: "24/7", label: "your AI wellness coach", q: "I asked Velu what HRV actually is, and why mine moves around, and got a clear, no-nonsense answer.", who: ["Biovelu member", "Sample feedback"], h: "Ask Velu anything. Learn as you go.", p: "Velu is your AI wellness coach. It explains scientific concepts, helps you plan your week and tells you when to speak to a healthcare professional.", l: ["Plain-English explanations", "Clear guidance on when to seek care", "Weekly check-ins and reminders"] },
  { k: "Clinical Intelligence", soon: true, big: "Rx", label: "in development", q: "Advanced interpretation is a separate module. It will only launch after regulatory assessment.", who: ["In development", "Not available today"], h: "Advanced features, only when they are ready.", p: "Biovelu keeps wellness coaching and clinical features separate. Anything that interprets results for medical purposes will launch only once it meets the relevant regulatory requirements.", l: ["Separate from the wellness product", "Developed with registered health professionals", "Subject to regulatory assessment"] },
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


const modules = [
  { k: "01", n: "Health Intelligence", s: "Available", d: "Collect, organise and explain your health data. Upload bloods, DEXA and body tests, sync wearables, and see every result next to your lab's reference range with a plain-English guide to each marker.", l: ["Blood, DEXA and BMI uploads", "Wearable sync", "Biomarker education library", "Appointment prep"], on: true },
  { k: "02", n: "AI Wellness Coach", s: "Available", d: "Meet Velu. Personalised nutrition, training, sleep and lifestyle coaching around your goals, plus an assistant that explains scientific concepts in plain English.", l: ["Meal and shopping plans", "Workout plans", "Sleep and recovery routines", "Amino acid and micronutrient intake tracking"], on: true },
  { k: "03", n: "Clinical Intelligence", s: "In development", d: "Advanced interpretation of medical results. This is a separate module that will only launch after the relevant regulatory assessment, and is not part of the wellness product today.", l: ["Developed with registered health professionals", "Subject to regulatory assessment", "Not available today"], on: false },
];
export function Modules() {
  return (
    <section className="mods section-md bg-white" id="modules">
      <div className="wrap">
        <Reveal as="h2"><h2 className="h-h2" style={{ maxWidth: "10em" }}>Three modules. One clear line between them.</h2></Reveal>
        <Reveal delay={80}><p className="sub" style={{ marginTop: 16, maxWidth: "36em", color: "var(--primary-dark)", fontSize: "var(--text-sm)" }}>Biovelu separates everyday wellness from anything clinical, so you always know what you are getting.</p></Reveal>
        <div className="mod-grid">
          {modules.map((m, i) => (
            <Reveal key={m.n} delay={i * 90}>
              <div className={`mod ${m.on ? "" : "off"}`}>
                <div className="mod-top"><span className="eyebrow">{m.k}</span><span className={m.on ? "soon" : "badge-soon"}>{m.s}</span></div>
                <h3>{m.n}</h3>
                <p>{m.d}</p>
                <ul>{m.l.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { k: "Connect", ico: "↑", h: "From scattered results to one timeline.", items: [["Upload your bloods", "Drop in a PDF from any lab. Every marker is extracted and checked."], ["Sync your wearables", "Apple Health, Garmin, Oura and Whoop flow in automatically."], ["Add scans and tests", "DEXA, BMI, VO2 max, genetics and gut tests live alongside everything else."]] },
  { k: "Analyse", ico: "◎", h: "Every marker, explained.", items: [["Lab reference ranges", "See every result next to the range on your report."], ["Biomarker library", "Learn what each marker measures and what can influence it."], ["Appointment prep", "A summary of results outside range, with questions to ask your doctor."]] },
  { k: "Plan", ico: "✦", h: "A plan that fits your week.", items: [["Meal plans", "Targets for protein, amino acids, fibre and micronutrients, with real recipes."], ["Workout plans", "Strength, cardio and recovery sessions built around your schedule."], ["Sleep and recovery", "Wind-down, light and timing routines that follow your own wearable data."]] },
];
const rows = [
  ["Ferritin", "24 ng/mL", "watch", "Below range"],
  ["Vitamin D", "62 nmol/L", "ok", "Within range"],
  ["ApoB", "62 mg/dL", "ok", "Within range"],
  ["HbA1c", "5.1 %", "ok", "Within range"],
  ["Leucine", "118 µmol/L", "ok", "Within range"],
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
                <h5>Biomarkers · Example data</h5>
                <div className="trow th"><span>Marker</span><span>Result</span><span>Lab range</span><span>Status</span></div>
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
  ["Amino acids", "22", "Essential, conditional and derivative amino acids, tracked against your protein intake and training load.", true],
  ["Lipids", "apoB", "Learn what LDL, ApoB, Lp(a) and triglycerides measure, in plain English.", false],
  ["Micronutrients", "30+", "Track vitamin and mineral intake against general reference targets.", false],
  ["Hormones", "18", "Learn what thyroid, sex hormone, cortisol and insulin results measure.", false],
  ["Body composition", "DEXA", "Lean mass, fat mass, visceral fat and bone density tracked over time.", false],
  ["Recovery", "HRV", "Resting heart rate, HRV and sleep stages alongside your training load.", false],
  ["Metabolic", "HbA1c", "Fasting glucose, insulin, HbA1c and CGM data in one view.", false],
  ["Inflammation", "hsCRP", "Learn what hs-CRP measures and which lifestyle factors are generally associated with it.", true],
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
  { hl: true, e: "Sample · Longevity", q: "I finally understand what every line on my blood test actually measures. I walked into my appointment with real questions.", n: "Biovelu member", r: "Sample feedback", i: "EM" },
  { e: "Sample · Endurance", q: "My Garmin data and my bloods were never in the same room. Now I plan every long run around my recovery data.", n: "Biovelu member", r: "Sample feedback", i: "EM" },
  { e: "Sample · Strength", q: "The meal plan spread my protein across the day and gave me a shopping list. It made healthy eating effortless.", n: "Biovelu member", r: "Sample feedback", i: "EM" },
];
export function Testimonials() {
  return (
    <section className="tst-section section-md bg-white">
      <div className="wrap tst-head">
        <Reveal as="h2"><h2 className="h-h2" style={{ maxWidth: "10em" }}>What members are saying.</h2></Reveal>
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
              <small className="note">Placeholder copy for the preview. Replace with real member quotes before launch.</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const faqs = [
  ["What is Biovelu?", "Biovelu is a personal health intelligence and wellness platform. You upload or sync your blood tests, DEXA scans, BMI tests and wearable data. Biovelu organises it, explains what each result measures, and builds nutrition, training and sleep plans around your goals."],
  ["Is Biovelu a medical service?", "No. Biovelu provides general health and wellness information. It does not diagnose, treat or prevent any condition and is not a substitute for professional medical advice. Where a result is outside the reference range, Biovelu will suggest speaking to your doctor."],
  ["What can I upload?", "Blood panels, hormone panels, DEXA scans, BMI and body composition tests, genetics, gut tests and exports from Apple Health, Garmin, Oura, Whoop, Fitbit and Strava. PDFs and photos of reports are supported."],
  ["Does it go beyond calories and macros?", "Yes. Biovelu tracks protein, amino acid and micronutrient intake, and shows blood, hormone, lipid and body-composition results alongside your sleep, training and wearable data, with a plain-English explainer for every marker."],
  ["Can Biovelu interpret my blood test?", "Biovelu shows each result next to your lab's reference range and explains what the marker measures and what can generally influence it. It does not diagnose conditions or recommend treatment. For what a result means for you, speak to your doctor. Advanced clinical features are a separate module that would only launch after regulatory assessment."],
  ["How are the plans built?", "Meal, training and sleep plans combine your goals, body composition, wearable trends, preferences, schedule and equipment with general nutrition and exercise guidance. They update as your routine and data change."],
  ["How do you handle my data?", "Your data is encrypted, never sold and only used to run your account. You can export or delete it at any time. We are working towards ISO 27001 and SOC 2 and will publish progress."],
  ["How do I get started?", "Create an account, pick your goal and upload your first blood panel or connect a wearable. Your biomarker map and first plan are built straight away."],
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
  ["g1", "How to read a blood test: what each marker is measuring", "A plain-English guide to reference ranges, units and the questions worth asking your doctor."],
  ["g2", "Amino acids explained: what they do and where they come from", "Essential vs non-essential, protein quality and why the spread across the day matters."],
  ["g3", "Making sense of wearable data: HRV, resting heart rate and sleep", "What these numbers are, why they move around, and how to use your own trends."],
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
          <Link href="/signup" className="btn btn-ghost-dark">View all</Link>
        </div>
        <div className="blog-grid">
          {posts.map(([g, h, p], i) => (
            <Reveal key={g} delay={i * 90}>
              <Link href="/signup" className="post">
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
