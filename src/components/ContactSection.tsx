import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Send, Copy, Check, MapPin, Linkedin, Github, MessageSquare, Phone } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { playNinjaSound } from '../utils/audio';

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [copiedPhone, setCopiedPhone] = useState<boolean>(false);
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleCopyEmail = () => {
    playNinjaSound('click');
    navigator.clipboard.writeText(PROFILE_DATA.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyPhone = () => {
    playNinjaSound('click');
    navigator.clipboard.writeText(PROFILE_DATA.phone);
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    playNinjaSound('shuriken');
    setFormSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-24 px-4 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center space-y-3 mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/40 border border-red-500/30 text-red-400 font-mono text-xs uppercase tracking-wider">
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Section V • MESSENGER</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold font-ninja-heading text-slate-100">
          Shinobi Scroll Messenger
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base font-sans">
          Send a direct transmission to Prayaskanti Lenka for software engineering opportunities, AI research collaborations, or queries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Info Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-6"
        >
          {/* Direct Contact Card */}
          <div className="ninja-scroll-bg rounded-2xl p-6 md:p-8 border border-slate-800 shadow-2xl space-y-6">
            <h3 className="text-xl font-bold font-ninja-heading text-slate-100">
              Transmission Coordinates
            </h3>

            {/* Email Box with Copy Button */}
            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-2">
              <span className="text-xs font-mono text-slate-400 block">DIRECT EMAIL ACCESS</span>
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-mono font-semibold text-red-400 truncate">
                  {PROFILE_DATA.email}
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'COPIED!' : 'COPY'}</span>
                </button>
              </div>
            </div>

            {/* Phone Box with Copy & Call Options */}
            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-2">
              <span className="text-xs font-mono text-slate-400 block">PHONE / TRANSMISSION LINE</span>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`tel:${PROFILE_DATA.phone}`}
                  className="text-sm font-mono font-semibold text-cyan-400 hover:underline flex items-center gap-2 truncate"
                >
                  <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{PROFILE_DATA.phone}</span>
                </a>
                <button
                  onClick={handleCopyPhone}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  {copiedPhone ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedPhone ? 'COPIED!' : 'COPY'}</span>
                </button>
              </div>
            </div>

            {/* Location Card */}
            <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-red-950/80 border border-red-500/40 text-red-400">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono text-slate-400 block">BASE LOCATION</span>
                <span className="text-sm font-semibold text-slate-200">{PROFILE_DATA.location}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-2 pt-2">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                PROFESSIONAL CHANNELS
              </span>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE_DATA.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 text-slate-300 hover:text-cyan-400 text-xs font-mono flex items-center gap-2 transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-cyan-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE_DATA.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-500 text-slate-300 hover:text-white text-xs font-mono flex items-center gap-2 transition-colors"
                >
                  <Github className="w-4 h-4 text-slate-200" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Form Column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 bg-slate-950/90 rounded-2xl p-6 md:p-8 border border-slate-800 shadow-2xl relative"
        >
          {formSubmitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center text-emerald-400 mx-auto animate-bounce">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold font-ninja-heading text-slate-100">
                Transmission Dispatched!
              </h3>
              <p className="text-slate-300 max-w-md mx-auto text-sm font-sans">
                Thank you for reaching out, <span className="text-red-400 font-semibold">{formData.name}</span>. Your scroll message has been dispatched to Prayaskanti Lenka.
              </p>
              <button
                onClick={() => {
                  setFormSubmitted(false);
                  setFormData({ name: '', email: '', subject: '', message: '' });
                }}
                className="mt-4 px-6 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white text-xs font-mono"
              >
                Send Another Transmission
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-xl font-bold font-ninja-heading text-slate-100 mb-2">
                Send Shinobi Transmission
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400">YOUR NAME *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Kakashi Hatake"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-red-500/50 font-sans"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-slate-400">YOUR EMAIL *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. visitor@domain.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-red-500/50 font-sans"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-400">SUBJECT</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="e.g. Software Engineering Opportunity / AI Project Query"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-red-500/50 font-sans"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-slate-400">TRANSMISSION MESSAGE *</label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 text-sm focus:outline-none focus:border-red-500/50 font-sans resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white font-mono font-bold text-xs uppercase tracking-wider hover:shadow-lg hover:shadow-red-950/50 transition-all flex items-center justify-center gap-2 cursor-pointer border border-red-400/40"
              >
                <Send className="w-4 h-4" />
                <span>DISPATCH SCROLL MESSENGER</span>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
