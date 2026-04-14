import React, { useEffect, useRef, useState } from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import type { FigureMetadata, FigureBounds } from "../../data/figureMetadata";

interface FigureLightboxProps {
  pageComponent: React.ComponentType;
  bounds: FigureBounds;
  figure?: FigureMetadata;
  totalFigures?: number;
  label?: string;
  onClose: () => void;
}

export function FigureLightbox({
  pageComponent: PageComponent,
  bounds,
  figure,
  totalFigures = 19,
  label,
  onClose,
}: FigureLightboxProps) {
  const [isVisible, setIsVisible] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    requestAnimationFrame(() => setIsVisible(true));
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  // Max lightbox width (88vw or 800px)
  const maxW = Math.min(
    typeof window !== "undefined" ? window.innerWidth * 0.88 : 800,
    800,
  );

  // Scale page so the figure exactly fills maxW
  const figScale = maxW / bounds.width;
  const lightboxW = bounds.width * figScale;
  const lightboxH = bounds.height * figScale;

  // Initial TransformWrapper position: shift page so figure region is at (0,0)
  const initX = -bounds.left * figScale;
  const initY = -bounds.top * figScale;

  const fadeCls = isVisible ? "opacity-100" : "opacity-0";

  return (
    <div
      ref={backdropRef}
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center px-4"
      style={{
        backgroundColor: isVisible ? "rgba(10,18,35,0.95)" : "rgba(10,18,35,0)",
        transition: "background-color 220ms ease",
      }}
      onClick={(e) => {
        if (e.target === backdropRef.current) onClose();
      }}
    >
      {/* ── Header ── */}
      <div
        className={`flex w-full items-center justify-between pb-2 transition-opacity duration-200 ${fadeCls}`}
        style={{ maxWidth: lightboxW }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col gap-0.5 min-w-0">
          {figure ? (
            <>
              <span
                className="text-[9px] tracking-[1.4px] uppercase text-[#d4af37]"
                style={{ fontFamily: "Inter" }}
              >
                Figure {figure.number} of {totalFigures}
              </span>
              <span
                className="text-[13px] font-medium text-[#e6edf7] leading-snug truncate"
                style={{ fontFamily: "Inter" }}
              >
                {figure.title}
              </span>
            </>
          ) : (
            <span
              className="text-[13px] text-[#8ca0bc]"
              style={{ fontFamily: "Inter" }}
            >
              {label ?? "Diagram"}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          title="Close (Esc)"
          className="ml-4 flex h-7 w-7 flex-shrink-0 items-center justify-center bg-[#1f3b63] text-[#e6edf7] text-sm hover:bg-[#193250] hover:text-[#d4af37] transition-colors"
        >
          ✕
        </button>
      </div>

      {/* ── Figure viewport (overflow-hidden crops to figure area) ── */}
      <div
        className={`relative transition-opacity duration-200 ${fadeCls}`}
        style={{ width: lightboxW, height: lightboxH, overflow: "hidden" }}
        onClick={(e) => e.stopPropagation()}
      >
        <TransformWrapper
          initialScale={figScale}
          initialPositionX={initX}
          initialPositionY={initY}
          minScale={figScale * 0.5}
          maxScale={figScale * 6}
          limitToBounds={false}
          panning={{ velocityDisabled: true }}
        >
          {({ zoomIn, zoomOut, resetTransform }) => (
            <>
              {/* Zoom controls — bottom-right of figure */}
              <div className="absolute bottom-2 right-2 z-10 flex gap-1 opacity-60 hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    zoomOut();
                  }}
                  title="Zoom out"
                  className="flex h-7 w-7 items-center justify-center bg-[#1f3b63]/90 text-[#e6edf7] text-base hover:bg-[#193250] hover:text-[#d4af37] transition-colors shadow"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    resetTransform();
                  }}
                  title="Reset to figure view"
                  className="flex h-7 px-2 items-center justify-center bg-[#1f3b63]/90 text-[#e6edf7] text-[9px] tracking-wide hover:bg-[#193250] hover:text-[#d4af37] transition-colors shadow"
                  style={{ fontFamily: "Inter" }}
                >
                  FIT
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    zoomIn();
                  }}
                  title="Zoom in"
                  className="flex h-7 w-7 items-center justify-center bg-[#1f3b63]/90 text-[#e6edf7] text-base hover:bg-[#193250] hover:text-[#d4af37] transition-colors shadow"
                >
                  +
                </button>
              </div>

              <TransformComponent
                wrapperStyle={{ width: "100%", height: "100%", cursor: "grab" }}
                contentStyle={{ display: "flex", alignItems: "flex-start", justifyContent: "flex-start" }}
              >
                {/* The full page renders here; overflow is clipped to figure bounds by the parent */}
                <div style={{ width: 420, height: 595, flexShrink: 0, position: "relative" }}>
                  <PageComponent />
                </div>
              </TransformComponent>
            </>
          )}
        </TransformWrapper>
      </div>

      {/* ── Caption below figure ── */}
      {figure?.caption && (
        <div
          className={`flex w-full pt-2 transition-opacity duration-200 ${fadeCls}`}
          style={{ maxWidth: lightboxW }}
          onClick={(e) => e.stopPropagation()}
        >
          <p
            className="text-[10px] italic leading-relaxed text-[#7a8fa0]"
            style={{ fontFamily: "Inria Serif" }}
          >
            {figure.caption}
          </p>
        </div>
      )}

      {/* ── Hint ── */}
      <p
        className={`mt-2 text-[9px] text-[#3d5068] transition-opacity duration-200 ${fadeCls}`}
        style={{ fontFamily: "Inter" }}
      >
        Scroll to zoom · Drag to pan · Click outside to close
      </p>
    </div>
  );
}
