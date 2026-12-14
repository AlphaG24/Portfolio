import { motion } from 'framer-motion';
import { IMPACT_CARDS } from '../data/portfolioData';

export default function ImpactSection() {
  return (
    <section className="py-20 sm:py-28 px-3 sm:px-6 bg-[#09090D]">
      <div className="max-w-[1400px] mx-auto">
        <div className="text-center mb-14">
          <p className="font-editorial italic text-2xl sm:text-3xl text-[#A855F7]">
            Proof &amp; Milestones
          </p>
          <h2 className="font-tall text-[clamp(3.25rem,9vw,7rem)] leading-[0.9] uppercase tracking-tight text-white mt-1">
            WHAT&apos;S SHIPPED
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {IMPACT_CARDS.map((card, i) => (
            <motion.div
              key={card.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{
                backgroundColor: '#101014',
                border: '1px solid rgba(255,255,255,0.09)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15)',
              }}
              className="relative rounded-[24px] p-7 sm:p-8 flex flex-col justify-between gap-7 overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
            >
              {/* Subtle internal radial glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full blur-3xl opacity-20 group-hover:opacity-35 transition-opacity"
                style={{ backgroundColor: card.accent }}
              />

              <div className="relative z-10">
                <span
                  style={{
                    color: card.accent,
                    borderColor: `${card.accent}44`,
                    backgroundColor: `${card.accent}14`,
                  }}
                  className="inline-block font-mono text-[10px] tracking-[0.2em] px-3 py-1 rounded-full border mb-5"
                >
                  {card.tag}
                </span>
                <p className="text-base sm:text-lg text-[#E4E4E7] leading-relaxed">
                  &ldquo;{card.quote}&rdquo;
                </p>
              </div>

              <div className="relative z-10 pt-5 border-t border-white/10 flex items-end justify-between">
                <div>
                  <p className="font-tall text-2xl tracking-wider text-white">
                    {card.author}
                  </p>
                  <p className="font-editorial italic text-lg text-[#A1A1AA]">
                    {card.role}
                  </p>
                </div>
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: card.accent }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
