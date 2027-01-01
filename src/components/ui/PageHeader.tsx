import { Container } from "./Container";

export function PageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Container className="pt-10 pb-12 md:pt-16 md:pb-16">
      <h1 className="text-title max-w-[20ch] font-semibold">{title}</h1>
      <p className="text-lead text-slate mt-5 max-w-[38rem] font-serif">
        {description}
      </p>
    </Container>
  );
}
