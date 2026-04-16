import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Read the terms of use for Margin Calculator.",
};

export default function TermsPage() {
  return (
    <SiteShell>
      <section className="card prose-card">
        <h1>Terms of Use</h1>
        <p>
          This site is provided for informational purposes only. You are responsible for reviewing calculator results before using them in pricing, accounting, or business decisions.
        </p>
        <p>
          The tool is offered without warranties, and availability may change over time.
        </p>
      </section>
    </SiteShell>
  );
}
