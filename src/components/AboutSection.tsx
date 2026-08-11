import React from 'react';
import { motion } from 'motion/react';
import { Scroll, Target, Compass, Sparkles, BookOpen, CheckCircle2 } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { playNinjaSound } from '../utils/audio';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 px-4 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center space-y-3 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/40 border border-red-500/30 text-red-400 font-mono text-xs uppercase tracking-wider">
          <Scroll className="w-3.5 h-3.5" />
          <span>Section I • ABOUT</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold font-ninja-heading text-slate-100">
          The Shinobi Path & Origin
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base font-sans">
          Combining Food Process Engineering analytical rigor at NIT Rourkela with autonomous AI engineering.
        </p>
      </div>

      {/* Main Unfurl Scroll Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Scroll: About & Career Objective */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-7 space-y-6"
        >
          {/* Main About Parchment Box */}
          <div className="ninja-scroll-bg rounded-2xl p-6 md:p-8 border border-slate-800 shadow-2xl relative overflow-hidden group">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-red-950/60 border border-red-500/40 flex items-center justify-center text-red-400 font-mono text-xl">
                <Scroll className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-ninja-heading text-slate-100">
                  About Prayaskanti Lenka
                </h3>
                <p className="text-xs font-mono text-red-400/80">NIT ROURKELA • B.TECH FOOD PROCESS ENG.</p>
              </div>
            </div>

            <div className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed font-sans">
              <p>
                I am a second-year Food Process Engineering student at National Institute of Technology (NIT) Rourkela with a strong passion for Artificial Intelligence, Machine Learning, Data Science, and Software Development.
              </p>
              <p>
                Although my formal academic degree is in food engineering, I am actively forging my technical capabilities through hands-on development using Python, AI agent architectures, computer vision models, APIs, and modern full-stack web technologies.
              </p>
              <p>
                I thrive on solving real-world challenges using technology and aim to build innovative AI-driven systems that merge core engineering discipline with cutting-edge computing.
              </p>
            </div>

            {/* Quick Fact Callouts */}
            <div className="grid grid-cols-2 gap-3 mt-8 pt-6 border-t border-slate-800/80 font-mono text-xs">
              <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800/80">
                <span className="text-slate-500 block">INSTITUTION</span>
                <span className="text-slate-200 font-semibold">NIT Rourkela, India</span>
              </div>
              <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800/80">
                <span className="text-slate-500 block">ACADEMIC CGPA</span>
                <span className="text-red-400 font-bold">7.18 / 10.0</span>
              </div>
            </div>
          </div>

          {/* Career Objective Parchment Box */}
          <div className="ninja-scroll-bg rounded-2xl p-6 md:p-8 border border-red-500/30 shadow-xl relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-red-900/40 border border-red-500/50 flex items-center justify-center text-red-400">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-lg font-bold font-ninja-heading text-slate-100">
                  Career Objective
                </h4>
                <p className="text-xs font-mono text-slate-400">ASPIRING AI & SOFTWARE ENGINEER</p>
              </div>
            </div>

            <p className="text-slate-300 text-sm md:text-base leading-relaxed font-sans italic border-l-2 border-red-500/60 pl-4 py-1">
              "{PROFILE_DATA.careerObjective}"
            </p>
          </div>
        </motion.div>

        {/* Right Scroll: Creative Interests & Current Learning Goals */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-5 space-y-6"
        >
          {/* Interests Grid */}
          <div className="bg-slate-950/80 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center gap-2 mb-2">
              <Compass className="w-5 h-5 text-red-400" />
              <h3 className="text-lg font-bold font-ninja-heading text-slate-100">
                Interests & Passions
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PROFILE_DATA.interests.map((interest, idx) => (
                <div
                  key={idx}
                  onMouseEnter={() => playNinjaSound('click')}
                  className="p-3 rounded-xl bg-slate-900/90 border border-slate-800/80 hover:border-red-500/40 transition-all hover:translate-y-[-2px] group cursor-default"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-200 group-hover:text-red-400 transition-colors">
                      {interest.title}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 font-sans">
                    {interest.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Current Learning Goals */}
          <div className="bg-slate-950/80 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-cyan-400" />
                <h3 className="text-lg font-bold font-ninja-heading text-slate-100">
                  Current Learning Goals
                </h3>
              </div>
              <span className="text-xs font-mono text-cyan-400">IN PROGRESS</span>
            </div>

            <div className="space-y-3.5">
              {PROFILE_DATA.learningGoals.map((goal, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400/80" />
                      {goal.name}
                    </span>
                    <span className="text-red-400 font-mono">{goal.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${goal.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: idx * 0.1 }}
                      className="h-full bg-gradient-to-r from-cyan-500 via-rose-500 to-red-500 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
