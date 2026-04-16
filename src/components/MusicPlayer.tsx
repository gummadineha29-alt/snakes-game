import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TRACKS } from '../constants';
import { GlitchText } from './GlitchText';

interface MusicPlayerProps {
  currentTrackIndex: number;
  onTrackChange: (index: number) => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ currentTrackIndex, onTrackChange }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleTrackEnd = () => {
    handleNext();
  };

  const handleNext = () => {
    onTrackChange((currentTrackIndex + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    onTrackChange((currentTrackIndex - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="h-full w-full grid grid-cols-[260px_1fr_260px] items-center px-6">
      {/* Now Playing */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-linear-to-br from-[#111] to-[#333] border border-border-dim flex items-center justify-center text-xl shrink-0">
          🎹
        </div>
        <div className="flex flex-col overflow-hidden">
          <div className="text-[13px] font-bold truncate text-white">{currentTrack.title}</div>
          <div className="text-[10px] text-text-dim truncate">Neural Engine v2.0</div>
        </div>
      </div>

      {/* Controls Center */}
      <div className="flex flex-col items-center gap-3">
        <div className="flex items-center gap-6">
          <button onClick={handlePrev} className="text-white opacity-80 hover:opacity-100 hover:text-neon-pink transition-all">
            <SkipBack size={18} fill="currentColor" />
          </button>
          <button 
            onClick={togglePlay}
            className="w-11 h-11 rounded-full bg-white flex items-center justify-center text-black hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
          </button>
          <button onClick={handleNext} className="text-white opacity-80 hover:opacity-100 hover:text-neon-pink transition-all">
            <SkipForward size={18} fill="currentColor" />
          </button>
        </div>
        
        <div className="w-full max-w-[500px] flex items-center gap-3 text-[10px] text-text-dim font-mono">
          <span>{audioRef.current ? formatTime(audioRef.current.currentTime) : '0:00'}</span>
          <div className="flex-1 h-1 bg-[#222] rounded-full relative overflow-hidden">
            <motion.div 
              className="h-full bg-neon-pink magenta-glow"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span>{audioRef.current ? formatTime(audioRef.current.duration) : '0:00'}</span>
        </div>
      </div>

      {/* Volume Ctrl */}
      <div className="flex justify-end items-center gap-3 text-text-dim text-[11px] font-mono">
        <span>VOL</span>
        <div className="w-20 h-[3px] bg-neon-blue cyan-glow"></div>
        <span>72%</span>
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
    </div>
  );
};


function formatTime(seconds: number): string {
  if (isNaN(seconds)) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}
