import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import TerpeneExplorer from './components/TerpeneExplorer';
import StarterPackModal from './components/StarterPackModal';
import { ArrowDown } from 'lucide-react';

const TOTAL_FRAMES = 250;

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState(0);
  const [isPreloaderDone, setIsPreloaderDone] = useState(false);
  const [currentFrameIndex, setCurrentFrameIndex] = useState(1);
  const [scrollProgress, setScrollProgress] = useState(0);

  const canvasRef = useRef(null);
  const scrollContainerRef = useRef(null);
  const imagesRef = useRef([]);

  // Preload Images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages = [];

    for (let i = 1; i <= TOTAL_FRAMES; i++) {
      const img = new Image();
      const numStr = String(i).padStart(3, '0');
      img.src = `/sequence/ezgif-frame-${numStr}.jpg`;

      img.onerror = () => {
        img.src = `./sequence/ezgif-frame-${numStr}.jpg`;
      };

      img.onload = () => {
        loadedCount++;
        setImagesLoaded(loadedCount);
        if (loadedCount >= TOTAL_FRAMES || loadedCount > 200) {
          setTimeout(() => setIsPreloaderDone(true), 600);
        }
      };

      loadedImages.push(img);
    }
    imagesRef.current = loadedImages;
  }, []);

  // Draw Frame to Canvas
  const renderFrame = (frameNum) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const imgIndex = Math.min(TOTAL_FRAMES - 1, Math.max(0, frameNum - 1));
    const img = imagesRef.current[imgIndex];

    if (!img || !img.complete) return;

    const dpr = window.devicePixelRatio || 1;
    const cw = canvas.width;
    const ch = canvas.height;

    ctx.clearRect(0, 0, cw, ch);

    const hRatio = cw / img.width;
    const vRatio = ch / img.height;
    const ratio = Math.min(hRatio, vRatio);

    const centerShiftX = (cw - img.width * ratio) / 2;
    const centerShiftY = (ch - img.height * ratio) / 2;

    ctx.drawImage(
      img,
      0,
      0,
      img.width,
      img.height,
      centerShiftX,
      centerShiftY,
      img.width * ratio,
      img.height * ratio
    );
  };

  // Resize canvas for crisp resolution
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      renderFrame(currentFrameIndex);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [currentFrameIndex]);

  // Scroll listener
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!scrollContainerRef.current) return;
      const rect = scrollContainerRef.current.getBoundingClientRect();
      const scrollableHeight = rect.height - window.innerHeight;
      const scrollTop = -rect.top;

      const progress = Math.max(0, Math.min(1, scrollTop / scrollableHeight));
      const frameNum = Math.min(TOTAL_FRAMES, Math.floor(progress * TOTAL_FRAMES) + 1);

      setScrollProgress(progress);
      setCurrentFrameIndex(frameNum);

      if (!ticking) {
        window.requestAnimationFrame(() => {
          renderFrame(frameNum);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const progressPercent = Math.floor((imagesLoaded / TOTAL_FRAMES) * 100);

  return (
    <div className="relative bg-[#03140A] text-white min-h-screen">
      {/* PRELOADER */}
      {!isPreloaderDone && (
        <div className="fixed inset-0 z-[100] bg-[#03140A] flex flex-col items-center justify-center transition-opacity duration-700">
          <div className="relative flex items-center justify-center mb-8">
            <div className="w-24 h-24 rounded-full border-2 border-emerald-900 border-t-[#00FF94] animate-spin"></div>
            <span className="absolute font-display font-black text-2xl tracking-widest text-[#00FF94]">SOL</span>
          </div>
          <div className="text-emerald-400/80 font-mono text-xs tracking-widest mb-2">
            INITIALIZING BOTANICAL-TECH ENGINE
          </div>
          <div className="w-64 h-1.5 bg-emerald-950 rounded-full overflow-hidden border border-emerald-900">
            <div
              className="h-full bg-[#00FF94] transition-all duration-150"
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
          <div className="text-xs font-mono text-emerald-500 mt-2">{progressPercent}%</div>
        </div>
      )}

      {/* NAVBAR */}
      <Navbar onOpenModal={() => setIsModalOpen(true)} />

      {/* STICKY SCROLLEYTELLER */}
      <div ref={scrollContainerRef} className="relative w-full h-[500vh]">
        <div className="sticky top-0 left-0 w-full h-screen overflow-hidden flex items-center justify-center">
          {/* Radial Vignette */}
          <div className="absolute inset-0 z-10 pointer-events-none bg-[radial-gradient(ellipse_at_center,_transparent_40%,_#03140A_95%)]"></div>

          {/* Canvas */}
          <canvas ref={canvasRef} className="w-full h-full object-contain z-0" />

          {/* HUD METRICS */}
          <div className="absolute top-24 left-6 z-20 hidden md:block">
            <div className="glass-card px-4 py-3 rounded-xl border border-emerald-500/20 font-mono text-xs text-emerald-300 space-y-1">
              <div className="flex items-center justify-between gap-4">
                <span className="text-emerald-500">FRAME:</span>
                <span className="text-[#00FF94] font-bold">
                  {String(currentFrameIndex).padStart(3, '0')} / {TOTAL_FRAMES}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-emerald-500">CRYOTEMP:</span>
                <span className="text-icy-cyan font-bold">-196.4 °C</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-emerald-500">TERPENE PURITY:</span>
                <span className="text-[#00FF94] font-bold">99.8% ACTIVE</span>
              </div>
            </div>
          </div>

          {/* BEAT 1: 0 - 15% */}
          <div
            className={`absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 transition-all duration-700 ${
              scrollProgress >= 0 && scrollProgress < 0.15 ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <span className="px-4 py-1.5 rounded-full bg-[#00FF94]/10 border border-[#00FF94]/30 text-[#00FF94] font-mono text-xs tracking-widest uppercase mb-6 shadow-glow-pine">
              Botanical Care Solution
            </span>
            <h1 className="font-display font-black text-5xl md:text-7xl lg:text-8xl tracking-tight text-white max-w-5xl leading-none">
              HEAD CLEARING <br />
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF94] via-emerald-300 to-[#A6F0FF]">
                FRESHNESS
              </span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-emerald-200/70 max-w-xl font-light">
              Deep forest essence engineered with cryogenic extraction for instant mental clarity.
            </p>
            <div className="mt-12 flex items-center gap-2 text-emerald-400 font-mono text-xs tracking-widest animate-bounce">
              <span>SCROLL TO UNPEEL ESSENCE</span>
              <ArrowDown className="w-4 h-4" />
            </div>
          </div>

          {/* BEAT 2: 15 - 40% */}
          <div
            className={`absolute inset-0 z-20 flex items-center justify-start px-8 md:px-24 transition-all duration-700 ${
              scrollProgress >= 0.15 && scrollProgress < 0.4 ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <div className="glass-card p-8 md:p-10 rounded-3xl max-w-lg border border-[#00FF94]/30">
              <span className="text-xs font-mono text-[#00FF94] tracking-widest uppercase">01 / HARVEST ORIGIN</span>
              <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white mt-2 mb-4">
                Harvested for <span className="text-[#00FF94]">Clarity</span>
              </h2>
              <p className="text-emerald-200/80 leading-relaxed text-sm md:text-base mb-6">
                Hand-selected Korean Pine Buds (Pinus densiflora) harvested at dawn during peak terpene concentration.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-emerald-900/60 font-mono text-xs">
                <div>
                  <div className="text-emerald-500">ELEVATION</div>
                  <div className="text-white font-bold text-base mt-0.5">1,200m Peak</div>
                </div>
                <div>
                  <div className="text-emerald-500">HARVEST WINDOW</div>
                  <div className="text-[#00FF94] font-bold text-base mt-0.5">05:00 - 07:00 AM</div>
                </div>
              </div>
            </div>
          </div>

          {/* BEAT 3: 40 - 65% */}
          <div
            className={`absolute inset-0 z-20 flex items-center justify-end px-8 md:px-24 transition-all duration-700 ${
              scrollProgress >= 0.4 && scrollProgress < 0.65 ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <div className="glass-card p-8 md:p-10 rounded-3xl max-w-lg border border-[#A6F0FF]/30">
              <span className="text-xs font-mono text-[#A6F0FF] tracking-widest uppercase">02 / CRYOGENIC EXTRACT</span>
              <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white mt-2 mb-4">
                Cryogenic <span className="text-[#A6F0FF]">Vortex</span>
              </h2>
              <p className="text-emerald-200/80 leading-relaxed text-sm md:text-base mb-6">
                Flash-frozen at -196°C to lock volatile monoterpenes and phytoncides in zero-gravity micro-droplets.
              </p>
              <div className="space-y-3 font-mono text-xs">
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-950/60 border border-emerald-800/40">
                  <span className="text-emerald-400">Alpha-Pinene Retained</span>
                  <span className="text-[#00FF94] font-bold">99.4%</span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-lg bg-emerald-950/60 border border-emerald-800/40">
                  <span className="text-emerald-400">Micro-Bubble Carbonation</span>
                  <span className="text-[#A6F0FF] font-bold">0.4mm Droplets</span>
                </div>
              </div>
            </div>
          </div>

          {/* BEAT 4: 65 - 85% */}
          <div
            className={`absolute inset-0 z-20 flex items-center justify-center text-center px-6 transition-all duration-700 ${
              scrollProgress >= 0.65 && scrollProgress < 0.85 ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <div className="glass-card p-10 md:p-14 rounded-3xl max-w-2xl border border-[#00FF94]/40">
              <span className="text-xs font-mono text-[#00FF94] tracking-widest uppercase">03 / NEURAL REFRESH</span>
              <h2 className="font-display font-extrabold text-4xl md:text-6xl text-white mt-2 mb-6">
                Awaken Your{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00FF94] to-[#A6F0FF]">
                  Mind
                </span>
              </h2>
              <p className="text-emerald-200/80 text-base md:text-lg max-w-lg mx-auto font-light mb-8">
                Experience the immediate cooling wave that lifts brain fog and restores focus in seconds.
              </p>
              <div className="grid grid-cols-3 gap-4 text-center font-mono">
                <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-800/60">
                  <div className="text-2xl md:text-3xl font-bold text-[#00FF94]">3.2s</div>
                  <div className="text-[10px] text-emerald-400 mt-1">Onset Sensation</div>
                </div>
                <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-800/60">
                  <div className="text-2xl md:text-3xl font-bold text-[#A6F0FF]">0g</div>
                  <div className="text-[10px] text-emerald-400 mt-1">Added Sugar</div>
                </div>
                <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-800/60">
                  <div className="text-2xl md:text-3xl font-bold text-[#00FF94]">100%</div>
                  <div className="text-[10px] text-emerald-400 mt-1">Natural Terpenes</div>
                </div>
              </div>
            </div>
          </div>

          {/* BEAT 5: 85 - 100% */}
          <div
            className={`absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6 transition-all duration-700 ${
              scrollProgress >= 0.85 ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <h2 className="font-display font-black text-5xl md:text-7xl lg:text-8xl text-white tracking-tight">
              DRINK THE <span className="text-[#00FF94] text-glow-pine">FOREST.</span>
            </h2>
            <p className="mt-6 text-lg md:text-xl text-emerald-200/80 max-w-md font-light">
              The iconic pine bud canister reassembled and sealed for ultimate freshness.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
              <button
                onClick={() => setIsModalOpen(true)}
                className="px-8 py-4 rounded-full bg-[#00FF94] text-[#03140A] font-bold text-lg hover:shadow-glow-pine transition-all transform hover:scale-105 active:scale-95"
              >
                Order Starter Pack (6 Cans)
              </button>
              <a
                href="#terpenes"
                className="px-8 py-4 rounded-full glass-card text-emerald-300 font-semibold text-lg hover:text-[#00FF94] transition-all"
              >
                Explore Science
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* TERPENE EXPLORER SECTION */}
      <TerpeneExplorer />

      {/* STARTER PACK MODAL */}
      <StarterPackModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
