import { cn } from "@/lib/utils";

export function Markdown({ html, className }: { html: string; className?: string }) {
  return (
    <div
      className={cn("prose", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
