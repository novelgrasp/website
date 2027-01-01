import Image from "next/image";

/** The official logo, trimmed of transparent padding so it aligns to the grid. */
export function Logo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/novelgrasp-logo-trimmed.png"
      alt="Novelgrasp"
      width={898}
      height={120}
      priority={priority}
      sizes="12rem"
      className={className}
    />
  );
}
