import {
  Mic,
  ShieldCheck,
  Radar,
  Bot,
  ScanFace,
  MessageSquare,
  Table2,
  Compass,
  PenTool,
  Cpu,
} from 'lucide-react';
import { MARQUEE_SKILLS } from '../data/portfolioData';
import CapabilityCard from './instruments/CapabilityCard';

const ICON_MAP = {
  mic: Mic,
  shield: ShieldCheck,
  radar: Radar,
  bot: Bot,
  scan: ScanFace,
  message: MessageSquare,
  table: Table2,
  compass: Compass,
  pen: PenTool,
  cpu: Cpu,
};

const CAPABILITY_CARDS = [
  { label: 'CONVERSATIONAL AI', title: 'VOICE BRAIN', accent: '#FF4D8D', image: '/cards/voice-brain.webp' },
  { label: 'ETL & PIPELINES', title: 'DATA ENGINE', accent: '#2EC5FF', image: '/cards/data-engine.webp' },
  { label: 'OFFENSIVE RECON', title: 'NET RECON', accent: '#FF9A1F', image: '/cards/net-recon.webp' },
  { label: 'AUTONOMOUS SYSTEMS', title: 'AGENT OS', accent: '#9B6BFF', image: '/cards/agent-os.webp' },
  { label: 'COMPUTER VISION', title: 'GESTURE OS', accent: '#2FE6A8', image: '/cards/gesture-os.webp' },
  { label: 'NLP SECURITY', title: 'PHISHING DETECTOR', accent: '#FF9A1F', image: '/cards/phishing-detector.webp' },
  { label: 'WHATSAPP AGENT', title: 'MUNSHI JI', accent: '#FF4D8D', image: '/cards/munshi-ji.webp' },
];

export default function MarqueeStrip() {
  const repeatedSkills = [...MARQUEE_SKILLS, ...MARQUEE_SKILLS];
  const repeatedCards = [...CAPABILITY_CARDS, ...CAPABILITY_CARDS];

  return (
    <div className="w-full bg-[#09090D] py-8 space-y-10 overflow-hidden">
      {/* Row 1: Skills ticker */}
      <div className="flex w-max animate-marquee-slow items-center gap-14 px-6">
        {repeatedSkills.map((skill, idx) => {
          const Icon = ICON_MAP[skill.icon] || Cpu;

          if (skill.layout === 'below') {
            return (
              <div
                key={`${skill.id}-${idx}`}
                className="shrink-0 flex flex-col items-center text-center gap-1.5 text-white/85 hover:text-white transition-colors"
              >
                <Icon size={32} strokeWidth={1.6} />
                <p className="font-mono text-[11px] tracking-[0.22em] uppercase">
                  {skill.name}
                </p>
              </div>
            );
          }

          if (skill.layout === 'stacked') {
            return (
              <div
                key={`${skill.id}-${idx}`}
                className="shrink-0 flex items-center gap-3 text-white/85 hover:text-white transition-colors"
              >
                <Icon size={34} strokeWidth={1.5} />
                <div className="leading-none">
                  <p className="font-tall text-2xl tracking-wider uppercase">{skill.name}</p>
                  <p className="font-editorial italic text-sm text-[#A1A1AA]">{skill.sub}</p>
                </div>
              </div>
            );
          }

          return (
            <div
              key={`${skill.id}-${idx}`}
              className="shrink-0 flex items-center gap-3 text-white/90 hover:text-white transition-colors"
            >
              <Icon size={28} strokeWidth={1.8} />
              <p className="font-tall text-3xl tracking-wide uppercase leading-none">
                {skill.name}
              </p>
            </div>
          );
        })}
      </div>

      {/* Single smooth auto-moving row of WebP capability cards (tight congested spacing) */}
      <div className="flex w-max animate-marquee-reverse items-stretch gap-2 px-2">
        {repeatedCards.map((card, idx) => (
          <CapabilityCard key={`card-${card.title}-${idx}`} {...card} />
        ))}
      </div>
    </div>
  );
}
