"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Command, List, Lightning, X } from "@phosphor-icons/react";

import { profile } from "@/data/resume";
import { PORTRAIT_PATH, SITE_LAST_MODIFIED } from "@/lib/site";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { cn } from "@/lib/utils";
import { CurrentYear } from "@/components/CurrentYear";
import { trackSocialLinkClick } from "@/lib/analytics";

type Item = { id: string; label: string; index: string };

const items: Item[] = [
  { id: "about", label: "About", index: "01" },
  { id: "interests", label: "Interests", index: "02" },
  { id: "skills", label: "Stack", index: "03" },
  { id: "education", label: "Education", index: "04" },
  { id: "experience", label: "Experience", index: "05" },
  { id: "projects", label: "Work", index: "06" },
  { id: "certifications", label: "Credentials", index: "07" },
  { id: "honors", label: "Honors", index: "08" },
  { id: "leadership", label: "Leadership", index: "09" },
  { id: "contact", label: "Contact", index: "10" },
  { id: "faq", label: "FAQ", index: "11" },
];

export function Navbar() {
  const [activeId, setActiveId] = useState<string>("hero");
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  useFocusTrap(headerRef, isOpen, { initialFocus: toggleRef });

  const avatarUrl = PORTRAIT_PATH;

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    function handleClick(e: MouseEvent) {
      const target = e.target as Node;
      if (toggleRef.current?.contains(target)) return;
      if (menuRef.current && !menuRef.current.contains(target)) {
        setIsOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isOpen]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      setScrolled(window.scrollY > 24);
      raf = 0;
    };
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", ...items.map((i) => i.id)];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    if (!sections.length) return;

    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visible.set(entry.target.id, entry.intersectionRatio);
          } else {
            visible.delete(entry.target.id);
          }
        });
        if (visible.size) {
          const [topId] = Array.from(visible.entries()).sort(
            (a, b) => b[1] - a[1],
          )[0];
          setActiveId(topId);
        }
      },
      {
        rootMargin: "-30% 0px -50% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const activeIndex =
    items.find((i) => i.id === activeId)?.index ??
    (activeId === "hero" ? "00" : "—");
  const activeLabel =
    items.find((i) => i.id === activeId)?.label ??
    (activeId === "hero" ? "Index" : "—");

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200",
        scrolled || isOpen
          ? "bg-background/85 backdrop-blur-md border-b border-border"
          : "bg-transparent border-b border-transparent",
      )}
    >
      <div className="site-container flex items-center justify-between h-16">
        {/* Wordmark */}
        <Link
          href="#hero"
          className="group inline-flex items-center gap-3"
        >
          <span className="relative inline-flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg border border-border">
            <Image
              src={avatarUrl}
              alt={`${profile.name} — ${profile.role}`}
              width={32}
              height={32}
              className="h-full w-full object-cover"
            />
          </span>
          <span
            aria-hidden="true"
            className="hidden sm:flex flex-col leading-tight"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Pragadeeswaran K
            </span>
            <span className="font-display text-[15px] italic -mt-0.5">
              <span className="sr-only">— </span>AI/ML Engineer
            </span>
          </span>
          <span className="sr-only"> — back to top</span>
        </Link>

        {/* Active section indicator */}
        <div
          className={cn(
            "hidden md:flex items-center gap-2.5 transition-opacity duration-200",
            scrolled ? "opacity-100" : "opacity-0",
          )}
          aria-hidden
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground tabular-nums">
            {activeIndex}
          </span>
          <span className="h-px w-4 bg-border" />
          <span className="font-display italic text-base text-foreground">
            {activeLabel}
          </span>
        </div>

        {/* Right cluster */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new Event("open-recruiter-mode"))
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 sm:px-3 h-10 sm:h-9 font-mono text-[11px] uppercase tracking-[0.08em] text-foreground transition-colors duration-150 hover:border-foreground/40 active:scale-[0.98]"
            aria-label="60s Pitch — open 60-second recruiter brief"
            title="60-second summary for hiring managers"
          >
            <Lightning className="h-3.5 w-3.5 text-[var(--pastel-green-fg)]" />
            <span className="hidden sm:inline">60s Pitch</span>
            <span className="sm:hidden">60s</span>
          </button>
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new Event("open-command-palette"))
            }
            className="hidden sm:inline-flex items-center gap-2 rounded-lg border border-border bg-card px-2.5 h-10 sm:h-9 font-mono text-[11px] uppercase tracking-[0.08em] text-muted-foreground transition-colors duration-150 hover:border-foreground/40 hover:text-foreground active:scale-[0.98]"
            aria-label="Open command palette (K)"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="kbd">K</span>
          </button>
          <ThemeToggle />
          <button
            type="button"
            ref={toggleRef}
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-controls="primary-navigation"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            className={cn(
              "inline-flex h-10 w-10 items-center justify-center rounded-lg border transition-colors duration-150 active:scale-[0.96]",
              isOpen
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-card hover:border-foreground/40",
            )}
          >
            {isOpen ? <X className="h-4 w-4" /> : <List className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Backdrop */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          className="fixed inset-x-0 top-16 bottom-0 bg-background/95 backdrop-blur-md"
        />
      )}

      {/* Slide-down sheet */}
      <div
        id="primary-navigation"
        ref={menuRef}
        inert={!isOpen}
        aria-hidden={!isOpen}
        className={cn(
          "absolute inset-x-0 top-full overflow-y-auto overscroll-contain bg-background border-b border-border",
          "transition-[max-height,opacity] duration-300 ease-[var(--ease-out)]",
          isOpen
            ? "min-h-[calc(100dvh-4rem)] max-h-[calc(100dvh-4rem)] opacity-100"
            : "max-h-0 opacity-0 pointer-events-none overflow-hidden",
        )}
      >
        {isOpen && (
        <div className="site-container py-10">
          <div className="grid gap-x-8 gap-y-0 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "group flex items-baseline gap-4 py-3.5 border-b border-border transition-colors duration-150",
                    "hover:border-foreground/30",
                  )}
                >
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground tabular-nums w-6 shrink-0">
                    {item.index}
                  </span>
                  <span
                    className={cn(
                      "font-display text-2xl md:text-3xl transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-1",
                      isActive ? "text-foreground italic" : "text-foreground/80",
                    )}
                  >
                    {item.label}
                  </span>
                  {isActive && <span className="status-dot ml-auto" />}
                </Link>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-muted-foreground uppercase tracking-[0.12em]">
            <div className="flex items-center gap-5">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer me"
                onClick={() =>
                  trackSocialLinkClick({
                    network: "github",
                    url: profile.github,
                    location: "navigation_menu",
                  })
                }
                className="link-underline py-1"
              >
                GitHub — code &amp; repos
                <span className="sr-only"> (opens in new tab)</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer me"
                onClick={() =>
                  trackSocialLinkClick({
                    network: "linkedin",
                    url: profile.linkedin,
                    location: "navigation_menu",
                  })
                }
                className="link-underline py-1"
              >
                LinkedIn — connect
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            </div>
            <div className="flex items-center gap-2">
              <span className="status-dot" />
              <span>
                Available ·{" "}
                <CurrentYear
                  fallback={new Date(SITE_LAST_MODIFIED).getFullYear()}
                />
              </span>
            </div>
          </div>
        </div>
        )}
      </div>
    </header>
  );
}
