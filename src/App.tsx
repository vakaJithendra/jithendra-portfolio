import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectShowcase from './components/ProjectShowcase';
import ProjectPlanner from './components/ProjectPlanner';
import TrustSection from './components/TrustSection';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import { sfx } from './lib/audio';

export default function App() {
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [cursorEnabled, setCursorEnabled] = useState(true);
  const [currentTheme, setTheme] = useState('gold');
  const [selectedProjectType, setSelectedProjectType] = useState('');

  // Auto-initialize sound system on first click anywhere in the page
  useEffect(() => {
    const handleFirstInteraction = () => {
      // By default, keep sound disabled but initialize audio context
      sfx.toggle(soundEnabled);
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    window.addEventListener('click', handleFirstInteraction);
    window.addEventListener('keydown', handleFirstInteraction);

    return () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };
  }, [soundEnabled]);

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-x-hidden selection:bg-primary/20 selection:text-primary">
      {/* Premium Custom Mouse Follower Cursor */}
      <CustomCursor enabled={cursorEnabled} />

      {/* Dynamic Navigation Bar */}
      <Navbar
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        cursorEnabled={cursorEnabled}
        setCursorEnabled={setCursorEnabled}
        currentTheme={currentTheme}
        setTheme={setTheme}
      />

      {/* Immersive Hero & WebGL Particle Sandbox */}
      <Hero />

      {/* Main Interactive Portfolio Grid */}
      <ProjectShowcase onSelectProjectForQuote={setSelectedProjectType} />

      {/* Interactive WebGL Canvas Playground Anchor */}
      <div id="sandbox" className="scroll-mt-24" />

      {/* Trust, FAQs & Engineering values */}
      <TrustSection />

      {/* Interactive Project Planner Form & Submissions Dashboard */}
      <ProjectPlanner
        selectedProjectType={selectedProjectType}
        setSelectedProjectType={setSelectedProjectType}
      />

      {/* High-Fidelity Professional Footer */}
      <Footer />
    </div>
  );
}
