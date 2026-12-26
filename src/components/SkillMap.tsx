"use client";

import { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { skillsGrouped, projects as staticProjects } from "@/data/resume";
import { Graph, MagnifyingGlass } from "@phosphor-icons/react";

type Node = {
  id: string;
  label: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  group: string;
};

type Link = { source: string; target: string; weight: number };

function buildGraph() {
  const nodes: Node[] = [];
  const links: Link[] = [];

  const seen = new Map<string, string>();
  Object.entries(skillsGrouped).forEach(([group, list]) => {
    list.forEach((skill) => {
      const k = skill.toLowerCase();
      if (!seen.has(k)) seen.set(k, group);
    });
  });

  seen.forEach((group, lowerLabel) => {
    const label = Object.entries(skillsGrouped)
      .flatMap(([, list]) => list)
      .find((s) => s.toLowerCase() === lowerLabel) as string;
    nodes.push({
      id: lowerLabel,
      label,
      group,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      r: 16,
    });
  });

  const bySkill = new Map<string, number>();
  nodes.forEach((n, i) => bySkill.set(n.id, i));

  staticProjects.forEach((p) => {
    const stack = (p.stack || [])
      .map((s) => s.toLowerCase())
      .filter((s) => bySkill.has(s));
    for (let i = 0; i < stack.length; i++) {
      for (let j = i + 1; j < stack.length; j++) {
        const a = stack[i];
        const b = stack[j];
        const existing = links.find(
          (l) =>
            (l.source === a && l.target === b) ||
            (l.source === b && l.target === a),
        );
        if (existing) existing.weight += 1;
        else links.push({ source: a, target: b, weight: 1 });
      }
    }
  });

  return { nodes, links };
}

const GROUP_COLORS_LIGHT: Record<string, string> = {
  languages: "#346538",
  aiMl: "#1f6c9f",
  dataScience: "#956400",
  web: "#9f2f2d",
  cloudDevops: "#5f5a7a",
  tools: "#787774",
};

const GROUP_COLORS_DARK: Record<string, string> = {
  languages: "#a7d3a8",
  aiMl: "#9cc7ea",
  dataScience: "#e8c97a",
  web: "#f0a3a3",
  cloudDevops: "#b3aed0",
  tools: "#9a9893",
};

export default function SkillMap() {
  const { nodes: initialNodes, links } = useMemo(() => buildGraph(), []);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<string>("all");
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const nodesRef = useRef<Node[]>([]);
  const draggedNodeRef = useRef<Node | null>(null);

  // Initialize node positions
  useEffect(() => {
    const container = containerRef.current;
    const width = container?.clientWidth || 700;
    const height = 480;

    nodesRef.current = initialNodes.map((n, i) => {
      const angle = (i / initialNodes.length) * Math.PI * 2;
      const radius = 120 + Math.random() * 80;
      return {
        ...n,
        x: width / 2 + Math.cos(angle) * radius,
        y: height / 2 + Math.sin(angle) * radius,
      };
    });
  }, [initialNodes]);

  // Simulation and render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    const nodeById = new Map<string, Node>();

    function step() {
      if (!canvas || !ctx) return;
      const width = canvas.width / window.devicePixelRatio;
      const height = canvas.height / window.devicePixelRatio;

      const nodes = nodesRef.current;
      nodeById.clear();
      for (const n of nodes) nodeById.set(n.id, n);

      // Physics
      const isCompact = width < 520;
      const charge = isCompact ? -320 : -520;
      const linkLen = isCompact ? 85 : 120;
      const linkK = 0.018;
      const damping = 0.85;
      const minSep = isCompact ? 34 : 46;

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist2 = dx * dx + dy * dy + 1;
          const dist = Math.sqrt(dist2);
          const force = charge / dist2;
          const invDist = 1 / dist;
          let fx = force * dx * invDist;
          let fy = force * dy * invDist;

          if (dist < minSep) {
            const push = (minSep - dist) * 0.14;
            fx -= dx * invDist * push;
            fy -= dy * invDist * push;
          }

          if (a !== draggedNodeRef.current) {
            a.vx += -fx;
            a.vy += -fy;
          }
          if (b !== draggedNodeRef.current) {
            b.vx += fx;
            b.vy += fy;
          }
        }
      }

      // Spring links
      for (const l of links) {
        const a = nodeById.get(l.source);
        const b = nodeById.get(l.target);
        if (!a || !b) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.max(1, Math.hypot(dx, dy));
        const diff = dist - linkLen;
        const k = linkK * (1 + Math.min(2, l.weight * 0.4));
        const nx = (dx / dist) * diff * k;
        const ny = (dy / dist) * diff * k;
        if (a !== draggedNodeRef.current) {
          a.vx += nx;
          a.vy += ny;
        }
        if (b !== draggedNodeRef.current) {
          b.vx -= nx;
          b.vy -= ny;
        }
      }

      // Center gravity
      for (const n of nodes) {
        if (n === draggedNodeRef.current) continue;
        n.vx += (width / 2 - n.x) * 0.0012;
        n.vy += (height / 2 - n.y) * 0.0012;

        n.vx *= damping;
        n.vy *= damping;
        n.x += n.vx;
        n.y += n.vy;

        const padX = isCompact ? 38 : 48;
        const padY = 26;
        n.x = Math.max(padX, Math.min(width - padX, n.x));
        n.y = Math.max(padY, Math.min(height - padY - 12, n.y));
      }

      // Draw
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.classList.contains("dark");
      const groupColors = isDark ? GROUP_COLORS_DARK : GROUP_COLORS_LIGHT;
      const defaultLineColor = isDark
        ? "rgba(242, 241, 238, 0.12)"
        : "rgba(17, 17, 17, 0.09)";
      const activeLineColor = isDark ? "#f2f1ee" : "#111111";
      const nodeFill = isDark ? "#151514" : "#ffffff";
      const labelColor = isDark ? "#f2f1ee" : "#111111";
      const hoverRing = isDark
        ? "rgba(167, 211, 168, 0.22)"
        : "rgba(52, 101, 56, 0.16)";

      // Draw links
      for (const l of links) {
        const a = nodeById.get(l.source);
        const b = nodeById.get(l.target);
        if (!a || !b) continue;

        const isHighlighted = hoveredNode === a.id || hoveredNode === b.id;

        ctx.strokeStyle = isHighlighted ? activeLineColor : defaultLineColor;
        ctx.lineWidth = isHighlighted ? 1.5 : Math.max(1, l.weight * 0.6);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Draw nodes
      for (const n of nodes) {
        const isHovered = hoveredNode === n.id;
        const matchesSearch =
          !search || n.label.toLowerCase().includes(search.toLowerCase());
        const matchesGroup =
          selectedGroup === "all" || n.group === selectedGroup;
        const isDimmed = !matchesSearch || !matchesGroup;

        ctx.save();
        ctx.globalAlpha = isDimmed ? 0.22 : 1;

        const nodeRadius = isCompact ? 9 : 12;

        if (isHovered) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, nodeRadius + 6, 0, Math.PI * 2);
          ctx.fillStyle = hoverRing;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, nodeRadius, 0, Math.PI * 2);
        ctx.fillStyle = nodeFill;
        ctx.fill();

        ctx.lineWidth = isHovered ? 2 : 1.5;
        ctx.strokeStyle = isHovered
          ? activeLineColor
          : groupColors[n.group] || (isDark ? "#9a9893" : "#787774");
        ctx.stroke();

        ctx.font = isHovered
          ? "600 10px var(--font-jetbrains-mono, monospace)"
          : isCompact
            ? "400 8.5px var(--font-jetbrains-mono, monospace)"
            : "400 9.5px var(--font-jetbrains-mono, monospace)";
        ctx.fillStyle = labelColor;
        ctx.textAlign = "center";
        ctx.textBaseline = "top";

        const maxChars = isHovered ? 32 : isCompact ? 14 : 18;
        const displayLabel =
          n.label.length > maxChars
            ? n.label.slice(0, maxChars - 1) + "…"
            : n.label;
        ctx.fillText(displayLabel, n.x, n.y + nodeRadius + 4);

        ctx.restore();
      }

      animId = requestAnimationFrame(step);
    }

    function resize() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);
    animId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [links, hoveredNode, search, selectedGroup]);

  // Pointer interactions
  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const clicked = nodesRef.current.find(
      (n) => Math.hypot(n.x - x, n.y - y) <= n.r + 4,
    );
    if (clicked) {
      draggedNodeRef.current = clicked;
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (draggedNodeRef.current) {
      draggedNodeRef.current.x = x;
      draggedNodeRef.current.y = y;
      draggedNodeRef.current.vx = 0;
      draggedNodeRef.current.vy = 0;
    } else {
      const hovered = nodesRef.current.find(
        (n) => Math.hypot(n.x - x, n.y - y) <= n.r + 4,
      );
      setHoveredNode(hovered ? hovered.id : null);
      canvas.style.cursor = hovered ? "grab" : "default";
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (draggedNodeRef.current) {
      const released = draggedNodeRef.current;
      draggedNodeRef.current = null;
      try {
        (e.target as HTMLElement).releasePointerCapture(e.pointerId);
      } catch {
        // no-op
      }

      const rect = canvasRef.current?.getBoundingClientRect();
      if (rect) {
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        if (Math.hypot(released.x - x, released.y - y) < 8) {
          goToProjects(released.label);
        }
      }
    }
  };

  const goToProjects = useCallback((skill: string) => {
    const el = document.getElementById("projects");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    setTimeout(() => {
      window.dispatchEvent(new Event("focus-projects-search"));
      window.dispatchEvent(
        new CustomEvent<string>("projects:set-query", { detail: skill }),
      );
    }, 300);
  }, []);

  const groups = [
    { key: "all", label: "All Layers" },
    { key: "languages", label: "Languages" },
    { key: "aiMl", label: "AI / ML" },
    { key: "dataScience", label: "Data Science" },
    { key: "web", label: "Web / Product" },
    { key: "cloudDevops", label: "Cloud & Ops" },
    { key: "tools", label: "Dev Tools" },
  ];

  return (
    <div
      ref={containerRef}
      className="card-flat overflow-hidden p-5 sm:p-7 flex flex-col gap-5"
    >
      {/* Header controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div className="flex items-center gap-2">
          <Graph className="h-4 w-4 text-[var(--pastel-green-fg)]" />
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-foreground font-medium">
            Interactive Co-occurrence Network
          </span>
          <span className="text-[10px] text-muted-foreground hidden sm:inline">
            · Connected by project tech stacks
          </span>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-44">
            <MagnifyingGlass className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search skill..."
              aria-label="Search skills"
              className="w-full bg-secondary/60 border border-input rounded-lg pl-8 pr-2.5 py-1.5 text-xs font-mono placeholder:text-muted-foreground focus:border-foreground focus-visible:outline-offset-2"
            />
          </div>
        </div>
      </div>

      {/* Group filters */}
      <div className="flex flex-wrap gap-1.5 text-xs">
        {groups.map((g) => (
          <button
            key={g.key}
            type="button"
            onClick={() => setSelectedGroup(g.key)}
            aria-pressed={selectedGroup === g.key}
            className={`px-2.5 py-1 rounded-full font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-150 ${
              selectedGroup === g.key
                ? "bg-foreground text-background font-semibold"
                : "border border-border text-muted-foreground hover:text-foreground hover:border-foreground/40"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      {/* Canvas */}
      <div className="relative h-[420px] sm:h-[460px] w-full rounded-lg bg-secondary/30 overflow-hidden border border-border">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          className="absolute inset-0 h-full w-full touch-none"
        />

        <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 text-[10px] font-mono text-muted-foreground bg-background/85 backdrop-blur-sm px-2.5 py-1 rounded-md border border-border">
          <span>Click node to filter projects</span>
          <span>·</span>
          <span>Drag to explore physics</span>
        </div>
      </div>
    </div>
  );
}
