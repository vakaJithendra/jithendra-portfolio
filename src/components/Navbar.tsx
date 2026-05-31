import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, MousePointer, Palette, Briefcase, Sparkles, Send, Menu, X, } from 'lucide-react';
import { sfx } from '../lib/audio';

interface NavbarProps {
  soundEnabled: boolean;
  setSoundEnabled: (val: boolean) => void;
  cursorEnabled: boolean;
  setCursorEnabled: (val: boolean) => void;
  currentTheme: string;
  setTheme: (theme: string) => void;
}

export const themes = [
  { id: 'gold', name: 'Cyber Gold', primary: '#eab308', rgb: '234, 179, 8', hover: '#ca8a04' },
  { id: 'purple', name: 'Electric Violet', primary: '#a855f7', rgb: '168, 85, 247', hover: '#9333ea' },
  { id: 'cyan', name: 'Neon Cyan', primary: '#06b6d4', rgb: '6, 182, 212', hover: '#0891b2' },
  { id: 'emerald', name: 'Emerald Mint', primary: '#10b981', rgb: '16, 185, 129', hover: '#059669' },
  { id: 'red', name: 'Crimson Ruby', primary: '#ef4444', rgb: '239, 68, 68', hover: '#dc2626' },
];

export default function Navbar({
  soundEnabled,
  setSoundEnabled,
  cursorEnabled,
  setCursorEnabled,
  currentTheme,
  setTheme,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showThemeTooltip, setShowThemeTooltip] = useState(false);

  // Monitor scroll to add glassmorphism style
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Set the CSS variables in :root when theme changes
  const handleThemeChange = (themeId: string) => {
    const selected = themes.find((t) => t.id === themeId);
    if (selected) {
      document.documentElement.style.setProperty('--color-primary', selected.primary);
      document.documentElement.style.setProperty('--color-primary-rgb', selected.rgb);
      document.documentElement.style.setProperty('--color-primary-hover', selected.hover);
      setTheme(themeId);
      sfx.playSuccess();
    }
  };

  const handleSoundToggle = () => {
    const nextVal = !soundEnabled;
    setSoundEnabled(nextVal);
    sfx.toggle(nextVal);
    if (nextVal) {
      // Play a quick sound to confirm
      setTimeout(() => sfx.playHover(), 100);
    }
  };

  const navItems = [
    { label: 'Projects', href: '#projects', icon: Briefcase },
    { label: 'Interactive Sandbox', href: '#sandbox', icon: Sparkles },
    { label: 'Start Project', href: '#contact', icon: Send },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-900/80 py-3 shadow-lg'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={() => {
              sfx.playClick();
            }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-primary/40 flex items-center justify-center group-hover:border-primary transition-all duration-300 shadow-[0_0_15px_rgba(var(--color-primary-rgb),0.1)] group-hover:shadow-[0_0_20px_rgba(var(--color-primary-rgb),0.3)]">
              <span className="font-mono text-xl font-black text-primary group-hover:scale-110 transition-transform">
                JV
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-extrabold tracking-wider text-sm text-slate-100 uppercase group-hover:text-primary transition-colors">
                Jithendra Vaka
              </span>
              <span className="font-mono text-[10px] text-slate-400 font-semibold tracking-widest uppercase">
                Creative Developer
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onMouseEnter={() => sfx.playHover()}
                onClick={() => sfx.playClick()}
                className="text-sm font-medium text-slate-300 hover:text-primary transition-colors flex items-center gap-1.5"
              >
                <item.icon size={14} className="opacity-70" />
                <span>{item.label}</span>
              </a>
            ))}
          </nav>

          {/* Controls & Quick CTA */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Status Indicator */}
            <a
              href="#contact"
              onClick={() => sfx.playClick()}
              className="flex items-center gap-2 bg-slate-900/90 border border-slate-800/80 hover:border-emerald-500/50 px-3 py-1.5 rounded-full text-xs text-slate-300 font-medium transition-all hover:bg-slate-900 shadow-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Accepting Projects</span>
            </a>

            {/* Customizer Panel Trigger */}
            <div className="relative">
              <button
                onClick={() => {
                  sfx.playClick();
                  setShowThemeTooltip(!showThemeTooltip);
                }}
                onMouseEnter={() => sfx.playHover()}
                className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-lg text-slate-300 hover:text-primary transition-all cursor-pointer shadow-sm"
                title="Change Theme Color"
              >
                <Palette size={16} />
              </button>

              {showThemeTooltip && (
                <div className="absolute right-0 mt-2 w-48 bg-slate-950 border border-slate-800 p-3 rounded-xl shadow-2xl z-50 backdrop-blur-md">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
                    Select Theme Accent
                  </span>
                  <div className="grid grid-cols-5 gap-2">
                    {themes.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => handleThemeChange(t.id)}
                        style={{ backgroundColor: t.primary }}
                        className={`w-6 h-6 rounded-full cursor-pointer transition-all ${
                          currentTheme === t.id
                            ? 'ring-2 ring-white scale-110 shadow-lg'
                            : 'opacity-70 hover:opacity-100'
                        }`}
                        title={t.name}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sound Toggle */}
            <button
              onClick={handleSoundToggle}
              onMouseEnter={() => sfx.playHover()}
              className={`p-2 rounded-lg border transition-all cursor-pointer shadow-sm ${
                soundEnabled
                  ? 'bg-slate-900 text-primary border-primary/30 hover:border-primary/60'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-300'
              }`}
              title={soundEnabled ? 'Mute Sounds' : 'Enable Sounds'}
            >
              {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>

            {/* Custom Cursor Toggle */}
            <button
              onClick={() => {
                sfx.playClick();
                setCursorEnabled(!cursorEnabled);
              }}
              onMouseEnter={() => sfx.playHover()}
              className={`p-2 rounded-lg border transition-all cursor-pointer shadow-sm ${
                cursorEnabled
                  ? 'bg-slate-900 text-primary border-primary/30 hover:border-primary/60'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-300'
              }`}
              title={cursorEnabled ? 'Disable Custom Cursor' : 'Enable Custom Cursor'}
            >
              <MousePointer size={16} />
            </button>

            {/* Resume Button */}
            <a
              href="/resume.pdf"
              download
              onMouseEnter={() => sfx.playHover()}
              onClick={() => sfx.playClick()}
              className="border border-slate-700 hover:border-primary text-white text-sm font-bold px-5 py-2 rounded-lg transition-all"
            >
              Resume
            </a>

            {/* Start Project Button */}
            <a
              href="#contact"
              onMouseEnter={() => sfx.playHover()}
              onClick={() => sfx.playClick()}
              className="bg-primary hover:bg-primary-hover text-slate-950 text-sm font-bold px-5 py-2 rounded-lg transition-all shadow-[0_4px_20px_rgba(var(--color-primary-rgb),0.25)] hover:shadow-[0_4px_25px_rgba(var(--color-primary-rgb),0.4)] active:scale-95 cursor-pointer"
            >
              Start Project →
            </a>
          </div>

          {/* Mobile Hamburger Menu */}
          <div className="flex items-center gap-3 lg:hidden">
            {/* Quick theme picker for mobile */}
            <button
              onClick={() => {
                sfx.playClick();
                // Cycle themes
                const currentIndex = themes.findIndex((t) => t.id === currentTheme);
                const nextIndex = (currentIndex + 1) % themes.length;
                handleThemeChange(themes[nextIndex].id);
              }}
              className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-primary"
              title="Cycle Theme"
            >
              <Palette size={16} />
            </button>

            {/* Sound toggle for mobile */}
            <button
              onClick={handleSoundToggle}
              className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-300"
            >
              {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
            </button>
            <a
              href="/resume.pdf"
              download
              onClick={() => sfx.playClick()}
              className="px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-white text-xs font-semibold hover:border-primary transition-all"
            >
              Resume
            </a>

            <button
              onClick={() => {
                sfx.playClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-300 hover:text-primary transition-all cursor-pointer"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-slate-950/95 border-b border-slate-900/90 backdrop-blur-lg py-6 px-4 flex flex-col gap-4 shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => {
                  sfx.playClick();
                  setMobileMenuOpen(false);
                }}
                className="text-base font-semibold text-slate-300 hover:text-primary transition-colors flex items-center gap-3 py-2 px-3 rounded-lg hover:bg-slate-900"
              >
                <item.icon size={18} className="text-primary" />
                <span>{item.label}</span>
              </a>
            ))}
          </div>

                    <div className="border-t border-slate-900 pt-4 flex flex-col gap-3">
            <div className="flex items-center justify-between px-3">
              <span className="text-xs text-slate-400 font-medium">Availability</span>
              <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-bold">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Accepting Projects
              </span>
            </div>

            {/* Resume Button */}
            <a
              href="/resume.pdf"
              download
              onClick={() => {
                sfx.playClick();
                setMobileMenuOpen(false);
              }}
              className="w-full border border-slate-700 hover:border-primary text-white font-bold py-3 rounded-xl text-center transition-all"
            >
              Download Resume
            </a>

            {/* Start Project Button */}
            <a
              href="#contact"
              onClick={() => {
                sfx.playClick();
                setMobileMenuOpen(false);
              }}
              className="w-full bg-primary hover:bg-primary-hover text-slate-950 font-bold py-3 rounded-xl text-center transition-all shadow-md"
            >
              Start Project →
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
