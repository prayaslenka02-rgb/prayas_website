import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scroll, Terminal, ExternalLink, Github, CheckCircle, Sparkles, Play, Camera, MapPin, Eye } from 'lucide-react';
import { PROJECTS_DATA } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { playNinjaSound } from '../utils/audio';

interface ProjectsSectionProps {
  onOpenTerminal: () => void;
  onOpenProjectModal: (p: ProjectItem) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenTerminal, onOpenProjectModal }) => {
  return (
    <section id="projects" className="relative py-24 px-4 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center space-y-3 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/40 border border-red-500/30 text-red-400 font-mono text-xs uppercase tracking-wider">
          <Scroll className="w-3.5 h-3.5" />
          <span>Section III • MISSIONS</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold font-ninja-heading text-slate-100">
          Ninja Mission Archives & Projects
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base font-sans">
          Key software, AI agents, travel web applications, and computer vision systems created by Prayaskanti Lenka.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {PROJECTS_DATA.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.15 }}
            className="ninja-scroll-bg rounded-2xl border border-slate-800 hover:border-red-500/50 shadow-2xl overflow-hidden flex flex-col justify-between group transition-all duration-300 relative"
          >
            {/* Top Rank Banner */}
            <div className="p-6 pb-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded bg-red-950/80 border border-red-500/40 text-red-400 font-mono text-[11px] font-bold">
                  {project.ninjaRank}
                </span>
              </div>

              <div>
                <h3 className="text-2xl font-bold font-ninja-heading text-slate-100 group-hover:text-red-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-mono text-cyan-400 mt-1">
                  {project.subtitle}
                </p>
              </div>

              <p className="text-xs md:text-sm text-slate-300 font-sans leading-relaxed pt-2">
                {project.description}
              </p>

              {/* Key Features List */}
              <div className="space-y-2 pt-3 border-t border-slate-800/80">
                <span className="text-[11px] font-mono text-slate-500 uppercase tracking-wider block">
                  MISSION HIGHLIGHTS
                </span>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {project.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Actions & Tech Pills */}
            <div className="p-6 pt-4 bg-slate-950/90 border-t border-slate-800/80 space-y-4">
              {/* Tech Stack Badges */}
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Interactive Demo Launcher Button */}
              <div className="pt-2">
                {project.id === 'jarvis-ai' ? (
                  <button
                    onClick={() => {
                      playNinjaSound('slash');
                      onOpenTerminal();
                    }}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-700 text-white font-mono text-xs font-bold hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-red-950/40"
                  >
                    <Terminal className="w-4 h-4 text-red-200" />
                    <span>TEST JARVIS VOICE & SIMULATOR</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      playNinjaSound('click');
                      onOpenProjectModal(project);
                    }}
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-mono text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 text-red-400" />
                    <span>INSPECT MISSION DETAILS</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
