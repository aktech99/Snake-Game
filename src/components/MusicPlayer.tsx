import React, { useState, useRef, useEffect } from 'react';

const TRACKS = [
  { id: 1, title: "ARI_ARE_DHURANDHAR_2.DAT", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "CYBER_PULSE_V2.WAV", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 3, title: "DIGITAL_HORIZON_RAW.MP3", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);

  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("EXECUTION_FAILED:", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  return (
    <div className="w-full flex flex-col p-6 pt-10 gap-6">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />

      <div className="border-b-2 border-[#00FFFF] pb-2 mb-2">
        <p className="text-[#FF00FF] text-xs mb-1">CURRENT_PROCESS // AUDIO</p>
        <h3 className="text-xl font-pixel text-[#00FFFF] truncate glitch-text" data-text={currentTrack.title}>
          {currentTrack.title}
        </h3>
        <p className="text-[#333333] mt-2">SECTOR: 0{currentTrackIndex + 1} / 0{TRACKS.length}</p>
      </div>

      <div className="w-full h-4 border border-[#333333] bg-black relative">
        <div
          className="h-full bg-[#FF00FF] transition-all duration-75"
          style={{ width: `${progress}%` }}
        />
        {/* Glitch artifact on progress bar */}
        <div 
          className="absolute top-0 h-full bg-[#00FFFF] opacity-50 mix-blend-screen"
          style={{ width: '4px', left: `calc(${progress}% - 2px)` }}
        />
      </div>

      <div className="grid grid-cols-3 gap-2">
        <button onClick={prevTrack} className="btn-glitch py-2 text-center text-sm font-bold">
          &lt;&lt; RWD
        </button>
        <button onClick={togglePlay} className="btn-glitch py-2 text-center text-sm font-bold bg-[#333333]">
          {isPlaying ? 'HALT' : 'EXEC'}
        </button>
        <button onClick={nextTrack} className="btn-glitch py-2 text-center text-sm font-bold">
          FWD &gt;&gt;
        </button>
      </div>

      <div className="mt-4 border border-[#333333] p-2">
        <div className="flex justify-between text-xs mb-2">
          <span className="text-[#00FFFF]">AMP_LEVEL</span>
          <span className="text-[#FF00FF]">{Math.round(volume * 100)}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="w-full appearance-none bg-transparent [&::-webkit-slider-runnable-track]:h-2 [&::-webkit-slider-runnable-track]:bg-[#333333] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:bg-[#00FFFF] [&::-webkit-slider-thumb]:-mt-2 cursor-pointer"
        />
      </div>
      
      <div className="text-[10px] text-[#333333] break-all leading-tight mt-4">
        01000001 01010101 01000100 01001001 01001111 01011111 01010011 01011001 01001110 01000011 01011111 01000101 01010010 01010010 01001111 01010010
      </div>
    </div>
  );
}
