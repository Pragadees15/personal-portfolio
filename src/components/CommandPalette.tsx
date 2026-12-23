"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, useCallback } from "react";
import { profile } from "@/data/resume";
import { Sparkles, ArrowUpRight } from "lucide-react";
import { buildPassages, scoreQueryAgainstPassage } from "@/components/AskMeAnything";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type Action = {
  id: string;
  label: string;
  keywords?: string;
  onRun: () => void;
  kbd?: string;
};

function useKey(handler: (e: KeyboardEvent) => void) {
  const handlerRef = useRef(handler);
  useEffect(() => {
    handlerRef.current = handler;
  });

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      handlerRef.current(e);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [animateIn, setAnimateIn] = useState(false);
  const listRef = useRef<HTMLUListElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  // External open trigger (e.g. from the navbar's ⌘K button).
  useEffect(() => {
    function onOpen() {
      restoreFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setOpen(true);
      setQuery("");
    }
    window.addEventListener("open-command-palette", onOpen as EventListener);
    return () =>
      window.removeEventListener("open-command-palette", onOpen as EventListener);
  }, []);

  // Whenever the palette opens/closes, kick the entry transition on the
  // next frame. rAF avoids React 19's "setState in effect" lint and lets the
  // browser commit the initial styles before applying the transition.
  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimateIn(open));
    return () => cancelAnimationFrame(id);
  }, [open]);

  const actions: Action[] = useMemo(() => {
    const jump = (id: string) => () => {
      setOpen(false);
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    return [
      {
        id: "recruiter-pitch",
        label: "Open Recruiter Brief (60s Pitch)",
        keywords: "recruiter pitch hiring summary tl;dr 60s brief hr interview",
        kbd: "⌘P",
        onRun: () => {
          setOpen(false);
          window.dispatchEvent(new Event("open-recruiter-mode"));
        },
      },
      { id: "go-terminal", label: "Go to Developer Terminal", keywords: "terminal console", onRun: jump("terminal") },
      { id: "go-about", label: "Go to About", keywords: "about summary", onRun: jump("about") },
      { id: "go-skills", label: "Go to Skills", keywords: "skills tech stack", onRun: jump("skills") },
      { id: "go-projects", label: "Go to Projects", keywords: "projects work", onRun: jump("projects") },
      { id: "go-experience", label: "Go to Experience", keywords: "experience timeline", onRun: jump("experience") },
      { id: "go-education", label: "Go to Education", keywords: "education school", onRun: jump("education") },
      { id: "go-contact", label: "Go to Contact", keywords: "contact email", onRun: jump("contact") },
      {
        id: "copy-email",
        label: "Copy Email Address",
        keywords: "email clipboard contact",
        kbd: "Enter",
        onRun: () => {
          navigator.clipboard.writeText(profile.email);
          setOpen(false);
        },
      },
      {
        id: "copy-phone-uk",
        label: `Copy UK Mobile (${profile.phoneUK})`,
        keywords: "phone mobile uk call edinburgh telephone",
        onRun: () => {
          navigator.clipboard.writeText(profile.phoneUK);
          setOpen(false);
        },
      },
      {
        id: "copy-phone-in",
        label: `Copy India Direct (${profile.phoneIN})`,
        keywords: "phone mobile india call tamil nadu telephone",
        onRun: () => {
          navigator.clipboard.writeText(profile.phoneIN);
          setOpen(false);
        },
      },
      {
        id: "toggle-theme",
        label: "Toggle Theme (Light/Dark)",
        keywords: "theme dark light",
        onRun: () => {
          setOpen(false);
          const btn = document.querySelector<HTMLButtonElement>('button[aria-label="Toggle theme"]');
          btn?.click();
        },
      },
      {
        id: "toggle-hyper",
        label: "Toggle Hyper Mode",
        keywords: "konami hyper background effects",
        onRun: () => {
          setOpen(false);
          const root = document.documentElement;
          const isOn = root.dataset.hyper === "1";
          root.dataset.hyper = isOn ? "0" : "1";
        },
      },
      {
        id: "toggle-contrast",
        label: "Toggle High Contrast",
        keywords: "contrast accessibility a11y",
        onRun: () => {
          setOpen(false);
          const root = document.documentElement;
          const isOn = root.dataset.contrast === "1";
          root.dataset.contrast = isOn ? "0" : "1";
        },
      },
      {
        id: "toggle-reduce-motion",
        label: "Toggle Motion Preview (reduce)",
        keywords: "motion reduce accessibility a11y",
        onRun: () => {
          setOpen(false);
          const root = document.documentElement;
          const isOn = root.dataset.rm === "1";
          root.dataset.rm = isOn ? "0" : "1";
          // notify listeners (optional)
          window.dispatchEvent(new Event("motion-preview:toggle"));
        },
      },
      {
        id: "projects-search",
        label: "Focus Projects Search",
        keywords: "search filter projects",
        onRun: () => {
          setOpen(false);
          window.dispatchEvent(new Event("focus-projects-search"));
        },
      },
      {
        id: "open-github",
        label: "Open GitHub Profile",
        keywords: "github profile",
        onRun: () => {
          setOpen(false);
          window.open(profile.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "open-linkedin",
        label: "Open LinkedIn Profile",
        keywords: "linkedin profile",
        onRun: () => {
          setOpen(false);
          window.open(profile.linkedin, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "email-me",
        label: "Email Me (Prefilled)",
        keywords: "contact email",
        onRun: () => {
          setOpen(false);
          const subj = encodeURIComponent("Hello Pragadeeswaran — from your portfolio");
          const body = encodeURIComponent("Hi Pragadeeswaran,\n\nI came across your portfolio and ...\n\nRegards,\n");
          window.location.href = `mailto:${profile.email}?subject=${subj}&body=${body}`;
        },
      },
      {
        id: "random-section",
        label: "Go to a Random Section",
        keywords: "navigate random",
        onRun: () => {
          setOpen(false);
          const ids = ["about", "interests", "skills", "education", "experience", "projects", "certifications", "honors", "leadership", "contact"];
          const id = ids[Math.floor(Math.random() * ids.length)];
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        },
      },
      {
        id: "download-resume",
        label: "Open Resume Viewer",
        keywords: "resume cv pdf",
        onRun: () => {
          setOpen(false);
          window.dispatchEvent(new Event("open-resume-viewer"));
        },
      },
      {
        id: "random-project-preview",
        label: "Open Random Project Preview",
        keywords: "projects random preview",
        onRun: () => {
          setOpen(false);
          window.dispatchEvent(new Event("open-random-project-preview"));
        },
      },
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${a.label} ${a.keywords ?? ""}`.toLowerCase().includes(q));
  }, [query, actions]);

  const aiResults = useMemo(() => {
    const q = query.trim();
    if (q.length < 2) return [];
    const passages = buildPassages();
    return passages
      .map((p) => ({ passage: p, score: scoreQueryAgainstPassage(q, p) }))
      .filter((item) => item.score > 0.12)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [query]);

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      const isMac = navigator.platform.toLowerCase().includes("mac");
      const meta = isMac ? e.metaKey : e.ctrlKey;
      if ((meta && e.key.toLowerCase() === "k") || e.key === "/") {
        e.preventDefault();
        if (!open) {
          restoreFocusRef.current =
            document.activeElement instanceof HTMLElement ? document.activeElement : null;
        }
        setOpen((v) => !v);
        setIndex(0);
        return;
      }
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (!open) return;
      if (e.key === "ArrowDown" || (e.key === "Tab" && !e.shiftKey)) {
        e.preventDefault();
        if (e.key === "Tab") {
          document.getElementById("command-palette-search")?.focus({ preventScroll: true });
        }
        setIndex((prev) => Math.min(prev + 1, filtered.length - 1));
      } else if (e.key === "ArrowUp" || (e.key === "Tab" && e.shiftKey)) {
        e.preventDefault();
        if (e.key === "Tab") {
          document.getElementById("command-palette-search")?.focus({ preventScroll: true });
        }
        setIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === "Enter") {
        e.preventDefault();
        const action = filtered[index];
        action?.onRun();
      }
    },
    [filtered, index, open],
  );

  useKey(handleKey);

  // Return focus to the element that opened the palette once it closes.
  useIsomorphicLayoutEffect(() => {
    if (open) return;
    const target = restoreFocusRef.current;
    restoreFocusRef.current = null;
    if (!target || target === document.body || !document.contains(target)) return;
    const active = document.activeElement;
    if (active instanceof Element && active.closest('[role="dialog"][aria-modal="true"]')) {
      return;
    }
    target.focus({ preventScroll: true });
  }, [open]);

  // ensure active option stays in view
  useEffect(() => {
    if (!open) return;
    const el = itemRefs.current[index];
    if (el) el.scrollIntoView({ block: "nearest" });
  }, [index, filtered.length, open]);

  if (!open) return null;

  function closePalette() {
    setAnimateIn(false);
    // allow transition to play
    setTimeout(() => setOpen(false), 120);
  }

  return (
    <div className="fixed inset-0 z-[70]">
      <div
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm transition-opacity"
        onClick={closePalette}
      />
      <div className="site-container mt-8 sm:mt-16 md:mt-24 relative z-[71] px-2 sm:px-4">
        <div
          tabIndex={-1}
          className={
            "rounded-md border border-foreground/15 bg-background p-3 sm:p-4 shadow-2xl transition-all duration-150 outline-none " +
            (animateIn
              ? "opacity-100 translate-y-0 scale-100"
              : "opacity-0 translate-y-1 scale-[0.99]")
          }
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <input
            autoFocus
            id="command-palette-search"
            name="command-palette-search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search actions…"
            className="w-full bg-transparent border-b border-foreground/15 px-1 py-3 text-base sm:text-lg font-display italic text-foreground outline-none placeholder-muted-foreground/50 focus:border-foreground transition"
          />
          <div className="mt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1 sm:gap-0 px-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-muted-foreground tabular-nums">
            <span>
              {String(filtered.length).padStart(2, "0")} result{filtered.length === 1 ? "" : "s"}
            </span>
            <span className="hidden sm:inline">↑/↓ navigate · ⏎ run · esc close</span>
            <span className="sm:hidden text-[10px]">Tap to select</span>
          </div>

          {aiResults.length > 0 && (
            <div className="mt-3 mb-2 rounded-lg border border-[var(--accent-lime)]/30 bg-[var(--accent-lime)]/5 p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[var(--accent-lime-ink)] dark:text-[var(--accent-lime)] font-semibold mb-2">
                <Sparkles className="h-3.5 w-3.5" />
                <span>AI Knowledge Match</span>
              </div>
              <div className="space-y-2">
                {aiResults.map(({ passage }) => (
                  <div
                    key={passage.id}
                    onClick={() => {
                      setOpen(false);
                      if (passage.href && passage.href.startsWith("http")) {
                        window.open(passage.href, "_blank", "noopener,noreferrer");
                      } else {
                        const sectionMap: Record<string, string> = {
                          summary: "about",
                          interest: "interests",
                          edu: "education",
                          cert: "certifications",
                          skills: "skills",
                          proj: "projects",
                          exp: "experience",
                          honor: "honors",
                          lead: "leadership",
                          contact: "contact",
                        };
                        const prefix = passage.id.split("-")[0];
                        const sectionId = sectionMap[prefix] || "about";
                        const el = document.getElementById(sectionId);
                        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                      }
                    }}
                    className="group cursor-pointer rounded-md p-2 transition hover:bg-secondary/80 border border-foreground/5 bg-background/50"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-foreground">
                      <span>{passage.title}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-40 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {passage.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <ul
            ref={listRef}
            className="mt-3 max-h-[50vh] sm:max-h-72 overflow-y-auto overscroll-contain"
            role="listbox"
            aria-label="Commands"
          >
            {filtered.map((a, i) => (
              <li key={a.id} role="option" aria-selected={i === index}>
                <button
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  onClick={a.onRun}
                  className={
                    "flex w-full items-center justify-between gap-3 rounded-sm px-3 py-2.5 text-left text-sm text-foreground transition outline-none touch-manipulation border border-transparent " +
                    (i === index
                      ? "bg-secondary border-foreground/15"
                      : "hover:bg-secondary/60")
                  }
                >
                  <span className="flex items-center gap-3 flex-1 min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground tabular-nums w-5 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate">{a.label}</span>
                  </span>
                  {a.kbd && (
                    <span className="hidden sm:inline-flex font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground border border-foreground/15 px-1.5 py-0.5 rounded-sm">
                      {a.kbd}
                    </span>
                  )}
                </button>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="px-3 py-6 text-center text-sm text-muted-foreground">
                No results found
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;


