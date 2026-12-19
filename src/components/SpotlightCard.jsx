import { useRef, useState } from 'react';

export default function SpotlightCard({ children, className = '', tilt = true }) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y, active: true });

    if (tilt) {
      const rx = ((y - rect.height / 2) / (rect.height / 2)) * -4.5;
      const ry = ((x - rect.width / 2) / (rect.width / 2)) * 4.5;
      setRotate({ x: rx, y: ry });
    }
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(900px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
        transition: coords.active
          ? 'transform 0.1s ease-out'
          : 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`glass-card gradient-border-card relative overflow-hidden ${className}`}
    >
      {/* Dynamic Mouse Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, rgba(34, 211, 238, 0.14), rgba(139, 92, 246, 0.06) 45%, transparent 75%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
