"use client";

import { useState, useEffect, useRef } from "react";
import {
  ArrowSquareOut,
  CaretLeft,
  CaretRight,
  CornersIn,
  CornersOut,
  DownloadSimple,
  MagnifyingGlassMinus,
  MagnifyingGlassPlus,
  Printer,
  X,
} from "@phosphor-icons/react";
import { PdfViewer } from "@/components/PdfViewer";
import { trackResumeDownload } from "@/lib/analytics";

type ResumeViewerProps = {
  pdfUrl: string;
  onClose: () => void;
  isMobile: boolean;
};

export function ResumeViewer({
  pdfUrl,
  onClose,
  isMobile,
}: ResumeViewerProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(1);
  const [pageNumber, setPageNumber] = useState(1);
  const [numPages, setNumPages] = useState(1);

  const exitFullscreen = async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch (err) {
      console.error("Failed to exit fullscreen:", err);
    }
  };

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && isFullscreen) {
        exitFullscreen();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFullscreen]);

  useEffect(() => {
    function handleFullscreenChange() {
      setIsFullscreen(!!document.fullscreenElement);
    }

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const enterFullscreen = async () => {
    if (containerRef.current) {
      try {
        await containerRef.current.requestFullscreen();
      } catch (err) {
        console.error("Failed to enter fullscreen:", err);
      }
    }
  };

  const toggleFullscreen = () => {
    if (isFullscreen) {
      exitFullscreen();
    } else {
      enterFullscreen();
    }
  };

  const handlePrint = () => {
    try {
      const printWindow = window.open(pdfUrl);
      if (printWindow) {
        printWindow.focus();
        printWindow.addEventListener("load", () => {
          printWindow.print();
        });
      } else {
        window.print();
      }
    } catch {
      window.print();
    }
  };

  const buttonClass =
    "inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-mono uppercase tracking-[0.08em] text-foreground transition-colors duration-150 hover:border-foreground/40 hover:bg-secondary active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background";
  const compactButtonClass =
    "inline-flex items-center justify-center rounded-lg border border-border bg-card p-1.5 text-xs text-foreground transition-colors duration-150 hover:border-foreground/40 hover:bg-secondary active:scale-[0.96] focus:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-40";

  const MIN_ZOOM = 0.8;
  const MAX_ZOOM = 2;
  const ZOOM_STEP = 0.2;

  const canZoomOut = zoom > MIN_ZOOM;
  const canZoomIn = zoom < MAX_ZOOM;
  const zoomDisplay = Math.round(zoom * 100);
  const hasMultiplePages = numPages > 1;

  return (
    <div ref={containerRef} className="flex flex-col h-full w-full">
      <div className="flex items-center justify-between gap-1 sm:gap-2 p-1.5 sm:p-3 border-b border-border bg-background flex-shrink-0">
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <div className="min-w-0 mr-2 flex items-baseline gap-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Doc</span>
            <h3 className="font-display italic text-base sm:text-lg text-foreground">Résumé</h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {hasMultiplePages && (
            <div className="hidden sm:flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-mono text-foreground">
              <button
                onClick={() => setPageNumber((prev) => Math.max(1, prev - 1))}
                disabled={pageNumber === 1}
                className={compactButtonClass}
                aria-label="Previous page"
              >
                <CaretLeft className="h-3.5 w-3.5" />
              </button>
              <span className="px-1.5">
                Page {pageNumber} / {numPages}
              </span>
              <button
                onClick={() => setPageNumber((prev) => Math.min(numPages, prev + 1))}
                disabled={pageNumber === numPages}
                className={compactButtonClass}
                aria-label="Next page"
              >
                <CaretRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          <div className="hidden sm:flex items-center gap-1 rounded-md border border-border bg-background px-2.5 py-1.5 text-xs font-mono text-foreground">
            <button
              onClick={() => setZoom((prev) => Math.max(MIN_ZOOM, parseFloat((prev - ZOOM_STEP).toFixed(2))))}
              disabled={!canZoomOut}
              className={compactButtonClass}
              aria-label="Zoom out"
            >
              <MagnifyingGlassMinus className="h-3.5 w-3.5" />
            </button>
            <span className="px-1.5 min-w-[3.5rem] text-center tabular-nums">{zoomDisplay}%</span>
            <button
              onClick={() => setZoom((prev) => Math.min(MAX_ZOOM, parseFloat((prev + ZOOM_STEP).toFixed(2))))}
              disabled={!canZoomIn}
              className={compactButtonClass}
              aria-label="Zoom in"
            >
              <MagnifyingGlassPlus className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Print */}
          <button onClick={handlePrint} className={buttonClass} aria-label="Print">
            <Printer className="h-4 w-4" />
            {!isMobile && <span className="hidden sm:inline">Print</span>}
          </button>

          {/* Fullscreen */}
          <button onClick={toggleFullscreen} className={buttonClass} aria-label="Toggle fullscreen">
            {isFullscreen ? <CornersIn className="h-4 w-4" /> : <CornersOut className="h-4 w-4" />}
          </button>

          {/* External link */}
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClass}
            aria-label="Open in new tab"
          >
            <ArrowSquareOut className="h-4 w-4" />
          </a>

          {/* Download */}
          <a
            href={pdfUrl}
            download="Pragadeeswaran_K_Resume.pdf"
            className={buttonClass}
            aria-label="Download PDF"
            onClick={() => trackResumeDownload("resume_modal_toolbar")}
          >
            <DownloadSimple className="h-4 w-4" />
          </a>

          {/* Close button */}
          <button
            onClick={onClose}
            className={buttonClass}
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative flex-1 overflow-hidden bg-secondary min-h-0">
        <PdfViewer
          file={pdfUrl}
          pageNumber={pageNumber}
          scale={zoom}
          loadingLabel="Loading resume..."
          onLoadSuccess={({ numPages }) => {
            setNumPages(numPages);
            setPageNumber((prev) => Math.min(prev, numPages));
          }}
          className="h-full"
        />
      </div>

      {isMobile && (
        <div className="p-2 border-t border-border bg-background flex-shrink-0">
          <div className="flex gap-2">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary flex-1"
            >
              <ArrowSquareOut className="h-4 w-4" />
              Open
            </a>
            <a
              href={pdfUrl}
              download="Pragadeeswaran_K_Resume.pdf"
              className="btn-secondary flex-1"
              onClick={() => trackResumeDownload("resume_modal_mobile")}
            >
              <DownloadSimple className="h-4 w-4" />
              Download
            </a>
          </div>
          <div className="mt-2 flex flex-col gap-2">
            {hasMultiplePages && (
              <div className="flex items-center justify-between gap-2 rounded-md border border-border bg-background px-3 py-2 font-mono text-xs text-foreground">
                <button
                  type="button"
                  onClick={() => setPageNumber((prev) => Math.max(1, prev - 1))}
                  disabled={pageNumber === 1}
                  className={compactButtonClass}
                  aria-label="Previous page"
                >
                  <CaretLeft className="h-3.5 w-3.5" />
                </button>
                <span className="tabular-nums">
                  Page {pageNumber} / {numPages}
                </span>
                <button
                  type="button"
                  onClick={() => setPageNumber((prev) => Math.min(numPages, prev + 1))}
                  disabled={pageNumber === numPages}
                  className={compactButtonClass}
                  aria-label="Next page"
                >
                  <CaretRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
            <div className="flex items-center justify-between gap-2 rounded-md border border-border bg-background px-3 py-2 font-mono text-xs text-foreground">
              <button
                type="button"
                onClick={() => setZoom((prev) => Math.max(MIN_ZOOM, parseFloat((prev - ZOOM_STEP).toFixed(2))))}
                disabled={!canZoomOut}
                className={compactButtonClass}
                aria-label="Zoom out"
              >
                <MagnifyingGlassMinus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[3.5rem] text-center tabular-nums">{zoomDisplay}%</span>
              <button
                type="button"
                onClick={() => setZoom((prev) => Math.min(MAX_ZOOM, parseFloat((prev + ZOOM_STEP).toFixed(2))))}
                disabled={!canZoomIn}
                className={compactButtonClass}
                aria-label="Zoom in"
              >
                <MagnifyingGlassPlus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

