import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, ChevronDown, Award, Zap, Heart, MessageSquare } from 'lucide-react';
import { sfx } from '../lib/audio';

interface FAQItem {
  question: string;
  answer: string;
}

export default function TrustSection() {
  const [openFAQIndex, setOpenFAQIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'How do you ensure fast loading times with 3D/WebGL animations?',
      answer: 'By utilizing advanced asset compression (compressing images to WebP/AVIF, 3D models to Draco GLTF), deferred asset loading, custom WebGL shader pipelines, and caching on Vercel’s global Edge network. Animations are carefully managed so they only initialize when they enter the viewport, keeping the main thread free and performance scores at 98%+.',
    },
    {
      question: 'Can you customize the design to match our brand guidelines?',
      answer: 'Absolutely. Every single pixel, typography hierarchy, responsive spacing, and motion curve is custom-crafted from scratch. I do not use generic pre-made templates. The design is engineered to reflect your exact brand identity and build instant trust with your specific target audience.',
    },
    {
      question: 'What is your communication process during a project?',
      answer: 'Transparency is my priority. I set up a private, live staging link where you can watch the project evolve in real-time. We communicate via WhatsApp, Email, or Slack, and I am usually responsive within 24 hours. I also provide clear milestones so you always know exactly what is being built next.',
    },
    {
      question: 'Do you support post-launch updates or maintenance?',
      answer: 'Yes, every project comes with 30 days of complimentary premium support to handle any minor tweaks, bug fixes, or training. After that, I offer flexible monthly support retainers to handle content updates, security monitoring, and continuous performance optimization.',
    },
  ];

  const coreValues = [
    {
      icon: Zap,
      title: 'Cinematic Motion Design',
      desc: 'Fluid scroll interactions, custom GSAP timelines, and micro-animations that guide the user’s eye and increase session duration.',
    },
    {
      icon: ShieldCheck,
      title: 'Conversion-Driven UX',
      desc: 'Websites designed with clear pathways, styled lead forms, and interactive calculators that convert casual visitors into paying clients.',
    },
    {
      icon: Award,
      title: 'Next-Gen 3D & WebGL',
      desc: 'Immersive Three.js particle systems, shaders, and 3D scenes that provide an unforgettable, high-fidelity experience.',
    },
  ];

  const handleToggleFAQ = (index: number) => {
    sfx.playClick();
    if (openFAQIndex === index) {
      setOpenFAQIndex(null);
    } else {
      setOpenFAQIndex(index);
    }
  };

  return (
    <section className="py-24 bg-slate-950 font-sans border-t border-slate-900/60 relative">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {coreValues.map((val, index) => (
            <div
              key={index}
              className="bg-slate-900/40 border border-slate-900 p-6 rounded-2xl hover:border-primary/20 transition-colors shadow-lg"
            >
              <div className="w-12 h-12 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-center text-primary mb-5 shadow-inner">
                <val.icon size={22} />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{val.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed font-medium">{val.desc}</p>
            </div>
          ))}
        </div>

        {/* FAQ Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* FAQ Left Copy */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-1.5 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full text-xs font-mono font-bold text-primary tracking-wider uppercase mb-4">
              <MessageSquare size={12} />
              <span>Have Questions?</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-4">
              Your Engineering & Process FAQ
            </h2>
            <p className="text-slate-400 font-medium text-base leading-relaxed mb-6">
              I believe in absolute transparency. Here are answers to the most common questions clients ask about performance, customization, and my development process.
            </p>
            <div className="p-4 bg-slate-900/40 border border-slate-900 rounded-xl flex items-center gap-3">
              <Heart size={20} className="text-primary animate-pulse flex-shrink-0" />
              <span className="text-xs text-slate-300 font-semibold leading-normal">
                Need a custom integration or have a question not listed here? Start a project ticket and let's discuss it!
              </span>
            </div>
          </div>

          {/* FAQ Accordions Right */}
          <div className="lg:col-span-7 space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openFAQIndex === index;
              return (
                <div
                  key={index}
                  className="bg-slate-900/60 border border-slate-800/80 rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => handleToggleFAQ(index)}
                    className="w-full flex items-center justify-between p-5 text-left font-bold text-slate-100 hover:text-primary transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base pr-4">{faq.question}</span>
                    <ChevronDown
                      size={18}
                      className={`text-slate-400 transition-transform duration-300 flex-shrink-0 ${
                        isOpen ? 'rotate-180 text-primary' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                      >
                        <div className="px-5 pb-5 pt-1 border-t border-slate-900/50 text-slate-400 text-xs sm:text-sm leading-relaxed font-medium">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
