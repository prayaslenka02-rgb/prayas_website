/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ThemeStance, ProjectItem } from './types';
import { BackgroundParticles } from './components/BackgroundParticles';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { EducationSection } from './components/EducationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { JarvisTerminalModal } from './components/JarvisTerminalModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';

export default function App() {
  const [stance, setStance] = useState<ThemeStance>('shadow');
  const [terminalOpen, setTerminalOpen] = useState<boolean>(false);
  const [activeProjectModal, setActiveProjectModal] = useState<ProjectItem | null>(null);

  return (
    <div className={`min-h-screen bg-[#090a0f] text-slate-100 relative selection:bg-red-600 selection:text-white ${
      stance === 'crimson' ? 'theme-crimson' : stance === 'jade' ? 'theme-jade' : 'theme-shadow'
    }`}>
      {/* Dynamic Background Particle Canvas */}
      <BackgroundParticles stance={stance} />

      {/* Ninja Top Navigation */}
      <Navbar
        stance={stance}
        setStance={setStance}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      {/* Main Portfolio Sections */}
      <main className="relative z-10">
        <HeroSection
          stance={stance}
          onOpenTerminal={() => setTerminalOpen(true)}
        />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenProjectModal={(p) => setActiveProjectModal(p)}
        />
        <EducationSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive JARVIS CLI Terminal Simulator Modal */}
      <JarvisTerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />

      {/* Project Mission Inspector Modal */}
      <ProjectDetailModal
        project={activeProjectModal}
        onClose={() => setActiveProjectModal(null)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />
    </div>
  );
}
