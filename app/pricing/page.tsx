import Header from "@/components/Header";
import { Footer } from "@/components/Footer";
import { EarlyAccess } from "@/components/ui";

export const metadata = { title: "Pricing | Biovelu" };

const plans = [
  { n: "Starter", tag: "Understand your first results.", a: "$0", per: "free", f: ["1 blood panel upload", "Biomarker view with optimal ranges", "Apple Health or Garmin sync", "Weekly priorities"], cta: "Join early access" },
  { n: "Pro", pop: true, tag: "The full platform for your goal.", a: "$24", per: "/month", f: ["Unlimited uploads: bloods, DEXA, BMI, genetics", "Amino acid and micronutrient analysis", "Personalised meal and workout plans", "Sleep and recovery protocols", "Retest tracking and trends", "Coach chat grounded in your data"], cta: "Join early access" },
  { n: "Performance", tag: "For athletes and clinics.", a: "$59", per: "/month", f: ["Everything in Pro", "Multiple profiles", "Coach and clinician sharing", "Priority data extraction", "Biovelu AI forecasting (when released)"], cta: "Join early access" },
];

export default function Pricing() {
  return (
    <>
      <Header />
      <section className="page-hero"><div className="wrap"><h1>Simple pricing for a smarter body.</h1><p>Indicative early-access pricing. Final plans may change before launch.</p></div></section>
      <section className="wrap" style={{ paddingBottom: 120 }}>
        <div className="price-grid">
          {plans.map((p) => (
            <div key={p.n} className={`price ${p.pop ? "pop" : ""}`}>
              {p.pop && <span className="popbadge">Most popular</span>}
              <h3>{p.n}</h3>
              <p className="tagline">{p.tag}</p>
              <div className="amt">{p.a}<small> {p.per}</small></div>
              <ul>{p.f.map((x) => <li key={x}>{x}</li>)}</ul>
              <EarlyAccess variant={p.pop ? "lime" : "dark"} size="lg">{p.cta}</EarlyAccess>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}
