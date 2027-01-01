import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllSlugs, getUpdate } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { ArticlePage } from "@/components/content/ArticlePage";

export async function generateStaticParams() {
  const slugs = await getAllSlugs("updates");
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const update = await getUpdate(slug);
  if (!update) return { title: "Update not found" };
  return {
    title: update.title,
    description: update.description ?? "A research update from Novelgrasp.",
  };
}

export default async function UpdatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const update = await getUpdate(slug);
  if (!update) notFound();

  return (
    <ArticlePage
      back={{ href: "/research#updates", label: "All research updates" }}
      title={update.title}
      lead={update.description}
      meta={<time dateTime={update.date}>{formatDate(update.date)}</time>}
      html={update.html}
    />
  );
}
