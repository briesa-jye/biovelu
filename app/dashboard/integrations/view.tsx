"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { dataTypeInfo, providerById, providers, type DataType, type Provider } from "@/lib/integrations/providers";
import { timeAgo as ta0, useConnections, useNow, type Connection } from "@/lib/integrations/useConnections";
import ConnectWizard from "@/components/ConnectWizard";
import { useToast } from "@/components/toast";

const statusText = { connected: "Connected", syncing: "Syncing…", needs_reauth: "Reconnect needed" } as const;
const errorText: Record<string, string> = {
  denied: "Access was not granted, so nothing was connected.",
  bad_state: "That connection attempt could not be verified. Please try again.",
  not_signed_in: "Please sign in and try again.",
  exchange_failed: "The provider didn't complete the connection. Please try again.",
  unknown_provider: "That source isn't available.",
};

function Tile({ p, size = 44 }: { p: Provider; size?: number }) {
  return <span className="mono-tile" style={{ background: p.tint, width: size, height: size }}>{p.name[0]}</span>;
}

export default function Integrations() {
  const toast = useToast();
  const c = useConnections();
  const nowMs = useNow();
  const timeAgo = (iso: string | null) => ta0(iso, nowMs);
  const [wizard, setWizard] = useState<Provider | null>(null);
  const [manage, setManage] = useState<string | null>(null);
  const [confirm, setConfirm] = useState<{ id: string; wipe: boolean } | null>(null);
  const [flash, setFlash] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const ok = q.get("connected");
    const err = q.get("error");
    if (ok) setFlash({ ok: true, text: `${providerById(ok)?.name ?? "Source"} connected. Your first sync is on its way.` });
    else if (err) setFlash({ ok: false, text: errorText[err] ?? "Something went wrong. Please try again." });
    if (ok || err) window.history.replaceState({}, "", "/dashboard/integrations");
  }, []);

  const connected = c.list;
  const covered = useMemo(() => {
    const s = new Set<DataType>();
    connected.forEach((x) => x.scopes.forEach((t) => s.add(t)));
    return s;
  }, [connected]);
  const lastSync = connected.map((x) => x.lastSync).filter(Boolean).sort().reverse()[0] ?? null;
  const managed = manage ? c.get(manage) : undefined;
  const managedProv = manage ? providerById(manage) : undefined;

  function sync(id: string) {
    c.startSync(id);
    setTimeout(() => { const n = c.finishSync(id); toast(`${providerById(id)?.name} synced · ${n} new records`); }, 1600);
  }
  function actionFor(p: Provider, conn?: Connection) {
    if (!conn) return <button className="btn btn-sm btn-dark" onClick={() => setWizard(p)}>Connect</button>;
    if (conn.status === "needs_reauth") return <button className="btn btn-sm btn-dark" onClick={() => setWizard(p)}>Reconnect</button>;
    return <button className="btn btn-sm btn-ghost-dark" onClick={() => setManage(p.id)}>Manage</button>;
  }

  // data priority: when 2+ connected sources provide the same data type, let the member pick which wins
  const contested = (Object.keys(dataTypeInfo) as DataType[]).map((t) => ({ t, srcs: connected.filter((x) => x.status !== "needs_reauth" && x.scopes.includes(t)).map((x) => x.provider) })).filter((x) => x.srcs.length > 1);

  return (
    <>
      <div className="p-head">
        <div><h1>Connections</h1><p>Connect your wearables and apps so sleep, recovery and training data flow into your plans automatically. You choose exactly what Biovelu can read, and you can disconnect at any time.</p></div>
      </div>

      {flash && <div className={`flash ${flash.ok ? "ok" : "bad"}`} role="status"><span>{flash.text}</span><button aria-label="Dismiss" onClick={() => setFlash(null)}>×</button></div>}

      <div className="p-grid g3">
        <div className="card dark"><span className="eyebrow">Connected</span><div className="stat-big">{connected.length}<small> of {providers.length}</small></div><div className="delta">sources linked</div></div>
        <div className="card"><span className="eyebrow">Data covered</span><div className="stat-big">{covered.size}<small> of {Object.keys(dataTypeInfo).length}</small></div><div className="delta">types of data flowing in</div></div>
        <div className="card"><span className="eyebrow">Last sync</span><div className="stat-big" style={{ fontSize: "1.8rem" }}>{timeAgo(lastSync)}</div><div className="delta">automatic, in the background</div></div>
      </div>

      <div className="prov-grid">
        {providers.map((p) => {
          const conn = c.get(p.id);
          return (
            <div key={p.id} className={`prov ${conn ? "on" : ""} ${conn?.status === "needs_reauth" ? "warn" : ""}`}>
              <div className="prov-top">
                <Tile p={p} />
                <div><b>{p.name}</b><small>{p.tag}</small></div>
                {conn ? <span className={`st st-${conn.status}`}>{statusText[conn.status]}</span> : p.availability === "approval" ? <span className="st st-note">Approval needed</span> : p.availability === "app" ? <span className="st st-note">Via app</span> : null}
              </div>
              <p className="prov-blurb">{p.blurb}</p>
              <div className="dchips">{p.data.map((t) => <span key={t} className={conn?.scopes.includes(t) ? "on" : ""}>{dataTypeInfo[t].label}</span>)}</div>
              <div className="prov-foot">
                <small>{conn ? (conn.status === "needs_reauth" ? "Sync paused" : `Last sync ${timeAgo(conn.lastSync)}`) : p.availability === "approval" ? "Developer approval required" : "Not connected"}</small>
                {actionFor(p, conn)}
              </div>
            </div>
          );
        })}
      </div>

      <div className="p-grid g2" style={{ marginTop: 16, alignItems: "start" }}>
        <div className="card">
          <div className="card-head"><h3>Which source wins?</h3></div>
          {contested.length === 0 ? <p className="soft">When two connected sources report the same thing (for example sleep), you can choose which one Biovelu uses. Connect a second source to see this.</p> : contested.map(({ t, srcs }) => (
            <div className="row-item" key={t}>
              <div>{dataTypeInfo[t].label}<small>Used in your dashboard and plans</small></div>
              <select className="select" value={c.prefs[t] ?? srcs[0]} onChange={(e) => { c.setPref(t, e.target.value); toast(`${dataTypeInfo[t].label} will use ${providerById(e.target.value)?.name}`); }} aria-label={`Preferred source for ${dataTypeInfo[t].label}`}>
                {srcs.map((s) => <option key={s} value={s}>{providerById(s)?.name}</option>)}
              </select>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-head"><h3>How your data is used</h3><Link href="/dashboard/settings#privacy">Privacy &amp; my data</Link></div>
          <ul className="uselist">
            <li>Only the data types you tick are read, and you can change them any time.</li>
            <li>Data is used to show your trends and build your wellness plans. It is never sold.</li>
            <li>Disconnecting stops all syncing. You can also delete the data already imported.</li>
            <li>Biovelu provides general wellness information and does not interpret wearable data medically.</li>
          </ul>
        </div>
      </div>

      {wizard && (
        <ConnectWizard
          provider={wizard}
          onClose={() => setWizard(null)}
          onDone={(scopes, records) => {
            const existing = c.get(wizard.id);
            if (existing) c.reconnect(wizard.id);
            c.connect(wizard.id, scopes, records);
            toast(`${wizard.name} connected`);
            setWizard(null);
          }}
        />
      )}

      {managed && managedProv && (
        <div className="drawer-wrap" onMouseDown={() => setManage(null)}>
          <aside className="drawer" role="dialog" aria-modal="true" aria-label={`Manage ${managedProv.name}`} onMouseDown={(e) => e.stopPropagation()}>
            <div className="drawer-head"><Tile p={managedProv} /><div><h3>{managedProv.name}</h3><small>Connected {timeAgo(managed.connectedAt)} · {managed.records.toLocaleString()} records</small></div><button className="wiz-x" aria-label="Close" onClick={() => setManage(null)}>×</button></div>
            <div className="drawer-body">
              <div className="drawer-sec">
                <h5>Data Biovelu can read</h5>
                {managedProv.data.map((t) => (
                  <div className="toggle-row" key={t}>
                    <div><b>{dataTypeInfo[t].label}</b><small>{dataTypeInfo[t].hint}</small></div>
                    <button className={`switch ${managed.scopes.includes(t) ? "on" : ""}`} role="switch" aria-checked={managed.scopes.includes(t)} aria-label={dataTypeInfo[t].label}
                      onClick={() => { const next = managed.scopes.includes(t) ? managed.scopes.filter((x) => x !== t) : [...managed.scopes, t]; c.setScopes(managed.provider, next); toast(`${dataTypeInfo[t].label} ${next.includes(t) ? "on" : "off"}`); }} />
                  </div>
                ))}
              </div>
              <div className="drawer-sec">
                <h5>Recent activity</h5>
                {managed.log.map((l, i) => <div key={i} className={`logrow ${l.ok ? "" : "bad"}`}><span>{l.text}</span><small>{timeAgo(l.at)}</small></div>)}
              </div>
            </div>
            <div className="drawer-foot">
              <button className="btn btn-dark" disabled={managed.status === "syncing"} onClick={() => sync(managed.provider)}>{managed.status === "syncing" ? "Syncing…" : "Sync now"}</button>
              <button className="btn btn-ghost-dark" onClick={() => setConfirm({ id: managed.provider, wipe: false })}>Disconnect</button>
              <button className="linkbtn danger" onClick={() => setConfirm({ id: managed.provider, wipe: true })}>Disconnect and delete data</button>
            </div>
          </aside>
        </div>
      )}

      {confirm && (
        <div className="confirm" role="dialog" aria-modal="true" aria-label="Confirm disconnect" onClick={() => setConfirm(null)}>
          <div onClick={(e) => e.stopPropagation()}>
            <h3>{confirm.wipe ? "Disconnect and delete data?" : `Disconnect ${providerById(confirm.id)?.name}?`}</h3>
            <p>{confirm.wipe ? "Syncing stops and the data already imported from this source is permanently deleted from your account." : "Syncing stops. Data already imported stays in your account until you delete it."}</p>
            <div className="acts">
              <button className="btn btn-ghost-dark" onClick={() => setConfirm(null)} autoFocus>Cancel</button>
              <button className="btn btn-danger" onClick={() => { c.disconnect(confirm.id); toast(`${providerById(confirm.id)?.name} disconnected${confirm.wipe ? " and data deleted" : ""}`); setConfirm(null); setManage(null); }}>{confirm.wipe ? "Delete and disconnect" : "Disconnect"}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
