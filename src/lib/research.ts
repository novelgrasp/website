export type ResearchDirection = {
  slug: string;
  title: string;
  summary: string;
  description: string;
};

export const researchDirections: ResearchDirection[] = [
  {
    slug: "data-efficient-robot-learning",
    title: "Data-efficient robot learning",
    summary:
      "Teach robots from far fewer examples, so new skills can be learned without vast demonstration datasets.",
    description:
      "Modern robot learning often depends on large, carefully curated datasets. We investigate methods that reach competent behavior from small numbers of demonstrations, structured exploration, and reusable prior knowledge, lowering the cost of every new skill a robot acquires.",
  },
  {
    slug: "autonomous-skill-acquisition",
    title: "Autonomous skill acquisition",
    summary:
      "Let robots practice and improve skills on their own, discovering strategies through interaction.",
    description:
      "The central question of the laboratory: can a robot set its own practice, learn from what it attempts, and improve without a human in the loop? We study self-directed exploration, practice curricula, and learning signals drawn from the environment itself.",
  },
  {
    slug: "learning-from-failures",
    title: "Learning from failures and imperfect demonstrations",
    summary:
      "Treat mistakes and noisy human demonstrations as signal rather than noise.",
    description:
      "Real-world data is messy. We study how to learn from failed attempts and imperfect, suboptimal demonstrations, extracting what is useful from what went wrong instead of discarding it.",
  },
  {
    slug: "robot-policy-evaluation",
    title: "Robot policy evaluation",
    summary: "Measure how learned policies transfer and hold up beyond the lab.",
    description:
      "A learned skill is only as strong as its guarantees. We develop principled ways to evaluate robot policies across environments, embodiments, and conditions, so that performance is understood rather than assumed.",
  },
  {
    slug: "vision-language-action",
    title: "Vision-language-action models",
    summary: "Ground language and vision in physical action.",
    description:
      "We explore models that connect what a robot sees and what it is told to what it does, building the perception-to-action bridge that lets instructions become manipulation in the real world.",
  },
  {
    slug: "continual-learning",
    title: "Continual learning across physical tasks",
    summary: "Retain and build on earlier skills as new ones arrive.",
    description:
      "Robots that learn one task at a time tend to forget. We study how to accumulate physical skills over time, transferring knowledge between tasks and preserving what was already learned.",
  },
];

export type FlagshipProject = {
  slug: string;
  title: string;
  status: string;
  statusNote: string;
  thesis: string;
  approach: { title: string; description: string }[];
  openQuestions: string[];
};

export const flagshipProject: FlagshipProject = {
  slug: "flagship-project",
  title: "Autonomous Skill Acquisition",
  status: "Proposed flagship project",
  statusNote:
    "Planned work, not yet begun. It is described here to define the laboratory's research direction.",
  thesis:
    "A robot that can learn a skill from a demonstration can take its first step. A robot that can improve a skill on its own can take every step after. We propose to study the machinery that makes autonomous practice possible: how a robot chooses what to try, recognizes progress, and converts its own attempts into durable skill.",
  approach: [
    {
      title: "Self-directed practice",
      description:
        "Algorithms that generate their own training episodes from the robot's current capability.",
    },
    {
      title: "Learning signals from the environment",
      description:
        "Reward and progress measures that do not require a human annotator.",
    },
    {
      title: "Failure as curriculum",
      description:
        "Using unsuccessful attempts to focus practice where improvement is needed.",
    },
    {
      title: "Efficient grounding",
      description:
        "Combining a small number of demonstrations with long periods of autonomous refinement.",
    },
  ],
  openQuestions: [
    "How can a robot estimate its own competence and decide what to practice next?",
    "Which learning signals survive the transition from simulation to physical hardware?",
    "How do we keep autonomous practice safe and bounded while it explores?",
  ],
};
