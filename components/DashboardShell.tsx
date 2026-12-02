"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Logo } from "@/components/ui";
import { signOut, useUser } from "@/lib/auth";


const nav: [string, string, string][] = [
  ["Overview", "/dashboard", "M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"],
  ["Biomarkers", "/dashboard/biomarkers", "M3 12h4l2-6 4 12 2-6h6"],
  ["Uploads", "/dashboard/uploads", "M12 16V4m0 0l-4 4m4-4l4 4M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"],
  ["Nutrition", "/dashboard/nutrition", "M6 3v7a3 3 0 0 0 6 0V3M9 3v18M17 3c-2 2-3 5-3 8h3v10"],
  ["Training", "/dashboard/training", "M4 12h3M17 12h3M7 8v8M17 8v8M7 12h10"],
  ["Sleep", "/dashboard/sleep", "M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z"],
  ["Coach", "/dashboard/coach", "M4 5h16v11H9l-5 4z"],
  ["Settings", "/dashboard/settings", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3 1a7 7 0 0 0-2-1.2L14 3h-4l-.4 2.7a7 7 0 0 0-2 1.2l-2.3-1-2 3.4 2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.3-1a7 7 0 0 0 2 1.2L10 21h4l.4-2.7a7 7 0 0 0 2-1.2l2.3 1 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z"],
];

export default function DashboardShell({ children }: { children: React.ReactNode }) {
  const { user, ready } = useUser();
  const router = useRouter();
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (ready && !user) router.replace("/signin");
  }, [ready, user, router]);
  useEffect(() => setOpen(false), [path]);

  const gate = !ready || !user;
  const initials = (user?.name ?? "").split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const current = nav.find(([, h]) => (h === "/dashboard" ? path === h : path.startsWith(h)));

  return (
    <div className="p-shell">
      {gate && <div className="p-loading p-overlay"><Logo /></div>}
      <aside className={`p-side ${open ? "open" : ""}`}>
        <Link href="/dashboard" className="p-brand"><Logo /></Link>
        <nav>
          {nav.map(([label, href, d]) => {
            const active = href === "/dashboard" ? path === href : path.startsWith(href);
            return (
              <Link key={href} href={href} className={active ? "on" : ""}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="p-side-foot">
          <div className="p-goal"><span className="eyebrow">Your goal</span><b>{user?.goal ?? "Longevity"}</b><div className="p-bar"><i style={{ width: "64%" }} /></div><small>64% of the way there</small></div>
        </div>
      </aside>
      {open && <div className="p-scrim" onClick={() => setOpen(false)} />}
      <div className="p-main">
        <header className="p-top">
          <button className="p-burger" aria-label="Menu" onClick={() => setOpen(true)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 7h16M4 17h16" /></svg>
          </button>
          <span className="p-crumb">{current?.[0] ?? "Overview"}</span>
          <div className="p-top-r">
            <Link href="/dashboard/uploads" className="btn btn-sm btn-dark">Upload results</Link>
            <div className="p-user">
              <span className="avatar">{initials}</span>
              <div className="p-user-pop">
                <b>{user?.name}</b><small>{user?.email}</small>
                <Link href="/dashboard/settings">Settings</Link>
                <button onClick={() => { signOut(); router.push("/"); }}>Sign out</button>
              </div>
            </div>
          </div>
        </header>
        <div className="p-content" key={path}>{children}</div>
      </div>
    </div>
  );
}
