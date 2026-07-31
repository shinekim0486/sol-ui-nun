import React from 'react';

export default function TerpeneExplorer() {
  const terpenes = [
    {
      symbol: 'α',
      name: 'Alpha-Pinene',
      description: 'Imparts crisp pine forest aroma. Known to support mental alertness and natural breathing sensation.',
      concentration: '640 mg/L',
      color: '#00FF94',
    },
    {
      symbol: 'β',
      name: 'Bornyl Acetate',
      description: 'Delivers the signature cooling sensory note that instantly clears throat and sensory pathways.',
      concentration: '420 mg/L',
      color: '#A6F0FF',
    },
    {
      symbol: 'γ',
      name: 'Terpinolene',
      description: 'Synergizes with micro-carbonation for a clean, non-lingering botanical finish without artificial aftertaste.',
      concentration: '310 mg/L',
      color: '#00FF94',
    },
  ];

  return (
    <section id="terpenes" className="relative z-30 py-32 px-6 bg-[#03140A] border-t border-emerald-900/40">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-mono text-[#00FF94] tracking-widest uppercase">BIO-CHEMICAL ANALYSIS</span>
          <h2 class="font-display font-extrabold text-4xl md:text-6xl text-white mt-3 mb-6">
            The Terpene Engine
          </h2>
          <p className="text-emerald-200/70 text-base md:text-lg">
            Naturally occurring aromatic compounds in Korean pine needles clinically recognized for refreshing sensory cognition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {terpenes.map((item, idx) => (
            <div
              key={idx}
              className="glass-card p-8 rounded-3xl border border-emerald-500/20 hover:border-[#00FF94]/50 transition-all duration-300 hover:-translate-y-2 group"
            >
              <div
                className="w-12 h-12 rounded-2xl bg-[#00FF94]/10 border border-[#00FF94]/30 flex items-center justify-center mb-6 font-mono font-bold text-xl"
                style={{ color: item.color }}
              >
                {item.symbol}
              </div>
              <h3 className="font-display font-bold text-2xl text-white mb-2">{item.name}</h3>
              <p className="text-emerald-300/70 text-sm leading-relaxed mb-6">{item.description}</p>
              <div className="pt-4 border-t border-emerald-900/60 font-mono text-xs flex justify-between text-emerald-400">
                <span>CONCENTRATION</span>
                <span className="font-bold" style={{ color: item.color }}>
                  {item.concentration}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
