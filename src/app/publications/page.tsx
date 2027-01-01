import type { Metadata } from "next";
import Link from "next/link";
import { getPublications } from "@/lib/content";
import { PublicationItem } from "@/components/content/PublicationItem";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Original publications from Novelgrasp will be listed here as research matures.",
};

export default async function PublicationsPage() {
  const publications = await getPublications();

  return (
    <>
      <PageHeader
        title="Publications"
        description="Novelgrasp will publish preprints and peer-reviewed results as its work matures. Nothing is listed here until it is real."
      />

      {publications.length > 0 ? (
        <Section title="Papers and preprints">
          <div className="divide-rule divide-y">
            {publications.map((publication) => (
              <PublicationItem key={publication.slug} publication={publication} />
            ))}
          </div>
        </Section>
      ) : (
        <Section title="No publications yet">
          <div className="prose">
            <p>
              This laboratory is at its beginning. As research produces results that can
              be shared, preprints and papers will appear here with full abstracts and
              author lists.
            </p>
            <p>
              Until then, the <Link href="/research">research page</Link> describes the
              questions we are working on, and{" "}
              <Link href="/research#updates">research updates</Link> carries notes from
              the laboratory.
            </p>
          </div>
        </Section>
      )}
    </>
  );
}
