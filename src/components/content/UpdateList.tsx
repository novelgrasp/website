import Link from "next/link";
import type { Update } from "@/lib/content";
import { formatDate } from "@/lib/utils";

export function UpdateList({ updates }: { updates: Update[] }) {
  if (updates.length === 0) {
    return (
      <p className="prose">
        Research updates will appear here as the laboratory publishes notes on its
        ongoing work.
      </p>
    );
  }

  return (
    <ul className="divide-rule divide-y">
      {updates.map((update) => (
        <li key={update.slug} className="py-5 first:pt-0 last:pb-0">
          <time dateTime={update.date} className="text-ui text-slate">
            {formatDate(update.date)}
          </time>
          <h3 className="mt-1 text-lg font-semibold">
            <Link href={`/research/${update.slug}`} className="link">
              {update.title}
            </Link>
          </h3>
          {update.description && (
            <p className="prose text-slate mt-1">{update.description}</p>
          )}
        </li>
      ))}
    </ul>
  );
}
