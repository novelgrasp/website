import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllSlugs, getPublication } from "@/lib/content";
import { ArticlePage } from "@/components/content/ArticlePage";
import {
  PublicationLinks,
  PublicationMeta,
} from "@/components/content/PublicationItem";

export async function generateStaticParams() {
  const slugs = await getAllSlugs("publications");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const publication = await getPublication(slug);
  if (!publication) return { title: "Publication not found" };
  return {
    title: publication.title,
    description: publication.abstract ?? "A publication from Novelgrasp.",
  };
}

export default async function PublicationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const publication = await getPublication(slug);
  if (!publication) notFound();

  return (
    <ArticlePage
      back={{ href: "/publications", label: "All publications" }}
      title={publication.title}
      lead={publication.abstract}
      meta={
        <>
          <p className="text-ink">{publication.authors.join(", ")}</p>
          <PublicationMeta publication={publication} />
        </>
      }
      links={<PublicationLinks publication={publication} />}
      html={publication.html}
    />
  );
}
