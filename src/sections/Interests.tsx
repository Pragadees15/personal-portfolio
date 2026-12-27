import type { Icon } from "@phosphor-icons/react";
import {
  Brain,
  ChartBar,
  ChatCircle,
  Eye,
  ImageSquare,
  Lightning,
  Robot,
  Sparkle,
} from "@phosphor-icons/react/ssr";

import { researchInterests } from "@/data/resume";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

type InterestDetails = {
  description: string;
  tags: string[];
  icon: Icon;
  tone: "green" | "blue" | "yellow";
};

function getInterestDetails(interest: string): InterestDetails {
  const key = interest.toLowerCase();

  if (key.includes("computer vision"))
    return {
      description:
        "Building intelligent systems that perceive and interpret visual data — from object detection to 3D scene reconstruction.",
      tags: ["Detection", "Segmentation", "3D", "NeRFs"],
      icon: Eye,
      tone: "green",
    };
  if (key.includes("reinforcement"))
    return {
      description:
        "Developing agents that learn optimal policies through trial, error, and reward maximization across simulated and real-world tasks.",
      tags: ["Q-Learning", "Policy Gradients", "Multi-Agent", "Sim-to-Real"],
      icon: Robot,
      tone: "blue",
    };
  if (key.includes("agentic"))
    return {
      description:
        "Designing autonomous AI agents capable of multi-step reasoning, tool use, planning and self-correction over long horizons.",
      tags: ["CoT", "Tool Use", "Memory", "Autonomy"],
      icon: Sparkle,
      tone: "yellow",
    };
  if (key.includes("generative"))
    return {
      description:
        "Exploring the frontiers of synthesis — high-fidelity images, text and audio generated from rich latent representations.",
      tags: ["Diffusion", "GANs", "LLMs", "Prompting"],
      icon: ImageSquare,
      tone: "green",
    };
  if (key.includes("nlp"))
    return {
      description:
        "Bridging human-computer interaction through advanced understanding and generation of natural language at scale.",
      tags: ["BERT", "GPT", "Tokenization", "RAG"],
      icon: ChatCircle,
      tone: "blue",
    };
  if (key.includes("efficient") || key.includes("accelerated"))
    return {
      description:
        "Optimizing model architecture and inference pipelines for edge devices, GPUs and low-latency, cost-aware applications.",
      tags: ["Quantization", "Pruning", "Distillation", "TensorRT"],
      icon: Lightning,
      tone: "yellow",
    };
  if (key.includes("statistic"))
    return {
      description:
        "Applying statistical rigor to extract meaningful, defensible insights from noisy, messy real-world datasets.",
      tags: ["Hypothesis Testing", "Bayesian", "Regression", "EDA"],
      icon: ChartBar,
      tone: "green",
    };
  if (key.includes("deep") || key.includes("learning"))
    return {
      description:
        "Architecting deep neural networks to solve complex, high-dimensional problems in perception, language and reasoning.",
      tags: ["Transformers", "CNNs", "Optimization", "Backprop"],
      icon: Brain,
      tone: "blue",
    };

  return {
    description:
      "Exploring the intersection of mathematics, engineering and design to ship AI experiences that feel effortless.",
    tags: ["Research", "Prototyping", "Eval", "UX"],
    icon: Brain,
    tone: "green",
  };
}

const TONE_CLASS: Record<InterestDetails["tone"], string> = {
  green: "bg-[var(--pastel-green-bg)] text-[var(--pastel-green-fg)]",
  blue: "bg-[var(--pastel-blue-bg)] text-[var(--pastel-blue-fg)]",
  yellow: "bg-[var(--pastel-yellow-bg)] text-[var(--pastel-yellow-fg)]",
};

function entryId(index: number) {
  return `interest-${String(index + 1).padStart(2, "0")}`;
}

function InterestEntry({
  interest,
  index,
}: {
  interest: string;
  index: number;
}) {
  const details = getInterestDetails(interest);
  const Icon = details.icon;

  return (
    <article
      id={entryId(index)}
      data-reveal
      style={{ "--index": index % 3 } as React.CSSProperties}
      className="scroll-mt-28 border-t border-border pt-6"
    >
      <div className="flex items-center gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span aria-hidden className="h-px flex-1 bg-border" />
        <span
          className={cn(
            "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
            TONE_CLASS[details.tone],
          )}
        >
          <Icon className="h-4 w-4" />
        </span>
      </div>

      <p className="mt-4 font-display text-balance text-[clamp(1.625rem,2.2vw,2.125rem)] leading-[1.05]">
        <span className="italic">{interest}</span>
      </p>

      <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
        {details.description}
      </p>

      <ul className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
        {details.tags.map((tag, i) => (
          <li key={tag} className="inline-flex items-center gap-2">
            {tag}
            {i < details.tags.length - 1 && (
              <span aria-hidden className="text-foreground/25">
                ·
              </span>
            )}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Interests() {
  const keywordCount = researchInterests.reduce(
    (total, interest) => total + getInterestDetails(interest).tags.length,
    0,
  );

  return (
    <section id="interests" className="site-container scroll-mt-24">
      <SectionHeading number="02" subtitle="Research — Areas of focus">
        What I&apos;m <em className="italic">obsessing</em>
        {" over."}
      </SectionHeading>

      <div className="grid grid-cols-1 gap-x-10 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div data-reveal className="lg:sticky lg:top-28">
            <div className="hidden lg:block">
              <div className="flex items-baseline justify-between gap-4">
                <span className="section-label">Index</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                  {String(researchInterests.length).padStart(2, "0")} areas
                </span>
              </div>
              <nav aria-label="Research areas" className="mt-4">
                <ol>
                  {researchInterests.map((interest, i) => {
                    const details = getInterestDetails(interest);
                    const Icon = details.icon;
                    return (
                      <li key={interest}>
                        <a
                          href={`#${entryId(i)}`}
                          className="group flex items-center gap-3 border-b border-border py-3"
                        >
                          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="font-display text-lg italic leading-tight text-foreground/80 transition-colors duration-150 group-hover:text-foreground">
                            {interest}
                          </span>
                          <span
                            aria-hidden
                            className="mx-1 h-px min-w-4 flex-1 border-b border-dotted border-border-strong"
                          />
                          <span
                            className={cn(
                              "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md opacity-70 transition-opacity duration-150 group-hover:opacity-100",
                              TONE_CLASS[details.tone],
                            )}
                          >
                            <Icon className="h-3 w-3" />
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            </div>

            <div className="lg:mt-8">
              <p className="font-display text-xl italic leading-snug text-foreground/80 sm:text-2xl">
                The areas I keep coming back to — where my reading, experiments,
                and projects tend to land.
              </p>
              <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
                {String(researchInterests.length).padStart(2, "0")} areas ·{" "}
                {keywordCount} keywords
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-8">
          {researchInterests.map((interest, index) => (
            <InterestEntry key={interest} interest={interest} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
