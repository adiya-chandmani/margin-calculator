import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read the privacy policy for Margin Calculator.",
};

export default function PrivacyPage() {
  return (
    <SiteShell>
      <section className="card prose-card">
        <h1>Privacy Policy</h1>
        <p>Margin Calculator does not require an account and does not store calculator inputs on a server.</p>
        <p>
          Basic hosting analytics may be collected in aggregate to understand traffic and performance. Do not enter confidential business data if you are unsure about your environment.
        </p>
      </section>
    </SiteShell>
  );
}
