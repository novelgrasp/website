import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Novelgrasp about research collaborations and other inquiries.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        description="We welcome conversations with researchers, engineers, and anyone working on the same questions about machine learning and robotics."
      />

      <Section title="Email">
        <p className="text-heading font-semibold">
          <a href={`mailto:${site.email}`} className="link break-words">
            {site.email}
          </a>
        </p>
        <p className="prose mt-4">
          For research collaborations, questions about our work, or thoughtful
          disagreement with our approach, email is the best way to reach us.
        </p>
      </Section>

      <Section title="Code and models">
        <p className="prose">
          Our open-source work and released artifacts will appear on{" "}
          <ExternalLink href={site.links.github}>GitHub</ExternalLink> and{" "}
          <ExternalLink href={site.links.huggingface}>Hugging Face</ExternalLink>.
        </p>
      </Section>
    </>
  );
}
