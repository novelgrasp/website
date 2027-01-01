import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Markdown } from "./Markdown";

/** Shared layout for a single update or publication. */
export function ArticlePage({
  back,
  title,
  meta,
  lead,
  links,
  html,
}: {
  back: { href: string; label: string };
  title: string;
  meta: ReactNode;
  lead?: string;
  links?: ReactNode;
  html: string;
}) {
  return (
    <Container className="grid gap-x-8 pt-10 pb-16 md:grid-cols-12 md:pt-16 md:pb-24">
      <p className="text-ui mb-6 md:col-span-4 md:mb-0">
        <Link href={back.href} className="link inline-block py-1">
          {back.label}
        </Link>
      </p>
      <article className="min-w-0 md:col-span-8">
        <header className="border-ink border-b pb-8">
          <h1 className="text-title font-semibold">{title}</h1>
          {lead && (
            <p className="text-lead text-slate mt-5 max-w-[40rem] font-serif">{lead}</p>
          )}
          <div className="text-ui text-slate mt-5 space-y-2">
            {meta}
            {links}
          </div>
        </header>
        <Markdown html={html} className="mt-8" />
      </article>
    </Container>
  );
}
