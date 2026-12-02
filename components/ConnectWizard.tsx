"use client";
import { useEffect, useRef, useState } from "react";
import { dataTypeInfo, type DataType, type Provider } from "@/lib/integrations/providers";

type Step = "review" | "authorize" | "device" | "file" | "importing" | "done";

const messages = ["Securing the connection…", "Importing the last 30 days…", "Matching units and dates…", "Building your timeline…"];

export default function ConnectWizard({ provider, onClose, onDone }: { provider: Provider; onClose: () => void; onDone: (scopes: DataType[], records: number) => void }) {
  const [step, setStep] = useState<Step>("review");
  const [scopes, setScopes] = useState<DataType[]>(provider.data);
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(0);
  const [records, setRecords] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && step !== "importing" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose, step]);

  const toggle = (t: DataType) => setScopes((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));

  function runImport() {
    setStep("importing");
    setMsg(0);
    const n = 60 + Math.floor(Math.random() * 300);
    messages.forEach((_, i) => timers.current.push(setTimeout(() => setMsg(i), i * 800)));
    timers.current.push(setTimeout(() => { setRecords(n); setStep("done"); }, messages.length * 800 + 200));
  }

  async function next() {
    if (provider.auth === "device") return setStep("device");
    if (provider.auth === "file") return setStep("file");
    setBusy(true);
    try {
      // Real mode: the server returns the provider's authorize URL and we leave the app to approve there.
      const res = await fetch(`/api/integrations/${provider.id}/connect`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ scopes }) });
      const j = (await res.json()) as { configured?: boolean; url?: string };
      if (j.configured && j.url) { window.location.href = j.url; return; }
    } catch {}
    // Demo mode: no provider credentials configured, so simulate the provider's consent screen.
    setBusy(false);
    setStep("authorize");
  }

  const canNext = agree && scopes.length > 0;

  return (
    <div className="wiz-wrap" onMouseDown={() => step !== "importing" && onClose()}>
      <div className="wiz" role="dialog" aria-modal="true" aria-label={`Connect ${provider.name}`} onMouseDown={(e) => e.stopPropagation()}>
        <button className="wiz-x" aria-label="Close" onClick={onClose} disabled={step === "importing"}>×</button>

        {step === "review" && (
          <>
            <div className="wiz-head"><span className="mono-tile" style={{ background: provider.tint }}>{provider.name[0]}</span><div><h3>Connect {provider.name}</h3><p>Choose what Biovelu can read.</p></div></div>
            {provider.availabilityNote && <div className="wiz-note">{provider.availabilityNote}</div>}
            <div className="wiz-scopes">
              {provider.data.map((t) => (
                <label key={t} className={scopes.includes(t) ? "on" : ""}>
                  <input type="checkbox" checked={scopes.includes(t)} onChange={() => toggle(t)} />
                  <span><b>{dataTypeInfo[t].label}</b><small>{dataTypeInfo[t].hint}</small></span>
                </label>
              ))}
            </div>
            <label className="wiz-consent">
              <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
              <span>I agree that Biovelu may collect and process this health data to show it in my account and build my plans. I can change this or disconnect and delete my data at any time.</span>
            </label>
            <div className="wiz-acts"><button className="btn btn-ghost-dark" onClick={onClose}>Cancel</button><button className="btn btn-dark" disabled={!canNext || busy} onClick={next}>{busy ? "Opening…" : provider.auth === "oauth" ? `Continue to ${provider.name}` : "Continue"}</button></div>
          </>
        )}

        {step === "authorize" && (
          <>
            <div className="wiz-demo">Demo mode · no real {provider.name} account is used</div>
            <div className="wiz-prov">
              <span className="mono-tile lg" style={{ background: provider.tint }}>{provider.name[0]}</span>
              <h3>Biovelu wants to access your {provider.name} data</h3>
              <ul>{scopes.map((t) => <li key={t}>{dataTypeInfo[t].label}</li>)}</ul>
              <p>You can revoke this access at any time from your {provider.name} settings or from Biovelu.</p>
            </div>
            <div className="wiz-acts"><button className="btn btn-ghost-dark" onClick={onClose}>Deny</button><button className="btn btn-dark" onClick={runImport}>Allow access</button></div>
          </>
        )}

        {step === "device" && (
          <>
            <div className="wiz-head"><span className="mono-tile" style={{ background: provider.tint }}>{provider.name[0]}</span><div><h3>Connect Apple Health</h3><p>Apple Health lives on your iPhone, so it connects through an app.</p></div></div>
            <ol className="wiz-steps">
              <li><b>Install the Biovelu iPhone app</b><small>Scan the code or search for Biovelu in the App Store.</small></li>
              <li><b>Sign in and allow Health access</b><small>Pick the data types you chose on the previous step.</small></li>
              <li><b>Keep the app installed</b><small>It sends new data in the background, and you can stop it any time.</small></li>
            </ol>
            <div className="qr" aria-hidden>{Array.from({ length: 81 }, (_, i) => <i key={i} className={[0, 1, 2, 6, 7, 8, 9, 17, 18, 26, 27, 35, 54, 55, 56, 62, 63, 64, 72, 73, 74, 80, 40, 41, 31, 49, 45, 13, 67].includes(i) || i % 7 === 3 ? "on" : ""} />)}</div>
            <p className="wiz-fine">The iPhone app is coming soon. Until then you can import an Apple Health export file.</p>
            <div className="wiz-acts">
              <button className="btn btn-ghost-dark" onClick={() => setStep("file")}>Import an export file</button>
              <button className="btn btn-dark" onClick={runImport}>I have the app. Continue</button>
            </div>
          </>
        )}

        {step === "file" && (
          <>
            <div className="wiz-head"><span className="mono-tile" style={{ background: provider.tint }}>{provider.name[0]}</span><div><h3>Import a {provider.id === "apple" ? "Health export" : "glucose export"}</h3><p>{provider.id === "apple" ? "On your iPhone: Health, profile picture, Export All Health Data. Then choose the file here." : "Export your readings as a CSV from your monitor's app, then choose the file here."}</p></div></div>
            <label className="wiz-drop">
              <input type="file" hidden onChange={(e) => e.target.files?.length && runImport()} />
              <b>Choose a file</b><small>{provider.id === "apple" ? "export.zip" : ".csv"} · stays in your browser in this demo</small>
            </label>
            <div className="wiz-acts"><button className="btn btn-ghost-dark" onClick={onClose}>Cancel</button></div>
          </>
        )}

        {step === "importing" && (
          <div className="wiz-center">
            <div className="spin" />
            <h3>Connecting {provider.name}</h3>
            <p aria-live="polite">{messages[msg]}</p>
            <div className="meter lime" style={{ width: "100%", marginTop: 18 }}><i style={{ width: `${((msg + 1) / messages.length) * 100}%` }} /></div>
          </div>
        )}

        {step === "done" && (
          <div className="wiz-center">
            <div className="done-tick"><svg width="26" height="26" viewBox="0 0 14 14" fill="none"><path d="M3 7.2l2.6 2.6L11 4.4" stroke="#080808" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
            <h3>{provider.name} is connected</h3>
            <p>{records} records imported from the last 30 days. New data will sync automatically.</p>
            <div className="wiz-acts" style={{ justifyContent: "center" }}><button className="btn btn-dark" onClick={() => onDone(scopes, records)} autoFocus>Done</button></div>
          </div>
        )}
      </div>
    </div>
  );
}
