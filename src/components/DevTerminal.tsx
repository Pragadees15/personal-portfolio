"use client";

import { useCallback, useEffect, useRef, useState, ReactNode } from "react";
import { createPortal } from "react-dom";
import {
  CaretRight,
  CodeBlock,
  Command,
  CornersIn,
  CornersOut,
  Cpu,
  Envelope,
  GithubLogo,
  LinkedinLogo,
  PaperPlaneTilt,
  Sparkle,
  TerminalWindow,
} from "@phosphor-icons/react";
import { trackSocialLinkClick } from "@/lib/analytics";
import { TurnstileWidget } from "@/components/TurnstileWidget";

const COMMANDS = {
  help: { desc: "List available commands", icon: <Command size={14} /> },
  whoami: { desc: "Display user profile", icon: <Cpu size={14} /> },
  projects: { desc: "View portfolio projects", icon: <CodeBlock size={14} /> },
  contact: { desc: "Get contact info", icon: <Envelope size={14} /> },
  clear: { desc: "Clear terminal history", icon: <Sparkle size={14} /> },
};

type Entry = {
  id: string;
  type: "in" | "out" | "system";
  content: ReactNode;
  timestamp: Date;
};

function renderInlineMarkdown(text: string, keyPrefix: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*\n]+\*\*|`[^`\n]+`)/g).filter(Boolean);
  return tokens.map((token, index) => {
    const key = `${keyPrefix}-${index}`;
    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      return (
        <strong key={key} className="font-semibold text-[#eafff0]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
      return (
        <code
          key={key}
          className="rounded bg-[#16301f] px-1 py-0.5 text-[#9df0b4]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return <span key={key}>{token}</span>;
  });
}

/** Render the small set of Markdown the model emits so ** and ` never show raw. */
function TerminalReply({ text }: { text: string }) {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  return (
    <span className="block whitespace-pre-wrap text-[#c9f5d6]">
      {lines.map((rawLine, lineIndex) => {
        const heading = rawLine.match(/^\s{0,3}#{1,6}\s+(.*)$/);
        const bullet = rawLine.match(/^\s*[-*+]\s+(.*)$/);
        const line = heading ? heading[1] : bullet ? bullet[1] : rawLine;
        if (!line.trim()) {
          return (
            <span key={lineIndex} className="block">
              {"\u00A0"}
            </span>
          );
        }
        return (
          <span key={lineIndex} className="block">
            {bullet ? <span className="text-[#9df0b4]">• </span> : null}
            {heading ? (
              <strong className="font-semibold text-[#eafff0]">
                {renderInlineMarkdown(line, `l${lineIndex}`)}
              </strong>
            ) : (
              renderInlineMarkdown(line, `l${lineIndex}`)
            )}
          </span>
        );
      })}
    </span>
  );
}

function Prompt({ className = "" }: { className?: string }) {
  return (
    <span className={`shrink-0 text-[#9df0b4] ${className}`}>
      <span className="sm:hidden">$</span>
      <span className="hidden sm:inline">guest@portfolio:~$</span>
    </span>
  );
}

export default function DevTerminal() {
  const [history, setHistory] = useState<Entry[]>([]);
  const [input, setInput] = useState("");
  const [isMaximized, setIsMaximized] = useState(false);
  const [inputHistory, setInputHistory] = useState<string[]>([]);
  const [historyPointer, setHistoryPointer] = useState<number | null>(null);
  const [isThinking, setIsThinking] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [showVerification, setShowVerification] = useState(false);
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const composerRef = useRef<HTMLFormElement>(null);
  const pendingPromptRef = useRef<string | null>(null);
  const handleCommandRef = useRef<
    (cmd: string, tokenOverride?: string) => Promise<void>
  >(async () => {});

  const handleTurnstileToken = useCallback((token: string) => {
    setTurnstileToken(token);
    if (token && pendingPromptRef.current) {
      const prompt = pendingPromptRef.current;
      pendingPromptRef.current = null;
      setShowVerification(false);
      void handleCommandRef.current(prompt, token);
    }
  }, []);

  const scrollToBottom = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  useEffect(() => {
    if (!isMaximized) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setIsMaximized(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isMaximized]);

  useEffect(() => {
    const onRun = (e: Event) => {
      const cmd = (e as CustomEvent<string>).detail;
      if (typeof cmd === "string" && cmd.trim()) {
        void handleCommandRef.current(cmd);
        inputRef.current?.focus({ preventScroll: true });
      }
    };
    window.addEventListener("terminal:run", onRun);
    return () => window.removeEventListener("terminal:run", onRun);
  }, []);

  const askGroq = async (portfolioQuestion: string, token: string) => {
    const res = await fetch("/api/terminal", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        prompt: portfolioQuestion,
        turnstileToken: token || undefined,
      }),
    });

    type TerminalOk = { reply: string };
    type TerminalErr = { error: string };
    const data = (await res.json().catch(() => ({}))) as Partial<
      TerminalOk & TerminalErr
    >;
    if (!res.ok) {
      const msg =
        typeof data.error === "string" && data.error.trim()
          ? data.error
          : `Request failed (${res.status})`;
      throw Object.assign(new Error(msg), { status: res.status });
    }
    return typeof data.reply === "string" ? data.reply : "";
  };

  const handleCommand = async (cmd: string, tokenOverride?: string) => {
    const trimmedCmd = cmd.trim();
    if (!trimmedCmd) return;
    const activeToken = tokenOverride ?? turnstileToken;

    const newEntry: Entry = {
      id: Math.random().toString(36).substr(2, 9),
      type: "in",
      content: trimmedCmd,
      timestamp: new Date(),
    };

    setHistory((prev) => [...prev, newEntry]);
    setInputHistory((prev) => [...prev, trimmedCmd]);
    setHistoryPointer(null);
    setInput("");

    const commandKey = trimmedCmd.split(" ")[0].toLowerCase();
    let output: ReactNode = null;

    switch (commandKey) {
      case "help":
        output = (
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {Object.entries(COMMANDS).map(([key, { desc, icon }]) => (
              <div
                key={key}
                className="flex items-center gap-3 rounded-md border border-[#23402e] bg-[#102018]/80 p-2.5"
              >
                <span className="rounded-md bg-[#16301f] p-1.5 text-[#9df0b4]">
                  {icon}
                </span>
                <div className="flex flex-col">
                  <span className="font-semibold text-[#eafff0]">{key}</span>
                  <span className="text-xs text-[#6f9c7e]">{desc}</span>
                </div>
              </div>
            ))}
          </div>
        );
        break;
      case "whoami":
        output = (
          <div className="mt-2 space-y-1.5 rounded-md border border-[#23402e] bg-[#102018]/80 p-4">
            <p className="font-display text-xl italic text-[#eafff0]">
              Pragadeeswaran K
            </p>
            <p className="leading-relaxed text-[#9cc9aa]">
              AI/ML engineer and computer vision researcher building
              human-centered intelligent systems — from notebook experiments to
              production-ready products.
            </p>
          </div>
        );
        break;
      case "contact":
        output = (
          <div className="mt-2 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="inline-flex min-h-6 items-center gap-2 py-1 text-[#9df0b4] transition-colors hover:text-[#eafff0]"
            >
              <Envelope size={16} /> <span>Open contact form</span>
            </a>
            <a
              href="https://github.com/Pragadees15"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackSocialLinkClick({
                  network: "github",
                  url: "https://github.com/Pragadees15",
                  location: "terminal_contact",
                })
              }
              className="inline-flex min-h-6 items-center gap-2 py-1 text-[#9df0b4] transition-colors hover:text-[#eafff0]"
            >
              <GithubLogo size={16} /> <span>GitHub — open profile</span>
            </a>
            <a
              href="https://linkedin.com/in/pragadees15/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackSocialLinkClick({
                  network: "linkedin",
                  url: "https://linkedin.com/in/pragadees15/",
                  location: "terminal_contact",
                })
              }
              className="inline-flex min-h-6 items-center gap-2 py-1 text-[#9df0b4] transition-colors hover:text-[#eafff0]"
            >
              <LinkedinLogo size={16} /> <span>LinkedIn — open profile</span>
            </a>
          </div>
        );
        break;
      case "projects":
        output = (
          <div className="mt-2 space-y-3">
            <div className="flex items-start gap-3">
              <div className="mt-1.5 h-2 w-2 rounded-full bg-[#9df0b4]" />
              <div>
                <span className="font-semibold text-[#eafff0]">
                  Personal Portfolio
                </span>
                <p className="text-sm text-[#6f9c7e]">
                  Next.js 16, React 19, Tailwind CSS. You are here.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-1.5 h-2 w-2 rounded-full bg-[#8fb8ff]" />
              <div>
                <span className="font-semibold text-[#eafff0]">
                  AI Research Tools
                </span>
                <p className="text-sm text-[#6f9c7e]">
                  Python, PyTorch, custom algorithms.
                </p>
              </div>
            </div>
          </div>
        );
        break;
      case "clear":
        setHistory([]);
        return;
      default:
        if (turnstileSiteKey && !activeToken) {
          pendingPromptRef.current = trimmedCmd;
          setShowVerification(true);
          output = (
            <span className="text-[#9df0b4]">
              Complete the verification below to ask the AI terminal.
            </span>
          );
          break;
        }
        try {
          setIsThinking(true);
          output = <span className="text-[#6f9c7e]">Thinking…</span>;

          const placeholderId = Math.random().toString(36).slice(2, 11);
          setHistory((prev) => [
            ...prev,
            {
              id: placeholderId,
              type: "out",
              content: output,
              timestamp: new Date(),
            },
          ]);

          const reply = await askGroq(trimmedCmd, activeToken);
          const safe = reply?.trim() || "(no response)";
          setHistory((prev) =>
            prev.map((e) =>
              e.id === placeholderId
                ? { ...e, content: <TerminalReply text={safe} /> }
                : e,
            ),
          );
          return;
        } catch (e: unknown) {
          const msg = e instanceof Error ? e.message : "Request failed";
          output = (
            <span className="whitespace-pre-wrap text-[#f5a3a3]">{msg}</span>
          );
        } finally {
          setIsThinking(false);
          if (turnstileSiteKey) {
            setTurnstileToken("");
            setTurnstileResetKey((k) => k + 1);
          }
        }
    }

    setTimeout(() => {
      setHistory((prev) => [
        ...prev,
        {
          id: Math.random().toString(36).substr(2, 9),
          type: "out",
          content: output,
          timestamp: new Date(),
        },
      ]);
    }, 100);
  };

  useEffect(() => {
    handleCommandRef.current = handleCommand;
  });

  const submitCommand = (e: React.FormEvent) => {
    e.preventDefault();
    void handleCommand(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (inputHistory.length === 0) return;
      const nextIndex =
        historyPointer === null
          ? inputHistory.length - 1
          : Math.max(0, historyPointer - 1);
      setHistoryPointer(nextIndex);
      setInput(inputHistory[nextIndex]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyPointer === null) return;
      const nextIndex = historyPointer + 1;
      if (nextIndex >= inputHistory.length) {
        setHistoryPointer(null);
        setInput("");
      } else {
        setHistoryPointer(nextIndex);
        setInput(inputHistory[nextIndex]);
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = Object.keys(COMMANDS).find((c) =>
        c.startsWith(input.toLowerCase()),
      );
      if (match) setInput(match);
    }
  };

  const canSend = Boolean(input.trim()) && !isThinking;

  const terminal = (
    <div
      className={
        isMaximized
          ? "fixed inset-4 z-[80]"
          : "relative mx-auto h-[440px] w-full max-w-3xl"
      }
    >
      {/* Beige CRT bezel */}
      <div className="flex h-full flex-col rounded-[22px] border border-[#cfc5ae] bg-[#e9e2d2] p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_28px_56px_-28px_rgba(0,0,0,0.45)] sm:p-3">
        <div className="flex shrink-0 items-center justify-between px-2 pb-2 pt-0.5">
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#5f584a]">
            Pragadeeswaran · CRT-26
          </span>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#5f584a]">
              80×24
            </span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#4fbf74] shadow-[0_0_6px_rgba(79,191,116,0.9)]"
            />
          </div>
        </div>

        {/* Phosphor screen */}
        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-[14px] border border-[#0a0f0c] bg-[#0b120d] shadow-[inset_0_0_48px_rgba(0,0,0,0.65),0_0_24px_rgba(126,232,154,0.16)]">
          {/* Scanlines + vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-[repeating-linear-gradient(0deg,rgba(180,255,200,0.05)_0px,rgba(180,255,200,0.05)_1px,transparent_1px,transparent_3px)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 bg-[radial-gradient(ellipse_at_center,transparent_60%,rgba(0,0,0,0.38)_100%)]"
          />

          {/* Screen status bar */}
          <div className="relative z-10 flex shrink-0 items-center justify-between gap-3 border-b border-[#1c3324] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5f9c72]">
            <span className="inline-flex min-w-0 items-center gap-2">
              <TerminalWindow size={12} className="shrink-0" />
              <span className="truncate">tty0 · pragadees@portfolio</span>
            </span>
            <button
              type="button"
              onClick={() => setIsMaximized(!isMaximized)}
              className="-my-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#6f9c7e] transition-colors hover:bg-[#16301f] hover:text-[#9df0b4] focus-visible:outline-[#9df0b4] active:scale-[0.96]"
              aria-label={isMaximized ? "Restore terminal" : "Maximize terminal"}
              aria-expanded={isMaximized}
            >
              {isMaximized ? <CornersIn size={14} /> : <CornersOut size={14} />}
            </button>
          </div>

          {/* Transcript */}
          <div
            ref={scrollRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            aria-label="Terminal output"
            tabIndex={0}
            className="relative z-10 min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 font-mono text-xs text-[#c9f5d6] focus-visible:outline-offset-[-2px] focus-visible:outline-[#9df0b4] md:text-sm"
            onClick={() => inputRef.current?.focus()}
          >
            <div className="mb-4 space-y-1 text-[#5f9c72]">
              <p>PRAGADEESWARAN OS v2.6 — 640K OK</p>
              <p>
                Type{" "}
                <span className="font-semibold text-[#9df0b4]">help</span> to
                get started, or ask anything about my work.
              </p>
            </div>

            <div className="space-y-3">
              {history.map((entry) => (
                <div key={entry.id} className="space-y-1 animate-fade-in">
                  {entry.type === "in" && (
                    <div className="flex items-baseline gap-2">
                      <Prompt />
                      <span className="font-semibold text-[#eafff0]">
                        {entry.content}
                      </span>
                    </div>
                  )}
                  {entry.type === "out" && (
                    <div className="ml-4 text-[#c9f5d6]">{entry.content}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {showVerification && turnstileSiteKey && (
            <div className="relative z-10 shrink-0 border-t border-[#1c3324] bg-[#0b120d] px-3 py-2 [&_.text-muted-foreground]:text-[#f5a3a3] [&_a]:text-[#eafff0]">
              <p className="font-mono text-[10px] text-[#9df0b4]">
                Verification required for AI answers
              </p>
              <TurnstileWidget
                key={turnstileResetKey}
                siteKey={turnstileSiteKey}
                onToken={handleTurnstileToken}
              />
            </div>
          )}

          {/* Composer */}
          <form
            ref={composerRef}
            onSubmit={submitCommand}
            className="relative z-10 flex shrink-0 items-center gap-2 border-t border-[#1c3324] bg-[#0e1a12]/80 px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
          >
            <CaretRight
              size={14}
              className="shrink-0 text-[#9df0b4]"
              aria-hidden="true"
            />
            <Prompt className="font-mono text-xs" />
            <input
              ref={inputRef}
              type="text"
              name="terminal-command"
              id="terminal-command"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => {
                window.setTimeout(() => {
                  composerRef.current?.scrollIntoView({
                    block: "nearest",
                    inline: "nearest",
                  });
                }, 300);
              }}
              aria-label="Terminal command input"
              className="min-h-11 min-w-0 flex-1 border-none bg-transparent font-mono text-base text-[#d9ffe4] caret-[#9df0b4] placeholder:text-[#6f9c7e] focus-visible:outline-offset-2 focus-visible:outline-[#9df0b4] md:text-sm"
              placeholder="Type a command…"
              disabled={isThinking}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck="false"
              enterKeyHint="send"
              inputMode="text"
            />
            <button
              type="submit"
              disabled={!canSend}
              aria-label="Run command"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#2a4a35] bg-[#16301f] text-[#9df0b4] transition-colors hover:border-[#3f6b4f] hover:text-[#c6ffd6] focus-visible:outline-[#9df0b4] active:scale-[0.96] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <PaperPlaneTilt size={16} />
            </button>
          </form>
        </div>

        <div className="flex shrink-0 items-center justify-between px-2 pt-2">
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#5f584a]">
            Model 26 · Phosphor P1
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#5f584a]">
            Vol. 26
          </span>
        </div>
      </div>
    </div>
  );

  if (isMaximized && typeof document !== "undefined") {
    return createPortal(terminal, document.body);
  }
  return terminal;
}
