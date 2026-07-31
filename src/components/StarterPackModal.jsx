import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';

export default function StarterPackModal({ isOpen, onClose }) {
  const [selectedPack, setSelectedPack] = useState(6);

  if (!isOpen) return null;

  const handleCheckout = () => {
    alert('Order Confirmed! Your Sol-ui-Nun Cryo-Pack is being prepared for cold express dispatch.');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="glass-card max-w-lg w-full p-8 rounded-3xl border border-[#00FF94]/40 relative animate-in fade-in zoom-in duration-300">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-emerald-400 hover:text-white transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <span className="text-xs font-mono text-[#00FF94] tracking-widest uppercase">STARTER PACK EDITION</span>
        <h3 className="font-display font-black text-3xl text-white mt-1 mb-4">Order Sol-ui-Nun</h3>

        <div className="space-y-4 mb-6">
          <div
            onClick={() => setSelectedPack(6)}
            className={`p-4 rounded-xl border-2 cursor-pointer flex justify-between items-center transition-all ${
              selectedPack === 6
                ? 'border-[#00FF94] bg-[#00FF94]/10'
                : 'border-emerald-800 bg-emerald-950/40 hover:border-emerald-500'
            }`}
          >
            <div>
              <div className="font-bold text-white flex items-center gap-2">
                6 Can Starter Pack
                {selectedPack === 6 && <CheckCircle2 className="w-4 h-4 text-[#00FF94]" />}
              </div>
              <div className="text-xs text-emerald-300">Cold-Chain Cryo Shipping Included</div>
            </div>
            <div className="font-mono font-bold text-[#00FF94] text-lg">₩18,000</div>
          </div>

          <div
            onClick={() => setSelectedPack(12)}
            className={`p-4 rounded-xl border-2 cursor-pointer flex justify-between items-center transition-all ${
              selectedPack === 12
                ? 'border-[#00FF94] bg-[#00FF94]/10'
                : 'border-emerald-800 bg-emerald-950/40 hover:border-emerald-500'
            }`}
          >
            <div>
              <div className="font-bold text-white flex items-center gap-2">
                12 Can Focus Pack
                {selectedPack === 12 && <CheckCircle2 className="w-4 h-4 text-[#00FF94]" />}
              </div>
              <div className="text-xs text-emerald-400">Save 15% + Free Cold Pouch</div>
            </div>
            <div className="font-mono font-bold text-white text-lg">₩30,600</div>
          </div>
        </div>

        <button
          onClick={handleCheckout}
          className="w-full py-4 rounded-full bg-[#00FF94] text-[#03140A] font-bold text-center hover:shadow-glow-pine transition-all transform hover:scale-[1.02] active:scale-[0.98]"
        >
          Checkout Now — Free Cryo Express Delivery
        </button>
      </div>
    </div>
  );
}
