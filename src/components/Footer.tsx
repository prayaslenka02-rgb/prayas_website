import React from 'react';
import { ChevronUp, Shield, Sparkles, MapPin, Heart } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { playNinjaSound } from '../utils/audio';

export const Footer: React.FC = () => {
  const handleAscend = () => {
    playNinjaSound('slash');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-950 border-t border-slate-900 pt-16 pb-12 px-4 overflow-hidden text-slate-400">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-12 border-b border-slate-900">
        {/* Brand & Seal */}
        <div className="md:col-span-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-red-500/40 flex items-center justify-center text-red-500">
              <Shield className="w-5 h-5 text-red-500" />
            </div>
            <div>
              <h3 className="font-ninja-heading text-xl font-bold text-slate-100">
                {PROFILE_DATA.name}
              </h3>
              <p className="text-xs font-mono text-red-400">
                NIT ROURKELA • SHINOBI DEVELOPER
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-400 font-sans max-w-md leading-relaxed">
            Crafting intelligent software, computer vision systems, and AI agent architectures at National Institute of Technology Rourkela.
          </p>
        </div>

        {/* Quick Location & Ascend Button */}
        <div className="md:col-span-6 flex flex-col md:items-end justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <MapPin className="w-4 h-4 text-red-400" />
            <span>National Institute of Technology (NIT) Rourkela, India</span>
          </div>

          <button
            onClick={handleAscend}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-mono transition-colors cursor-pointer"
          >
            <ChevronUp className="w-4 h-4 text-red-400" />
            <span>ASCEND TO ROOF (TOP)</span>
          </button>
        </div>
      </div>

      {/* Copyright Line */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-slate-500 gap-4">
        <div>
          © {new Date().getFullYear()} Prayaskanti Lenka. All rights reserved.
        </div>
        <div className="flex items-center gap-1.5 text-[11px]">
          <span>Crafted with Ninja Stealth Aesthetics & React</span>
        </div>
      </div>
    </footer>
  );
};
