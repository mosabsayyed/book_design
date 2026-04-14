import React, { useEffect, useRef } from 'react';
import { WordTimestamp, TranscriptSegment } from '../../types/multimedia';

interface TranscriptPanelProps {
  transcript: string;
  wordTimestamps?: WordTimestamp[];
  segments?: TranscriptSegment[];
  currentTime: number;
  onSeek: (time: number) => void;
  mediaType: 'audio' | 'video';
}

export const TranscriptPanel: React.FC<TranscriptPanelProps> = ({
  transcript,
  wordTimestamps,
  segments,
  currentTime,
  onSeek,
  mediaType
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeElementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (activeElementRef.current && containerRef.current) {
      activeElementRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
      });
    }
  }, [currentTime]);

  const renderContent = () => {
    if (segments && segments.length > 0) {
      return segments.map((segment) => {
        const isActive = currentTime >= segment.startTime && currentTime <= segment.endTime;
        return (
          <div
            key={segment.id}
            ref={isActive ? activeElementRef : null}
            onClick={() => onSeek(segment.startTime)}
            className={`p-3 rounded-lg cursor-pointer transition-colors mb-2 ${
              isActive 
                ? 'bg-blue-50 border-l-4 border-blue-500 text-blue-900 shadow-sm' 
                : 'hover:bg-neutral-50 text-neutral-600'
            }`}
          >
            {segment.speaker && (
              <span className="text-xs font-bold font-mono text-neutral-400 block mb-1 uppercase tracking-wider">
                {segment.speaker}
              </span>
            )}
            <p className="font-serif leading-relaxed text-lg">{segment.text}</p>
          </div>
        );
      });
    }

    if (wordTimestamps && wordTimestamps.length > 0) {
      return (
        <p className="font-serif leading-relaxed text-lg p-4 bg-white rounded-xl shadow-sm border border-neutral-100">
          {wordTimestamps.map((wordObj, i) => {
            const isActive = currentTime >= wordObj.startTime && currentTime <= wordObj.endTime;
            return (
              <span
                key={i}
                ref={isActive ? activeElementRef : null}
                onClick={() => onSeek(wordObj.startTime)}
                className={`cursor-pointer transition-colors ${
                  isActive 
                    ? 'bg-yellow-200 text-neutral-900 font-medium px-1 rounded-sm shadow-sm' 
                    : 'hover:text-blue-600 text-neutral-700'
                }`}
              >
                {wordObj.word}{' '}
              </span>
            );
          })}
        </p>
      );
    }

    return (
      <div className="p-4 bg-neutral-50 rounded-xl font-serif text-neutral-700 leading-relaxed max-w-2xl text-lg relative group overflow-hidden">
        {transcript}
      </div>
    );
  };

  return (
    <div className="w-full bg-neutral-50 p-4 rounded-xl border border-neutral-200">
      <div className="flex items-center justify-between mb-4 border-b border-neutral-200 pb-2">
        <h3 className="font-semibold px-2 text-neutral-800">
          {mediaType === 'audio' ? 'Audio Transcript' : 'Video Captions'}
        </h3>
        <span className="text-xs text-neutral-400 bg-white px-2 py-1 rounded-md border font-mono">auto-scroll</span>
      </div>
      <div 
        ref={containerRef}
        className="max-h-[300px] overflow-y-auto scrollbar-thin scrollbar-thumb-neutral-300 scrollbar-track-transparent pr-4"
      >
        {renderContent()}
      </div>
    </div>
  );
};
