import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, Search, Sparkles, Code, Brain, BarChart3, Eye, Terminal, Box, X, Cpu } from 'lucide-react';
import { SKILLS_DATA } from '../data/portfolioData';
import { SkillItem, SkillCategory } from '../types';
import { playNinjaSound } from '../utils/audio';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalSkill, setActiveModalSkill] = useState<SkillItem | null>(null);

  const categories = [
    'ALL',
    'Programming Languages',
    'Artificial Intelligence & ML',
    'Data Science',
    'Computer Vision',
    'Development Tools',
    'Creative Technology'
  ];

  const filteredSkills = SKILLS_DATA.filter((skill) => {
    const matchesCategory = selectedCategory === 'ALL' || skill.category === selectedCategory;
    const matchesSearch =
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.jutsuName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (category: SkillCategory) => {
    switch (category) {
      case 'Programming Languages': return <Code className="w-4 h-4 text-cyan-400" />;
      case 'Artificial Intelligence & ML': return <Brain className="w-4 h-4 text-rose-400" />;
      case 'Data Science': return <BarChart3 className="w-4 h-4 text-emerald-400" />;
      case 'Computer Vision': return <Eye className="w-4 h-4 text-amber-400" />;
      case 'Development Tools': return <Terminal className="w-4 h-4 text-blue-400" />;
      case 'Creative Technology': return <Box className="w-4 h-4 text-purple-400" />;
    }
  };

  const getStatusBadge = (status: SkillItem['status']) => {
    switch (status) {
      case 'Mastered':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-950/80 border border-emerald-500/40 text-emerald-400">MASTERED</span>;
      case 'Active Practice':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-cyan-950/80 border border-cyan-500/40 text-cyan-400">ACTIVE</span>;
      case 'Learning':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-950/80 border border-amber-500/40 text-amber-400">LEARNING</span>;
    }
  };

  return (
    <section id="skills" className="relative py-24 px-4 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center space-y-3 mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/40 border border-cyan-500/30 text-cyan-400 font-mono text-xs uppercase tracking-wider">
          <Cpu className="w-3.5 h-3.5" />
          <span>Section II • SKILLS</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold font-ninja-heading text-slate-100">
          Shinobi Jutsu & Technical Skills
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base font-sans">
          Mastered technologies, AI tools, frameworks, and creative software. Click any skill to inspect jutsu parameters.
        </p>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="space-y-6 mb-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-950/80 p-3 rounded-2xl border border-slate-800 backdrop-blur-md">
          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Jutsu / Skill..."
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-500 text-xs focus:outline-none focus:border-cyan-500/50 font-mono"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  playNinjaSound('click');
                  setSelectedCategory(cat);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-red-950/80 text-red-300 border border-red-500/50 shadow-lg shadow-red-950/30 font-bold'
                    : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800/80'
                }`}
              >
                {cat === 'ALL' ? 'ALL SKILLS' : cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Skills Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill) => (
            <motion.div
              key={skill.name}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              onClick={() => {
                playNinjaSound('jutsu');
                setActiveModalSkill(skill);
              }}
              className="ninja-scroll-bg rounded-2xl p-5 border border-slate-800/90 hover:border-red-500/40 hover:shadow-xl hover:shadow-red-950/20 transition-all duration-300 cursor-pointer group relative overflow-hidden"
            >
              {/* Top Row: Icon + Name + Status */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 group-hover:border-red-500/40 transition-colors">
                    {getCategoryIcon(skill.category)}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-slate-100 group-hover:text-red-400 transition-colors">
                      {skill.name}
                    </h3>
                    <p className="text-[11px] font-mono text-cyan-400/90">
                      {skill.jutsuName}
                    </p>
                  </div>
                </div>
                {getStatusBadge(skill.status)}
              </div>

              {/* Description */}
              <p className="text-xs text-slate-400 font-sans line-clamp-2 mb-4 leading-relaxed">
                {skill.description}
              </p>

              {/* Mastery Power Level Bar */}
              <div className="space-y-1.5 pt-2 border-t border-slate-800/80">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-slate-500">CHAKRA LEVEL</span>
                  <span className="text-cyan-400 font-bold">{skill.level}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-500 via-rose-500 to-red-500 rounded-full transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredSkills.length === 0 && (
        <div className="text-center py-16 bg-slate-950/60 rounded-2xl border border-slate-800 text-slate-400 space-y-2">
          <ShieldAlert className="w-8 h-8 text-red-400 mx-auto" />
          <p className="font-mono text-sm">No Jutsu matching search term found.</p>
        </div>
      )}

      {/* Skill Detailed Modal */}
      <AnimatePresence>
        {activeModalSkill && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-slate-900 border border-red-500/40 rounded-2xl p-6 md:p-8 max-w-lg w-full shadow-2xl relative space-y-6"
            >
              <button
                onClick={() => setActiveModalSkill(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-red-950/60 border border-red-500/40">
                  {getCategoryIcon(activeModalSkill.category)}
                </div>
                <div>
                  <span className="text-xs font-mono text-red-400">{activeModalSkill.category}</span>
                  <h3 className="text-2xl font-bold font-ninja-heading text-slate-100">
                    {activeModalSkill.name}
                  </h3>
                  <p className="text-sm font-mono text-cyan-400">
                    {activeModalSkill.jutsuName}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-sm text-slate-300 leading-relaxed font-sans">
                  {activeModalSkill.description}
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>PROFICIENCY RATING</span>
                    <span className="text-cyan-400 font-bold">{activeModalSkill.level} / 100</span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className="h-full bg-gradient-to-r from-cyan-500 to-red-500"
                      style={{ width: `${activeModalSkill.level}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs">
                  <span className="text-slate-500">JUTSU CLASSIFICATION</span>
                  {getStatusBadge(activeModalSkill.status)}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
