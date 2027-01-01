import type { Metadata } from "next";
import { getUpdates } from "@/lib/content";
import { flagshipProject, researchDirections } from "@/lib/research";
import { ProjectStatus } from "@/components/content/ProjectStatus";
import { UpdateList } from "@/components/content/UpdateList";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Novelgrasp studies how machines acquire, generalize, and improve physical skills through experience.",
};

export default async function ResearchPage() {
  const updates = await getUpdates();

  return (
    <>
      <PageHeader
        title="How machines learn to act in the physical world"
        description="Novelgrasp studies the principles behind embodied intelligence: how a robot can acquire a skill, generalize it, and keep improving it through its own experience."
      />

      <Section title="Approach">
        <div className="prose">
          <p>
            Most robots today are programmed by hand: every behavior specified, every
            task engineered in advance. We are interested in a different kind of
            machine, one that acquires physical skill by doing.
          </p>
          <p>
            We pursue this through a small set of questions rather than a fixed product.
            How little supervision is enough? What can a robot learn from its own
            failures? How do perception and language become action? And how do skills
            persist and compound over time?
          </p>
          <p>
            We value small, carefully understood experiments over sweeping claims. The
            directions below are the questions we are organizing around. They will
            narrow and sharpen as the work proceeds.
          </p>
        </div>
      </Section>

      <Container>
        <section
          id="directions"
          className="border-ink grid gap-x-8 gap-y-5 border-t pt-5 pb-14 md:grid-cols-12 md:pb-20"
        >
          <div className="md:col-span-4 md:pr-6">
            <div className="md:sticky md:top-22">
              <h2 className="text-heading font-semibold">Research directions</h2>
              <nav aria-label="Research directions" className="mt-3 hidden md:block">
                <ul className="text-ui">
                  {researchDirections.map((direction) => (
                    <li key={direction.slug}>
                      <a href={`#${direction.slug}`} className="link inline-block py-1">
                        {direction.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
          <div className="space-y-9 md:col-span-8">
            {researchDirections.map((direction) => (
              <article key={direction.slug} id={direction.slug}>
                <h3 className="text-lg leading-snug font-semibold">
                  {direction.title}
                </h3>
                <p className="prose mt-2">{direction.description}</p>
              </article>
            ))}
          </div>
        </section>
      </Container>

      <section id={flagshipProject.slug} className="bg-plate mb-14 md:mb-20">
        <Container className="grid gap-x-8 gap-y-6 py-10 md:grid-cols-12 md:py-14">
          <div className="md:col-span-4 md:pr-6">
            <h2 className="text-heading font-semibold">{flagshipProject.title}</h2>
            <div className="mt-3">
              <ProjectStatus />
            </div>
          </div>
          <div className="md:col-span-8">
            <p className="text-lead max-w-[44rem] font-serif">
              {flagshipProject.thesis}
            </p>

            <h3 className="mt-10 text-lg font-semibold">What we propose to study</h3>
            <dl className="divide-rule border-rule mt-3 divide-y border-y">
              {flagshipProject.approach.map((item) => (
                <div
                  key={item.title}
                  className="grid gap-x-8 gap-y-1 py-4 lg:grid-cols-8"
                >
                  <dt className="leading-snug font-semibold lg:col-span-3 lg:pt-1">
                    {item.title}
                  </dt>
                  <dd className="prose lg:col-span-5">{item.description}</dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-10 text-lg font-semibold">Open questions</h3>
            <div className="prose mt-3">
              <ul>
                {flagshipProject.openQuestions.map((question) => (
                  <li key={question}>{question}</li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <Section id="updates" title="Research updates">
        <UpdateList updates={updates} />
      </Section>
    </>
  );
}
