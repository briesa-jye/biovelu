"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { goalOptions } from "@/components/Footer";
import { saveUser, signOut, useUser } from "@/lib/auth";
import { useLocal } from "@/lib/store";
import { useToast } from "@/components/toast";
import { markers } from "@/lib/data";
import GoalsForm from "@/components/GoalsForm";

const tabs = ["Profile", "Goals & body", "Notifications", "Privacy & data"] as const;
type Tab = (typeof tabs)[number];

function Switch({ on, set, label }: { on: boolean; set: (v: boolean) => void; label: string }) {
  return <button className={`switch ${on ? "on" : ""}`} role="switch" aria-checked={on} aria-label={label} onClick={() => set(!on)} />;
}

export default function Settings() {
  const { user } = useUser();
  const router = useRouter();
  const toast = useToast();
  const [tab, setTab] = useState<Tab>("Profile");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState("Longevity");
  const [units, setUnits] = useLocal<"metric" | "imperial">("units", "metric");
  const [prefs, setPrefs] = useLocal<Record<string, boolean>>("notif-prefs", { retest: true, weekly: true, insights: true, product: false });
  const [consent, setConsent] = useLocal<boolean>("ai-consent", true);
  const [confirm, setConfirm] = useState(false);

  useEffect(() => { if (user) { setName(user.name); setEmail(user.email); setGoal(user.goal); } }, [user]);
  useEffect(() => { if (window.location.hash === "#privacy") setTab("Privacy & data");
    if (window.location.hash === "#goals") setTab("Goals & body"); }, []);

  function exportData() {
    const data = { exportedAt: new Date().toISOString(), profile: user, biomarkers: markers.map(({ name, cat, value, unit, lo, hi }) => ({ name, cat, value, unit, labRange: [lo, hi] })) };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "biovelu-my-data.json" });
    a.click();
    URL.revokeObjectURL(url);
    toast("Your data export has downloaded");
  }
  function deleteAll() {
    Object.keys(localStorage).filter((k) => k.startsWith("biovelu:")).forEach((k) => localStorage.removeItem(k));
    signOut();
    router.push("/");
  }
  const rows: [string, string, string][] = [
    ["retest", "Retest reminders", "A nudge when it is time to repeat a test."],
    ["weekly", "Weekly summary", "Your progress and next focus areas, every Monday."],
    ["insights", "New data processed", "Tell me when an upload has been read."],
    ["product", "Product news", "Occasional updates about new features."],
  ];

  return (
    <>
      <div className="p-head"><div><h1>Settings</h1><p>Manage your profile, notifications and the data Biovelu holds about you.</p></div></div>
      <div className="tabs-line" role="tablist">
        {tabs.map((t) => <button key={t} role="tab" aria-selected={tab === t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t}</button>)}
      </div>

      {tab === "Profile" && (
        <div className="p-grid g2" style={{ alignItems: "start" }}>
          <form className="card set-form" onSubmit={(e) => { e.preventDefault(); saveUser({ name, email, goal }); toast("Profile saved"); }}>
            <label htmlFor="n" style={{ marginTop: 0 }}>Full name</label>
            <input id="n" value={name} onChange={(e) => setName(e.target.value)} />
            <label htmlFor="e">Email</label>
            <input id="e" value={email} onChange={(e) => setEmail(e.target.value)} />
            <label>Main goal</label>
            <div className="chips" style={{ marginTop: 0 }}>
              {goalOptions.map((g) => <button type="button" key={g} className={`chip-btn ${goal === g ? "on" : ""}`} aria-pressed={goal === g} onClick={() => setGoal(g)}>{g}</button>)}
            </div>
            <label>Units</label>
            <div className="seg" style={{ justifySelf: "start" }} role="group" aria-label="Units">
              {(["metric", "imperial"] as const).map((u) => <button type="button" key={u} className={units === u ? "on" : ""} onClick={() => setUnits(u)}>{u === "metric" ? "Metric (kg, cm)" : "Imperial (lb, in)"}</button>)}
            </div>
            <div style={{ marginTop: 20 }}><button className="btn btn-dark" type="submit">Save changes</button></div>
          </form>
          <div className="card">
            <div className="card-head"><h3>Account</h3></div>
            <div className="row-item"><div>Plan<small>Early member · free during preview</small></div><span className="tag ok">Active</span></div>
            <div className="row-item"><div>Sign-in<small>Demo sign-in on this device</small></div></div>
            <div style={{ marginTop: 18 }}><button className="btn btn-ghost-dark" onClick={() => { signOut(); router.push("/"); }}>Sign out</button></div>
          </div>
        </div>
      )}

      {tab === "Goals & body" && <GoalsForm />}

      {tab === "Notifications" && (
        <div className="card" style={{ maxWidth: 640 }}>
          {rows.map(([k, t, d]) => (
            <div className="toggle-row" key={k}>
              <div><b>{t}</b><small>{d}</small></div>
              <Switch on={!!prefs[k]} set={(v) => { setPrefs((p) => ({ ...p, [k]: v })); toast(`${t} ${v ? "on" : "off"}`); }} label={t} />
            </div>
          ))}
        </div>
      )}

      {tab === "Privacy & data" && (
        <div className="p-grid" style={{ maxWidth: 720 }}>
          <div className="card">
            <div className="card-head"><h3>Your data</h3></div>
            <div className="toggle-row"><div><b>Use my data to personalise suggestions</b><small>Turn off to stop Biovelu using your results to tailor plans. You can change this at any time.</small></div><Switch on={consent} set={(v) => { setConsent(v); toast(v ? "Personalisation on" : "Personalisation off"); }} label="Personalisation consent" /></div>
            <div className="toggle-row"><div><b>Download my data</b><small>A copy of your profile and results as a JSON file.</small></div><button className="btn btn-sm btn-dark" onClick={exportData}>Download</button></div>
            <p className="disc" style={{ marginTop: 6 }}>Health information is sensitive. Biovelu is designed to keep it encrypted, never sell it and share it only with services needed to run your account. This preview stores everything in your browser only.</p>
          </div>
          <div className="card danger-zone">
            <div className="card-head"><h3>Delete my account and data</h3></div>
            <p style={{ fontSize: ".9rem", color: "var(--primary-dark)", maxWidth: "36em" }}>This removes your profile, uploads, plans and chat history from this device and signs you out. It can&rsquo;t be undone.</p>
            <div style={{ marginTop: 16 }}><button className="btn btn-danger" onClick={() => setConfirm(true)}>Delete everything</button></div>
          </div>
        </div>
      )}

      {confirm && (
        <div className="confirm" role="dialog" aria-modal="true" aria-label="Confirm deletion" onClick={() => setConfirm(false)}>
          <div onClick={(e) => e.stopPropagation()}>
            <h3>Delete everything?</h3>
            <p>All your Biovelu data on this device will be permanently removed and you will be signed out.</p>
            <div className="acts"><button className="btn btn-ghost-dark" onClick={() => setConfirm(false)} autoFocus>Cancel</button><button className="btn btn-danger" onClick={deleteAll}>Yes, delete</button></div>
          </div>
        </div>
      )}
    </>
  );
}
