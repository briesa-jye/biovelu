import Link from "next/link";
import { EarlyAccess } from "./ui";
import HeroDemo from "./HeroDemo";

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
      <HeroDemo />
    </section>
  );
}
