import React, { useEffect, useState } from 'react';
import { mediaStorage } from '../../services/mediaStorageService';
import { AudioProgress, VideoProgress } from '../../types/multimedia';
import { audioContentData } from '../../data/audioContent';
import { videoContentData } from '../../data/videoContent';
import { Headphones, Video, Clock, CheckCircle, BarChart3, Activity } from 'lucide-react';
import { Progress } from '@radix-ui/react-progress';

export const MultimediaDashboard: React.FC = () => {
  const [audioStats, setAudioStats] = useState<AudioProgress[]>([]);
  const [videoStats, setVideoStats] = useState<VideoProgress[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      const audio = await mediaStorage.getAllAudioProgress();
      const video = await mediaStorage.getAllVideoProgress();
      setAudioStats(audio);
      setVideoStats(video);
    };
    fetchStats();
  }, []);

  const totalAudioTime = audioStats.reduce((acc, curr) => acc + curr.currentTime, 0);
  const totalVideoTime = videoStats.reduce((acc, curr) => acc + curr.currentTime, 0);
  const combinedTime = totalAudioTime + totalVideoTime;

  const audioCompletedCount = audioStats.filter(a => a.completed).length;
  const videoCompletedCount = videoStats.filter(v => v.completed).length;

  const totalAudioCount = Object.keys(audioContentData).length;
  const totalVideoCount = Object.keys(videoContentData).length;

  const audioProgressPct = totalAudioCount ? Math.round((audioCompletedCount / totalAudioCount) * 100) : 0;
  const videoProgressPct = totalVideoCount ? Math.round((videoCompletedCount / totalVideoCount) * 100) : 0;

  const formatHoursMins = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return `${h}h ${m}m`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-6 md:p-8 max-w-5xl mx-auto flex flex-col gap-8">
      <div className="flex items-center justify-between border-b pb-4">
        <h2 className="text-2xl font-serif font-semibold tracking-tight text-neutral-900 flex items-center gap-3">
          <Activity className="text-blue-600" />
          Multimedia Dashboard
        </h2>
        <div className="text-sm bg-neutral-100 px-3 py-1.5 rounded-full font-mono text-neutral-600 flex items-center gap-2">
          <Clock size={16} /> Total Engagement: {formatHoursMins(combinedTime)}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Audio Stats */}
        <div className="group border border-neutral-100 bg-neutral-50/50 hover:bg-neutral-50 hover:border-blue-100 transition-all rounded-xl p-6 flex flex-col gap-5">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 text-blue-700 rounded-lg">
                <Headphones size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Audio Learning</h3>
                <p className="text-sm text-neutral-500">{audioCompletedCount} of {totalAudioCount} tracks completed</p>
              </div>
            </div>
            <div className="text-3xl font-bold font-mono tracking-tighter text-blue-600">
              {audioProgressPct}%
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-neutral-500 font-medium">
              <span>Overall Progress</span>
            </div>
            <Progress value={audioProgressPct} className="h-2 w-full bg-neutral-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-blue-500 transition-all duration-500 ease-in-out" 
                style={{ width: `${audioProgressPct}%` }}
              />
            </Progress>
          </div>

          <div className="mt-2 text-sm text-neutral-600 flex gap-4 border-t pt-4">
            <div className="flex items-center gap-1.5">
              <Clock size={16} className="text-neutral-400" />
              {formatHoursMins(totalAudioTime)}
            </div>
            <div className="flex items-center gap-1.5 text-emerald-600 font-medium">
              <CheckCircle size={16} />
              {audioCompletedCount} Finished
            </div>
          </div>
        </div>

        {/* Video Stats */}
        <div className="group border border-neutral-100 bg-neutral-50/50 hover:bg-neutral-50 hover:border-purple-100 transition-all rounded-xl p-6 flex flex-col gap-5">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-100 text-purple-700 rounded-lg">
                <Video size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Video Seminars</h3>
                <p className="text-sm text-neutral-500">{videoCompletedCount} of {totalVideoCount} videos completed</p>
              </div>
            </div>
            <div className="text-3xl font-bold font-mono tracking-tighter text-purple-600">
              {videoProgressPct}%
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-neutral-500 font-medium">
              <span>Overall Progress</span>
            </div>
            <Progress value={videoProgressPct} className="h-2 w-full bg-neutral-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-purple-500 transition-all duration-500 ease-in-out" 
                style={{ width: `${videoProgressPct}%` }}
              />
            </Progress>
          </div>

          <div className="mt-2 text-sm text-neutral-600 flex gap-4 border-t pt-4">
            <div className="flex items-center gap-1.5">
              <Clock size={16} className="text-neutral-400" />
              {formatHoursMins(totalVideoTime)}
            </div>
            <div className="flex items-center gap-1.5 text-emerald-600 font-medium">
              <CheckCircle size={16} />
              {videoCompletedCount} Finished
            </div>
          </div>
        </div>

      </div>

      <div className="bg-neutral-900 border text-white rounded-xl p-6 flex items-center justify-between shadow-md">
        <div className="flex flex-col gap-1">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <BarChart3 className="text-yellow-400" />
            Learning Streaks & Badges
          </h3>
          <p className="text-neutral-400 text-sm">
            {combinedTime > 36000 ? "Amazing! You've unlocked the 'Continuous Learner' badge." : "Keep watching and listening to unlock your next learning badge."}
          </p>
        </div>
        
        <div className="hidden sm:flex items-center gap-4">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 border-yellow-500/30 ${totalAudioTime > 36000 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-neutral-800 text-neutral-600'}`} title="Audiobook Enthusiast (10h)">
            <Headphones size={20} />
          </div>
          <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 border-blue-500/30 ${videoCompletedCount === totalVideoCount && totalVideoCount > 0 ? 'bg-blue-500/20 text-blue-400' : 'bg-neutral-800 text-neutral-600'}`} title="Video Scholar">
            <Video size={20} />
          </div>
        </div>
      </div>
    </div>
  );
};
