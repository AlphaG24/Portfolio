import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { TECH_CATALOGUE_ITEMS } from '../data/techCatalogueData.jsx';

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
const lerp = (a, b, t) => a + (b - a) * t;

function normalizeAngle180(deg) {
  return (((deg + 180) % 360) + 360) % 360 - 180;
}

export default function TechCatalogue() {
  const stageRef = useRef(null);
  const tileRefs = useRef([]);
  const reflectionRefs = useRef([]);
  const glowRefs = useRef([]);
  const headingRef = useRef(null);
  const centreRef = useRef(null);

  const isArcRef = useRef(false);
  const [isArcState, setIsArcState] = useState(false);

  // Per-tile progress array (0 = grid, 1 = arc) + hover scale array
  const tileProgressRef = useRef(new Array(TECH_CATALOGUE_ITEMS.length).fill(0));
  const hoverScaleRef = useRef(new Array(TECH_CATALOGUE_ITEMS.length).fill(1));
  const phiRef = useRef(0);
  const revolveFactorRef = useRef(1);
  const hoveredIdxRef = useRef(null);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const triggerMorph = (nextArc) => {
    isArcRef.current = nextArc;
    setIsArcState(nextArc);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const progressArr = tileProgressRef.current;

    if (reducedMotion) {
      gsap.killTweensOf(progressArr);
      for (let i = 0; i < progressArr.length; i++) {
        progressArr[i] = nextArc ? 1 : 0;
      }
      if (!nextArc) phiRef.current = 0;
      return;
    }

    const target = nextArc ? 1 : 0;
    for (let idx = 0; idx < TECH_CATALOGUE_ITEMS.length; idx++) {
      const row = Math.floor(idx / 6);
      const col = idx % 6;
      // Stagger 0.03s from centre outwards
      const distFromCenter = Math.abs(col - 2.5) + Math.abs(row - 1) * 0.5;
      const delay = distFromCenter * 0.03;

      gsap.to(progressArr, {
        [idx]: target,
        duration: 1.4,
        delay,
        ease: 'power3.inOut',
        overwrite: 'auto',
      });
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isArcRef.current) {
        triggerMorph(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const updateFrame = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const stage = stageRef.current;
      if (stage) {
        const W = stage.clientWidth;
        const H = stage.clientHeight;
        const s = clamp(window.innerWidth * 0.07, 44, 92);

        const progressArr = tileProgressRef.current;
        let sumP = 0;
        for (let i = 0; i < progressArr.length; i++) sumP += progressArr[i];
        const avgP = sumP / progressArr.length;

        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Smoothly ease revolve factor to 0 on hover/focus, 1 otherwise
        const targetFactor = hoveredIdxRef.current !== null ? 0 : 1;
        revolveFactorRef.current = lerp(revolveFactorRef.current, targetFactor, Math.min(1, dt * 6));

        // Revolve: +8 deg/sec multiplied by avgP when open; freeze while closing; reset at 0
        if (!reducedMotion && isArcRef.current && avgP > 0.01) {
          phiRef.current += 8 * dt * avgP * revolveFactorRef.current;
        } else if (!isArcRef.current && avgP <= 0.002) {
          phiRef.current = 0;
        }

        const R = Math.min(420, W * 0.40, (H - 140) / 1.45);
        const cx = W / 2;
        const cy = R + s / 2 + 40;

        // Heading fades out during avgP 0 -> 0.3
        if (headingRef.current) {
          const headOp = clamp(1 - avgP / 0.3, 0, 1);
          headingRef.current.style.opacity = String(headOp);
          headingRef.current.style.transform = `translate3d(0, ${-avgP * 18}px, 0)`;
          headingRef.current.style.pointerEvents = headOp > 0.05 ? 'auto' : 'none';
        }

        // Centre quote + Back to grid fades & rises in during avgP 0.6 -> 1
        if (centreRef.current) {
          const cProg = clamp((avgP - 0.6) / 0.4, 0, 1);
          centreRef.current.style.opacity = String(cProg);
          centreRef.current.style.left = `${cx}px`;
          centreRef.current.style.top = `${cy - R * 0.2}px`;
          centreRef.current.style.maxWidth = `${Math.min(400, 1.2 * R)}px`;
          centreRef.current.style.transform = `translate(-50%, -50%) translate3d(0, ${(1 - cProg) * 18}px, 0)`;
          centreRef.current.style.pointerEvents = cProg > 0.2 ? 'auto' : 'none';
        }

        const phi = phiRef.current;

        for (let idx = 0; idx < TECH_CATALOGUE_ITEMS.length; idx++) {
          const el = tileRefs.current[idx];
          if (!el) continue;

          const p = progressArr[idx];
          const row = Math.floor(idx / 6);
          const col = idx % 6;
          const u = col - 2.5;

          // GRID POSE
          const gx = W / 2 + u * 1.4 * s;
          const gy = H * 0.74 - row * 0.85 * s;
          const gz = -row * 220 + u * u * 14;
          const gRotY = -u * 7;
          const gRotZ = 0;
          const gScale = 1;
          const gBright = row === 0 ? 1 : row === 1 ? 0.75 : 0.5;
          const gOp = 1;

          // ARC POSE (column-major index i = col*3 + row)
          const i = col * 3 + row;
          const thetaDeg = 260 - i * 20 - phi;
          const thetaRad = (thetaDeg * Math.PI) / 180;
          const ax = cx + R * Math.cos(thetaRad);
          const ay = cy - R * Math.sin(thetaRad);
          const az = 0;
          const aRotY = 0;
          const aRotZ = normalizeAngle180(90 - thetaDeg);
          const aScale = 0.82;
          const aOp = clamp((Math.sin(thetaRad) + 0.45) / 0.35, 0, 1);
          const aBright = 1;

          // INTERPOLATION + CURVED FLIGHT
          const x = lerp(gx, ax, p);
          const y = lerp(gy, ay, p) - Math.sin(p * Math.PI) * 60;
          const z = lerp(gz, az, p) + Math.sin(p * Math.PI) * 120;
          const rotY = lerp(gRotY, aRotY, p);
          const rotZ = lerp(gRotZ, aRotZ, p);

          // Smooth hover/focus scale 1 -> 1.15
          const targetHover = hoveredIdxRef.current === idx ? 1.15 : 1;
          hoverScaleRef.current[idx] = lerp(hoverScaleRef.current[idx], targetHover, Math.min(1, dt * 10));
          const sc = lerp(gScale, aScale, p) * hoverScaleRef.current[idx];

          const bright = hoveredIdxRef.current === idx ? 1.12 : lerp(gBright, aBright, p);
          const op = lerp(gOp, aOp, p);

          el.style.width = `${s}px`;
          el.style.height = `${s}px`;
          el.style.marginLeft = `${-s / 2}px`;
          el.style.marginTop = `${-s / 2}px`;
          el.style.transform = `translate3d(${x}px, ${y}px, ${z}px) rotateY(${rotY}deg) rotateZ(${rotZ}deg) scale(${sc})`;
          el.style.opacity = String(op);
          el.style.filter = `brightness(${bright})`;
          el.style.zIndex = hoveredIdxRef.current === idx ? '30' : '10';
          el.tabIndex = op > 0.15 ? 0 : -1;

          const refl = reflectionRefs.current[idx];
          if (refl) {
            refl.style.opacity = String(0.35 * (1 - p));
          }
          const glow = glowRefs.current[idx];
          if (glow) {
            const baseGlow = 0.35 + 0.45 * p;
            glow.style.opacity = String(hoveredIdxRef.current === idx ? 0.95 : baseGlow);
          }
        }
      }

      rafId = requestAnimationFrame(updateFrame);
    };

    rafId = requestAnimationFrame(updateFrame);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="w-full bg-[#07070A]">
      {/* Stage: fixed height H = clamp(520px, 80vh, 720px), background #07070A */}
      <div
        ref={stageRef}
        className="relative w-full bg-[#07070A] select-none"
        style={{
          height: 'clamp(520px, 80vh, 720px)',
          perspective: '1200px',
        }}
      >
        {/* Heading & subtitle above the grid */}
        <div
          ref={headingRef}
          className="absolute inset-x-0 top-6 sm:top-10 z-20 text-center px-4"
        >
          <h3 className="font-editorial text-5xl sm:text-6xl text-white tracking-tight">
            Tech Catalogue
          </h3>
          <p className="mt-3 text-sm sm:text-base text-[#A1A1AA] max-w-lg mx-auto">
            A curated stack of languages, frameworks, and tools powering every build.
          </p>
        </div>

        {/* Centre quote + Back to grid inside the arc */}
        <div
          ref={centreRef}
          onClick={(e) => e.stopPropagation()}
          className="absolute z-20 text-center px-4"
          style={{ opacity: 0 }}
        >
          <p className="font-editorial italic text-xl sm:text-2xl text-white leading-snug">
            &ldquo;Simplicity is the hardest thing to engineer, and the most valuable thing to ship.&rdquo;
          </p>
          <button
            type="button"
            onClick={() => triggerMorph(false)}
            className="mt-4 px-5 py-2 rounded-full bg-white text-[#07070A] font-mono text-[11px] font-semibold tracking-widest uppercase hover:bg-[#E4E4E7] transition-colors"
          >
            Back to grid
          </button>
        </div>

        {/* 3D Tile Container: NO overflow, filter, or opacity here */}
        <div
          className="absolute inset-0"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {TECH_CATALOGUE_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              ref={(el) => {
                tileRefs.current[idx] = el;
              }}
              role="button"
              aria-label={`${item.name} — ${isArcState ? 'Switch to grid' : 'Revolve into arc'}`}
              onClick={(e) => {
                e.stopPropagation();
                triggerMorph(!isArcRef.current);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  e.stopPropagation();
                  triggerMorph(!isArcRef.current);
                }
              }}
              onMouseEnter={() => {
                hoveredIdxRef.current = idx;
                setHoveredIdx(idx);
              }}
              onMouseLeave={() => {
                hoveredIdxRef.current = null;
                setHoveredIdx(null);
              }}
              onFocus={() => {
                hoveredIdxRef.current = idx;
                setHoveredIdx(idx);
              }}
              onBlur={() => {
                hoveredIdxRef.current = null;
                setHoveredIdx(null);
              }}
              className="absolute left-0 top-0 cursor-pointer outline-none"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Soft brand glow behind tile */}
              <div
                ref={(el) => {
                  glowRefs.current[idx] = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2 rounded-[28%] blur-lg"
                style={{ backgroundColor: item.color, opacity: 0.35 }}
              />

              {/* Tile surface */}
              <div
                style={{
                  background: item.gradient,
                  borderRadius: '24%',
                  boxShadow:
                    'inset 0 1px 0 rgba(255,255,255,0.4), inset 0 0 0 1px rgba(255,255,255,0.18)',
                }}
                className="relative w-full h-full flex items-center justify-center"
              >
                {/* Glossy top highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-1 top-1 h-1/2 rounded-t-[20%] bg-gradient-to-b from-white/25 to-transparent"
                />
                {/* Logo at 55% of s */}
                <div className="relative w-[55%] h-[55%] flex items-center justify-center">
                  {item.svg}
                </div>
              </div>

              {/* Hover/Focus tech name badge */}
              {hoveredIdx === idx && (
                <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-0.5 rounded bg-black/90 border border-white/25 font-mono text-[10px] text-white shadow-lg">
                  {item.name}
                </span>
              )}

              {/* Mirrored floor reflection */}
              <div
                ref={(el) => {
                  reflectionRefs.current[idx] = el;
                }}
                aria-hidden="true"
                style={{
                  background: item.gradient,
                  borderRadius: '24%',
                  transform: 'scaleY(-1)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, transparent 82%)',
                  maskImage:
                    'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, transparent 82%)',
                }}
                className="pointer-events-none absolute top-[106%] inset-x-0 h-full flex items-center justify-center"
              >
                <div className="w-[55%] h-[55%] flex items-center justify-center">
                  {item.svg}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
