import { useEffect } from 'react';
import { X, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-3xl bg-[#111115] border border-white/15 p-6 sm:p-9 text-[#F5F5F2] shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-5 right-5 w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#A1A1AA] hover:text-white hover:border-white/40 transition-colors"
        >
          <X size={18} />
        </button>

        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="font-mono text-xs px-3 py-1 rounded-full border border-white/20 text-white">
            {project.num} / {project.year}
          </span>
          <span className="font-mono text-xs px-3 py-1 rounded-full bg-white/10 text-[#E4E4E7]">
            {project.status}
          </span>
        </div>

        <h3
          id="modal-project-title"
          className="font-tall text-4xl sm:text-5xl tracking-wide uppercase leading-none"
        >
          {project.title}
        </h3>
        <p className="font-editorial italic text-2xl text-[#A1A1AA] mt-1">
          {project.serifSubtitle}
        </p>

        <p className="mt-5 text-[#D4D4D8] text-sm sm:text-base leading-relaxed">
          {project.summary}
        </p>

        <div className="mt-6 pt-6 border-t border-white/10">
          <h4 className="font-mono text-xs tracking-[0.2em] text-[#8E8E98] uppercase mb-3">
            Key Architecture &amp; Capabilities
          </h4>
          <ul className="space-y-2.5">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#E4E4E7]">
                <CheckCircle2 size={16} className="shrink-0 mt-0.5 text-white" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[#D4D4D8]"
              >
                {t}
              </span>
            ))}
          </div>

          <a
            href="#contact"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#09090D] font-mono text-xs font-semibold tracking-wider hover:bg-[#D4D4D8] transition-colors"
          >
            DISCUSS THIS BUILD
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
