import React from 'react';
import { motion } from 'motion/react';
import { Terminal, Mail, Linkedin, Github, ChevronDown, MapPin, Sparkles, ScrollText, Code, Cpu } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { ThemeStance } from '../types';
import { playNinjaSound } from '../utils/audio';

// Import generated images
import ninjaBanner from '../assets/images/ninja_hero_banner_1786379255937.jpg';
import ninjaAvatar from '../assets/images/ninja_profile_avatar_1786379272364.jpg';

interface HeroSectionProps {
  stance: ThemeStance;
  onOpenTerminal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ stance, onOpenTerminal }) => {
  const accentColor = {
    shadow: 'from-cyan-500 to-blue-600 border-cyan-500/40 text-cyan-400',
    crimson: 'from-red-600 to-rose-700 border-red-500/40 text-red-400',
    jade: 'from-emerald-500 to-teal-600 border-emerald-500/40 text-emerald-400'
  }[stance];

  const handleScrollTo = (id: string) => {
    playNinjaSound('slash');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-4 overflow-hidden">
      {/* Background Hero Image & Stealth Fog Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={ninjaBanner}
          alt="Ninja Stealth Landscape"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-30 mix-blend-luminosity filter blur-[1px] scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/90 to-slate-950" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900/60 via-transparent to-slate-950" />
      </div>

      {/* Floating Background Subtle Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0">
        <div className="absolute -top-10 left-10 text-[140px] font-mono font-bold text-slate-800/10 blur-[2px]">
          AI
        </div>
        <div className="absolute top-1/3 right-10 text-[160px] font-mono font-bold text-slate-800/10 blur-[2px]">
          ML
        </div>
        <div className="absolute -bottom-10 left-1/4 text-[140px] font-mono font-bold text-slate-800/10 blur-[2px]">
          NIT
        </div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 backdrop-blur-md shadow-xl text-xs font-mono"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-emerald-400 font-semibold">ACTIVE SHINOBI DEVELOPER</span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-300 flex items-center gap-1">
            <MapPin className="w-3 h-3 text-red-400" />
            {PROFILE_DATA.location}
          </span>
        </motion.div>

        {/* Profile Avatar & Ninja Emblem */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative inline-block my-2"
        >
          <div className="relative w-32 h-32 md:w-36 md:h-36 mx-auto rounded-2xl overflow-hidden p-1 bg-gradient-to-br from-red-600/40 via-slate-800 to-slate-950 border border-red-500/50 shadow-2xl shadow-red-950/40 group">
            <img
              src={ninjaAvatar}
              alt={PROFILE_DATA.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover rounded-xl filter contrast-110 hover:scale-105 transition-transform duration-500"
            />
            {/* Corner Shinobi Seal */}
            <div className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-slate-950/90 border border-red-500/60 font-mono text-[10px] text-red-400">
              SHINOBI
            </div>
          </div>
          {/* Subtle spinning katana ring */}
          <div className="absolute -inset-2 rounded-2xl border border-dashed border-red-500/30 animate-shuriken pointer-events-none" />
        </motion.div>

        {/* Name & Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="space-y-3"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-ninja-heading tracking-tight text-white drop-shadow-md">
            {PROFILE_DATA.name}
          </h1>
          <p className="max-w-2xl mx-auto text-base md:text-xl font-medium text-slate-300 leading-relaxed font-sans">
            <span className="text-red-400 font-semibold">AI/ML Enthusiast</span> • Food Process Engineering Student at <span className="text-slate-100 font-semibold underline decoration-red-500/50">NIT Rourkela</span> • Aspiring Software & AI Engineer
          </p>
        </motion.div>

        {/* Quick Highlights Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-2 md:gap-3 text-xs md:text-sm font-mono text-slate-300"
        >
          <div className="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-400" />
            <span>LLMs & AI Agents</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center gap-2">
            <Code className="w-4 h-4 text-red-400" />
            <span>Python & Computer Vision</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Process Eng. + Tech</span>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          {/* Open JARVIS CLI Simulator */}
          <button
            onClick={() => {
              playNinjaSound('slash');
              onOpenTerminal();
            }}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white font-mono font-semibold text-sm shadow-xl shadow-red-950/50 hover:shadow-red-600/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2.5 cursor-pointer border border-red-400/50"
          >
            <Terminal className="w-4 h-4 text-red-200" />
            <span>LAUNCH JARVIS TERMINAL</span>
          </button>

          {/* Unfurl Portfolio Scroll */}
          <button
            onClick={() => handleScrollTo('about')}
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm hover:text-white transition-all flex items-center justify-center gap-2.5 cursor-pointer shadow-lg"
          >
            <ScrollText className="w-4 h-4 text-slate-400" />
            <span>UNFURL SCROLL</span>
          </button>
        </motion.div>

        {/* Social Link Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex items-center justify-center gap-4 pt-4 text-slate-400"
        >
          <a
            href={`mailto:${PROFILE_DATA.email}`}
            title="Email Prayaskanti"
            className="p-3 rounded-full bg-slate-900/80 border border-slate-800 hover:border-red-500/50 hover:text-red-400 hover:scale-110 transition-all shadow-md"
          >
            <Mail className="w-5 h-5" />
          </a>
          <a
            href={PROFILE_DATA.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn Profile"
            className="p-3 rounded-full bg-slate-900/80 border border-slate-800 hover:border-cyan-500/50 hover:text-cyan-400 hover:scale-110 transition-all shadow-md"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href={PROFILE_DATA.github}
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub Repositories"
            className="p-3 rounded-full bg-slate-900/80 border border-slate-800 hover:border-slate-400 hover:text-white hover:scale-110 transition-all shadow-md"
          >
            <Github className="w-5 h-5" />
          </a>
        </motion.div>

        {/* Down Scroll Indicator */}
        <div className="pt-8 flex justify-center">
          <button
            onClick={() => handleScrollTo('about')}
            className="p-2 text-slate-500 hover:text-red-400 transition-colors animate-bounce cursor-pointer"
            aria-label="Scroll Down"
          >
            <ChevronDown className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  );
};
