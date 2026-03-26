/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useCallback } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);

  const handleScoreChange = useCallback((points: number) => {
    if (points === -1) {
      setScore(0);
    } else {
      setScore(s => s + points);
    }
  }, []);

  return (
    <>
      <div className="scanlines"></div>
      <div className="static-noise"></div>
      <div className="min-h-screen bg-black text-[#00FFFF] font-mono flex flex-col items-center py-8 px-4 tear-effect">
        
        <header className="w-full max-w-6xl flex flex-col md:flex-row items-start md:items-end justify-between mb-8 border-b-4 border-[#FF00FF] pb-4">
          <div className="flex flex-col">
            <span className="text-[#FF00FF] text-sm mb-1">SYS.INIT // PROTOCOL_0X9A</span>
            <h1 className="text-4xl md:text-6xl font-pixel glitch-text" data-text="SNAKE.EXE">
              SNAKE.EXE
            </h1>
          </div>

          <div className="mt-4 md:mt-0 flex flex-col items-end border-2 border-[#00FFFF] p-2 bg-[#000000]">
            <span className="text-[#FF00FF] text-xs">MEMORY_ALLOC // SCORE</span>
            <span className="text-3xl font-pixel text-[#00FFFF]">
              {score.toString().padStart(6, '0')}
            </span>
          </div>
        </header>

        <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 border-4 border-[#00FFFF] p-1 relative bg-black shadow-[8px_8px_0_#FF00FF]">
            <div className="absolute top-0 left-0 bg-[#00FFFF] text-black px-2 py-1 text-xs font-bold z-10">
              CANVAS_RENDER // PRIMARY_VIEW
            </div>
            <SnakeGame onScoreChange={handleScoreChange} />
          </div>
          
          <div className="lg:col-span-1 border-4 border-[#FF00FF] p-1 relative bg-black shadow-[8px_8px_0_#00FFFF]">
            <div className="absolute top-0 left-0 bg-[#FF00FF] text-black px-2 py-1 text-xs font-bold z-10">
              AUDIO_STREAM // SECONDARY_VIEW
            </div>
            <MusicPlayer />
          </div>
        </main>

        <footer className="mt-12 text-[#FF00FF] text-sm border-t border-[#00FFFF] pt-4 w-full max-w-6xl text-center">
          WARNING: UNAUTHORIZED ACCESS DETECTED. TRACING CONNECTION...
        </footer>
      </div>
    </>
  );
}
