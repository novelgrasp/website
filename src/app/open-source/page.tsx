import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Open Source",
  description:
    "Codebases, datasets, benchmarks, and model checkpoints that Novelgrasp plans to release.",
};

const artifacts = [
  {
    title: "Codebases",
    description:
      "Reference implementations and training code for our research methods.",
  },
  {
    title: "Datasets",
    description:
      "Curated demonstration and interaction data collected during our experiments.",
  },
  {
    title: "Benchmarks",
    description:
      "Evaluation suites for measuring robot skill acquisition, transfer, and retention.",
  },
  {
    title: "Model checkpoints",
    description:
      "Released weights for learned policies and vision-language-action models.",
  },
];

export default function OpenSourcePage() {
  return (
    <>
      <PageHeader
        title="Open source"
        description="We intend to release the codebases, datasets, benchmarks, and model checkpoints that come out of our research, so that results can be reproduced and built upon."
      />

      <Section title="Status">
        <p className="prose">
          Nothing is released yet. When artifacts are available, they will be linked
          here and on our <ExternalLink href={site.links.github}>GitHub</ExternalLink>{" "}
          and <ExternalLink href={site.links.huggingface}>Hugging Face</ExternalLink>{" "}
          profiles.
        </p>
      </Section>

      <Section title="Planned releases">
        <dl className="divide-rule -mt-4 divide-y">
          {artifacts.map((artifact) => (
            <div
              key={artifact.title}
              className="grid gap-x-8 gap-y-1 py-4 lg:grid-cols-8"
            >
              <dt className="font-semibold lg:col-span-3 lg:pt-0.5">
                {artifact.title}
              </dt>
              <dd className="prose lg:col-span-5">{artifact.description}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
