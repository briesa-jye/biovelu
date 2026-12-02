"use client";
import { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import { goalOptions } from "@/components/Footer";
import { nameFromEmail, saveUser } from "@/lib/auth";

function Form() {
  const router = useRouter();
  const params = useSearchParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [goal, setGoal] = useState(params.get("goal") && goalOptions.includes(params.get("goal")!) ? params.get("goal")! : "Longevity");
  function submit(e: React.FormEvent) {
    e.preventDefault();
    saveUser({ name: name.trim() || nameFromEmail(email), email: email || "member@biovelu.com", goal });
    router.push("/dashboard");
  }
  return (
    <form onSubmit={submit} className="auth-form">
      <label htmlFor="n">Full name</label>
      <input id="n" type="text" autoComplete="name" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
      <label htmlFor="e">Email</label>
      <input id="e" type="text" autoComplete="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
      <label htmlFor="p">Password</label>
      <input id="p" type="password" autoComplete="new-password" placeholder="Create a password" value={pw} onChange={(e) => setPw(e.target.value)} />
      <label>Main goal</label>
      <div className="chips" style={{ marginTop: 0 }}>
        {goalOptions.map((g) => (
          <button key={g} type="button" className={`chip-btn ${goal === g ? "on" : ""}`} onClick={() => setGoal(g)}>{g}</button>
        ))}
      </div>
      <button className="btn btn-dark btn-lg" type="submit">Create account</button>
    </form>
  );
}

export default function SignUp() {
  return (
    <AuthShell title="Create your account." sub="Start with your goal. Add your first results in minutes." alt={<>Already have an account? <Link href="/signin">Sign in</Link></>}>
      <Suspense fallback={null}><Form /></Suspense>
    </AuthShell>
  );
}
