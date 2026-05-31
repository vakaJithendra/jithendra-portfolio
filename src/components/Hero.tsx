import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ArrowRight, Star, Award, ShieldCheck, Zap, Code } from 'lucide-react';
import { sfx } from '../lib/audio';
import InteractiveCanvas from './InteractiveCanvas';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  } as const;

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring' as const, stiffness: 100, damping: 15 },
    },
  } as const;

  const badgeVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: 'spring' as const, stiffness: 150, damping: 10 },
    },
  } as const;

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden bg-slate-950 font-sans">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_50%_-100px,rgba(var(--color-primary-rgb),0.12),transparent_100%)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-35 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Copy (Left 7 Columns on desktop) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col text-left"
          >
            {/* Pulsing Availability Badge */}
            <motion.div variants={badgeVariants} className="self-start mb-6">
              <a
                href="#contact"
                onClick={() => {
                  sfx.playClick();
                }}
                className="inline-flex items-center gap-2.5 bg-slate-900/90 border border-slate-800 hover:border-primary/40 px-4 py-2 rounded-full text-xs font-mono font-bold text-slate-300 tracking-wider shadow-md hover:shadow-[0_0_15px_rgba(var(--color-primary-rgb),0.15)] transition-all"
              >
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-slate-200">CURRENTLY ACCEPTING NEW PROJECTS</span>
              </a>
            </motion.div>

            {/* Title / Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none text-white mb-6"
            >
              Crafting Immersive, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-hover to-purple-400 drop-shadow-[0_2px_10px_rgba(var(--color-primary-rgb),0.2)]">
                Cinematic Digital
              </span> <br />
              Experiences.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-slate-400 max-w-xl mb-8 leading-relaxed font-medium"
            >
              Hi, I'm <strong className="text-slate-200 font-bold">Jithendra Vaka</strong>. I build ultra-premium websites with cinematic scroll interactions, GSAP animations, and immersive WebGL storytelling that make your business stand out and convert visitors into clients.
            </motion.p>

            {/* Call to Actions */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <a
                href="#contact"
                onMouseEnter={() => sfx.playHover()}
                onClick={() => sfx.playClick()}
                className="group relative flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-slate-950 font-extrabold text-base px-8 py-4 rounded-xl transition-all shadow-[0_4px_30px_rgba(var(--color-primary-rgb),0.3)] hover:shadow-[0_4px_35px_rgba(var(--color-primary-rgb),0.5)] active:scale-95 cursor-pointer overflow-hidden"
              >
                {/* Glowing hover effect */}
                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative z-10 flex items-center gap-2">
                  START YOUR PROJECT <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </a>

              <a
                href="#projects"
                onMouseEnter={() => sfx.playHover()}
                onClick={() => sfx.playClick()}
                className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white font-bold text-base px-8 py-4 rounded-xl transition-all active:scale-95 cursor-pointer"
              >
                Explore Portfolio
              </a>
            </motion.div>

            {/* Value Props / Trust Indicators */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 border-t border-slate-900 pt-8"
            >
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight flex items-center gap-1">
                  6<span className="text-primary">+</span>
                </span>
                <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider mt-1">
                  Premium Sites
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight flex items-center gap-1">
                  99<span className="text-xs text-emerald-400 font-bold">%</span>
                </span>
                <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider mt-1">
                  Lighthouse UX
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight flex items-center gap-1">
                  2026<span className="text-xs text-primary font-bold">★</span>
                </span>
                <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider mt-1">
                  Tech Standards
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Interactive Canvas Sandbox (Right 5 Columns on desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="relative">
              {/* Decorative glows behind the sandbox */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-primary to-purple-500 rounded-2xl blur-lg opacity-20 group-hover:opacity-30 transition duration-1000" />
              
              <div className="relative">
                <InteractiveCanvas />
              </div>
            </div>
          </motion.div>

        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-12 lg:mt-16">
          <a
            href="#projects"
            onClick={() => sfx.playClick()}
            className="flex flex-col items-center gap-2 text-xs text-slate-500 hover:text-primary transition-colors cursor-pointer group"
          >
            <span className="font-mono tracking-widest uppercase">Scroll to Discover</span>
            <ChevronDown size={14} className="animate-bounce group-hover:text-primary text-slate-500 transition-colors" />
          </a>
        </div>

      </div>
    </section>
  );
}
