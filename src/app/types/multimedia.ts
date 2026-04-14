export interface AudioContent {
  id: string;
  pageNumber?: number;
  chapterNumber?: number;
  audioUrl: string;
  duration: number; // seconds
  transcript: string;
  wordTimestamps?: WordTimestamp[];
  metadata: {
    narrator: string;
    recordedDate: string;
    version: string;
  };
}

export interface WordTimestamp {
  word: string;
  startTime: number;
  endTime: number;
  textPosition: number;
}

export interface VideoContent {
  id: string;
  title: string;
  description: string;
  type: 'explainer' | 'diagram' | 'case-study' | 'interview';
  duration: number;
  thumbnailUrl: string;
  videoUrl: string;
  subtitles: Subtitle[];
  relatedPages: number[];
  relatedVideos: string[];
  chapters?: VideoChapter[];
  transcript?: string;
}

export interface VideoChapter {
  title: string;
  startTime: number;
  endTime: number;
}

export interface Subtitle {
  language: string;
  url: string;
}

export interface Transcript {
  mediaId: string;
  mediaType: 'audio' | 'video';
  language: string;
  segments: TranscriptSegment[];
}

export interface TranscriptSegment {
  id: string;
  startTime: number;
  endTime: number;
  text: string;
  speaker?: string;
}

export interface AudioProgress {
  audioId: string;
  currentTime: number;
  completed: boolean;
  lastPlayed: number;
}

export interface VideoProgress {
  videoId: string;
  currentTime: number;
  completed: boolean;
  lastPlayed: number;
}
