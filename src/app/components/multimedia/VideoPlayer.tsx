import React, { useState, useRef, useEffect } from 'react';
import { VideoContent } from '../../types/multimedia';
import { mediaStorage } from '../../services/mediaStorageService';
import { Maximize, Play, Pause, Volume2, VolumeX, AlignLeft } from 'lucide-react';
import { Slider } from '@radix-ui/react-slider';

interface VideoPlayerProps {
  video: VideoContent;
}

const formatTime = (secs: number) => {
  if (isNaN(secs)) return '0:00';
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
};

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ video }) => {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [muted, setMuted] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [showTranscript, setShowTranscript] = useState(false);

  const [played, setPlayed] = useState(0);
  const [playedSeconds, setPlayedSeconds] = useState(0);
  const [duration, setDuration] = useState(video.duration || 0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadProgress = async () => {
      const progress = await mediaStorage.getVideoProgress(video.id);
      if (progress && progress.currentTime > 0 && videoRef.current) {
        videoRef.current.currentTime = progress.currentTime;
        setPlayedSeconds(progress.currentTime);
      }
    };
    loadProgress();
  }, [video.id]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (playing) {
      el.play().catch(() => setPlaying(false));
    } else {
      el.pause();
    }
  }, [playing]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.volume = muted ? 0 : volume;
  }, [volume, muted]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.playbackRate = playbackRate;
  }, [playbackRate]);

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el) return;
    const cur = el.currentTime;
    const dur = el.duration || 1;
    setPlayed(cur / dur);
    setPlayedSeconds(cur);
    mediaStorage.saveVideoProgress({
      videoId: video.id,
      currentTime: cur,
      completed: cur / dur >= 0.95,
      lastPlayed: Date.now(),
    });
  };

  const handleLoadedMetadata = () => {
    const el = videoRef.current;
    if (!el) return;
    setDuration(el.duration);
  };

  const handleSeek = (value: number[]) => {
    const el = videoRef.current;
    if (!el) return;
    const newTime = value[0];
    el.currentTime = newTime;
    setPlayedSeconds(newTime);
    setPlayed(newTime / (el.duration || 1));
  };

  const handleVolume = (value: number[]) => {
    setVolume(value[0]);
    if (value[0] > 0 && muted) setMuted(false);
  };

  const toggleFullscreen = () => {
    if (wrapperRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        wrapperRef.current.requestFullscreen();
      }
    }
  };

  return (
    <div className="flex flex-col gap-4 max-w-4xl w-full">
      <div
        ref={wrapperRef}
        className="relative bg-black rounded-lg overflow-hidden flex flex-col group shadow-xl"
      >
        <div className="aspect-video relative">
          <video
            ref={videoRef}
            src={video.videoUrl}
            className="w-full h-full object-contain"
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onEnded={() => setPlaying(false)}
          />
          
          {/* Custom Overlay Controls - Appears on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between pointer-events-none">
            
            <div className="p-4">
              <h3 className="text-white font-serif text-lg md:text-xl drop-shadow-md">{video.title}</h3>
            </div>
            
            <div className="p-4 flex flex-col gap-3 pointer-events-auto">
              <Slider 
                value={[playedSeconds]} 
                max={duration} 
                step={1}
                onValueChange={handleSeek}
                className="relative flex items-center select-none w-full h-4 cursor-pointer"
              >
                <div className="bg-white/30 relative grow rounded-full h-[4px]">
                  <div 
                    className="absolute bg-white rounded-full h-full" 
                    style={{ width: `${Math.min(100, Math.max(0, played * 100))}%` }} 
                  />
                </div>
              </Slider>

              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-4">
                  <button onClick={() => setPlaying(!playing)} className="hover:scale-110 transition-transform">
                    {playing ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
                  </button>
                  
                  <div className="flex items-center gap-2 group/vol">
                    <button onClick={() => setMuted(!muted)} className="hover:text-neutral-300 transition-colors">
                      {muted || volume === 0 ? <VolumeX size={20} /> : <Volume2 size={20} />}
                    </button>
                    <div className="w-16 hidden md:block opacity-0 group-hover/vol:opacity-100 transition-opacity">
                      <Slider 
                        value={[muted ? 0 : volume]} 
                        max={1} 
                        step={0.05}
                        onValueChange={handleVolume}
                        className="relative flex items-center select-none w-full h-4 cursor-pointer"
                      >
                        <div className="bg-white/30 relative grow rounded-full h-[4px]">
                          <div 
                            className="absolute bg-white rounded-full h-full" 
                            style={{ width: `${(muted ? 0 : volume) * 100}%` }} 
                          />
                        </div>
                      </Slider>
                    </div>
                  </div>

                  <span className="text-xs font-mono font-medium drop-shadow-md ml-2">
                    {formatTime(playedSeconds)} / {formatTime(duration)}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setPlaybackRate(r => r === 1 ? 1.5 : r === 1.5 ? 2 : 1)}
                    className="text-xs font-bold bg-white/20 hover:bg-white/40 rounded px-2 py-1 transition-colors"
                  >
                    {playbackRate}x
                  </button>
                  
                  <button 
                    onClick={() => setShowTranscript(!showTranscript)}
                    className={`hover:text-neutral-300 transition-colors ${showTranscript ? 'text-blue-400' : 'text-white'}`}
                  >
                    <AlignLeft size={20} />
                  </button>

                  <button onClick={toggleFullscreen} className="hover:scale-110 transition-transform">
                    <Maximize size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showTranscript && video.transcript && (
        <div className="bg-white border border-neutral-200 shadow-sm rounded-lg p-4 max-h-64 overflow-y-auto">
          <h4 className="font-serif font-bold text-lg mb-2">Transcript</h4>
          <p className="text-neutral-700 leading-relaxed">
            {video.transcript}
          </p>
        </div>
      )}
    </div>
  );
};
