import type { ReactNode } from "react";
import { Container } from "./Container";

/**
 * The page's basic unit: a rule, a heading in the margin column, and content in
 * the reading column. `aside` sits under the heading.
 */
export function Section({
  id,
  title,
  aside,
  children,
}: {
  id?: string;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <Container>
      <section
        id={id}
        className="border-ink grid gap-x-8 gap-y-5 border-t pt-5 pb-14 md:grid-cols-12 md:pb-20"
      >
        <div className="md:col-span-4 md:pr-6">
          <h2 className="text-heading font-semibold">{title}</h2>
          {aside && <div className="mt-3">{aside}</div>}
        </div>
        <div className="min-w-0 md:col-span-8">{children}</div>
      </section>
    </Container>
  );
}
