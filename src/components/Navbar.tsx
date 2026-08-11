import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Terminal, Shield, Sparkles, Moon, Menu, X } from 'lucide-react';
import { ThemeStance } from '../types';
import { playNinjaSound, setSoundEnabled, isSoundEnabled } from '../utils/audio';

interface NavbarProps {
  stance: ThemeStance;
  setStance: (s: ThemeStance) => void;
  onOpenTerminal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ stance, setStance, onOpenTerminal }) => {
  const [audioActive, setAudioActive] = useState<boolean>(true);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrolled(currentScroll > 40);
      if (totalScroll > 0) {
        setScrollProgress((currentScroll / totalScroll) * 100);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const nextState = !audioActive;
    setAudioActive(nextState);
    setSoundEnabled(nextState);
    if (nextState) playNinjaSound('click');
  };

  const handleNavClick = (id: string) => {
    playNinjaSound('slash');
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const stanceColors = {
    shadow: 'border-cyan-500/40 text-cyan-400 bg-cyan-950/30',
    crimson: 'border-red-500/40 text-red-400 bg-red-950/30',
    jade: 'border-emerald-500/40 text-emerald-400 bg-emerald-950/30'
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 shadow-2xl py-3' : 'bg-transparent py-5'
    }`}>
      {/* Scroll progress bar */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-red-600 via-cyan-400 to-emerald-400 transition-all duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('hero');
          }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-slate-900 to-slate-950 border border-red-500/40 flex items-center justify-center text-red-500 shadow-lg shadow-red-900/20 group-hover:scale-105 group-hover:border-red-400 transition-transform">
            <Shield className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <div className="font-ninja-heading text-lg font-bold tracking-wider text-slate-100 flex items-center gap-2">
              PRAYASKANTI <span className="text-red-500 text-xs tracking-widest font-mono">[LENKA]</span>
            </div>
            <div className="text-[10px] text-slate-400 tracking-widest uppercase font-mono">
              SHINOBI ARCHITECT • NIT ROURKELA
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {[
            { id: 'about', label: 'About' },
            { id: 'skills', label: 'Jutsu Skills' },
            { id: 'projects', label: 'Missions' },
            { id: 'education', label: 'Training Ground' },
            { id: 'contact', label: 'Messenger' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="group relative px-3 py-1.5 text-slate-300 hover:text-white transition-colors"
            >
              <span>{item.label}</span>
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-red-500 group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </nav>

        {/* Actions & Ninja Controls */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Audio Toggle Button */}
          <button
            onClick={toggleSound}
            title={audioActive ? 'Mute Ninja Sounds' : 'Enable Ninja Sounds'}
            className="p-2 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-red-400 hover:border-red-500/50 transition-colors"
          >
            {audioActive ? <Volume2 className="w-4 h-4 text-red-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>

          {/* Stance Selector */}
          <div className="flex items-center bg-slate-950/80 p-1 rounded-lg border border-slate-800 text-xs">
            {[
              { id: 'shadow', label: 'Shadow', icon: Moon },
              { id: 'crimson', label: 'Crimson', icon: Shield },
              { id: 'jade', label: 'Jade', icon: Sparkles }
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  playNinjaSound('jutsu');
                  setStance(s.id as ThemeStance);
                }}
                className={`px-2.5 py-1 rounded transition-colors ${
                  stance === s.id ? stanceColors[s.id as ThemeStance] : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          {/* Terminal Launcher */}
          <button
            onClick={() => {
              playNinjaSound('click');
              onOpenTerminal();
            }}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-950/40 border border-red-500/40 text-red-400 hover:bg-red-900/50 hover:border-red-400 text-xs font-mono transition-all hover:shadow-lg hover:shadow-red-950/50 cursor-pointer"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>JARVIS CLI</span>
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleSound}
            className="p-2 rounded bg-slate-900 border border-slate-800 text-slate-300"
          >
            {audioActive ? <Volume2 className="w-4 h-4 text-red-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded bg-slate-900 border border-slate-800 text-slate-200"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950/95 border-b border-slate-800 px-4 pt-4 pb-6 mt-3 space-y-3">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-800">
            {[
              { id: 'about', label: 'About' },
              { id: 'skills', label: 'Jutsu Skills' },
              { id: 'projects', label: 'Missions' },
              { id: 'education', label: 'Training Ground' },
              { id: 'contact', label: 'Messenger' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="text-left px-3 py-2 rounded bg-slate-900/60 border border-slate-800 text-slate-200 text-xs font-medium"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-slate-400 font-mono">STANCE:</span>
            <div className="flex gap-1 text-xs">
              {(['shadow', 'crimson', 'jade'] as ThemeStance[]).map((st) => (
                <button
                  key={st}
                  onClick={() => {
                    playNinjaSound('jutsu');
                    setStance(st);
                  }}
                  className={`px-2 py-1 rounded uppercase font-mono ${
                    stance === st ? 'bg-red-900/60 text-red-300 border border-red-500/40' : 'bg-slate-900 text-slate-400'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenTerminal();
            }}
            className="w-full flex items-center justify-center gap-2 py-2 rounded bg-red-950/50 border border-red-500/50 text-red-400 font-mono text-xs"
          >
            <Terminal className="w-4 h-4" />
            <span>LAUNCH JARVIS CLI TERMINAL</span>
          </button>
        </div>
      )}
    </header>
  );
};
