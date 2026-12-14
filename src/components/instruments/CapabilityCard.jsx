import { useRef, useState } from 'react';

export default function CapabilityCard({ label, title, accent, image }) {
  const cardRef = useRef(null);
  const spotlightRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotY = (px - 0.5) * 14; // max +/-7deg
    const rotX = -(py - 0.5) * 14;
    el.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

    if (spotlightRef.current) {
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;
      spotlightRef.current.style.opacity = '1';
      spotlightRef.current.style.background = `radial-gradient(240px circle at ${lx}px ${ly}px, ${accent}33, transparent 70%)`;
    }
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    }
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerEnter={() => setIsHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        backgroundColor: '#101014',
        borderRadius: '24px',
        border: '1px solid rgba(255, 255, 255, 0.09)',
        boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 20px 45px rgba(0, 0, 0, 0.55)',
        transformStyle: 'preserve-3d',
        transition: 'transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className="relative shrink-0 w-[260px] h-[180px] sm:w-[420px] sm:h-[270px] overflow-hidden select-none flex flex-col justify-between p-5 sm:p-6"
    >
      {/* Full-bleed 3D WebP Artwork */}
      <img
        src={image}
        alt={title}
        loading="lazy"
        style={{
          transform: isHovered ? 'scale(1.06)' : 'scale(1.0)',
          transition: 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="pointer-events-none absolute inset-0 w-full h-full object-cover"
      />

      {/* Crisp scrim so typography stays legible over rich 3D artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/75"
      />

      {/* Pointer spotlight */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200"
      />

      {/* Top-left label */}
      <div
        style={{
          transform: isHovered ? 'translateZ(26px)' : 'translateZ(0px)',
          transition: 'transform 0.25s ease-out',
        }}
        className="relative z-10"
      >
        <span
          style={{ color: accent }}
          className="font-mono text-[10px] tracking-[0.22em] uppercase px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md border border-white/15"
        >
          {label}
        </span>
      </div>

      {/* Bottom-left title */}
      <div
        style={{
          transform: isHovered ? 'translateZ(32px)' : 'translateZ(0px)',
          transition: 'transform 0.25s ease-out',
        }}
        className="relative z-10"
      >
        <p className="font-tall text-2xl sm:text-4xl tracking-wide text-white uppercase leading-none drop-shadow-lg">
          {title}
        </p>
      </div>
    </div>
  );
}

