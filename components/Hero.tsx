import Link from "next/link";
import { EarlyAccess } from "./ui";
import HeroDemo from "./HeroDemo";

export default function Hero() {
  return (
    <section className="hero on-dark">
      <div className="hero-bg"><div className="hero-orb" /></div>
      <div className="wrap hero-in">
        <h1>Know your body. Then outperform it.</h1>
        <p className="lead">Biovelu brings your bloods, scans and wearables into one place, explains what each result measures, and builds nutrition, training and sleep plans around your goals.</p>
        <div className="hero-ctas">
          <EarlyAccess size="lg" />
          <Link href="#how" className="btn btn-lg btn-ghost-light">See how it works</Link>
        </div>
      </div>
      <HeroDemo />
    </section>
  );
}
