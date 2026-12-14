import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import CharacterCanvas from '../components/CharacterCanvas';
import { PROFILE } from '../data/portfolioData';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 pb-8 px-4 sm:px-6 flex flex-col justify-center bg-[#09090D] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto w-full relative flex flex-col items-center">
        {/* Designer Editorial Serif Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-20 font-editorial italic font-semibold text-xl sm:text-2xl text-[#E4E4E7] text-center mb-5 sm:mb-7"
        >
          {PROFILE.roleSerif}
        </motion.p>

        {/* Stage with Massive Tall Headline + Upward Shadow Gradient BEHIND Character */}
        <div className="relative w-full flex flex-col items-center">
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08 }}
            className="relative z-0 font-tall text-[clamp(5rem,18vw,15rem)] leading-[0.82] tracking-tight text-center uppercase select-none whitespace-nowrap bg-gradient-to-b from-white via-[#E4E4E7] to-[#6B6B76] bg-clip-text text-transparent drop-shadow-[0_-14px_32px_rgba(255,255,255,0.16)]"
          >
            HI, I&apos;M {PROFILE.firstName}
          </motion.h1>

          {/* 3-Column Foreground: Compact Side Margins | Large Stylized 3D Head | Chroma Pill CTA */}
          <div className="relative z-10 w-full -mt-14 sm:-mt-22 md:-mt-28 grid grid-cols-1 lg:grid-cols-12 items-center gap-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-3 order-2 lg:order-1 text-center lg:text-left lg:pb-10"
            >
              <p className="font-sans text-xs font-extrabold tracking-[0.22em] text-[#F59E0B] uppercase mb-2">
                AI ENGINEER · BUILDER
              </p>
              <p className="text-sm font-medium text-[#D4D4D8] leading-relaxed max-w-[270px] mx-auto lg:mx-0">
                {PROFILE.heroBlurb}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.12 }}
              className="lg:col-span-6 order-1 lg:order-2"
            >
              <CharacterCanvas />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="lg:col-span-3 order-3 flex flex-col items-center lg:items-end gap-4 lg:pb-10"
            >
              <a
                href="#contact"
                className="btn-chroma group inline-flex items-center text-white font-mono text-xs font-bold tracking-widest uppercase"
              >
                <span className="inline-flex items-center gap-2.5">
                  CONTACT ME
                  <ArrowDownRight
                    size={16}
                    className="group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform"
                  />
                </span>
              </a>
              <a
                href="#projects"
                className="font-mono text-xs font-bold tracking-[0.2em] text-[#D4D4D8] hover:text-white transition-colors uppercase"
              >
                EXPLORE BUILDS ↓
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
