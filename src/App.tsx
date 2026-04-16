/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { GlitchText } from './components/GlitchText';
import { motion } from 'motion/react';
import { Terminal, Activity, Cpu, Zap, Music } from 'lucide-react';
import { TRACKS } from './constants';

export default function App() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  return (
    <div className="h-screen w-screen flex flex-col bg-bg-void text-white font-mono overflow-hidden">
      <div className="static-noise"></div>
      
      {/* Header */}
      <header className="h-[60px] border-b border-border-dim flex items-center justify-between px-6 bg-linear-to-r from-[#0a0a0a] to-[#111] shrink-0">
        <div className="flex items-center gap-4">
          <div className="text-neon-green font-black text-xl tracking-[2px] cyan-glow">
            SYNTH.SNAKE_v1.0
          </div>
          <div className="h-4 w-[1px] bg-border-dim mx-2"></div>
          <div className="flex items-center gap-2 text-neon-blue font-mono text-[10px]">
            <Terminal size={12} />
            <span className="animate-pulse">SYSTEM_STATUS: OPERATIONAL</span>
          </div>
        </div>
        
        <div className="flex gap-5 text-[11px] text-text-dim">
          <div className="status-item">CPU: <span className="text-neon-blue">14%</span></div>
          <div className="status-item">OS: <span className="text-neon-blue">NEON_VIRTUAL</span></div>
          <div className="status-item">MODE: <span className="text-neon-blue">ARCADE</span></div>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="flex-1 grid grid-cols-[260px_1fr_260px] overflow-hidden">
        {/* Left Panel: Neural Playlist */}
        <section className="border-r border-border-dim p-5 flex flex-col overflow-hidden">
          <h2 className="panel-title">Neural Playlist</h2>
          <div className="flex-1 overflow-y-auto custom-scrollbar">
            <ul className="space-y-2">
              {TRACKS.map((track, index) => (
                <li 
                  key={track.id}
                  onClick={() => setCurrentTrackIndex(index)}
                  className={`p-3 border rounded cursor-pointer transition-colors ${
                    currentTrackIndex === index 
                      ? 'bg-neon-pink/5 border-neon-pink/30' 
                      : 'border-transparent hover:bg-white/5'
                  }`}
                >
                  <div className={`text-[13px] mb-1 ${currentTrackIndex === index ? 'text-neon-pink' : 'text-white/90'}`}>
                    {track.title} [AI]
                  </div>
                  <div className="text-[10px] text-text-dim">
                    {track.artist} • Grid Protocol
                  </div>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="mt-6 p-4 bg-white/5 border border-white/10 rounded font-mono text-[10px] text-neon-blue/60">
            <div className="flex items-center gap-2 mb-2 text-neon-blue">
              <Cpu size={14} />
              <span className="font-bold">HARDWARE_LOG</span>
            </div>
            <div className="flex flex-col gap-1">
              <p>{'>'} INITIALIZING_VOX_ENGINE...</p>
              <p>{'>'} LOADING_SNAKE_MODULE_v4.2</p>
              <p className="text-neon-pink">{'>'} WARNING: BUFFER_OVERFLOW</p>
            </div>
          </div>
        </section>

        {/* Center: Snake Game */}
        <section className="bg-black flex flex-col items-center justify-center relative overflow-hidden">
          <div className="scanline"></div>
          <SnakeGame onScoreChange={setScore} onHighScoreChange={setHighScore} />
        </section>

        {/* Right Panel: System Stats */}
        <section className="border-l border-border-dim p-5 flex flex-col overflow-hidden">
          <h2 className="panel-title">System Stats</h2>
          <div className="space-y-4">
            <div className="stat-card">
              <div className="stat-label">Highest Score</div>
              <div className="stat-value">{highScore.toLocaleString()}</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Snake Velocity</div>
              <div className="stat-value">1.25 m/s</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Data Packets</div>
              <div className="stat-value">{Math.floor(score / 10)} Collected</div>
            </div>
            <div className="stat-card">
              <div className="stat-label">Audio Sync</div>
              <div className="stat-value">128 BPM</div>
            </div>
          </div>

          <div className="mt-auto aspect-square w-full bg-neon-pink/5 border border-neon-pink/20 rounded flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 glitch-text flex items-center justify-center opacity-10 text-6xl font-black">
              VOID
            </div>
            <motion.div 
              className="w-1/2 h-1/2 border border-neon-pink/40"
              animate={{ rotate: 360, scale: [1, 1.1, 1] }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </section>
      </main>

      {/* Footer: Music Player */}
      <footer className="h-[100px] bg-[#0a0a0a] border-t border-border-dim shrink-0">
        <MusicPlayer currentTrackIndex={currentTrackIndex} onTrackChange={setCurrentTrackIndex} />
      </footer>
    </div>
  );
}


