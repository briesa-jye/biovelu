"use client";
import { useEffect, useRef, useState } from "react";
import { coachFallback, coachReplies, coachSeed } from "@/lib/data";
import { useLocal } from "@/lib/store";

const suggestions = ["What does ferritin measure?", "How is my sleep?", "Explain ApoB", "What should I eat today?", "Questions for my doctor"];

export default function Coach() {
  const [log, setLog] = useLocal<{ who: string; text: string }[]>("coach-chat", coachSeed);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [log, typing]);
  useEffect(() => { input.current?.focus(); }, []);

  function send(q: string) {
    const msg = q.trim();
    if (!msg || typing) return;
    setLog((l) => [...l, { who: "me", text: msg }]);
    setText("");
    setTyping(true);
    const reply = coachReplies.find(([re]) => re.test(msg))?.[1] ?? coachFallback;
    setTimeout(() => { setLog((l) => [...l, { who: "coach", text: reply }]); setTyping(false); input.current?.focus(); }, 1100);
  }

  return (
    <>
      <div className="p-head"><div><h1>Coach</h1><p>Your AI wellness coach explains what markers measure and helps with nutrition, training and sleep habits. It doesn&rsquo;t interpret results medically.</p></div></div>
      <div className="card chat">
        <div className="chat-tools">
          <span>AI wellness coach · demo replies · not medical advice</span>
          <button onClick={() => setLog(coachSeed)}>Clear chat</button>
        </div>
        <div className="chat-log" role="log" aria-live="polite">
          {log.map((m, i) => <div key={i} className={`bubble ${m.who}`}>{m.text}</div>)}
          {typing && <div className="bubble coach" aria-label="Coach is typing"><span className="typing"><b /><b /><b /></span></div>}
          <div ref={end} />
        </div>
        <div className="chat-sugg">{suggestions.map((s) => <button key={s} onClick={() => send(s)} disabled={typing}>{s}</button>)}</div>
        <form className="chat-in" onSubmit={(e) => { e.preventDefault(); send(text); }}>
          <input ref={input} value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask about your meals, training, sleep or results…" aria-label="Message" />
          <button className="btn btn-dark" type="submit" disabled={!text.trim() || typing}>Send</button>
        </form>
      </div>
      <p className="disc">The coach is a general wellness tool using demo responses in this preview. It does not provide medical advice. Always consult a qualified clinician about your health.</p>
    </>
  );
}
