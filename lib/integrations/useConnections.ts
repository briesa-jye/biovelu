"use client";
import { useCallback, useEffect, useState } from "react";
import { useLocal } from "@/lib/store";
import { providerById, type DataType } from "./providers";

export type ConnStatus = "connected" | "syncing" | "needs_reauth";
export type LogEntry = { at: string; text: string; ok: boolean };
export type Connection = {
  provider: string;
  status: ConnStatus;
  connectedAt: string;
  lastSync: string | null;
  scopes: DataType[];
  log: LogEntry[];
  /** Records imported in the most recent sync (demo number until a database is attached). */
  records: number;
};
export type Prefs = Partial<Record<DataType, string>>;

const now = () => new Date().toISOString(); // only called from event handlers and effects
const ago = (mins: number) => new Date(Date.now() - mins * 60_000).toISOString();

// Seed so the first-run demo is not empty. Replace with a database read (see docs/INTEGRATIONS.md).
const seed = (): Connection[] => [
  { provider: "garmin", status: "connected", connectedAt: ago(60 * 24 * 40), lastSync: ago(12), scopes: ["sleep", "recovery", "workouts", "heart", "steps"], records: 412, log: [
    { at: ago(12), text: "Synced 6 new records", ok: true }, { at: ago(190), text: "Synced 14 new records", ok: true }, { at: ago(60 * 24), text: "Synced 31 new records", ok: true } ] },
  { provider: "fitbit", status: "needs_reauth", connectedAt: ago(60 * 24 * 90), lastSync: ago(60 * 26), scopes: ["sleep", "heart", "steps"], records: 980, log: [
    { at: ago(60 * 26), text: "Connection expired. Reconnect to resume syncing.", ok: false } ] },
];

/**
 * Connection state for the signed-in member.
 * Today this is held in localStorage so the whole flow is usable in the demo.
 * To go live, replace the three `useLocal` reads/writes with calls to your API
 * (GET/POST/DELETE /api/integrations) backed by the `connections` table described in docs/INTEGRATIONS.md.
 */
export function useConnections() {
  const [list, setList, ready] = useLocal<Connection[]>("connections", []);
  const [seeded, setSeeded, seedReady] = useLocal<boolean>("connections-seeded", false);
  useEffect(() => {
    if (ready && seedReady && !seeded) { setList(seed()); setSeeded(true); }
  }, [ready, seedReady, seeded, setList, setSeeded]);
  const [prefs, setPrefs] = useLocal<Prefs>("source-prefs", { sleep: "garmin", recovery: "garmin", workouts: "garmin" });

  const get = useCallback((id: string) => list.find((c) => c.provider === id), [list]);

  const connect = useCallback((id: string, scopes: DataType[], imported?: number) => {
    const p = providerById(id);
    const records = imported ?? 60 + Math.floor(Math.random() * 300);
    setList((l) => [
      ...l.filter((c) => c.provider !== id),
      { provider: id, status: "connected", connectedAt: now(), lastSync: now(), scopes, records, log: [{ at: now(), text: `Imported the last 30 days from ${p?.name ?? id}`, ok: true }] },
    ]);
    setPrefs((pr) => {
      const next = { ...pr };
      scopes.forEach((s) => { if (!next[s]) next[s] = id; });
      return next;
    });
  }, [setList, setPrefs]);

  const disconnect = useCallback((id: string) => {
    setList((l) => l.filter((c) => c.provider !== id));
    setPrefs((pr) => Object.fromEntries(Object.entries(pr).filter(([, v]) => v !== id)) as Prefs);
  }, [setList, setPrefs]);

  const setScopes = useCallback((id: string, scopes: DataType[]) => setList((l) => l.map((c) => (c.provider === id ? { ...c, scopes } : c))), [setList]);

  const startSync = useCallback((id: string) => setList((l) => l.map((c) => (c.provider === id ? { ...c, status: "syncing" } : c))), [setList]);
  const finishSync = useCallback((id: string) => {
    const n = 2 + Math.floor(Math.random() * 18);
    setList((l) => l.map((c) => (c.provider === id ? { ...c, status: "connected", lastSync: now(), records: c.records + n, log: [{ at: now(), text: `Synced ${n} new records`, ok: true }, ...c.log].slice(0, 12) } : c)));
    return n;
  }, [setList]);

  const reconnect = useCallback((id: string) => setList((l) => l.map((c) => (c.provider === id ? { ...c, status: "connected", lastSync: now(), log: [{ at: now(), text: "Reconnected", ok: true }, ...c.log] } : c))), [setList]);

  const setPref = useCallback((t: DataType, id: string) => setPrefs((p) => ({ ...p, [t]: id })), [setPrefs]);

  return { list, ready, get, connect, disconnect, setScopes, startSync, finishSync, reconnect, prefs, setPref };
}

/** Current time as state, set after mount so server and client markup match. */
export function useNow(everyMs = 30_000) {
  const [t, setT] = useState<number | null>(null);
  useEffect(() => {
    setT(Date.now());
    const id = setInterval(() => setT(Date.now()), everyMs);
    return () => clearInterval(id);
  }, [everyMs]);
  return t;
}

export function timeAgo(iso: string | null, nowMs: number | null) {
  if (!iso) return "never";
  if (nowMs === null) return "…";
  const m = Math.max(0, Math.round((nowMs - new Date(iso).getTime()) / 60000));
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  return `${Math.round(h / 24)} d ago`;
}
