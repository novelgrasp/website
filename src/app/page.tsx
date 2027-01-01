import Link from "next/link";
import { getUpdates } from "@/lib/content";
import { flagshipProject, researchDirections } from "@/lib/research";
import { site } from "@/lib/site";
import { UpdateList } from "@/components/content/UpdateList";
import { GraspFigure } from "@/components/figures/GraspFigure";
import { Container } from "@/components/ui/Container";
import { ProjectStatus } from "@/components/content/ProjectStatus";
import { Section } from "@/components/ui/Section";

export default async function HomePage() {
  const updates = await getUpdates();

  return (
    <>
      <Container className="grid gap-x-8 gap-y-8 pt-8 pb-14 md:pt-12 md:pb-20 lg:grid-cols-12">
        <h1 className="text-title max-w-[22ch] font-semibold lg:col-span-12">
          {site.tagline}
        </h1>
        <div className="prose lg:col-span-4 lg:pr-4">
          <p>
            Novelgrasp is an independent AI robotics research laboratory. We study how
            machines acquire, generalize, and improve physical skills through their own
            experience.
          </p>
          <p>
            Most robots are programmed to act. We want them to learn to act, turning
            successful attempts, mistakes, and imperfect demonstrations into durable
            capability with as little human supervision as possible.
          </p>
          <p className="text-ui font-sans">
            <Link href="/research">Read about our research</Link>
          </p>
        </div>
        <div className="min-w-0 lg:col-span-8">
          <GraspFigure />
        </div>
      </Container>

      <Container>
        <section className="border-ink border-t pt-5 pb-14 md:pb-20">
          <h2 className="text-heading font-semibold">Research directions</h2>
          <ul className="divide-rule border-rule mt-5 divide-y border-t">
            {researchDirections.map((direction) => (
              <li
                key={direction.slug}
                className="grid gap-x-8 gap-y-1 py-4 md:grid-cols-12 md:items-baseline"
              >
                <h3 className="text-[1.0625rem] leading-snug font-semibold md:col-span-4 md:pr-6">
                  <Link href={`/research#${direction.slug}`} className="link">
                    {direction.title}
                  </Link>
                </h3>
                <p className="prose md:col-span-8">{direction.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      </Container>

      <Section title={flagshipProject.title} aside={<ProjectStatus />}>
        <p className="text-lead max-w-[44rem] font-serif">{flagshipProject.thesis}</p>
        <p className="text-ui mt-5">
          <Link href={`/research#${flagshipProject.slug}`} className="link">
            Read the proposal
          </Link>
        </p>
      </Section>

      <Container className="grid gap-x-8 md:grid-cols-12">
        <section className="border-ink border-t pt-5 pb-14 md:col-span-7 md:pb-20">
          <h2 className="text-heading mb-5 font-semibold">Research updates</h2>
          <UpdateList updates={updates.slice(0, 3)} />
        </section>
        <section className="border-ink border-t pt-5 pb-14 md:col-span-5 md:pb-20">
          <h2 className="text-heading mb-5 font-semibold">Collaboration</h2>
          <p className="prose">
            If you are working on the same questions, we would like to hear from you.
            Write to <a href={`mailto:${site.email}`}>{site.email}</a> or see the{" "}
            <Link href="/contact">contact page</Link>.
          </p>
        </section>
      </Container>
    </>
  );
}
