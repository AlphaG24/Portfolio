import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TechCatalogue from '../components/TechCatalogue';

gsap.registerPlugin(ScrollTrigger);

const BIO_WORDS =
  "I'm Raghav — someone who would rather build a clean solution from scratch than settle for a noisy workaround. I move between deep systems logic and visual polish, obsessing over clarity, speed, and craft until complex technology feels effortless to the person using it.".split(
    ' '
  );

const OBJECTS = [
  {
    src: '/objects/obj-1.png',
    alt: 'Chrome liquid splash',
    pos: '-left-6 sm:-left-4 top-6',
    size: 'w-44 h-44 xl:w-60 xl:h-60',
    fromX: -160,
    fromRot: -26,
    restRot: -12,
    glow: 'rgba(226, 232, 240, 0.35)',
    duration: 5.4,
    delay: 0,
  },
  {
    src: '/objects/obj-3.png',
    alt: 'Blue inflated cube',
    // Half-showing in top-right corner like reference image
    pos: '-right-14 xl:-right-20 top-2',
    size: 'w-48 h-48 xl:w-64 xl:h-64',
    fromX: 180,
    fromRot: 24,
    restRot: 14,
    glow: 'rgba(59, 130, 246, 0.45)',
    duration: 5.8,
    delay: 0.3,
  },
  {
    src: '/objects/obj-2.png',
    alt: 'Holographic star',
    // Below the Tech Catalogue heading and near it
    pos: 'right-6 xl:right-14 top-[420px]',
    size: 'w-40 h-40 xl:w-52 xl:h-52',
    fromX: 140,
    fromRot: -20,
    restRot: -10,
    glow: 'rgba(236, 72, 153, 0.38)',
    duration: 6.8,
    delay: 0.9,
  },
  {
    src: '/objects/obj-4.png',
    alt: 'Iridescent torus knot',
    // Moved slightly right and up at Tech Catalogue icon level
    pos: 'left-12 xl:left-24 bottom-36',
    size: 'w-44 h-44 xl:w-56 xl:h-56',
    fromX: -140,
    fromRot: 20,
    restRot: 12,
    glow: 'rgba(168, 85, 247, 0.4)',
    duration: 6.3,
    delay: 0.6,
  },
];

export default function AboutSection() {
  const sectionRef = useRef(null);
  const titleFillRef = useRef(null);
  const wordRefs = useRef([]);
  const objWrapRefs = useRef([]);
  const objFloatRefs = useRef([]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const section = sectionRef.current;
    if (!section) return;

    if (reduced) {
      if (titleFillRef.current) titleFillRef.current.style.clipPath = 'inset(0% 0% 0% 0%)';
      wordRefs.current.forEach((w) => {
        if (w) w.style.opacity = '1';
      });
      return;
    }

    const ctx = gsap.context(() => {
      if (titleFillRef.current) {
        gsap.fromTo(
          titleFillRef.current,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 78%',
              end: 'top 35%',
              scrub: 0.4,
            },
          }
        );
      }

      const words = wordRefs.current.filter(Boolean);
      if (words.length) {
        gsap.fromTo(
          words,
          { opacity: 0.15 },
          {
            opacity: 1,
            stagger: 0.05,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 70%',
              end: 'top 25%',
              scrub: 0.5,
            },
          }
        );
      }

      OBJECTS.forEach((obj, idx) => {
        const wrap = objWrapRefs.current[idx];
        const floater = objFloatRefs.current[idx];
        if (wrap) {
          gsap.fromTo(
            wrap,
            { x: obj.fromX, opacity: 0, rotation: obj.fromRot, scale: 0.9 },
            {
              x: 0,
              opacity: 1,
              rotation: obj.restRot,
              scale: 1,
              duration: 1.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 78%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
        if (floater) {
          gsap.to(floater, {
            y: -10,
            duration: obj.duration,
            delay: obj.delay,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    objWrapRefs.current.forEach((wrap, idx) => {
      if (!wrap) return;
      const factor = idx % 2 === 0 ? 14 : -14;
      gsap.to(wrap, {
        x: nx * factor,
        y: ny * factor,
        duration: 0.7,
        ease: 'power2.out',
        overwrite: 'auto',
      });
    });
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      onMouseMove={handleMouseMove}
      className="relative pt-20 pb-0 bg-[#07070A] overflow-x-clip"
    >
      {/* 4 Big, Bold 3D Objects spanning About + Tech Catalogue */}
      {OBJECTS.map((obj, idx) => (
        <div
          key={obj.src}
          ref={(el) => {
            objWrapRefs.current[idx] = el;
          }}
          className={`hidden xl:block pointer-events-none absolute ${obj.pos} z-20`}
        >
          <div
            ref={(el) => {
              objFloatRefs.current[idx] = el;
            }}
          >
            <img
              src={obj.src}
              alt={obj.alt}
              loading="lazy"
              style={{
                filter: `drop-shadow(0 24px 36px ${obj.glow})`,
              }}
              className={`${obj.size} object-contain`}
            />
          </div>
        </div>
      ))}

      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center">
        {/* Larger ABOUT ME Heading */}
        <div className="relative inline-block select-none">
          <h2 className="font-tall text-[clamp(4rem,11vw,8rem)] leading-[0.88] uppercase tracking-tight text-outline-light">
            ABOUT ME
          </h2>
          <h2
            ref={titleFillRef}
            aria-hidden="true"
            style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
            className="absolute inset-0 font-tall text-[clamp(4rem,11vw,8rem)] leading-[0.88] uppercase tracking-tight text-white"
          >
            ABOUT ME
          </h2>
        </div>

        <p className="mt-6 text-lg sm:text-xl text-[#D4D4D8] leading-relaxed">
          {BIO_WORDS.map((word, idx) => (
            <span
              key={idx}
              ref={(el) => {
                wordRefs.current[idx] = el;
              }}
              style={{ opacity: 0.15 }}
              className={word === 'Raghav' ? 'text-white font-semibold' : ''}
            >
              {word}
              {idx < BIO_WORDS.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
      </div>

      <div className="mt-16 sm:mt-24">
        <TechCatalogue />
      </div>
    </section>
  );
}
