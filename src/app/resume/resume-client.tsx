"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { isMobileDevice } from "@/lib/utils";
import {
  ArrowLeft,
  ArrowSquareOut,
  CaretLeft,
  CaretRight,
  DownloadSimple,
  MagnifyingGlassMinus,
  MagnifyingGlassPlus,
  Printer,
} from "@phosphor-icons/react";
import { PdfViewer } from "@/components/PdfViewer";
import { cn } from "@/lib/utils";
import { trackResumeDownload } from "@/lib/analytics";

const TOOLBAR_BTN =
  "shrink-0 inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-mono uppercase tracking-[0.08em] text-muted-foreground hover:border-foreground/40 hover:text-foreground transition-colors duration-150 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed";

const STEPPER =
  "rounded-lg border border-border bg-card p-1.5 text-foreground hover:border-foreground/40 transition-colors duration-150 active:scale-[0.96] disabled:opacity-30 disabled:cursor-not-allowed";

export default function ResumeClient({
  onBack: onBackOverride,
}: {
  onBack?: () => void;
} = {}) {
  const router = useRouter();
  const isMobile = isMobileDevice();
  const [zoom, setZoom] = useState(1);
  const [pageNumber, setPageNumber] = useState(1);
  const [numPages, setNumPages] = useState(1);

  const pdfUrl = "/resume.pdf";
  const MIN_ZOOM = 0.8;
  const MAX_ZOOM = 2;
  const ZOOM_STEP = 0.2;

  const canZoomOut = zoom > MIN_ZOOM;
  const canZoomIn = zoom < MAX_ZOOM;
  const zoomDisplay = Math.round(zoom * 100);
  const hasMultiplePages = numPages > 1;

  function onPrint() {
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
  }

  function onBack() {
    if (onBackOverride) {
      onBackOverride();
      return;
    }
    try {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        router.push("/");
      }
    } catch {
      router.push("/");
    }
  }

  const pageStepper = hasMultiplePages && (
    <div className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-1.5 py-1 font-mono text-[11px] tracking-[0.14em] text-muted-foreground">
      <button
        type="button"
        onClick={() => setPageNumber((prev) => Math.max(1, prev - 1))}
        disabled={pageNumber === 1}
        aria-label="Previous page"
        className={STEPPER}
      >
        <CaretLeft className="h-3 w-3" />
      </button>
      <span className="px-1 tabular-nums text-foreground">
        {String(pageNumber).padStart(2, "0")} / {String(numPages).padStart(2, "0")}
      </span>
      <button
        type="button"
        onClick={() => setPageNumber((prev) => Math.min(numPages, prev + 1))}
        disabled={pageNumber === numPages}
        aria-label="Next page"
        className={STEPPER}
      >
        <CaretRight className="h-3 w-3" />
      </button>
    </div>
  );

  const zoomStepper = (
    <div className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-1.5 py-1 font-mono text-[11px] tracking-[0.14em] text-muted-foreground">
      <button
        type="button"
        onClick={() =>
          setZoom((prev) =>
            Math.max(MIN_ZOOM, parseFloat((prev - ZOOM_STEP).toFixed(2))),
          )
        }
        disabled={!canZoomOut}
        aria-label="Zoom out"
        className={STEPPER}
      >
        <MagnifyingGlassMinus className="h-3 w-3" />
      </button>
      <span className="px-1 min-w-[2.5rem] text-center tabular-nums text-foreground">
        {zoomDisplay}%
      </span>
      <button
        type="button"
        onClick={() =>
          setZoom((prev) =>
            Math.min(MAX_ZOOM, parseFloat((prev + ZOOM_STEP).toFixed(2))),
          )
        }
        disabled={!canZoomIn}
        aria-label="Zoom in"
        className={STEPPER}
      >
        <MagnifyingGlassPlus className="h-3 w-3" />
      </button>
    </div>
  );

  const mobileControls = (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2">
        <a
          href={pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(TOOLBAR_BTN, "px-3 py-2.5")}
        >
          <ArrowSquareOut className="h-3.5 w-3.5" />
          Open
        </a>
        <a
          href={pdfUrl}
          download="Pragadeeswaran_K_Resume.pdf"
          onClick={() => trackResumeDownload("resume_page_mobile")}
          className={cn(TOOLBAR_BTN, "px-3 py-2.5")}
        >
          <DownloadSimple className="h-3.5 w-3.5" />
          Download
        </a>
      </div>

      <div className="flex items-center justify-between gap-2">
        {pageStepper ?? <div />}
        {zoomStepper}
      </div>
    </div>
  );

  return (
    <div
      className={cn(
        "bg-background text-foreground",
        isMobile ? "pb-4" : "",
      )}
    >
      {/* Editorial top bar */}
      <div className="site-container sticky top-0 z-10 py-3 sm:py-4">
        <div className="rounded-xl border border-border bg-background/85 backdrop-blur-md">
          <div className="flex items-center justify-between gap-3 px-3 sm:px-5 py-2.5 sm:py-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={onBack}
                aria-label="Back to site"
                className={cn(TOOLBAR_BTN, "px-2.5 py-1.5")}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Back</span>
              </button>
              <div className="hidden xl:flex items-baseline gap-3 min-w-0">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground tabular-nums">
                  §
                </span>
                <span className="font-display italic text-xl leading-none truncate">
                  Resume
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  — PRAGADEESWARAN K
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap">
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open résumé PDF in a new tab"
                className={TOOLBAR_BTN}
              >
                <ArrowSquareOut className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Open</span>
              </a>
              <a
                href={pdfUrl}
                download="Pragadeeswaran_K_Resume.pdf"
                aria-label="Download résumé PDF"
                onClick={() => trackResumeDownload("resume_page_toolbar")}
                className={TOOLBAR_BTN}
              >
                <DownloadSimple className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Download</span>
              </a>
              <button
                type="button"
                onClick={onPrint}
                className={TOOLBAR_BTN}
                aria-label="Print"
              >
                <Printer className="h-3.5 w-3.5" />
                <span className="hidden md:inline">Print</span>
              </button>
              {hasMultiplePages && (
                <div className="hidden sm:block">{pageStepper}</div>
              )}
              <div className="hidden sm:block">{zoomStepper}</div>
            </div>
          </div>
        </div>
      </div>

      {/* PDF surface */}
      <div className="site-container pb-6">
        <div
          className={cn(
            "relative w-full overflow-hidden rounded-xl border border-border bg-secondary/60",
            isMobile
              ? "h-[64svh] min-h-[420px] max-h-[540px]"
              : "h-[calc(100dvh-5.5rem)]",
          )}
        >
          <PdfViewer
            file={pdfUrl}
            pageNumber={pageNumber}
            scale={zoom}
            loadingLabel="Loading resume…"
            onLoadSuccess={({ numPages }) => {
              setNumPages(numPages);
              setPageNumber((prev) => Math.min(prev, numPages));
            }}
            className="h-full"
          />
        </div>
      </div>

      {/* Mobile bottom dock */}
      {isMobile && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-background/95 backdrop-blur-md px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4 sm:hidden">
          {mobileControls}
        </div>
      )}
    </div>
  );
}
