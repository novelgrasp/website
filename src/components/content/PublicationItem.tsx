import Link from "next/link";
import type { Publication } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { ExternalLink } from "@/components/ui/ExternalLink";

/** Date, venue and status on one line, set as plain text. */
export function PublicationMeta({ publication }: { publication: Publication }) {
  return (
    <p className="text-ui text-slate">
      <time dateTime={publication.date}>{formatDate(publication.date)}</time>
      {publication.venue && `, ${publication.venue}`}
      {publication.status && ` (${publication.status})`}
    </p>
  );
}

export function PublicationLinks({ publication }: { publication: Publication }) {
  if (publication.links.length === 0) return null;
  return (
    <ul className="text-ui flex flex-wrap gap-x-5 gap-y-1">
      {publication.links.map((link) => (
        <li key={link.href}>
          <ExternalLink href={link.href}>{link.label}</ExternalLink>
        </li>
      ))}
    </ul>
  );
}

export function PublicationItem({ publication }: { publication: Publication }) {
  return (
    <article className="space-y-2 py-6 first:pt-0">
      <PublicationMeta publication={publication} />
      <h3 className="text-lg font-semibold">
        <Link href={`/publications/${publication.slug}`} className="link">
          {publication.title}
        </Link>
      </h3>
      <p className="text-ui">{publication.authors.join(", ")}</p>
      {publication.abstract && <p className="prose">{publication.abstract}</p>}
      <PublicationLinks publication={publication} />
    </article>
  );
}
