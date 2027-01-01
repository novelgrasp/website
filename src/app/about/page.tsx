import type { Metadata } from "next";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Novelgrasp, an independent AI robotics research laboratory founded by Jaiveer Bassi.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="An independent laboratory for embodied intelligence"
        description="Novelgrasp is an early-stage research laboratory studying how machines acquire, generalize, and improve physical skills through experience."
      />

      <Section title="Mission">
        <p className="text-lead max-w-[44rem] font-serif">
          Advance robotic intelligence through research into how machines learn physical
          skills.
        </p>
        <div className="prose mt-6">
          <p>
            The defining challenge of robotics is to build a machine that can learn new
            tasks from limited experience and keep improving. Performing a single task
            well is not enough.
          </p>
          <p>
            Novelgrasp studies the mechanisms behind that capability: data-efficient
            learning, autonomous skill acquisition, learning from failure and imperfect
            demonstration, policy evaluation, vision-language-action models, and
            continual learning across tasks.
          </p>
          <p>
            We are an independent laboratory. Our work is driven by questions, not by a
            product roadmap, and we intend to share what we learn through publications,
            open-source releases, and this site as it becomes ready.
          </p>
        </div>
      </Section>

      <Section title="Long-term vision">
        <div className="prose">
          <p>
            A robot that learns a task once is useful. A robot that learns how to learn,
            and carries its skill from one task and one environment to the next, is
            transformative.
          </p>
          <p>
            Reaching that goal means understanding the fundamentals first: how to learn
            from few examples, from failure, and from imperfect human demonstration, how
            to measure what a policy actually knows, and how to keep learning without
            forgetting.
          </p>
          <p>
            We intend to pursue these questions patiently and openly, publishing what we
            find as it becomes ready.
          </p>
        </div>
      </Section>

      <Section title="People">
        <h3 className="text-lg font-semibold">{site.founder.name}</h3>
        <p className="text-ui text-slate">{site.founder.role}</p>
        <p className="prose mt-3">
          {site.founder.name} founded Novelgrasp as an independent research laboratory.
          It is early-stage, self-directed, and organized around a single question: how
          do machines learn to act in the physical world?
        </p>
      </Section>
    </>
  );
}
