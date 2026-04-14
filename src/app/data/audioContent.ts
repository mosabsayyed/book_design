import { AudioContent } from '../types/multimedia';

export const audioContentData: Record<string, AudioContent> = {
  'audio-1': {
    id: 'audio-1',
    chapterNumber: 1,
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Mock path
    duration: 120,
    transcript: 'Welcome to Chapter 1. The data journey begins here.',
    wordTimestamps: [
      { word: 'Welcome', startTime: 0, endTime: 1, textPosition: 0 },
      { word: 'to', startTime: 1, endTime: 1.5, textPosition: 8 },
      { word: 'Chapter', startTime: 1.5, endTime: 2, textPosition: 11 },
      { word: '1.', startTime: 2, endTime: 3, textPosition: 19 },
    ],
    metadata: {
      narrator: 'AI Narrator',
      recordedDate: '2026-01-01',
      version: '1.0',
    },
  },
};
