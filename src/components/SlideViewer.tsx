import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

type SlideViewerProps = {
  /** Shown in alt texts and labels, e.g. "IMPADY" */
  name: string;
  /** Folder in /public holding 01.webp, 02.webp, … */
  folder: string;
  /** Number of slides in the folder */
  slides: number;
};

const slideSrc = (folder: string, i: number) => `${folder}/${String(i + 1).padStart(2, "0")}.webp`;

/**
 * Case-study deck made of slide images.
 * Tap/click the right half for the next slide, the left half to go back.
 * Also: swipe, keyboard arrows, full-screen view.
 */
const SlideViewer = ({ name, folder, slides }: SlideViewerProps) => {
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const swiped = useRef(false);

  const go = useCallback((delta: number) => {
    setIndex((i) => Math.min(slides - 1, Math.max(0, i + delta)));
  }, [slides]);

  // Preload the neighbouring slides so navigation feels instant
  useEffect(() => {
    [index - 1, index + 1].filter((i) => i >= 0 && i < slides).forEach((i) => {
      const img = new Image();
      img.src = slideSrc(folder, i);
    });
  }, [index, folder, slides]);

  // Full screen: lock page scroll, close with Escape, arrows navigate
  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreen(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [fullscreen, go]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    swiped.current = false;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 40) {
      swiped.current = true;
      go(dx < 0 ? 1 : -1);
    }
  };
  // A swipe also fires a click on the tap zone underneath; ignore that click
  const onZoneClick = (delta: number) => {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    go(delta);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };

  const isFirst = index === 0;
  const isLast = index === slides - 1;

  const stage = (large: boolean) => (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${name} case study`}
      onKeyDown={onKeyDown}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="group relative w-full select-none overflow-hidden bg-black"
      style={{ aspectRatio: "16/9", borderRadius: large ? 0 : 12 }}
    >
      <img
        src={slideSrc(folder, index)}
        alt={`${name} case study, slide ${index + 1} of ${slides}`}
        loading={index === 0 && !large ? "lazy" : "eager"}
        decoding="async"
        draggable={false}
        className="absolute inset-0 h-full w-full object-contain"
      />

      {/* Tap zones: left half = back, right half = next */}
      <button
        type="button"
        aria-label="Previous slide"
        disabled={isFirst}
        onClick={() => onZoneClick(-1)}
        className="absolute inset-y-0 left-0 w-1/2 cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/70"
      >
        {!isFirst && (
          <span aria-hidden="true" className="absolute left-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white opacity-70 transition-opacity md:opacity-0 md:group-hover:opacity-100">
            <ChevronLeft className="h-5 w-5" />
          </span>
        )}
      </button>
      <button
        type="button"
        aria-label="Next slide"
        disabled={isLast}
        onClick={() => onZoneClick(1)}
        className="absolute inset-y-0 right-0 w-1/2 cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/70"
      >
        {!isLast && (
          <span aria-hidden="true" className="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full bg-black/40 text-white opacity-70 transition-opacity md:opacity-0 md:group-hover:opacity-100">
            <ChevronRight className="h-5 w-5" />
          </span>
        )}
      </button>

      {/* Slide counter */}
      <div aria-live="polite" className="pointer-events-none absolute bottom-2 right-2 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white tabular-nums">
        {index + 1} / {slides}
      </div>

      {/* Full screen open/close */}
      <button
        type="button"
        aria-label={large ? "Close full screen" : "View full screen"}
        onClick={() => setFullscreen(!large)}
        className="absolute bottom-0 left-0 flex h-11 w-11 items-center justify-center text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/70"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-black/60">
          {large ? <X className="h-4 w-4" /> : <Maximize2 className="h-3.5 w-3.5" />}
        </span>
      </button>
    </div>
  );

  return (
    <>
      {stage(false)}
      {fullscreen && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${name} case study, full screen`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
        >
          <div className="w-full" style={{ maxWidth: "calc(100vh * 16 / 9)" }}>
            {stage(true)}
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

export default SlideViewer;
