"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/AuthShell";
import { nameFromEmail, readUser, saveUser } from "@/lib/auth";

export default function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  useEffect(() => { if (readUser()) router.replace("/dashboard"); }, [router]);
  function submit(e: React.FormEvent) {
    e.preventDefault();
    const prev = readUser();
    saveUser({ name: prev?.name ?? nameFromEmail(email), email: email || "member@biovelu.com", goal: prev?.goal ?? "Longevity" });
    router.push("/dashboard");
  }
  return (
    <AuthShell title="Welcome back." sub="Sign in to see your latest results and today's plan." alt={<>New to Biovelu? <Link href="/signup">Sign up</Link></>}>
      <form onSubmit={submit} className="auth-form">
        <label htmlFor="e">Email</label>
        <input id="e" type="text" autoComplete="email" placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
        <label htmlFor="p">Password</label>
        <input id="p" type="password" autoComplete="current-password" placeholder="Your password" value={pw} onChange={(e) => setPw(e.target.value)} />
        <button className="btn btn-dark btn-lg" type="submit">Sign in</button>
      </form>
    </AuthShell>
  );
}
