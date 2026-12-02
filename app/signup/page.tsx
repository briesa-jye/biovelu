"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import { nameFromEmail, saveUser } from "@/lib/auth";
import {
  achieveChoices, cmToFtIn, emptyProfile, fitnessLabels, ftInToCm, goalChoices, lbToKg, paceInfo, timeframes, trainingChoices, useProfile, kgToLb,
  type Profile,
} from "@/lib/profile";

const steps = [
  { t: "Tell us about you.", s: "The basics, so we can set up your account.", n: "About you" },
  { t: "Where are you now?", s: "Your goals, body and current training. Everything here is optional.", n: "Where you are" },
  { t: "Where do you want to be?", s: "What you want to achieve, and how you want to train to get there.", n: "Where you want to be" },
];
const asides = [
  { h: "Let's build your profile.", p: "A few quick questions so Biovelu can tailor your nutrition, training and sleep plans from day one." },
  { h: "Start from where you are.", p: "Your height, weight and current routine set the starting point for your plans. You can change any of it later." },
  { h: "Aim at something real.", p: "Tell us what you want to achieve and how much time you have. We'll shape a plan around it." },
];

const toggle = (arr: string[], v: string, max = 99) => (arr.includes(v) ? arr.filter((x) => x !== v) : arr.length >= max ? arr : [...arr, v]);
const num = (s: string) => { const n = parseFloat(s); return Number.isFinite(n) ? n : null; };

function Chips({ options, value, onChange, max }: { options: string[]; value: string[]; onChange: (v: string[]) => void; max?: number }) {
  return (
    <div className="chips" style={{ marginTop: 0 }}>
      {options.map((o) => <button type="button" key={o} className={`chip-btn ${value.includes(o) ? "on" : ""}`} aria-pressed={value.includes(o)} onClick={() => onChange(toggle(value, o, max))}>{o}</button>)}
    </div>
  );
}
function Seg<T extends string | number>({ options, value, onChange, label }: { options: { v: T; l: string }[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div className="seg su-seg" role="group" aria-label={label}>
      {options.map((o) => <button type="button" key={String(o.v)} className={value === o.v ? "on" : ""} aria-pressed={value === o.v} onClick={() => onChange(o.v)}>{o.l}</button>)}
    </div>
  );
}
function Slider({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
  return (
    <div className="su-slider">
      <input type="range" min={1} max={5} step={1} value={value} onChange={(e) => onChange(+e.target.value)} aria-label={label} aria-valuetext={fitnessLabels[value - 1]} />
      <div className="su-ticks">{fitnessLabels.map((l, i) => <span key={l} className={i + 1 === value ? "on" : ""}>{l}</span>)}</div>
    </div>
  );
}

function Flow() {
  const router = useRouter();
  const params = useSearchParams();
  const [, setProfile] = useProfile();
  const [step, setStep] = useState(0);

  // step 1
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [dob, setDob] = useState("");
  const [sex, setSex] = useState<Profile["sex"]>("");
  // step 2
  const preset = params.get("goal");
  const [goals, setGoals] = useState<string[]>(preset && goalChoices.includes(preset) ? [preset] : []);
  const [units, setUnits] = useState<Profile["units"]>("metric");
  const [heightCm, setHeightCm] = useState("");
  const [ft, setFt] = useState("");
  const [inch, setInch] = useState("");
  const [weight, setWeight] = useState("");
  const [bodyFat, setBodyFat] = useState("");
  const [training, setTraining] = useState<string[]>([]);
  const [days, setDays] = useState(3);
  const [exp, setExp] = useState<Profile["experience"]>("");
  const [job, setJob] = useState("");
  const [diet, setDiet] = useState("");
  const [sleep, setSleep] = useState("");
  // step 3
  const [target, setTarget] = useState("");
  const [timeframe, setTimeframe] = useState("12 weeks");
  const [fitNow, setFitNow] = useState(2);
  const [fitTarget, setFitTarget] = useState(4);
  const [achieve, setAchieve] = useState<string[]>([]);
  const [trainDays, setTrainDays] = useState(4);
  const [mins, setMins] = useState(45);
  const [equip, setEquip] = useState("");
  const [limits, setLimits] = useState("");
  const [terms, setTerms] = useState(false);
  const [dataConsent, setDataConsent] = useState(false);

  const imperial = units === "imperial";
  const weightKg = weight ? (imperial ? lbToKg(num(weight) ?? 0) : num(weight)) : null;
  const targetKg = target ? (imperial ? lbToKg(num(target) ?? 0) : num(target)) : null;
  const hCm = imperial ? (ft || inch ? ftInToCm(num(ft) ?? 0, num(inch) ?? 0) : null) : num(heightCm);
  const pace = paceInfo({ weightKg: weightKg || null, targetKg: targetKg || null, timeframe });
  const wu = imperial ? "lb" : "kg";
  const show = (kg: number) => (imperial ? Math.round(kgToLb(kg)) : Math.round(kg * 10) / 10);

  function switchUnits(u: Profile["units"]) {
    if (u === units) return;
    // convert whatever has been typed so nothing is lost
    const conv = (s: string, f: (n: number) => number) => (s && num(s) !== null ? String(Math.round(f(num(s) as number) * 10) / 10) : s);
    if (u === "imperial") {
      const cm = num(heightCm);
      if (cm) { const [f, i] = cmToFtIn(cm); setFt(String(f)); setInch(String(i)); }
      setWeight(conv(weight, kgToLb)); setTarget(conv(target, kgToLb));
    } else {
      const c = ft || inch ? ftInToCm(num(ft) ?? 0, num(inch) ?? 0) : null;
      if (c) setHeightCm(String(Math.round(c)));
      setWeight(conv(weight, lbToKg)); setTarget(conv(target, lbToKg));
    }
    setUnits(u);
  }

  function finish(e: React.FormEvent) {
    e.preventDefault();
    if (!terms || !dataConsent) return;
    const resolvedName = name.trim() || nameFromEmail(email);
    const p: Profile = {
      ...emptyProfile,
      dob, sex, units, heightCm: hCm ? Math.round(hCm) : null, weightKg: weightKg ? Math.round(weightKg * 10) / 10 : null, startKg: weightKg ? Math.round(weightKg * 10) / 10 : null,
      bodyFat: num(bodyFat), goals, trainingTypes: training, daysPerWeek: days, experience: exp, jobActivity: job, diet, sleepHours: num(sleep),
      targetKg: targetKg ? Math.round(targetKg * 10) / 10 : null, timeframe, fitnessNow: fitNow, fitnessTarget: fitTarget, achieve, trainDays, sessionMins: mins, equipment: equip, limits,
    };
    setProfile(p);
    // A brand-new account starts with no connected devices and a fresh checklist.
    try {
      localStorage.setItem("biovelu:connections", "[]");
      localStorage.setItem("biovelu:connections-seeded", "true");
      ["onboarding", "onboarding-hide", "source-prefs", "eaten", "bought", "ex-done", "sess-done", "coach-chat"].forEach((k) => localStorage.removeItem(`biovelu:${k}`));
    } catch {}
    saveUser({ name: resolvedName, email: email || "member@biovelu.com", goal: goals[0] ?? "Longevity" });
    router.push("/dashboard");
  }

  const goNext = () => { setStep((s) => Math.min(2, s + 1)); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const goBack = () => { setStep((s) => Math.max(0, s - 1)); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const aside = (
    <>
      <div className="su-aside-steps" aria-hidden>{steps.map((s, i) => <span key={s.n} className={i === step ? "on" : i < step ? "done" : ""}><i>{i < step ? "✓" : i + 1}</i>{s.n}</span>)}</div>
      <h2 style={{ marginTop: 28 }}>{asides[step].h}</h2>
      <p>{asides[step].p}</p>
    </>
  );

  return (
    <AuthShell wide aside={aside} title={steps[step].t} sub={steps[step].s} alt={<>Already have an account? <Link href="/signin">Sign in</Link></>}>
      <div className="su-progress" role="progressbar" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step + 1} aria-label={`Step ${step + 1} of 3`}>
        {steps.map((s, i) => <i key={s.n} className={i <= step ? "on" : ""} />)}
      </div>
      <p className="su-step-label">Step {step + 1} of 3 · {steps[step].n}</p>

      <form onSubmit={step === 2 ? finish : (e) => { e.preventDefault(); goNext(); }} className="auth-form su-form" key={step}>
        {step === 0 && (
          <>
            <label htmlFor="n">Full name</label>
            <input id="n" type="text" autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
            <label htmlFor="e">Email</label>
            <input id="e" type="text" inputMode="email" autoComplete="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
            <label htmlFor="p">Password</label>
            <input id="p" type="password" autoComplete="new-password" placeholder="Create a password" value={pw} onChange={(e) => setPw(e.target.value)} />
            <div className="su-row">
              <div><label htmlFor="dob">Date of birth</label><input id="dob" type="date" value={dob} onChange={(e) => setDob(e.target.value)} autoComplete="bday" /></div>
              <div>
                <label>Sex</label>
                <Seg label="Sex" value={sex} onChange={setSex} options={[{ v: "female", l: "Female" }, { v: "male", l: "Male" }, { v: "unspecified", l: "Prefer not to say" }]} />
              </div>
            </div>
            <p className="su-hint">Your date of birth and sex help us show the right reference ranges and set sensible training and nutrition targets. They are never shown to anyone else.</p>
          </>
        )}

        {step === 1 && (
          <>
            <label>What are your main goals? <span className="su-opt">Pick up to 3</span></label>
            <Chips options={goalChoices} value={goals} onChange={setGoals} max={3} />

            <div className="su-split"><label>Your body</label>
              <Seg label="Units" value={units} onChange={switchUnits} options={[{ v: "metric", l: "kg · cm" }, { v: "imperial", l: "lb · ft" }]} />
            </div>
            <div className="su-row three">
              {imperial ? (
                <div><label htmlFor="ft">Height</label><div className="su-pair"><input id="ft" inputMode="decimal" placeholder="ft" value={ft} onChange={(e) => setFt(e.target.value)} /><input aria-label="Inches" inputMode="decimal" placeholder="in" value={inch} onChange={(e) => setInch(e.target.value)} /></div></div>
              ) : (
                <div><label htmlFor="h">Height</label><div className="su-unit"><input id="h" inputMode="decimal" placeholder="175" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} /><span>cm</span></div></div>
              )}
              <div><label htmlFor="w">Weight</label><div className="su-unit"><input id="w" inputMode="decimal" placeholder={imperial ? "165" : "75"} value={weight} onChange={(e) => setWeight(e.target.value)} /><span>{wu}</span></div></div>
              <div><label htmlFor="bf">Body fat <span className="su-opt">optional</span></label><div className="su-unit"><input id="bf" inputMode="decimal" placeholder="20" value={bodyFat} onChange={(e) => setBodyFat(e.target.value)} /><span>%</span></div></div>
            </div>

            <label>What are you training right now?</label>
            <Chips options={trainingChoices} value={training} onChange={(v) => setTraining(v.includes("Not training yet") && !training.includes("Not training yet") ? ["Not training yet"] : v.filter((x) => x !== "Not training yet"))} />

            <div className="su-row">
              <div><label>Training days per week</label><Seg label="Training days per week" value={days} onChange={setDays} options={[0, 1, 2, 3, 4, 5, 6, 7].map((n) => ({ v: n, l: String(n) }))} /></div>
              <div><label>Experience</label><Seg label="Experience" value={exp} onChange={setExp} options={[{ v: "beginner", l: "Beginner" }, { v: "intermediate", l: "Intermediate" }, { v: "advanced", l: "Advanced" }]} /></div>
            </div>

            <div className="su-row">
              <div><label htmlFor="job">Day to day you are</label>
                <select id="job" className="select su-select" value={job} onChange={(e) => setJob(e.target.value)}>
                  <option value="">Select</option><option>Mostly seated</option><option>On my feet a lot</option><option>Physically active job</option><option>Mix of both</option>
                </select>
              </div>
              <div><label htmlFor="diet">How do you eat?</label>
                <select id="diet" className="select su-select" value={diet} onChange={(e) => setDiet(e.target.value)}>
                  <option value="">Select</option><option>No set diet</option><option>High protein</option><option>Mediterranean</option><option>Vegetarian</option><option>Vegan</option><option>Low carb</option><option>Other</option>
                </select>
              </div>
            </div>
            <div className="su-row">
              <div><label htmlFor="sl">Usual sleep <span className="su-opt">hours a night</span></label><div className="su-unit"><input id="sl" inputMode="decimal" placeholder="7.5" value={sleep} onChange={(e) => setSleep(e.target.value)} /><span>h</span></div></div>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <label>What do you want to achieve? <span className="su-opt">Pick any that apply</span></label>
            <Chips options={achieveChoices} value={achieve} onChange={setAchieve} />

            <div className="su-row">
              <div><label htmlFor="tw">Goal weight <span className="su-opt">optional</span></label><div className="su-unit"><input id="tw" inputMode="decimal" placeholder={imperial ? "155" : "70"} value={target} onChange={(e) => setTarget(e.target.value)} /><span>{wu}</span></div></div>
              <div><label htmlFor="tf">By when</label>
                <select id="tf" className="select su-select" value={timeframe} onChange={(e) => setTimeframe(e.target.value)}>{timeframes.map(([l]) => <option key={l}>{l}</option>)}</select>
              </div>
            </div>

            {pace && pace.diff !== 0 && (
              <div className={`su-pace ${pace.fast ? "fast" : ""}`}>
                <b>{show(weightKg as number)} {wu} → {show(targetKg as number)} {wu}</b>
                <span>{pace.diff < 0 ? "Lose" : "Gain"} {Math.abs(show(Math.abs(pace.diff)))} {wu}{pace.weeks ? ` over ${pace.weeks} weeks, about ${Math.abs(imperial ? kgToLb(pace.perWeek as number) : (pace.perWeek as number)).toFixed(2)} ${wu} a week` : ""}.</span>
                {pace.fast && <small>That is faster than the pace commonly suggested for sustainable change. A longer timeframe is usually easier to keep up, and it is worth checking your plan with your doctor.</small>}
              </div>
            )}

            <label>Fitness level</label>
            <div className="su-fit">
              <div><small>Today</small><Slider value={fitNow} onChange={setFitNow} label="Current fitness level" /></div>
              <div><small>Where you want to be</small><Slider value={fitTarget} onChange={setFitTarget} label="Target fitness level" /></div>
            </div>

            <div className="su-row">
              <div><label>Days a week you want to train</label><Seg label="Days to train" value={trainDays} onChange={setTrainDays} options={[2, 3, 4, 5, 6].map((n) => ({ v: n, l: String(n) }))} /></div>
              <div><label>Session length</label><Seg label="Session length" value={mins} onChange={setMins} options={[30, 45, 60, 90].map((n) => ({ v: n, l: `${n} min` }))} /></div>
            </div>
            <div><label>Equipment you have</label>
              <Seg label="Equipment" value={equip} onChange={setEquip} options={[{ v: "Full gym", l: "Full gym" }, { v: "Home gym", l: "Home gym" }, { v: "Minimal", l: "A few weights" }, { v: "None", l: "Bodyweight only" }]} />
            </div>

            <label htmlFor="lim">Injuries or limits we should know about <span className="su-opt">optional</span></label>
            <textarea id="lim" className="su-text" rows={2} placeholder="e.g. sore left knee, avoiding overhead lifting" value={limits} onChange={(e) => setLimits(e.target.value)} />

            <div className="su-consents">
              <label className="su-check"><input type="checkbox" checked={terms} onChange={(e) => setTerms(e.target.checked)} /><span>I agree to the <Link href="/" target="_blank">Terms</Link> and <Link href="/" target="_blank">Privacy Policy</Link>.</span></label>
              <label className="su-check"><input type="checkbox" checked={dataConsent} onChange={(e) => setDataConsent(e.target.checked)} /><span>I consent to Biovelu collecting and processing the health and body information I provide, to personalise my plans. I can change this or delete my data at any time.</span></label>
              <small className="su-hint">Biovelu provides general wellness information and is not a substitute for medical advice. If you have a medical condition, are pregnant, or are unsure about exercise or diet changes, speak to your doctor first.</small>
            </div>
          </>
        )}

        <div className="su-actions">
          {step > 0 ? <button type="button" className="btn btn-ghost-dark btn-lg" onClick={goBack}>Back</button> : <span />}
          <div className="su-right">
            {step === 1 && <button type="button" className="linkbtn" onClick={goNext}>Skip for now</button>}
            <button className="btn btn-dark btn-lg" type="submit" disabled={step === 2 && !(terms && dataConsent)}>{step === 2 ? "Create my account" : "Continue"}</button>
          </div>
        </div>
      </form>
    </AuthShell>
  );
}

export default function SignUp() {
  return <Suspense fallback={null}><Flow /></Suspense>;
}
