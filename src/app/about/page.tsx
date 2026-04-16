import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "About",
  description: "Learn what the margin calculator does and how to use it for pricing decisions.",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="card prose-card">
        <h1>About Margin Calculator</h1>
        <p>
          Margin Calculator is a lightweight web tool built to help business owners, freelancers, and online sellers calculate profit margin and markup quickly.
        </p>
        <p>
          The calculator is static-first, fast to load, and designed to work well on mobile devices. It keeps the experience simple: enter your numbers and get immediate answers.
        </p>
      </section>
    </SiteShell>
  );
}
