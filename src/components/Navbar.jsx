import React, { useState } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

export default function Navbar({ onOpenModal }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioCtx, setAudioCtx] = useState(null);

  const toggleSoundscape = () => {
    if (!isPlaying) {
      let ctx = audioCtx;
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        setAudioCtx(ctx);
      }
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(432, ctx.currentTime);
      gain.gain.setValueAtTime(0.02, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      setIsPlaying(true);
    } else {
      if (audioCtx) audioCtx.suspend();
      setIsPlaying(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav px-6 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-[#00FF94]/10 border border-[#00FF94]/30 flex items-center justify-center group-hover:border-[#00FF94] transition-colors">
            <Sparkles className="w-5 h-5 text-[#00FF94]" />
          </div>
          <span className="font-display font-black text-xl tracking-wider text-white">
            SOL<span className="text-[#00FF94]">-UI-NUN</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-emerald-200/70">
          <a href="#origin" className="hover:text-[#00FF94] transition-colors">Origins</a>
          <a href="#science" className="hover:text-[#00FF94] transition-colors">Science</a>
          <a href="#terpenes" className="hover:text-[#00FF94] transition-colors">Terpenes</a>
          <a href="#clarity" className="hover:text-[#00FF94] transition-colors">Mental Care</a>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleSoundscape}
            className={`p-2.5 rounded-full border transition-all text-xs font-mono flex items-center gap-2 ${
              isPlaying
                ? 'bg-[#00FF94]/10 border-[#00FF94] text-[#00FF94]'
                : 'bg-emerald-950/60 border-emerald-800/60 text-emerald-400 hover:border-[#00FF94]/50'
            }`}
          >
            {isPlaying ? <Volume2 className="w-4 h-4 text-[#00FF94]" /> : <VolumeX className="w-4 h-4" />}
            <span className="hidden sm:inline">{isPlaying ? 'SOUND: ON' : 'FOREST SOUND'}</span>
          </button>

          <button
            onClick={onOpenModal}
            className="px-5 py-2.5 rounded-full bg-[#00FF94] text-[#03140A] font-semibold text-sm hover:shadow-glow-pine transition-all transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Refresh Now
          </button>
        </div>
      </div>
    </nav>
  );
}
