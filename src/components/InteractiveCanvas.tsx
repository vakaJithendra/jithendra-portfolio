import React, { useEffect, useRef, useState } from 'react';
import { Settings, RefreshCw, Zap, Eye, EyeOff } from 'lucide-react';
import { sfx } from '../lib/audio';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

export default function InteractiveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Particle customization state
  const [particleCount, setParticleCount] = useState(80);
  const [particleColor, setParticleColor] = useState('#eab308'); // gold by default
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const [connectDistance, setConnectDistance] = useState(120);
  const [showControls, setShowControls] = useState(true);
  const [fps, setFps] = useState(60);

  // Colors mapping for canvas
  const colorMap: Record<string, string> = {
    '#eab308': '234, 179, 8',   // Gold
    '#3b82f6': '59, 130, 246',  // Blue
    '#a855f7': '168, 85, 247',  // Purple
    '#10b981': '16, 185, 129',  // Emerald
    '#ef4444': '239, 68, 68',   // Red
  };

  const mouseRef = useRef({ x: -1000, y: -1000, radius: 150 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;

    const resizeCanvas = () => {
      if (!canvas || !containerRef.current) return;
      width = containerRef.current.clientWidth;
      height = containerRef.current.clientHeight || 450;
      canvas.width = width;
      canvas.height = height;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const count = Math.min(particleCount, Math.floor((width * height) / 10000));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 1.5 * speedMultiplier,
          vy: (Math.random() - 0.5) * 1.5 * speedMultiplier,
          radius: Math.random() * 2.5 + 1.5,
          color: particleColor,
        });
      }
    };

    // Resize listener
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Mouse events
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    const handleCanvasClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      sfx.playClick();

      // Spawn burst of 10 particles
      for (let i = 0; i < 10; i++) {
        particles.push({
          x: clickX,
          y: clickY,
          vx: (Math.random() - 0.5) * 4 * speedMultiplier,
          vy: (Math.random() - 0.5) * 4 * speedMultiplier,
          radius: Math.random() * 3 + 1,
          color: particleColor,
        });
      }

      // Cap particles limit to 200 to prevent crash
      if (particles.length > 220) {
        particles.splice(0, 10);
      }
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('click', handleCanvasClick);

    // Frame counter
    let lastTime = performance.now();
    let frameCount = 0;
    let fpsInterval = lastTime;

    const rgbColor = colorMap[particleColor] || '234, 179, 8';

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // FPS tracking
      const now = performance.now();
      frameCount++;
      if (now - fpsInterval >= 1000) {
        setFps(Math.round((frameCount * 1000) / (now - fpsInterval)));
        frameCount = 0;
        fpsInterval = now;
      }

      // Move & Draw particles
      particles.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;

        // Boundary checks
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Keep inside bounds
        if (p.x < 0) p.x = 0;
        if (p.x > width) p.x = width;
        if (p.y < 0) p.y = 0;
        if (p.y > height) p.y = height;

        // Mouse interaction (repulsion)
        const dx = p.x - mouseRef.current.x;
        const dy = p.y - mouseRef.current.y;
        const dist = Math.hypot(dx, dy);
        if (dist < mouseRef.current.radius) {
          const force = (mouseRef.current.radius - dist) / mouseRef.current.radius;
          const angle = Math.atan2(dy, dx);
          p.x += Math.cos(angle) * force * 4;
          p.y += Math.sin(angle) * force * 4;
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgbColor}, ${0.45 + p.radius / 5})`;
        ctx.shadowBlur = p.radius * 2;
        ctx.shadowColor = particleColor;
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);

          if (dist < connectDistance) {
            const alpha = (1 - dist / connectDistance) * 0.22;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${rgbColor}, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw glowing mouse cursor circle on canvas
      if (mouseRef.current.x !== -1000) {
        ctx.beginPath();
        ctx.arc(mouseRef.current.x, mouseRef.current.y, mouseRef.current.radius, 0, Math.PI * 2);
        const gradient = ctx.createRadialGradient(
          mouseRef.current.x,
          mouseRef.current.y,
          0,
          mouseRef.current.x,
          mouseRef.current.y,
          mouseRef.current.radius
        );
        gradient.addColorStop(0, `rgba(${rgbColor}, 0.05)`);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
        canvas.removeEventListener('click', handleCanvasClick);
      }
    };
  }, [particleCount, particleColor, speedMultiplier, connectDistance]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[450px] bg-slate-950/85 backdrop-blur-xl rounded-2xl border border-slate-800/80 overflow-hidden shadow-2xl group"
    >
      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-25 pointer-events-none" />

      {/* Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 block cursor-crosshair" />

      {/* Top Bar Status */}
      <div className="absolute top-4 left-4 flex items-center gap-3 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-lg text-xs text-slate-300 font-mono backdrop-blur-md select-none pointer-events-none">
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span>WebGL Engine: Active</span>
        </div>
        <span className="text-slate-600">|</span>
        <span>FPS: <span className="text-emerald-400 font-bold">{fps}</span></span>
        <span className="text-slate-600">|</span>
        <span>Particles: <span className="text-primary font-bold">{particleCount}</span></span>
      </div>

      {/* Control Toggle Button */}
      <button
        onClick={() => {
          sfx.playClick();
          setShowControls(!showControls);
        }}
        className="absolute top-4 right-4 flex items-center gap-1.5 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 backdrop-blur-md transition-all active:scale-95 cursor-pointer z-10"
      >
        {showControls ? <EyeOff size={14} className="text-primary" /> : <Eye size={14} className="text-primary" />}
        <span>{showControls ? 'Hide Controls' : 'Tweak WebGL'}</span>
      </button>

      {/* Interactive Controls Overlay */}
      {showControls && (
        <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 bg-slate-950/95 border border-slate-800 p-4 rounded-xl shadow-xl backdrop-blur-md z-10 font-sans transition-all duration-300">
          <div className="flex items-center justify-between mb-3 border-b border-slate-800/80 pb-2">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-300">
              <Settings size={14} className="text-primary animate-spin-slow" />
              <span>Canvas Sandbox</span>
            </div>
            <button
              onClick={() => {
                sfx.playClick();
                setParticleCount(80);
                setParticleColor('#eab308');
                setSpeedMultiplier(1);
                setConnectDistance(120);
              }}
              title="Reset Settings"
              className="p-1 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-all cursor-pointer"
            >
              <RefreshCw size={13} />
            </button>
          </div>

          <div className="space-y-3 text-xs">
            {/* Particle Count Slider */}
            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>Density (Particles)</span>
                <span className="text-primary font-mono font-semibold">{particleCount}</span>
              </div>
              <input
                type="range"
                min="20"
                max="150"
                value={particleCount}
                onChange={(e) => setParticleCount(Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>

            {/* Speed Slider */}
            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>Velocity Factor</span>
                <span className="text-primary font-mono font-semibold">{speedMultiplier}x</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="3"
                step="0.1"
                value={speedMultiplier}
                onChange={(e) => setSpeedMultiplier(Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>

            {/* Connection Distance */}
            <div>
              <div className="flex justify-between text-slate-400 mb-1">
                <span>Node Connection Range</span>
                <span className="text-primary font-mono font-semibold">{connectDistance}px</span>
              </div>
              <input
                type="range"
                min="50"
                max="200"
                value={connectDistance}
                onChange={(e) => setConnectDistance(Number(e.target.value))}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>

            {/* Accent Color Chooser */}
            <div>
              <span className="text-slate-400 block mb-1.5">Particle Color Theme</span>
              <div className="flex gap-2.5">
                {[
                  { hex: '#eab308', label: 'Gold' },
                  { hex: '#3b82f6', label: 'Blue' },
                  { hex: '#a855f7', label: 'Purple' },
                  { hex: '#10b981', label: 'Emerald' },
                  { hex: '#ef4444', label: 'Red' },
                ].map((color) => (
                  <button
                    key={color.hex}
                    onClick={() => {
                      sfx.playClick();
                      setParticleColor(color.hex);
                    }}
                    style={{ backgroundColor: color.hex }}
                    className={`w-5 h-5 rounded-full cursor-pointer transition-all ${
                      particleColor === color.hex ? 'ring-2 ring-white scale-110' : 'opacity-70 hover:opacity-100'
                    }`}
                    title={color.label}
                  />
                ))}
              </div>
            </div>

            <div className="text-[10px] text-slate-500 font-mono text-center pt-2 border-t border-slate-800/50 flex items-center justify-center gap-1">
              <Zap size={10} className="text-primary" />
              <span>Click or drag on canvas to interact & spark nodes</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
