import React from 'react';
import { Github, Mail, Phone, MapPin, ArrowUp } from 'lucide-react';
import { sfx } from '../lib/audio';

export default function Footer() {
  const handleScrollToTop = () => {
    sfx.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 font-sans text-xs sm:text-sm text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-slate-900 pb-8 mb-8">
          {/* Logo & Branding */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-1">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-lg bg-slate-900 border border-primary/40 flex items-center justify-center">
                <span className="font-mono text-base font-black text-primary">JV</span>
              </div>
              <span className="font-sans font-extrabold tracking-wider text-slate-100 uppercase">
                Jithendra Vaka
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-mono font-medium max-w-xs">
              Next-Gen Creative Developer specializing in WebGL, GSAP, and cinematic storytelling.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="mailto:vakajithendra.dev@gmail.com"
              onClick={() => sfx.playClick()}
              className="p-2.5 bg-slate-900/60 border border-slate-900 hover:border-primary/40 hover:text-primary rounded-xl transition-all shadow-sm"
              title="Email Me"
            >
              <Mail size={16} />
            </a>
            <a
              href="tel:+918977423050"
              onClick={() => sfx.playClick()}
              className="p-2.5 bg-slate-900/60 border border-slate-900 hover:border-primary/40 hover:text-primary rounded-xl transition-all shadow-sm"
              title="Call Me"
            >
              <Phone size={16} />
            </a>
            <a
              href="https://github.com/vakaJithendra"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => sfx.playClick()}
              className="p-2.5 bg-slate-900/60 border border-slate-900 hover:border-primary/40 hover:text-primary rounded-xl transition-all shadow-sm"
              title="GitHub Profile"
            >
              <Github size={16} />
            </a>
          </div>

          {/* Scroll To Top Button */}
          <button
            onClick={handleScrollToTop}
            className="flex items-center gap-1.5 px-3 py-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-primary/40 text-slate-300 hover:text-primary rounded-xl transition-all cursor-pointer font-mono font-bold text-[10px] uppercase shadow-sm"
          >
            <span>Back to Top</span>
            <ArrowUp size={12} className="animate-bounce" />
          </button>
        </div>

        {/* Bottom copyright row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left text-[11px] text-slate-500 font-mono font-medium">
          <div className="flex flex-wrap justify-center sm:justify-start gap-x-4 gap-y-1">
            <span>© 2026 Jithendra Vaka. All Rights Reserved.</span>
            <span className="hidden sm:inline text-slate-800">|</span>
            <span className="flex items-center gap-1">
              <MapPin size={11} className="text-primary" />
              <span>Andhra Pradesh, India</span>
            </span>
          </div>

          <div className="flex gap-4">
            <span className="text-emerald-500 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Accepting Projects</span>
            </span>
            <span className="text-slate-600">|</span>
            <span>Vite + React + Tailwind v4</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
