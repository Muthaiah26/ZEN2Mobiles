export default function AnimatedBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Cyber Grid */}
      <div className="cyber-grid absolute inset-0 opacity-70" />

      {/* Slow Gradient Mesh Orbs */}
      <div className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full bg-cyan-500/15 blur-[110px] dark:bg-cyan-500/20 animate-pulse" />
      <div
        className="absolute -right-32 top-1/4 h-[460px] w-[460px] rounded-full bg-violet-500/15 blur-[120px] dark:bg-violet-600/20"
        style={{ animation: 'pulse 9s ease-in-out infinite alternate' }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[340px] w-[340px] rounded-full bg-lime-400/10 blur-[120px] dark:bg-lime-400/10"
        style={{ animation: 'pulse 12s ease-in-out infinite alternate-reverse' }}
      />

      {/* Faint Circuit Board Lines SVG */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.07] dark:opacity-[0.11]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="circuit-pattern" width="240" height="240" patternUnits="userSpaceOnUse">
            <path
              d="M 20 40 H 90 L 110 60 H 180 M 60 0 V 70 L 80 90 V 170 M 240 130 H 165 L 145 150 H 95 M 190 240 V 180 L 210 160 V 90"
              fill="none"
              stroke="url(#circuitGrad)"
              strokeWidth="1.2"
            />
            <circle cx="90" cy="40" r="3" fill="#22D3EE" />
            <circle cx="180" cy="60" r="3" fill="#8B5CF6" />
            <circle cx="80" cy="170" r="3" fill="#A3E635" />
            <circle cx="165" cy="130" r="3" fill="#22D3EE" />
            <circle cx="210" cy="90" r="2.5" fill="#8B5CF6" />
          </pattern>
          <linearGradient id="circuitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#A3E635" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#circuit-pattern)" />
      </svg>

      {/* Subtle Noise Texture */}
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
