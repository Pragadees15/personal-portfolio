"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { profile } from "@/data/resume";
import { ArrowUpRight, Sparkle } from "@phosphor-icons/react";
import { buildPassages, scoreQueryAgainstPassage } from "@/lib/knowledge";
import { trackProjectLinkClick, trackSocialLinkClick } from "@/lib/analytics";
import { useFocusTrap } from "@/hooks/useFocusTrap";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function scrollToSection(
  id: string,
  push: (href: string) => void,
) {
  const el = document.getElementById(id);
  if (!el) {
    push(`/#${id}`);
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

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
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [animateIn, setAnimateIn] = useState(false);
  const listRef = useRef<HTMLUListElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  useFocusTrap(dialogRef, open);

  useEffect(() => {
    function onOpen() {
      restoreFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setOpen(true);
      setQuery("");
      setIndex(0);
    }
    window.addEventListener("open-command-palette", onOpen as EventListener);
    return () =>
      window.removeEventListener("open-command-palette", onOpen as EventListener);
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimateIn(open));
    return () => cancelAnimationFrame(id);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, [open]);

  const actions: Action[] = useMemo(() => {
    const jump = (id: string) => () => {
      setOpen(false);
      scrollToSection(id, (href) => router.push(href));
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
      { id: "go-contact", label: "Go to Contact", keywords: "contact message form", onRun: jump("contact") },
      {
        id: "toggle-theme",
        label: "Toggle Theme (Light/Dark)",
        keywords: "theme dark light",
        onRun: () => {
          setOpen(false);
          setTheme(resolvedTheme === "dark" ? "light" : "dark");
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
          window.dispatchEvent(new Event("motion-preview:toggle"));
        },
      },
      {
        id: "projects-search",
        label: "Focus Projects Search",
        keywords: "search filter projects",
        onRun: () => {
          setOpen(false);
          if (
            document.getElementById("projects") ||
            window.location.pathname === "/projects"
          ) {
            window.dispatchEvent(new Event("focus-projects-search"));
          } else {
            router.push("/projects");
          }
        },
      },
      {
        id: "open-github",
        label: "Open GitHub Profile",
        keywords: "github profile",
        onRun: () => {
          setOpen(false);
          trackSocialLinkClick({
            network: "github",
            url: profile.github,
            location: "command_palette",
          });
          window.open(profile.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "open-linkedin",
        label: "Open LinkedIn Profile",
        keywords: "linkedin profile",
        onRun: () => {
          setOpen(false);
          trackSocialLinkClick({
            network: "linkedin",
            url: profile.linkedin,
            location: "command_palette",
          });
          window.open(profile.linkedin, "_blank", "noopener,noreferrer");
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
          scrollToSection(id, (href) => router.push(href));
        },
      },
      {
        id: "download-resume",
        label: "Open Resume Viewer",
        keywords: "resume cv pdf",
        onRun: () => {
          setOpen(false);
          if (document.getElementById("hero")) {
            window.dispatchEvent(new Event("open-resume-viewer"));
          } else {
            router.push("/resume");
          }
        },
      },
    ];
  }, [resolvedTheme, router, setTheme]);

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
      const target = e.target as HTMLElement | null;
      const typing =
        !!target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);
      if ((meta && e.key.toLowerCase() === "k") || (e.key === "/" && !typing)) {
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
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setIndex((prev) => Math.min(prev + 1, Math.max(filtered.length - 1, 0)));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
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

  useEffect(() => {
    if (!open) return;
    const el = itemRefs.current[index];
    if (el) el.scrollIntoView({ block: "nearest" });
  }, [index, filtered.length, open]);

  if (!open) return null;

  function closePalette() {
    setAnimateIn(false);
    setTimeout(() => setOpen(false), 120);
  }

  return (
    <div className="fixed inset-0 z-[70]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-foreground/30 backdrop-blur-sm transition-opacity duration-150"
        onClick={closePalette}
      />
      <div className="site-container relative z-[71] mt-4 px-2 pb-8 sm:mt-16 sm:px-4 md:mt-24 [@media(max-height:600px)]:mt-2">
        <div
          ref={dialogRef}
          tabIndex={-1}
          className={
            "max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain rounded-xl border border-border bg-popover p-3 sm:p-4 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.18)] transition-[opacity,transform] duration-150 ease-[var(--ease-out)] outline-none " +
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
            role="combobox"
            aria-label="Search commands"
            aria-expanded="true"
            aria-controls="command-palette-list"
            aria-autocomplete="list"
            aria-activedescendant={
              filtered[index] ? `cp-opt-${filtered[index].id}` : undefined
            }
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIndex(0);
            }}
            placeholder="Search actions…"
            className="w-full bg-transparent border-b border-input px-1 py-3 text-base sm:text-lg font-display italic text-foreground placeholder:text-muted-foreground focus:border-foreground focus-visible:outline-none focus-visible:shadow-[inset_0_-2px_0_var(--foreground)] transition-colors"
          />
          <div className="mt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-1 sm:gap-0 px-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-muted-foreground tabular-nums">
            <span aria-live="polite">
              {String(filtered.length).padStart(2, "0")} result{filtered.length === 1 ? "" : "s"}
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <kbd className="kbd">↑</kbd>
              <kbd className="kbd">↓</kbd>
              navigate
              <kbd className="kbd">⏎</kbd>
              run
              <kbd className="kbd">esc</kbd>
              close
            </span>
            <span className="sm:hidden text-[10px]">Tap to select</span>
          </div>

          {aiResults.length > 0 && (
            <div className="mt-3 mb-2 rounded-lg border border-border bg-secondary/50 p-3">
              <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.12em] text-[var(--pastel-green-fg)] font-semibold mb-2">
                <Sparkle className="h-3.5 w-3.5" />
                <span>Knowledge Match</span>
              </div>
              <div className="space-y-2">
                {aiResults.map(({ passage }) => (
                  <button
                    key={passage.id}
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      if (passage.href && passage.href.startsWith("http")) {
                        if (passage.tracking) {
                          trackProjectLinkClick({
                            ...passage.tracking,
                            url: passage.href,
                            location: "command_palette_ai",
                          });
                        }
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
                        scrollToSection(sectionId, (href) => router.push(href));
                      }
                    }}
                    className="group block w-full cursor-pointer rounded-lg p-2.5 text-left transition-colors duration-150 hover:bg-card border border-border bg-card/60"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-foreground">
                      <span>{passage.title}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-40 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {passage.text}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          <ul
            ref={listRef}
            id="command-palette-list"
            tabIndex={-1}
            className="mt-3 max-h-[50vh] sm:max-h-72 overflow-y-auto overscroll-contain"
            role="listbox"
            aria-label="Commands"
          >
            {filtered.map((a, i) => (
              <li
                key={a.id}
                id={`cp-opt-${a.id}`}
                role="option"
                aria-selected={i === index}
              >
                <button
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  tabIndex={-1}
                  onClick={a.onRun}
                  className={
                    "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm text-foreground transition-colors duration-100 outline-none touch-manipulation border border-transparent " +
                    (i === index
                      ? "bg-secondary border-border"
                      : "hover:bg-secondary/60")
                  }
                >
                  <span className="flex items-center gap-3 flex-1 min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums w-5 shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate">{a.label}</span>
                  </span>
                  {a.kbd && (
                    <kbd className="kbd hidden sm:inline-flex">{a.kbd}</kbd>
                  )}
                </button>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="px-3 py-6 text-center text-sm text-muted-foreground">
                {aiResults.length > 0
                  ? "No matching commands — try a knowledge match above."
                  : "No results found"}
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;
