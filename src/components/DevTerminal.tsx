"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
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
        <strong key={key} className="font-semibold text-foreground">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
      return (
        <code
          key={key}
          className="rounded bg-[var(--pastel-green-bg)] px-1 py-0.5 text-[var(--pastel-green-fg)]"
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
    <span className="block whitespace-pre-wrap text-foreground/80">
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
            {bullet ? (
              <span className="text-[var(--pastel-green-fg)]">• </span>
            ) : null}
            {heading ? (
              <strong className="font-semibold text-foreground">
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

export default function DevTerminal() {
  const [history, setHistory] = useState<Entry[]>([]);
  const [input, setInput] = useState("");
  const [isMaximized, setIsMaximized] = useState(false);
  const [inputHistory, setInputHistory] = useState<string[]>([]);
  const [historyPointer, setHistoryPointer] = useState<number | null>(null);
  const [isThinking, setIsThinking] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const composerRef = useRef<HTMLFormElement>(null);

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

  const askGroq = async (portfolioQuestion: string) => {
    const res = await fetch("/api/terminal", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ prompt: portfolioQuestion }),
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

  const handleCommand = async (cmd: string) => {
    const trimmedCmd = cmd.trim();
    if (!trimmedCmd) return;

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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
            {Object.entries(COMMANDS).map(([key, { desc, icon }]) => (
              <div
                key={key}
                className="flex items-center gap-3 p-2.5 rounded-lg bg-secondary/60 border border-border"
              >
                <span className="text-[var(--pastel-green-fg)] p-1.5 bg-[var(--pastel-green-bg)] rounded-md">
                  {icon}
                </span>
                <div className="flex flex-col">
                  <span className="font-semibold text-foreground">{key}</span>
                  <span className="text-xs text-muted-foreground">{desc}</span>
                </div>
              </div>
            ))}
          </div>
        );
        break;
      case "whoami":
        output = (
          <div className="p-4 bg-secondary/60 border border-border rounded-lg mt-2 space-y-1.5">
            <p className="font-display text-xl text-foreground">
              Pragadeeswaran K
            </p>
            <p className="text-muted-foreground leading-relaxed">
              AI/ML engineer and computer vision researcher building
              human-centered intelligent systems — from notebook experiments to
              production-ready products.
            </p>
          </div>
        );
        break;
      case "contact":
        output = (
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <a
              href="#contact"
              className="inline-flex min-h-6 items-center gap-2 py-1 text-foreground/80 hover:text-foreground transition-colors"
            >
              <Envelope size={16} /> <span>Contact form</span>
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
              className="inline-flex min-h-6 items-center gap-2 py-1 text-foreground/80 hover:text-foreground transition-colors"
            >
              <GithubLogo size={16} /> <span>GitHub</span>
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
              className="inline-flex min-h-6 items-center gap-2 py-1 text-foreground/80 hover:text-foreground transition-colors"
            >
              <LinkedinLogo size={16} /> <span>LinkedIn</span>
            </a>
          </div>
        );
        break;
      case "projects":
        output = (
          <div className="space-y-3 mt-2">
            <div className="flex items-start gap-3">
              <div className="mt-1.5 w-2 h-2 rounded-full bg-[var(--pastel-green-fg)]" />
              <div>
                <span className="font-semibold text-foreground">
                  Personal Portfolio
                </span>
                <p className="text-muted-foreground text-sm">
                  Next.js 16, React 19, Tailwind CSS. You are here.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-1.5 w-2 h-2 rounded-full bg-[var(--pastel-blue-fg)]" />
              <div>
                <span className="font-semibold text-foreground">
                  AI Research Tools
                </span>
                <p className="text-muted-foreground text-sm">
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
        try {
          setIsThinking(true);
          output = (
            <span className="text-muted-foreground">Thinking…</span>
          );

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

          const reply = await askGroq(trimmedCmd);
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
            <span className="text-[var(--pastel-red-fg)] whitespace-pre-wrap">
              {msg}
            </span>
          );
        } finally {
          setIsThinking(false);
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

  return (
    <div
      className={`
        relative flex flex-col overflow-hidden rounded-xl border border-border bg-card
        transition-[inset,height] duration-300 ease-[var(--ease-out)]
        ${isMaximized ? "fixed inset-4 z-[80] h-[calc(100dvh-2rem)]" : "w-full h-[380px] max-w-3xl mx-auto"}
      `}
    >
      {/* Faux-OS window chrome */}
      <div className="flex shrink-0 items-center justify-between px-4 py-2.5 bg-secondary/70 border-b border-border select-none">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5" aria-hidden>
            <div className="w-2.5 h-2.5 rounded-full bg-foreground/15" />
            <div className="w-2.5 h-2.5 rounded-full bg-foreground/15" />
            <div className="w-2.5 h-2.5 rounded-full bg-foreground/15" />
          </div>
          <div className="flex items-center gap-2 text-[11px] font-mono text-muted-foreground">
            <TerminalWindow size={13} />
            <span>pragadees@portfolio — zsh</span>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setIsMaximized(!isMaximized)}
          className="inline-flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground active:scale-[0.96]"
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
        className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 font-mono text-xs md:text-sm"
        onClick={() => inputRef.current?.focus()}
      >
        <div className="text-muted-foreground mb-4">
          Welcome. Type{" "}
          <span className="text-[var(--pastel-green-fg)] font-semibold">
            help
          </span>{" "}
          to get started, or ask anything about my work.
        </div>

        <div className="space-y-3">
          {history.map((entry) => (
            <div key={entry.id} className="space-y-1 animate-fade-in">
              {entry.type === "in" && (
                <div className="flex items-center gap-2 text-foreground">
                  <CaretRight
                    size={14}
                    className="text-[var(--pastel-green-fg)]"
                  />
                  <span className="font-semibold">{entry.content}</span>
                </div>
              )}
              {entry.type === "out" && (
                <div className="ml-5 text-foreground/80">{entry.content}</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Composer */}
      <form
        ref={composerRef}
        onSubmit={submitCommand}
        className="flex shrink-0 items-center gap-2 border-t border-border bg-secondary/40 px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      >
        <CaretRight
          size={14}
          className="shrink-0 text-[var(--pastel-green-fg)]"
        />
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
          className="min-h-11 min-w-0 flex-1 bg-transparent border-none text-base md:text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-offset-2"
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
          className="btn-primary h-10 w-10 shrink-0 !p-0"
        >
          <PaperPlaneTilt size={16} />
        </button>
      </form>
    </div>
  );
}
