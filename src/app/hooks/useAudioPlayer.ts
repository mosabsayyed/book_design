import { useRef, useState, useEffect, useCallback } from 'react';
import { mediaStorage } from '../services/mediaStorageService';

// Fallback estimation for timing
const WORDS_PER_MINUTE = 150;
const CHARS_PER_WORD = 5;

export function useAudioPlayer(audioId: string, transcriptText: string = "") {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const startTimeRef = useRef<number>(0);
  const pauseTimeRef = useRef<number>(0);
  const progressInterval = useRef<NodeJS.Timeout>();

  useEffect(() => {
    // Estimate total duration based on text length
    const wordCount = transcriptText.trim().split(/\s+/).length;
    const estDuration = (wordCount / WORDS_PER_MINUTE) * 60;
    setDuration(estDuration > 0 ? estDuration : 100);

    const initProgress = async () => {
      const progress = await mediaStorage.getAudioProgress(audioId);
      if (progress) {
        setCurrentTime(progress.currentTime || 0);
      }
    };
    initProgress();

    // Clean up
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
      }
    };
  }, [audioId, transcriptText]);

  // Handle Play
  const playFromTime = (time: number) => {
    if (!window.speechSynthesis) return;

    window.speechSynthesis.cancel();

    // Calculate which part of the text to read
    const progressRatio = duration > 0 ? time / duration : 0;
    const textLength = transcriptText.length;
    const startIndex = Math.floor(textLength * progressRatio);
    
    // Find nearest sentence or word boundary
    const boundarySlice = transcriptText.substring(startIndex);
    
    const utterance = new SpeechSynthesisUtterance(boundarySlice);
    utterance.rate = playbackRate;
    utterance.volume = isMuted ? 0 : volume;
    
    utterance.onend = () => {
      setIsPlaying(false);
    };

    utterance.onboundary = (e) => {
      // Rough estimation of current time based on character boundaries
      const elapsedChars = startIndex + e.charIndex;
      const currentRatio = textLength > 0 ? elapsedChars / textLength : 0;
      setCurrentTime(currentRatio * duration);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    
    startTimeRef.current = Date.now() - (time * 1000);
    setIsPlaying(true);
  };

  const play = useCallback(() => {
    // If it was just paused via speechSynthesis native pause:
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setIsPlaying(true);
      return;
    }
    
    playFromTime(currentTime);
  }, [currentTime, duration, playbackRate, isMuted, volume]);

  const pause = useCallback(() => {
    if (window.speechSynthesis) {
      window.speechSynthesis.pause();
      setIsPlaying(false);
      pauseTimeRef.current = Date.now();
      
      // Save progress manually on pause
      mediaStorage.saveAudioProgress({
        audioId,
        currentTime: currentTime,
        completed: currentTime >= duration - 1,
        lastPlayed: Date.now()
      });
    }
  }, [audioId, currentTime, duration]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }, [isPlaying, play, pause]);

  const seek = useCallback((time: number) => {
    setCurrentTime(time);
    if (isPlaying) {
      playFromTime(time);
    }
  }, [isPlaying, duration]);

  const changeSpeed = useCallback((rate: number) => {
    setPlaybackRate(rate);
    if (isPlaying) {
      // Must restart utterance to apply rate change reliably across browsers
      seek(currentTime);
    }
  }, [isPlaying, currentTime, seek]);

  const changeVolume = useCallback((vol: number) => {
    setVolume(vol);
    if (vol > 0 && isMuted) {
      setIsMuted(false);
    }
    if (utteranceRef.current) {
      utteranceRef.current.volume = vol;
    }
  }, [isMuted]);

  const toggleMute = useCallback(() => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    if (utteranceRef.current) {
      utteranceRef.current.volume = newMuted ? 0 : volume;
    }
  }, [isMuted, volume]);

  return {
    isPlaying,
    currentTime,
    duration,
    playbackRate,
    volume,
    isMuted,
    togglePlay,
    play,
    pause,
    seek,
    changeSpeed,
    changeVolume,
    toggleMute
  };
}
