import { useState } from "react";
import { ZoomIn, PlayCircle } from "lucide-react";
import { FIGURES } from "../../data/figureMetadata";
import type { FigureMetadata } from "../../data/figureMetadata";
import { videoContentData } from "../../data/videoContent";
import type { VideoContent } from "../../types/multimedia";

interface FigureGalleryProps {
  onViewFigure: (figure: FigureMetadata) => void;
  onNavigate: (pageIndex: number) => void;
  onPlayVideo: (video: VideoContent) => void;
  onClose: () => void;
}

export function FigureGallery({ onViewFigure, onNavigate, onPlayVideo, onClose }: FigureGalleryProps) {
  const [tab, setTab] = useState<"figures" | "videos">("figures");
  const videos = Object.values(videoContentData);

  return (
    <div>
      {/* Tab bar — matches TOC header style */}
      <div className="flex gap-5 border-b border-neutral-800 px-4 pb-0 pt-1">
        {(["figures", "videos"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`pb-2 text-[10px] font-bold uppercase tracking-widest transition-colors border-b-2 ${
              tab === t
                ? "border-[#d4af37] text-[#d4af37]"
                : "border-transparent text-neutral-600 hover:text-neutral-400"
            }`}
            style={{ fontFamily: "Inter" }}
          >
            {t === "figures" ? "Figures" : "Videos"}
          </button>
        ))}
      </div>

      <div className="max-h-[60vh] overflow-y-auto px-2.5 pb-4 pt-1">
        {/* ── Figures tab ── */}
        {tab === "figures" && (
          <div className="space-y-px mt-1">
            {FIGURES.map((fig) => (
              <button
                key={fig.number}
                type="button"
                onClick={() => { onNavigate(fig.pageIndex); onClose(); }}
                className="group flex w-full items-start gap-2.5 rounded px-2.5 py-1.5 text-left transition-colors hover:bg-neutral-800/60"
              >
                {/* Number badge */}
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded bg-[#1a2e4a] text-[8px] font-bold text-[#d4af37]"
                  style={{ fontFamily: "Inter" }}
                >
                  {fig.number}
                </span>

                {/* Title + page */}
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] leading-tight text-neutral-300 transition-colors group-hover:text-white">
                    {fig.title}
                  </span>
                  <span className="mt-0.5 block text-[9px] leading-snug text-neutral-600 group-hover:text-neutral-500">
                    p.{fig.pageIndex + 1}
                  </span>
                </span>

                {/* Zoom on hover */}
                <span
                  role="button"
                  title="Zoom figure"
                  onClick={(e) => { e.stopPropagation(); onViewFigure(fig); onClose(); }}
                  className="mt-0.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 text-neutral-500 hover:text-[#d4af37]"
                >
                  <ZoomIn className="h-3 w-3" />
                </span>
              </button>
            ))}
          </div>
        )}

        {/* ── Videos tab ── */}
        {tab === "videos" && (
          <div className="mt-1 space-y-px">
            <div className="px-2.5 pb-1.5 pt-0.5">
              <span
                className="text-[9px] font-bold uppercase tracking-widest text-neutral-600"
                style={{ fontFamily: "Inter" }}
              >
                Part Video Summaries
              </span>
            </div>

            {videos.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => { onNavigate(video.relatedPages[0]); onClose(); }}
                className="group flex w-full items-start gap-2.5 rounded px-2.5 py-1.5 text-left transition-colors hover:bg-neutral-800/60"
              >
                <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#d4af37] opacity-70 group-hover:opacity-100 transition-opacity" />
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] leading-tight text-neutral-300 transition-colors group-hover:text-white">
                    {video.title}
                  </span>
                  <span className="mt-0.5 block text-[9px] leading-snug text-neutral-600 group-hover:text-neutral-500 line-clamp-2">
                    {video.description}
                  </span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
