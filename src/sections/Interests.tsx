"use client";

import { memo } from "react";
import {
  Brain,
  ChartBar,
  ChatCircle,
  Eye,
  ImageSquare,
  Lightning,
  Robot,
  Sparkle,
  type Icon,
} from "@phosphor-icons/react";

import { researchInterests } from "@/data/resume";
import { SectionHeading } from "@/components/SectionHeading";
import { ShowMore } from "@/components/ShowMore";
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

const InterestCard = memo(function InterestCard({
  interest,
  index,
}: {
  interest: string;
  index: number;
}) {
  const details = getInterestDetails(interest);
  const Icon = details.icon;
  const numeral = String(index + 1).padStart(2, "0");

  return (
    <article
      data-reveal
      style={{ "--index": index % 3 } as React.CSSProperties}
      className={cn(
        "group relative flex flex-col gap-5 p-7 min-h-[250px]",
        "card-flat hover-lift",
      )}
    >
      <header className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-lg",
              TONE_CLASS[details.tone],
            )}
          >
            <Icon className="h-4 w-4" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
            {numeral}
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
          Area
        </span>
      </header>

      <h3 className="font-display text-2xl sm:text-[1.75rem] leading-tight">
        <span className="italic">{interest}</span>
      </h3>

      <p className="text-sm leading-relaxed text-muted-foreground">
        {details.description}
      </p>

      <div className="mt-auto flex flex-wrap gap-1.5">
        {details.tags.slice(0, 4).map((tag) => (
          <span key={tag} className="chip-mono">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
});

export function Interests() {
  return (
    <section id="interests" className="site-container scroll-mt-24">
      <SectionHeading number="02" subtitle="Research — Areas of focus">
        What I&apos;m <em className="italic">obsessing</em>
        {" over."}
      </SectionHeading>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <ShowMore initial={3} noun="research areas">
          {researchInterests.map((interest, idx) => (
            <InterestCard key={interest} interest={interest} index={idx} />
          ))}
        </ShowMore>
      </div>
    </section>
  );
}
