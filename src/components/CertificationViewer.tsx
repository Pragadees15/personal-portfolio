"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowSquareOut,
  CaretLeft,
  CaretRight,
  CheckCircle,
  CornersIn,
  CornersOut,
  DownloadSimple,
  FileText,
  MagnifyingGlassMinus,
  MagnifyingGlassPlus,
  WarningCircle,
  X,
} from "@phosphor-icons/react";

import { PdfViewer } from "@/components/PdfViewer";
import { CertLogo, type CertificationCategory } from "@/components/CertLogo";
import { useFocusTrap } from "@/hooks/useFocusTrap";
import { cn } from "@/lib/utils";
import type { CertificationItem } from "@/data/resume";

export type ViewerCertification = CertificationItem & {
  category: CertificationCategory;
};

type CertificationViewerProps = {
  items: ViewerCertification[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

const MIN_ZOOM = 0.7;
const MAX_ZOOM = 2;
const ZOOM_STEP = 0.2;

const ICON_BUTTON =
  "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors duration-150 hover:border-foreground/40 hover:bg-secondary active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-35";

function validityLabel(cert: CertificationItem) {
  if (!cert.expires) return "—";
  if (cert.expires.toLowerCase() === "no expiry") return "No expiry";
  return cert.expired ? `Expired ${cert.expires}` : `Valid until ${cert.expires}`;
}

export function CertificationViewer({
  items,
  index,
  onIndexChange,
  onClose,
}: CertificationViewerProps) {
  const active = items[index];
  const dialogRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  useFocusTrap(dialogRef, true);

  const [zoom, setZoom] = useState(1);
  const [pageNumber, setPageNumber] = useState(1);
  const [numPages, setNumPages] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeLink = active?.link;
  const [prevLink, setPrevLink] = useState(activeLink);
  if (prevLink !== activeLink) {
    setPrevLink(activeLink);
    setZoom(1);
    setPageNumber(1);
    setNumPages(1);
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else {
          onClose();
        }
      } else if (e.key === "ArrowLeft" && index > 0) {
        onIndexChange(index - 1);
      } else if (e.key === "ArrowRight" && index < items.length - 1) {
        onIndexChange(index + 1);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, items.length, onIndexChange, onClose]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    function onFullscreenChange() {
      setIsFullscreen(!!document.fullscreenElement);
    }
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  if (!active) return null;

  const hasLink = !!active.link;
  const canZoomOut = zoom > MIN_ZOOM;
  const canZoomIn = zoom < MAX_ZOOM;
  const zoomDisplay = Math.round(zoom * 100);
  const hasMultiplePages = numPages > 1;

  const zoomOut = () =>
    setZoom((prev) =>
      Math.max(MIN_ZOOM, parseFloat((prev - ZOOM_STEP).toFixed(2))),
    );
  const zoomIn = () =>
    setZoom((prev) =>
      Math.min(MAX_ZOOM, parseFloat((prev + ZOOM_STEP).toFixed(2))),
    );

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (stageRef.current) {
        await stageRef.current.requestFullscreen();
      }
    } catch {
      // Fullscreen can be blocked by the browser; the viewer still works inline.
    }
  };

  const statusChip = active.expired ? (
    <span className="chip-red">
      <WarningCircle className="h-3 w-3" />
      Expired
    </span>
  ) : (
    <span className="chip-accent">
      <CheckCircle className="h-3 w-3" />
      Verified
    </span>
  );

  return createPortal(
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={`Certificate viewer — ${active.title}`}
      className="fixed inset-0 z-[100] flex flex-col bg-background outline-none animate-fade-in"
    >
      {/* Top bar */}
      <header className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="section-label hidden sm:inline">Certificate</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground tabular-nums">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(items.length).padStart(2, "0")}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onIndexChange(index - 1)}
            disabled={index === 0}
            aria-label="Previous certificate"
            className={ICON_BUTTON}
          >
            <CaretLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onIndexChange(index + 1)}
            disabled={index === items.length - 1}
            aria-label="Next certificate"
            className={ICON_BUTTON}
          >
            <CaretRight className="h-4 w-4" />
          </button>

          <span aria-hidden className="mx-1 hidden h-5 w-px bg-border sm:block" />

          <div className="hidden items-center gap-1 sm:flex">
            <button
              type="button"
              onClick={zoomOut}
              disabled={!canZoomOut}
              aria-label="Zoom out"
              className={ICON_BUTTON}
            >
              <MagnifyingGlassMinus className="h-4 w-4" />
            </button>
            <span className="w-12 text-center font-mono text-[11px] tabular-nums text-muted-foreground">
              {zoomDisplay}%
            </span>
            <button
              type="button"
              onClick={zoomIn}
              disabled={!canZoomIn}
              aria-label="Zoom in"
              className={ICON_BUTTON}
            >
              <MagnifyingGlassPlus className="h-4 w-4" />
            </button>
          </div>

          <span aria-hidden className="mx-1 hidden h-5 w-px bg-border sm:block" />

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label="Toggle fullscreen"
            className={cn(ICON_BUTTON, "hidden sm:inline-flex")}
          >
            {isFullscreen ? (
              <CornersIn className="h-4 w-4" />
            ) : (
              <CornersOut className="h-4 w-4" />
            )}
          </button>

          {hasLink && (
            <>
              <a
                href={active.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open in new tab"
                className={ICON_BUTTON}
              >
                <ArrowSquareOut className="h-4 w-4" />
              </a>
              <a
                href={active.link}
                download
                aria-label="Download PDF"
                className={ICON_BUTTON}
              >
                <DownloadSimple className="h-4 w-4" />
              </a>
            </>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={ICON_BUTTON}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Body */}
      <div className="flex min-h-0 flex-1">
        {/* Sidebar */}
        <aside className="hidden w-[320px] shrink-0 flex-col border-r border-border lg:flex">
          <div className="shrink-0 border-b border-border p-6">
            <div className="flex items-center gap-3">
              <CertLogo category={active.category} size={40} />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {active.issuer ?? "Credential"}
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  Certification
                </p>
              </div>
            </div>

            <h2 className="mt-4 font-display text-2xl italic leading-tight">
              {active.title}
            </h2>

            <div className="mt-3">{statusChip}</div>

            <dl className="mt-5 space-y-2.5">
              {active.issued && (
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    Issued
                  </dt>
                  <dd className="font-mono text-[11px] text-foreground">
                    {active.issued}
                  </dd>
                </div>
              )}
              {active.expires && (
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    Validity
                  </dt>
                  <dd className="font-mono text-[11px] text-foreground">
                    {validityLabel(active)}
                  </dd>
                </div>
              )}
              {active.credentialId && (
                <div className="flex items-baseline justify-between gap-3">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    {active.credentialVia ?? "ID"}
                  </dt>
                  <dd className="break-all text-right font-mono text-[11px] text-foreground">
                    {active.credentialId}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto p-3">
            <p className="px-3 pb-2 pt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
              All credentials · {items.length}
            </p>
            <ul className="space-y-0.5">
              {items.map((item, i) => (
                <li key={item.title}>
                  <button
                    type="button"
                    onClick={() => onIndexChange(i)}
                    aria-current={i === index ? "true" : undefined}
                    className={cn(
                      "flex w-full items-baseline gap-3 rounded-lg px-3 py-2 text-left transition-colors duration-150",
                      i === index
                        ? "bg-secondary text-foreground"
                        : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground",
                    )}
                  >
                    <span className="font-mono text-[10px] tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-base italic leading-tight">
                      {item.title}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Stage */}
        <div
          ref={stageRef}
          className="relative flex min-h-0 flex-1 flex-col bg-secondary/60"
        >
          {hasLink ? (
            <PdfViewer
              file={active.link!}
              pageNumber={pageNumber}
              scale={zoom}
              loadingLabel="Loading certificate..."
              onLoadSuccess={({ numPages: total }) => {
                setNumPages(total);
                setPageNumber((prev) => Math.min(prev, total));
              }}
              className="h-full w-full"
              fitToContainer
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
              <FileText className="h-8 w-8 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">
                No PDF is attached to this credential yet.
              </p>
            </div>
          )}

          {hasMultiplePages && (
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 font-mono text-[11px] text-foreground shadow-sm">
              <button
                type="button"
                onClick={() => setPageNumber((prev) => Math.max(1, prev - 1))}
                disabled={pageNumber === 1}
                aria-label="Previous page"
                className="inline-flex h-6 w-6 items-center justify-center rounded-md hover:bg-secondary disabled:opacity-35"
              >
                <CaretLeft className="h-3.5 w-3.5" />
              </button>
              <span className="tabular-nums">
                Page {pageNumber} / {numPages}
              </span>
              <button
                type="button"
                onClick={() =>
                  setPageNumber((prev) => Math.min(numPages, prev + 1))
                }
                disabled={pageNumber === numPages}
                aria-label="Next page"
                className="inline-flex h-6 w-6 items-center justify-center rounded-md hover:bg-secondary disabled:opacity-35"
              >
                <CaretRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile footer */}
      <footer className="shrink-0 border-t border-border bg-background lg:hidden">
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <div className="min-w-0">
            <p className="truncate font-display text-base italic leading-tight">
              {active.title}
            </p>
            <p className="mt-0.5 truncate font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
              {[active.issuer, active.issued].filter(Boolean).join(" · ")}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={zoomOut}
              disabled={!canZoomOut}
              aria-label="Zoom out"
              className={ICON_BUTTON}
            >
              <MagnifyingGlassMinus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={zoomIn}
              disabled={!canZoomIn}
              aria-label="Zoom in"
              className={ICON_BUTTON}
            >
              <MagnifyingGlassPlus className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="flex gap-1.5 overflow-x-auto border-t border-border px-4 py-2.5">
          {items.map((item, i) => (
            <button
              key={item.title}
              type="button"
              onClick={() => onIndexChange(i)}
              aria-current={i === index ? "true" : undefined}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors duration-150",
                i === index
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground",
              )}
            >
              {String(i + 1).padStart(2, "0")} · {item.title}
            </button>
          ))}
        </div>
      </footer>
    </div>,
    document.body,
  );
}
