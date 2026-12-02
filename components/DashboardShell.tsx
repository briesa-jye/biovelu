"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "@/components/ui";
import { signOut, useUser } from "@/lib/auth";
import { useLocal } from "@/lib/store";
import { ToastProvider } from "@/components/toast";
import CommandPalette from "@/components/CommandPalette";
import { kgToLb, useProfile } from "@/lib/profile";

const nav: [string, string, string][] = [
  ["Overview", "/dashboard", "M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"],
  ["Biomarkers", "/dashboard/biomarkers", "M3 12h4l2-6 4 12 2-6h6"],
  ["Uploads", "/dashboard/uploads", "M12 16V4m0 0l-4 4m4-4l4 4M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"],
  ["Connections", "/dashboard/integrations", "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"],
  ["Nutrition", "/dashboard/nutrition", "M6 3v7a3 3 0 0 0 6 0V3M9 3v18M17 3c-2 2-3 5-3 8h3v10"],
  ["Training", "/dashboard/training", "M4 12h3M17 12h3M7 8v8M17 8v8M7 12h10"],
  ["Sleep", "/dashboard/sleep", "M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"],
  ["Coach", "/dashboard/coach", "M4 5h16v11H9l-5 4z"],
  ["Settings", "/dashboard/settings", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3 1a7 7 0 0 0-2-1.2L14 3h-4l-.4 2.7a7 7 0 0 0-2 1.2l-2.3-1-2 3.4 2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.3-1a7 7 0 0 0 2 1.2L10 21h4l.4-2.7a7 7 0 0 0 2-1.2l2.3 1 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z"],
];
const tabs = ["/dashboard", "/dashboard/biomarkers", "/dashboard/nutrition", "/dashboard/training"];

const notes = [
  { id: "n1", t: "Your blood panel has been processed", d: "128 markers added to your timeline.", ago: "2h" },
  { id: "n2", t: "Reminder", d: "Your next blood panel is due in 6 weeks.", ago: "1d" },
  { id: "n3", t: "Weekly plan updated", d: "Your training week was refreshed.", ago: "2d" },
];

const Icon = ({ d }: { d: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
);

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const { user, ready } = useUser();
  const router = useRouter();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [cmd, setCmd] = useState(false);
  const [bell, setBell] = useState(false);
  const [read, setRead] = useLocal<string[]>("notes-read", []);
  const [prof, , profReady] = useProfile();

  useEffect(() => {
    if (ready && !user) router.replace("/signin");
  }, [ready, user, router]);
  useEffect(() => { setOpen(false); setBell(false); }, [path]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setCmd((v) => !v); }
      if (e.key === "Escape") { setBell(false); setOpen(false); }
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const gate = !ready || !user;
  const initials = (user?.name ?? "").split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const isOn = (href: string) => (href === "/dashboard" ? path === href : path.startsWith(href));
  const current = nav.find(([, h]) => isOn(h));
  const unread = notes.filter((n) => !read.includes(n.id)).length;

  return (
    <ToastProvider>
      <div className="p-shell">
        {gate && <div className="p-loading p-overlay"><Logo /></div>}
        <a href="#main" className="skip">Skip to content</a>
        <aside className={`p-side ${open ? "open" : ""}`} aria-label="Sidebar">
          <Link href="/dashboard" className="p-brand" aria-label="Biovelu overview"><Logo /></Link>
          <nav aria-label="Platform">
            {nav.map(([label, href, d]) => (
              <Link key={href} href={href} className={isOn(href) ? "on" : ""} aria-current={isOn(href) ? "page" : undefined}>
                <Icon d={d} />{label}
              </Link>
            ))}
          </nav>
          <div className="p-side-foot">
            <div className="p-goal"><span className="eyebrow">Your goal</span><b>{user?.goal ?? "Longevity"}</b>{(() => {
              if (!profReady || !prof.targetKg || !prof.weightKg) return <small>Set a target in Settings</small>;
              const start = prof.startKg ?? prof.weightKg; const total = start - prof.targetKg;
              const pct = total === 0 ? 100 : Math.max(4, Math.min(100, ((start - prof.weightKg) / total) * 100));
              const f = (kg: number) => `${prof.units === "imperial" ? Math.round(kgToLb(kg)) : Math.round(kg * 10) / 10}${prof.units === "imperial" ? " lb" : " kg"}`;
              return <><div className="p-bar"><i style={{ width: `${pct}%` }} /></div><small>{f(prof.weightKg)} → {f(prof.targetKg)}</small></>;
            })()}</div>
          </div>
        </aside>
        {open && <div className="p-scrim" onClick={() => setOpen(false)} />}
        <div className="p-main">
          <header className="p-top">
            <button className="p-burger" aria-label="Open menu" onClick={() => setOpen(true)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 17h16" /></svg>
            </button>
            <span className="p-crumb">{current?.[0] ?? "Overview"}</span>
            <button className="p-search" onClick={() => setCmd(true)} aria-label="Search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
              <span>Search</span><kbd>⌘K</kbd>
            </button>
            <div className="p-top-r">
              <div className="p-bell-wrap">
                <button className="p-icon-btn" aria-label={`Notifications${unread ? `, ${unread} unread` : ""}`} aria-expanded={bell} onClick={() => setBell((v) => !v)}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9a6 6 0 1 1 12 0c0 6 2 7 2 7H4s2-1 2-7zM10 20a2 2 0 0 0 4 0" /></svg>
                  {unread > 0 && <i className="p-dot" />}
                </button>
                {bell && (
                  <div className="p-pop">
                    <div className="p-pop-head"><b>Notifications</b><button onClick={() => setRead(notes.map((n) => n.id))}>Mark all read</button></div>
                    {notes.map((n) => (
                      <div key={n.id} className={`p-note ${read.includes(n.id) ? "" : "new"}`}><b>{n.t}</b><span>{n.d}</span><small>{n.ago} ago</small></div>
                    ))}
                  </div>
                )}
              </div>
              <Link href="/dashboard/uploads" className="btn btn-sm btn-dark p-upload">Upload results</Link>
              <div className="p-user">
                <button className="avatar" aria-label="Account menu" aria-haspopup="menu">{initials || "M"}</button>
                <div className="p-user-pop" role="menu">
                  <b>{user?.name}</b><small>{user?.email}</small>
                  <Link href="/dashboard/settings" role="menuitem">Settings</Link>
                  <Link href="/dashboard/settings#privacy" role="menuitem">Privacy &amp; my data</Link>
                  <button role="menuitem" onClick={() => { signOut(); router.push("/"); }}>Sign out</button>
                </div>
              </div>
            </div>
          </header>
          <main id="main" className="p-content" key={path}>{children}</main>
        </div>
        <nav className="p-tabbar" aria-label="Quick navigation">
          {nav.filter(([, h]) => tabs.includes(h)).map(([label, href, d]) => (
            <Link key={href} href={href} className={isOn(href) ? "on" : ""} aria-current={isOn(href) ? "page" : undefined}><Icon d={d} /><span>{label}</span></Link>
          ))}
          <button onClick={() => setOpen(true)} aria-label="More"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8" /><circle cx="12" cy="12" r="1.8" /><circle cx="19" cy="12" r="1.8" /></svg><span>More</span></button>
        </nav>
        <CommandPalette open={cmd} onClose={() => setCmd(false)} />
      </div>
    </ToastProvider>
  );
}
