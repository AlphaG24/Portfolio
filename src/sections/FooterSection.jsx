import { PROFILE } from '../data/portfolioData';

const LETTER_CARDS = [
  { char: 'R', bg: '/cards/voice-brain.webp', delay: '0s' },
  { char: 'A', bg: '/cards/data-engine.webp', delay: '-2s' },
  { char: 'G', bg: '/cards/net-recon.webp', delay: '-4s' },
  { char: 'H', bg: '/cards/agent-os.webp', delay: '-6s' },
  { char: 'A', bg: '/cards/gesture-os.webp', delay: '-8s' },
  { char: 'V', bg: '/cards/phishing-detector.webp', delay: '-10s' },
];

export default function FooterSection() {
  return (
    <footer className="bg-[#09090D] text-[#F5F5F2] pt-16 pb-6 px-3 sm:px-6 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-10 pb-12 border-b border-white/10">
          <div>
            <p className="font-tall text-3xl tracking-wider">{PROFILE.fullName.toUpperCase()}</p>
            <p className="font-editorial italic text-xl text-[#A1A1AA] mt-1">
              AI Systems &amp; 3D Web Architecture
            </p>
          </div>

          <div className="flex flex-wrap gap-10 font-mono text-xs tracking-widest uppercase">
            <div className="space-y-2">
              <p className="text-[#8E8E98]">SOCIAL</p>
              <ul className="space-y-1.5">
                {PROFILE.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target={s.href.startsWith('http') ? '_blank' : undefined}
                      rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                      className="hover:text-[#F59E0B] transition-colors"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <p className="text-[#8E8E98]">CONTACT</p>
              <p>
                <a
                  href={`https://mail.google.com/mail/?view=cm&to=${PROFILE.email}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {PROFILE.email}
                </a>
              </p>
              <p>
                <a href="tel:+919452045499" className="hover:text-white transition-colors">
                  {PROFILE.phone}
                </a>
              </p>
              <p className="text-[#A1A1AA]">{PROFILE.location}</p>
            </div>
          </div>
        </div>

        {/* Full-width spaced & widened RAGHAV with live-panning 3D card wallpaper */}
        <div className="pt-8 w-full flex items-center justify-between select-none overflow-hidden px-2 sm:px-4">
          {LETTER_CARDS.map((item, idx) => (
            <span
              key={`${item.char}-${idx}`}
              style={{
                backgroundImage: `url(${item.bg})`,
                backgroundSize: '185% 185%',
                backgroundRepeat: 'no-repeat',
                animation: `footerPan 11s ease-in-out infinite alternate`,
                animationDelay: item.delay,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                color: 'transparent',
                transform: 'scaleX(1.38)',
                transformOrigin: 'center',
              }}
              className="inline-block font-tall text-[clamp(4.25rem,17vw,14rem)] leading-[0.82] uppercase"
            >
              {item.char}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
