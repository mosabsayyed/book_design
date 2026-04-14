import { VideoContent } from '../types/multimedia';

// Page indices for Part Dividers (0-based):
//   Part I  = 4  (+ Executive Brief 5)
//   Part II = 22 (+ Executive Brief 23)
//   Part III= 40 (+ Executive Brief 41)
//   Part IV = 61 (+ Executive Brief 62)
//   Part V  = 80 (+ Executive Brief 81)

export const videoContentData: Record<string, VideoContent> = {
  'video-part1': {
    id: 'video-part1',
    title: 'The Illusion of AI Progress',
    description: 'Part 1 — The Foundation: why fragmented AI adoption creates the illusion of progress while deepening institutional risk.',
    type: 'explainer',
    duration: 300,
    thumbnailUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=640&auto=format&fit=crop',
    videoUrl: '/videos/The_Illusion_of_AI_Progress.mp4',
    subtitles: [],
    relatedPages: [4, 5],
    relatedVideos: ['video-part2'],
    chapters: [
      { title: 'Hook', startTime: 0, endTime: 45 },
      { title: 'Core Concepts', startTime: 45, endTime: 150 },
      { title: 'Real-world Example', startTime: 150, endTime: 210 },
      { title: 'Diagram Walkthrough', startTime: 210, endTime: 270 },
      { title: 'Actionable Takeaways', startTime: 270, endTime: 300 },
    ],
  },
  'video-part2': {
    id: 'video-part2',
    title: 'AI in Government: Beyond Tools',
    description: 'Part 2 — Strategic Architecture: the semantic constitution, common reference model, and governance layer that turns tools into an operating system.',
    type: 'explainer',
    duration: 300,
    thumbnailUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=640&auto=format&fit=crop',
    videoUrl: '/videos/AI_in_Gov__Beyond_Tools.mp4',
    subtitles: [],
    relatedPages: [22, 23],
    relatedVideos: ['video-part1', 'video-part3'],
    chapters: [
      { title: 'Hook', startTime: 0, endTime: 45 },
      { title: 'Core Concepts', startTime: 45, endTime: 150 },
      { title: 'Real-world Example', startTime: 150, endTime: 210 },
      { title: 'Diagram Walkthrough', startTime: 210, endTime: 270 },
      { title: 'Actionable Takeaways', startTime: 270, endTime: 300 },
    ],
  },
  'video-part3': {
    id: 'video-part3',
    title: 'Building a State That Learns',
    description: 'Part 3 — Execution and Transformation: the binding layer, data journey, and institutional change required to make shared AI intelligence real.',
    type: 'explainer',
    duration: 300,
    thumbnailUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=640&auto=format&fit=crop',
    videoUrl: '/videos/Building_a_State_That_Learns.mp4',
    subtitles: [],
    relatedPages: [40, 41],
    relatedVideos: ['video-part2', 'video-part4'],
    chapters: [
      { title: 'Hook', startTime: 0, endTime: 45 },
      { title: 'Core Concepts', startTime: 45, endTime: 150 },
      { title: 'Real-world Example', startTime: 150, endTime: 210 },
      { title: 'Diagram Walkthrough', startTime: 210, endTime: 270 },
      { title: 'Actionable Takeaways', startTime: 270, endTime: 300 },
    ],
  },
  'video-part4': {
    id: 'video-part4',
    title: "A Nation's AI Engine",
    description: "Part 4 — The Case Study: how a nation moves from fragmented pilots to a coordinated national AI operating system, before and after.",
    type: 'case-study',
    duration: 360,
    thumbnailUrl: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=640&auto=format&fit=crop',
    videoUrl: "/videos/A_Nation_s_AI_Engine.mp4",
    subtitles: [],
    relatedPages: [61, 62],
    relatedVideos: ['video-part3', 'video-part5'],
    chapters: [
      { title: 'Hook', startTime: 0, endTime: 45 },
      { title: 'Before State', startTime: 45, endTime: 120 },
      { title: 'After State', startTime: 120, endTime: 210 },
      { title: 'Diagram Walkthrough', startTime: 210, endTime: 300 },
      { title: 'Actionable Takeaways', startTime: 300, endTime: 360 },
    ],
  },
  'video-part5': {
    id: 'video-part5',
    title: 'AI in Government — Part 5',
    description: 'Part 5 — The Roadmap and Future Governance: risk management, governance design, and the tactical roadmap to institutionalize a national AI OS.',
    type: 'explainer',
    duration: 240,
    thumbnailUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=640&auto=format&fit=crop',
    videoUrl: '/videos/AI_in_Government_Part_5.mp4',
    subtitles: [],
    relatedPages: [80, 81],
    relatedVideos: ['video-part4'],
    chapters: [
      { title: 'Hook', startTime: 0, endTime: 45 },
      { title: 'Core Concepts', startTime: 45, endTime: 150 },
      { title: 'Real-world Example', startTime: 150, endTime: 195 },
      { title: 'Diagram Walkthrough', startTime: 195, endTime: 225 },
      { title: 'Actionable Takeaways', startTime: 225, endTime: 240 },
    ],
  },
};
