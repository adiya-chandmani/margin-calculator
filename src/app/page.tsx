import Link from "next/link";
import { MarginCalculator } from "@/components/MarginCalculator";
import { SiteShell } from "@/components/SiteShell";

const faqItems = [
  {
    question: "What is margin?",
    answer:
      "Margin is the percentage of revenue you keep as profit after subtracting cost. The formula is profit divided by revenue.",
  },
  {
    question: "What is markup?",
    answer:
      "Markup shows how much profit you add on top of cost. The formula is profit divided by cost.",
  },
  {
    question: "Why are margin and markup different?",
    answer:
      "They use different denominators. Margin uses selling price or revenue, while markup uses cost.",
  },
];

export default function Home() {
  return (
    <SiteShell>
      <section className="hero card">
        <div className="hero-copy">
          <p className="eyebrow">SEO-ready microtool</p>
          <h1>Margin Calculator</h1>
          <p className="lead">
            Use this free margin calculator to find profit margin, markup, revenue, and cost for products,
            ecommerce pricing, and service offers.
          </p>
          <div className="hero-actions">
            <a href="#calculator" className="button primary">Try the calculator</a>
            <Link href="/about" className="button secondary">How it works</Link>
          </div>
        </div>
        <div className="hero-note">
          <strong>Popular use cases</strong>
          <ul>
            <li>Retail and ecommerce pricing</li>
            <li>Freelance service pricing</li>
            <li>Wholesale profit planning</li>
          </ul>
        </div>
      </section>

      <div id="calculator">
        <MarginCalculator />
      </div>

      <section className="content-grid">
        <article className="card">
          <h2>Margin formula</h2>
          <p><strong>Margin % = (Revenue - Cost) / Revenue × 100</strong></p>
          <p>
            If a product costs $50 and sells for $80, profit is $30 and the margin is 37.5%.
          </p>
        </article>
        <article className="card">
          <h2>Markup formula</h2>
          <p><strong>Markup % = (Revenue - Cost) / Cost × 100</strong></p>
          <p>
            Using the same example, the markup is 60% because the $30 profit is compared against the $50 cost.
          </p>
        </article>
        <article className="card">
          <h2>When to use this tool</h2>
          <p>
            This calculator is useful when comparing pricing strategies, testing profit targets, or checking if a new offer has enough room for discounts.
          </p>
        </article>
      </section>

      <section className="card faq-card">
        <h2>Margin calculator FAQ</h2>
        <div className="faq-list">
          {faqItems.map((item) => (
            <details key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
