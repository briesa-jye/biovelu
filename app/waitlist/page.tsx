"use client";
import { useState } from "react";
import Header from "@/components/Header";
import { Footer, goalOptions } from "@/components/Footer";

export default function Waitlist() {
  const [sel, setSel] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  return (
    <>
      <Header />
      <section className="page-hero"><div className="wrap"><h1>Join early access.</h1><p>Tell us what you want to improve. We will tell you the moment Biovelu opens for you.</p></div></section>
      <section className="wrap" style={{ paddingBottom: 120 }}>
        <form className="form-page" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
          {done ? (
            <div><h3 style={{ fontSize: "1.8rem" }}>You&rsquo;re on the list.</h3><p style={{ marginTop: 10, color: "var(--primary-dark)" }}>We will email you as soon as your spot opens.</p></div>
          ) : (
            <>
              <label htmlFor="n" style={{ marginTop: 0 }}>Name</label>
              <input id="n" type="text" required placeholder="Your name" />
              <label htmlFor="e">Email</label>
              <input id="e" type="email" required placeholder="you@email.com" />
              <label>What do you want to work on?</label>
              <div className="chips" style={{ marginTop: 0 }}>
                {goalOptions.map((g) => (
                  <button key={g} type="button" className={`chip-btn ${sel.includes(g) ? "on" : ""}`} onClick={() => setSel((s) => (s.includes(g) ? s.filter((x) => x !== g) : [...s, g]))}>{g}</button>
                ))}
              </div>
              <button className="btn btn-dark btn-lg" style={{ marginTop: 28 }} type="submit">Join early access</button>
            </>
          )}
        </form>
      </section>
      <Footer />
    </>
  );
}
