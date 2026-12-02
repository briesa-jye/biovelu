"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { goalOptions } from "@/components/Footer";
import { saveUser, signOut, useUser } from "@/lib/auth";

export default function Settings() {
  const { user } = useUser();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState("Longevity");
  const [saved, setSaved] = useState(false);
  useEffect(() => { if (user) { setName(user.name); setEmail(user.email); setGoal(user.goal); } }, [user]);
  return (
    <>
      <div className="p-head"><div><h1>Settings</h1><p>Your profile and goal. Changing your goal re-prioritises your plans.</p></div></div>
      <div className="p-grid g2" style={{ alignItems: "start" }}>
        <form className="card set-form" onSubmit={(e) => { e.preventDefault(); saveUser({ name, email, goal }); setSaved(true); setTimeout(() => setSaved(false), 2500); }}>
          <label htmlFor="n" style={{ marginTop: 0 }}>Full name</label>
          <input id="n" value={name} onChange={(e) => setName(e.target.value)} />
          <label htmlFor="e">Email</label>
          <input id="e" value={email} onChange={(e) => setEmail(e.target.value)} />
          <label>Main goal</label>
          <div className="chips" style={{ marginTop: 0 }}>
            {goalOptions.map((g) => <button type="button" key={g} className={`chip-btn ${goal === g ? "on" : ""}`} onClick={() => setGoal(g)}>{g}</button>)}
          </div>
          <div style={{ marginTop: 20 }}><button className="btn btn-dark" type="submit">Save changes</button>{saved && <span className="saved">Saved</span>}</div>
        </form>
        <div className="card">
          <div className="card-head"><h3>Account</h3></div>
          <div className="row-item"><div>Plan<small>Early member · free during preview</small></div><span className="tag ok">Active</span></div>
          <div className="row-item"><div>Data<small>Stored in this browser only in the demo</small></div></div>
          <div style={{ marginTop: 18 }}><button className="btn btn-ghost-dark" onClick={() => { signOut(); router.push("/"); }}>Sign out</button></div>
        </div>
      </div>
    </>
  );
}
