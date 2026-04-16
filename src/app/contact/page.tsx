import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the Margin Calculator site owner.",
};

export default function ContactPage() {
  return (
    <SiteShell>
      <section className="card prose-card">
        <h1>Contact</h1>
        <p>
          For questions, partnership inquiries, or feedback about the calculator, email <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
        </p>
        <p>
          If you spot an error in a formula or want a new pricing feature, feel free to reach out.
        </p>
      </section>
    </SiteShell>
  );
}
