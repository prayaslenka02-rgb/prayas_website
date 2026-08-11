import React from 'react';
import { motion } from 'motion/react';
import { Award, GraduationCap, MapPin, Star, CheckCircle, Flame, ShieldCheck } from 'lucide-react';
import { EDUCATION_DATA, PROFILE_DATA } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  return (
    <section id="education" className="relative py-24 px-4 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center space-y-3 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 font-mono text-xs uppercase tracking-wider">
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Section IV • TRAINING</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold font-ninja-heading text-slate-100">
          Dojo Training Grounds & Education
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base font-sans">
          Academic foundation at National Institute of Technology (NIT) Rourkela paired with self-directed software mastery.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main NIT Rourkela Education Scroll Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 ninja-scroll-bg rounded-2xl p-6 md:p-8 border border-emerald-500/30 shadow-2xl space-y-6 relative overflow-hidden"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-400 shrink-0">
              <GraduationCap className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <span className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">
                NATIONAL INSTITUTE OF TECHNOLOGY
              </span>
              <h3 className="text-xl md:text-2xl font-bold font-ninja-heading text-slate-100">
                {EDUCATION_DATA.institution}
              </h3>
              <p className="text-sm font-semibold text-slate-300">
                {EDUCATION_DATA.degree}
              </p>
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono pt-1">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-red-400" />
                  {EDUCATION_DATA.location}
                </span>
                <span>•</span>
                <span className="text-slate-300">{EDUCATION_DATA.period}</span>
              </div>
            </div>
          </div>

          {/* CGPA Badge */}
          <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-xs font-mono text-slate-400 block">ACADEMIC PERFORMANCE</span>
              <span className="text-lg font-bold text-slate-100 font-sans">Current CGPA Score</span>
            </div>
            <div className="px-4 py-2 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-400 font-mono font-bold text-xl shadow-lg">
              {EDUCATION_DATA.cgpa}
            </div>
          </div>

          {/* Highlights */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider">
              ACADEMIC & AUTODIDACT HIGHLIGHTS
            </h4>
            <div className="space-y-2">
              {EDUCATION_DATA.highlights.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 text-sm text-slate-300 font-sans">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Achievements & Learning Scroll */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 space-y-4"
        >
          <div className="bg-slate-950/80 rounded-2xl p-6 border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold font-ninja-heading text-slate-100">
                Achievements & Learning
              </h3>
            </div>

            <div className="space-y-3">
              {PROFILE_DATA.achievements.map((ach, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 transition-all space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-200">
                      {ach.title}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-400 font-sans leading-relaxed">
                    {ach.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
