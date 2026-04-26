import { useEffect, useRef, useState, useCallback } from "react";
import { Play, Pause, SkipForward, SkipBack, X } from "lucide-react";
import { mediaStorage } from "../../services/mediaStorageService";

const WORDS_PER_MINUTE = 150;

const formatTime = (s: number) => {
  if (isNaN(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
};

interface NarratorBarProps {
  pageText: string;
  pageIndex: number;
  pageName: string;
  onClose: () => void;
}

export function NarratorBar({ pageText, pageIndex, pageName, onClose }: NarratorBarProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [rate, setRate] = useState(1);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();
  const startTsRef = useRef(0);
  const offsetRef = useRef(0);

  const wordCount = pageText.trim().split(/\s+/).filter(Boolean).length;
  const duration = wordCount > 0 ? (wordCount / WORDS_PER_MINUTE) * 60 : 0;

  // Stop on page change
  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
      clearInterval(intervalRef.current);
    };
  }, [pageIndex]);

  // Auto-play on mount
  useEffect(() => {
    if (pageText.trim()) {
      playFrom(0);
    }
  }, [pageIndex]);

  const tick = useCallback(() => {
    const elapsed = (Date.now() - startTsRef.current) / 1000 * rate;
    const t = Math.min(offsetRef.current + elapsed, duration);
    setCurrentTime(t);
    if (t >= duration) {
      clearInterval(intervalRef.current);
      setIsPlaying(false);
    }
  }, [duration, rate]);

  const playFrom = useCallback((fromTime: number) => {
    window.speechSynthesis?.cancel();
    clearInterval(intervalRef.current);

    const ratio = duration > 0 ? fromTime / duration : 0;
    const startIdx = Math.floor(pageText.length * ratio);
    // Snap to nearest space
    let snapIdx = startIdx;
    if (startIdx > 0) {
      const spaceIdx = pageText.indexOf(" ", startIdx);
      snapIdx = spaceIdx >= 0 ? spaceIdx + 1 : startIdx;
    }
    const textSlice = pageText.substring(snapIdx);
    if (!textSlice.trim()) return;

    const utterance = new SpeechSynthesisUtterance(textSlice);
    utterance.rate = rate;
    utterance.onend = () => {
      setIsPlaying(false);
      setCurrentTime(duration);
      clearInterval(intervalRef.current);
    };
    utterance.onerror = () => {
      setIsPlaying(false);
      clearInterval(intervalRef.current);
    };
    utteranceRef.current = utterance;

    offsetRef.current = fromTime;
    startTsRef.current = Date.now();
    window.speechSynthesis.speak(utterance);
    setIsPlaying(true);

    intervalRef.current = setInterval(tick, 200);
  }, [pageText, duration, rate, tick]);

  const togglePlay = () => {
    if (isPlaying) {
      window.speechSynthesis?.pause();
      clearInterval(intervalRef.current);
      setIsPlaying(false);
      // Save offset
      const elapsed = (Date.now() - startTsRef.current) / 1000 * rate;
      offsetRef.current = Math.min(offsetRef.current + elapsed, duration);
    } else {
      if (window.speechSynthesis?.paused) {
        window.speechSynthesis.resume();
        startTsRef.current = Date.now();
        intervalRef.current = setInterval(tick, 200);
        setIsPlaying(true);
      } else {
        playFrom(currentTime);
      }
    }
  };

  const skip = (delta: number) => {
    const next = Math.max(0, Math.min(currentTime + delta, duration));
    setCurrentTime(next);
    if (isPlaying) {
      playFrom(next);
    } else {
      offsetRef.current = next;
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const newTime = pct * duration;
    setCurrentTime(newTime);
    if (isPlaying) {
      playFrom(newTime);
    } else {
      offsetRef.current = newTime;
    }
  };

  const cycleRate = () => {
    const rates = [1, 1.25, 1.5, 2, 0.75];
    const idx = rates.indexOf(rate);
    const next = rates[(idx + 1) % rates.length];
    setRate(next);
    if (isPlaying) {
      const elapsed = (Date.now() - startTsRef.current) / 1000 * rate;
      const pos = Math.min(offsetRef.current + elapsed, duration);
      // Restart with new rate after a brief cancel
      setTimeout(() => playFrom(pos), 50);
    }
  };

  const handleClose = () => {
    window.speechSynthesis?.cancel();
    clearInterval(intervalRef.current);
    setIsPlaying(false);
    onClose();
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      className="w-[420px] max-w-full flex items-center gap-2 bg-[#111827] px-3 py-1.5 rounded-b-lg border-t border-[#27375a]/40"
      style={{ fontFamily: "Inter" }}
    >
      {/* Skip back */}
      <button onClick={() => skip(-10)} className="text-[#6883ac] hover:text-[#d4af37] transition-colors" title="Back 10s">
        <SkipBack className="h-3 w-3" />
      </button>

      {/* Play / Pause */}
      <button onClick={togglePlay} className="text-[#e6edf7] hover:text-[#d4af37] transition-colors" title={isPlaying ? "Pause" : "Play"}>
        {isPlaying ? <Pause className="h-4 w-4" fill="currentColor" /> : <Play className="h-4 w-4" fill="currentColor" />}
      </button>

      {/* Skip forward */}
      <button onClick={() => skip(10)} className="text-[#6883ac] hover:text-[#d4af37] transition-colors" title="Forward 10s">
        <SkipForward className="h-3 w-3" />
      </button>

      {/* Time */}
      <span className="text-[8px] text-[#6883ac] font-mono tabular-nums w-[30px] text-right shrink-0">{formatTime(currentTime)}</span>

      {/* Progress bar */}
      <div className="flex-1 h-[6px] bg-[#27375a] rounded-full cursor-pointer relative" onClick={handleSeek}>
        <div className="h-full bg-[#6883ac] rounded-full transition-[width] duration-200" style={{ width: `${progress}%` }} />
        <div
          className="absolute top-1/2 -translate-y-1/2 h-[10px] w-[10px] rounded-full bg-[#e6edf7] shadow-md border border-[#6883ac]"
          style={{ left: `calc(${progress}% - 5px)` }}
        />
      </div>

      {/* Duration */}
      <span className="text-[8px] text-[#6883ac] font-mono tabular-nums w-[30px] shrink-0">{formatTime(duration)}</span>

      {/* Speed */}
      <button
        onClick={cycleRate}
        className="text-[8px] font-mono text-[#6883ac] bg-[#1f3b63] hover:bg-[#27375a] px-1.5 py-0.5 rounded transition-colors shrink-0"
        title="Change speed"
      >
        {rate}x
      </button>

      {/* Close */}
      <button onClick={handleClose} className="text-[#6883ac] hover:text-[#e6edf7] transition-colors shrink-0" title="Close narrator">
        <X className="h-3 w-3" />
      </button>
    </div>
  );
}
