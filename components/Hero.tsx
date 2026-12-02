import Link from "next/link";
import { EarlyAccess } from "./ui";

export default function Hero() {
  return (
    <section className="hero on-dark">
      <div className="hero-bg"><div className="hero-orb" /></div>
      <div className="wrap hero-in">
        <h1>Know your body. Then outperform it.</h1>
        <p className="lead">Biovelu is the health intelligence platform that turns your bloods, scans and wearables into one clear plan.</p>
        <div className="hero-ctas">
          <EarlyAccess size="lg" />
          <Link href="#how" className="btn btn-lg btn-ghost-light">See how it works</Link>
        </div>
      </div>
      <div className="hero-cards">
        <div className="ui-card hc-1">
          <div className="who">
            <span className="avatar">AK</span>
            <div><b>Amara Khan</b><small>Goal: Longevity · Week 2</small></div>
          </div>
          <div className="hc-row"><span>128 biomarkers read</span><span className="live">Live</span></div>
        </div>
        <div className="ui-card hc-2">
          <span className="dots3"><b /><b /><b /></span>
          <span>Building your nutrition plan…</span>
        </div>
        <div className="feed-row"><span>ApoB · 62 mg/dL</span><span>0:12</span></div>
        <div className="feed-row"><span>Sleep plan matched to HRV</span><span>0:34</span></div>
        <div className="feed-row"><span>Meal plan ready · 7 days</span><span>1:05</span></div>
      </div>
    </section>
  );
}
