import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import ProjectModal from '../components/ProjectModal';

gsap.registerPlugin(ScrollTrigger);

const PROJECT_VISUALS = {
  vaakriti: '/cards/voice-brain.webp',
  'aura-os': '/cards/agent-os.webp',
  'trinetra-structurer': '/cards/data-engine.webp',
  nrvs: '/cards/net-recon.webp',
  'ai-phishing': '/cards/phishing-detector.webp',
  'gesture-voice': '/cards/gesture-os.webp',
  'munshi-ji': '/cards/munshi-ji.webp',
  'msme-navigator': '/cards/agent-os.webp',
};

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);
  const sectionRef = useRef(null);
  const titleFillRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      if (titleFillRef.current) titleFillRef.current.style.clipPath = 'inset(0% 0% 0% 0%)';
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
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'top 40%',
              scrub: 0.4,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative -mt-6 rounded-t-[2.5rem] sm:rounded-t-[3.5rem] bg-[#09090D] text-[#F5F5F2] py-20 sm:py-28 px-3 sm:px-6"
    >
      <div className="max-w-[1160px] mx-auto">
        <div className="text-center mb-14 sm:mb-20">
          <div className="relative inline-block select-none">
            <h2 className="font-tall text-[clamp(4rem,12vw,9rem)] leading-[0.88] uppercase tracking-tight text-outline-light">
              PROJECTS
            </h2>
            <h2
              ref={titleFillRef}
              aria-hidden="true"
              style={{ clipPath: 'inset(100% 0% 0% 0%)' }}
              className="absolute inset-0 font-tall text-[clamp(4rem,12vw,9rem)] leading-[0.88] uppercase tracking-tight text-white"
            >
              PROJECTS
            </h2>
          </div>
        </div>

        {/* Lightweight Sticky Stacking Cards (capped offsets, no heavy shadows or ScrollTrigger per-card repaints) */}
        <div className="space-y-10 pb-12">
          {PROJECTS.map((project, idx) => {
            const fallbackVisual = PROJECT_VISUALS[project.id] || '/cards/agent-os.webp';
            return (
              <article
                key={project.id}
                onClick={() => setSelectedProject(project)}
                style={{
                  top: `${84 + (idx % 3) * 14}px`,
                  backgroundColor: '#101014',
                  border: '1px solid rgba(255,255,255,0.1)',
                  contain: 'layout paint',
                }}
                className="relative sticky cursor-pointer group rounded-[24px] p-5 sm:p-8 flex flex-col justify-between gap-5 min-h-[380px] sm:h-[min(76vh,600px)]"
              >
                {/* Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-baseline gap-3 sm:gap-4">
                    <span
                      className="font-tall text-3xl sm:text-5xl leading-none"
                      style={{ color: project.accent }}
                    >
                      {project.num}
                    </span>
                    <div>
                      <h3 className="font-tall text-2xl sm:text-4xl tracking-wide uppercase text-white leading-none">
                        {project.title}
                      </h3>
                      <p className="font-editorial italic font-semibold text-base sm:text-xl text-[#CBD5E1] mt-0.5">
                        {project.serifSubtitle}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedProject(project);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/25 bg-white/5 font-mono text-[11px] font-semibold tracking-widest uppercase text-white group-hover:bg-white group-hover:text-[#09090D] transition-all"
                  >
                    View project
                    <ArrowUpRight size={14} />
                  </button>
                </div>

                {/* Body Visual Collage: 62% Large Panel + 2 Filled Stacked Panels */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 flex-1 min-h-0">
                  <div className="sm:col-span-7 relative rounded-2xl overflow-hidden border border-white/10 bg-black/50 min-h-[160px]">
                    <img
                      src={`/projects/${project.id}.png`}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = fallbackVisual;
                      }}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: `radial-gradient(circle at 20% 80%, ${project.accent}33, transparent 60%)`,
                      }}
                    />
                    <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/75 border border-white/15 font-mono text-[10px] font-semibold tracking-widest uppercase text-white">
                      {project.status} · {project.year}
                    </span>
                  </div>

                  <div className="hidden sm:grid sm:col-span-5 grid-rows-2 gap-3 min-h-0">
                    <div className="rounded-2xl border border-white/10 bg-[#15151C] p-4 flex flex-col justify-center gap-1.5 overflow-hidden">
                      <h4
                        style={{ color: project.accent }}
                        className="font-tall text-lg sm:text-xl tracking-wide uppercase leading-none"
                      >
                        CORE ARCHITECTURE
                      </h4>
                      <p className="text-xs sm:text-[13px] font-medium text-[#F4F4F5] leading-snug line-clamp-3">
                        {project.summary}
                      </p>
                      <p className="font-mono text-[11px] text-[#A1A1AA] truncate">
                        • {project.highlights[0]}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-[#15151C] p-4 flex flex-col justify-center gap-1.5 overflow-hidden">
                      <h4 className="font-tall text-lg sm:text-xl tracking-wide uppercase text-white leading-none">
                        EXECUTION LAYER
                      </h4>
                      <ul className="space-y-1 text-xs sm:text-[13px] font-medium text-[#D4D4D8]">
                        {project.highlights.slice(1, 3).map((h) => (
                          <li key={h} className="leading-snug line-clamp-2">
                            • {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/10">
                  <p className="text-xs sm:text-sm font-medium text-[#CBD5E1] line-clamp-1 sm:max-w-[60%]">
                    {project.summary}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[10px] font-semibold px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[#E4E4E7]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
