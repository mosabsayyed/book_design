import React, { useEffect, useRef, useState } from "react";
import {
  TransformComponent,
  TransformWrapper,
} from "react-zoom-pan-pinch";
import type { FigureMetadata } from "../../data/figureMetadata";

interface FigureViewerProps {
  figure: FigureMetadata;
  pageComponent: () => React.ReactElement;
  onClose: () => void;
  onNavigate?: (pageIndex: number) => void;
}

export function FigureViewer({
  figure,
  pageComponent: PageComponent,
  onClose,
  onNavigate,
}: FigureViewerProps) {
  const [isVisible, setIsVisible] = useState(false);
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    requestAnimationFrame(() => setIsVisible(true));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === backdropRef.current) onClose();
  };

  const fadeCls = isVisible ? "opacity-100" : "opacity-0";

  return (
    <div
      ref={backdropRef}
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{
        backgroundColor: isVisible ? "rgba(10,18,35,0.93)" : "rgba(10,18,35,0)",
        transition: "background-color 250ms ease",
      }}
    >
      {/* Header */}
      <div
        className={`flex w-full max-w-4xl items-center justify-between px-4 py-2 transition-opacity duration-200 ${fadeCls}`}
      >
        <div className="flex flex-col gap-0.5">
          <span
            className="text-[10px] tracking-[1.2px] uppercase text-[#d4af37]"
            style={{ fontFamily: "Public Sans" }}
          >
            {figure.number > 0 ? `Figure ${figure.number} of 19` : "Page View"}
          </span>
          <span
            className="text-[13px] font-medium text-[#e6edf7]"
            style={{ fontFamily: "Inter" }}
          >
            {figure.title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {onNavigate && (
            <button
              type="button"
              onClick={() => {
                onNavigate(figure.pageIndex);
                onClose();
              }}
              className="h-7 px-3 bg-[#1f3b63] text-[#d4af37] text-[10px] tracking-wide hover:bg-[#2a4f80] transition-colors"
              style={{ fontFamily: "Inter" }}
            >
              GO TO PAGE
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            title="Close (ESC)"
            className="flex h-7 w-7 items-center justify-center bg-[#1f3b63] text-[#e6edf7] text-sm hover:bg-[#193250] hover:text-[#d4af37] transition-colors"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Main zoom/pan area */}
      <div
        className={`relative transition-opacity duration-200 ${fadeCls}`}
        style={{
          width: "min(92vw, 860px)",
          height: "min(78vh, 720px)",
        }}
      >
        <TransformWrapper
          initialScale={1.5}
          minScale={0.5}
          maxScale={6}
          centerOnInit
          limitToBounds={false}
          panning={{ velocityDisabled: true }}
        >
          {({ zoomIn, zoomOut, resetTransform }) => (
            <div className="relative h-full w-full">
              {/* Zoom controls */}
              <div className="absolute right-2 top-2 z-10 flex gap-1">
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); zoomOut(); }}
                  title="Zoom Out"
                  className="flex h-7 w-7 items-center justify-center bg-[#1f3b63]/90 text-[#e6edf7] text-sm hover:bg-[#193250] hover:text-[#d4af37] transition-colors shadow"
                >
                  −
                </button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); resetTransform(); }}
                  title="Fit to screen"
                  className="flex h-7 px-2 items-center justify-center bg-[#1f3b63]/90 text-[#e6edf7] text-[9px] tracking-wide hover:bg-[#193250] hover:text-[#d4af37] transition-colors shadow"
                  style={{ fontFamily: "Inter" }}
                >
                  FIT
                </button>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); zoomIn(); }}
                  title="Zoom In"
                  className="flex h-7 w-7 items-center justify-center bg-[#1f3b63]/90 text-[#e6edf7] text-sm hover:bg-[#193250] hover:text-[#d4af37] transition-colors shadow"
                >
                  +
                </button>
              </div>

              <TransformComponent
                wrapperStyle={{ width: "100%", height: "100%", cursor: "grab" }}
                contentStyle={{ display: "flex", alignItems: "center", justifyContent: "center" }}
              >
                <div
                  style={{
                    width: 420,
                    height: 595,
                    position: "relative",
                    flexShrink: 0,
                    boxShadow: "0 8px 48px rgba(0,0,0,0.7)",
                  }}
                >
                  <PageComponent />
                </div>
              </TransformComponent>
            </div>
          )}
        </TransformWrapper>
      </div>

      {/* Caption */}
      {figure.caption && (
        <div
          className={`flex w-full max-w-4xl items-center px-4 py-2 transition-opacity duration-200 ${fadeCls}`}
        >
          <p
            className="text-[10px] italic text-[#7a8fa0] leading-relaxed"
            style={{ fontFamily: "Inria Serif" }}
          >
            {figure.caption}
          </p>
        </div>
      )}
    </div>
  );
}
