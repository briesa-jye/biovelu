"use client";
import { useEffect, useRef, useState } from "react";
import { coachFallback, coachReplies, coachSeed } from "@/lib/data";

const suggestions = ["Why is my ferritin low?", "How is my sleep?", "Explain my ApoB", "What should I eat today?"];

export default function Coach() {
  const [log, setLog] = useState<{ who: string; text: string }[]>(coachSeed);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth", block: "end" }); }, [log, typing]);

  function send(q: string) {
    const msg = q.trim();
    if (!msg || typing) return;
    setLog((l) => [...l, { who: "me", text: msg }]);
    setText("");
    setTyping(true);
    const reply = coachReplies.find(([re]) => re.test(msg))?.[1] ?? coachFallback;
    setTimeout(() => { setLog((l) => [...l, { who: "coach", text: reply }]); setTyping(false); }, 1200);
  }

  return (
    <>
      <div className="p-head"><div><h1>Coach</h1><p>Ask about your results, plan or progress. Answers come from your own data.</p></div></div>
      <div className="card chat">
        <div className="chat-log">
          {log.map((m, i) => <div key={i} className={`bubble ${m.who}`}>{m.text}</div>)}
          {typing && <div className="bubble coach"><span className="typing"><b /><b /><b /></span></div>}
          <div ref={end} />
        </div>
        {log.length < 3 && <div className="chat-sugg">{suggestions.map((s) => <button key={s} onClick={() => send(s)}>{s}</button>)}</div>}
        <form className="chat-in" onSubmit={(e) => { e.preventDefault(); send(text); }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask about your bloods, sleep, training or meals…" aria-label="Message" />
          <button className="btn btn-dark" type="submit">Send</button>
        </form>
      </div>
      <p className="disc">The coach is an educational tool using demo responses in this preview. It does not provide medical advice. Always consult a qualified clinician about your health.</p>
    </>
  );
}
