"use client";
import Link from "next/link";
import { dataTypeInfo, providerById, type DataType } from "@/lib/integrations/providers";
import { timeAgo, useConnections, useNow } from "@/lib/integrations/useConnections";

/** Shows where a page's data comes from, or invites the member to connect a source. */
export default function SourceBanner({ need, label }: { need?: DataType; label?: string }) {
  const { list, prefs, ready } = useConnections();
  const now = useNow();
  if (!ready) return <div className="srcbar" style={{ visibility: "hidden" }} />;
  const live = list.filter((c) => c.status !== "needs_reauth" && (!need || c.scopes.includes(need)));
  const stale = list.filter((c) => c.status === "needs_reauth" && (!need || c.scopes.includes(need)));
  const primaryId = need ? prefs[need] : undefined;
  const primary = live.find((c) => c.provider === primaryId) ?? live[0];

  if (!primary) {
    return (
      <div className="srcbar empty">
        <span className="srcdot off" />
        <span>{stale.length ? `Your ${providerById(stale[0].provider)?.name} connection needs to be renewed to keep ${need ? dataTypeInfo[need].label.toLowerCase() : "your data"} up to date.` : `Connect a wearable or app to bring in your own ${need ? dataTypeInfo[need].label.toLowerCase() : "health"} data. Demo data is shown for now.`}</span>
        <Link href="/dashboard/integrations" className="btn btn-sm btn-dark">{stale.length ? "Reconnect" : "Connect a source"}</Link>
      </div>
    );
  }
  const others = live.length - 1;
  return (
    <div className="srcbar">
      <span className="srcdot" />
      <span>{label ?? "Data from"} <b>{providerById(primary.provider)?.name}</b>{others > 0 ? ` and ${others} more` : ""} · synced {timeAgo(primary.lastSync, now)}</span>
      <Link href="/dashboard/integrations" className="srclink">Manage connections</Link>
    </div>
  );
}
