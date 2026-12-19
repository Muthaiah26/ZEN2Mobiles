import { useEffect, useRef, useState } from 'react';

export default function LiveVideoBackground() {
  const canvasRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  // Smooth flowing light waves fallback/accent (no bubbles)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    let t = 0;
    let rafId;

    const drawRibbon = (yBase, amplitude, freq, speed, color) => {
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 24) {
        const y =
          yBase +
          Math.sin(x * freq + t * speed) * amplitude +
          Math.cos(x * (freq * 0.6) - t * speed * 0.8) * (amplitude * 0.5);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      drawRibbon(height * 0.55, 45, 0.003, 0.015, 'rgba(34, 211, 238, 0.06)');
      drawRibbon(height * 0.68, 52, 0.0025, -0.012, 'rgba(139, 92, 246, 0.07)');
      drawRibbon(height * 0.8, 38, 0.0038, 0.018, 'rgba(163, 230, 53, 0.04)');

      if (!reducedMotion) {
        t += 1;
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      window.removeEventListener('resize', onResize);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Live Abstract Light-Waves Video Background */}
      {!videoFailed && (
        <video
          autoPlay
          loop
          muted
          playsInline
          onCanPlay={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            videoReady ? 'opacity-45 dark:opacity-50' : 'opacity-0'
          }`}
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-purple-and-blue-abstract-waves-1174-large.mp4"
            type="video/mp4"
          />
        </video>
      )}

      {/* Smooth Flowing Wave Canvas (no bubbles) */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Soft Gradient Mesh Glows */}
      <div
        className="absolute -left-28 -top-28 h-[440px] w-[440px] rounded-full bg-cyan-400/15 blur-[120px]"
        style={{ animation: 'pulse 7s ease-in-out infinite alternate' }}
      />
      <div
        className="absolute -right-28 top-1/4 h-[480px] w-[480px] rounded-full bg-violet-500/15 blur-[130px]"
        style={{ animation: 'pulse 10s ease-in-out infinite alternate-reverse' }}
      />

      {/* Balanced Readability Scrim */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/55 to-white/80 dark:from-[#060A16]/55 dark:via-[#0A0F1F]/50 dark:to-[#070B17]/80" />

      {/* Subtle Noise Texture */}
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
