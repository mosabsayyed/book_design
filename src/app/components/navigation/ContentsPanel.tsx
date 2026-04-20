import { useState } from "react";
import type { TocItem } from "../../types/bookReader";
import { FIGURES } from "../../data/figureMetadata";
import type { FigureMetadata } from "../../data/figureMetadata";
import { videoContentData } from "../../data/videoContent";
import type { VideoContent } from "../../types/multimedia";
import { ZoomIn, PlayCircle, Book, Image as ImageIcon, Video, X } from "lucide-react";

interface ContentsPanelProps {
  tocItems: TocItem[];
  currentPage: number;
  onNavigate: (pageIndex: number) => void;
  onViewFigure?: (figure: FigureMetadata) => void;
  onPlayVideo?: (video: VideoContent) => void;
  onClose: () => void;
}

type TabId = "chapters" | "images" | "videos";

export function ContentsPanel({
  tocItems,
  currentPage,
  onNavigate,
  onViewFigure,
  onPlayVideo,
  onClose,
}: ContentsPanelProps) {
  const [activeTab, setActiveTab] = useState<TabId>("chapters");
  const videos = Object.values(videoContentData);

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: "chapters", label: "Chapters", icon: <Book className="h-3 w-3" /> },
    { id: "images", label: "Images", icon: <ImageIcon className="h-3 w-3" /> },
    { id: "videos", label: "Videos", icon: <Video className="h-3 w-3" /> },
  ];

  return (
    <div className="flex flex-col h-full bg-[#0a1223] text-[#e6edf7]" style={{ fontFamily: "Inter" }}>
      {/* Header */}
      <div className="flex shrink-0 items-center justify-between px-4 pt-4 pb-2 border-b border-[#1f3b63]/50">
        <span className="text-[14px] font-bold uppercase tracking-widest text-[#d4af37]">
          Contents
        </span>
        <button onClick={onClose} className="p-1 text-[#8ca0bc] transition-colors hover:text-[#fff] hover:bg-[#1a2b3c] rounded-full">
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex shrink-0 border-b border-[#1f3b63]/50 bg-[#0d182b]">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-[10px] font-bold tracking-wider uppercase transition-all relative ${
              activeTab === tab.id
                ? "text-[#d4af37]"
                : "text-[#6883ac] hover:text-[#a0bacf] hover:bg-[#15243b]"
            }`}
          >
            {tab.icon}
            {tab.label}
            {activeTab === tab.id && (
              <div className="absolute inset-x-0 bottom-0 h-[2px] bg-[#d4af37]" />
            )}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-2 py-2">
        {/* -- Chapters Tab -- */}
        {activeTab === "chapters" && (
          <div className="space-y-px">
            {tocItems.map((item) => {
              const isActive = item.pageIndex === currentPage;

              if (item.kind === "part") {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => { onNavigate(item.pageIndex); onClose(); }}
                    className={`mt-2 flex w-full items-center justify-between rounded px-3 py-2 text-left transition-colors first:mt-0 ${
                      isActive
                        ? "bg-[#1f3b63] text-[#d4af37]"
                        : "bg-[#1a2e4a] text-[#93afd4] hover:bg-[#1f3b63] hover:text-[#d4af37]"
                    }`}
                  >
                    <span className="text-[11px] font-bold uppercase tracking-widest">{item.title}</span>
                    <span className="ml-2 shrink-0 text-[10px] opacity-40">{item.pageIndex + 1}</span>
                  </button>
                );
              }
              if (item.kind === "chapter") {
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => { onNavigate(item.pageIndex); onClose(); }}
                    className={`flex w-full items-center justify-between rounded px-3 py-1.5 pl-6 text-left transition-colors ${
                      isActive
                        ? "bg-[#15243b] text-[#d4af37]"
                        : "text-[#a0bacf] hover:bg-[#15243b] hover:text-[#fff]"
                    }`}
                  >
                    <span className="text-[12px]">{item.title}</span>
                    <span className="ml-2 shrink-0 text-[10px] text-[#6883ac]">{item.pageIndex + 1}</span>
                  </button>
                );
              }
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => { onNavigate(item.pageIndex); onClose(); }}
                  className={`flex w-full items-center justify-between rounded px-3 py-1.5 text-left transition-colors ${
                    isActive
                      ? "bg-[#1f3b63] text-[#fff]"
                      : "text-[#8ca0bc] hover:bg-[#15243b] hover:text-[#fff]"
                  }`}
                >
                  <span className="text-[11px] italic">{item.title}</span>
                  <span className="ml-2 shrink-0 text-[10px] text-[#6883ac]">{item.pageIndex + 1}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* -- Images Tab -- */}
        {activeTab === "images" && (
          <div className="space-y-1">
            {FIGURES.map((fig) => (
              <button
                key={fig.number}
                type="button"
                onClick={() => { onNavigate(fig.pageIndex); onClose(); }}
                className="group flex w-full items-start gap-3 rounded-md px-3 py-2 text-left transition-colors bg-[#15243b] hover:bg-[#1f3b63] border border-transparent hover:border-[#6883ac]"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#0a1223] text-[9px] font-bold text-[#d4af37]">
                  {fig.number}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] leading-tight text-[#e8edf4] group-hover:text-white">
                    {fig.title}
                  </span>
                  <span className="mt-1 block text-[10px] text-[#6883ac]">
                    Page {fig.pageIndex + 1}
                  </span>
                </span>
                {onViewFigure && (
                <span
                  role="button"
                  title="Expand"
                  onClick={(e) => { e.stopPropagation(); onViewFigure(fig); onClose(); }}
                  className="mt-1 shrink-0 text-[#8ca0bc] hover:text-[#d4af37] bg-[#0a1223] p-1.5 rounded-md"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                </span>
                )}
              </button>
            ))}
          </div>
        )}

        {/* -- Videos Tab -- */}
        {activeTab === "videos" && (
          <div className="space-y-1">
            {videos.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => { onNavigate(video.relatedPages[0]); onClose(); }}
                className="group flex w-full items-start gap-3 rounded-md px-3 py-2 text-left transition-colors bg-[#15243b] hover:bg-[#1f3b63] border border-transparent hover:border-[#6883ac]"
              >
                <div className="mt-0.5 h-6 w-6 shrink-0 bg-[#0a1223] rounded flex items-center justify-center text-[#d4af37]">
                   <PlayCircle className="h-4 w-4" />
                </div>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] leading-tight text-[#e8edf4] group-hover:text-white">
                    {video.title}
                  </span>
                  <span className="mt-1 block text-[10px] leading-relaxed text-[#8ca0bc] line-clamp-2">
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
