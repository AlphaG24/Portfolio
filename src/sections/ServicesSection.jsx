import { motion } from 'framer-motion';
import { CAPABILITIES } from '../data/portfolioData';

const NUMBER_COLORS = [
  'group-hover:text-[#FF4D8D]',
  'group-hover:text-[#2EC5FF]',
  'group-hover:text-[#FF9A1F]',
  'group-hover:text-[#9B6BFF]',
  'group-hover:text-[#2FE6A8]',
  'group-hover:text-[#FF4D8D]',
];

export default function ServicesSection() {
  return (
    <section id="services" className="bg-[#09090D] px-2 sm:px-3 py-3">
      <div className="rounded-[2rem] sm:rounded-[2.75rem] bg-[#F3F2EE] text-[#0A0A0C] py-20 sm:py-28 px-4 sm:px-8 shadow-2xl">
        <div className="max-w-[1400px] mx-auto">
          <div className="pb-12 border-b border-black/15">
            <p className="font-editorial italic text-2xl sm:text-3xl text-[#FF4D6D]">
              How We Can Work Together
            </p>
            <h2 className="font-tall text-[clamp(4rem,11vw,8.5rem)] leading-[0.88] uppercase tracking-tight mt-1">
              SERVICES
            </h2>
          </div>

          <div className="divide-y divide-black/15">
            {CAPABILITIES.map((item, idx) => (
              <motion.div
                key={item.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start hover:bg-black/[0.03] px-2 sm:px-4 rounded-2xl transition-colors"
              >
                <div className="md:col-span-2 flex items-center gap-3">
                  <span
                    className={`font-tall text-4xl sm:text-5xl text-[#0A0A0C] transition-colors ${
                      NUMBER_COLORS[idx % NUMBER_COLORS.length]
                    }`}
                  >
                    {item.num}
                  </span>
                </div>

                <div className="md:col-span-4">
                  <h3 className="font-tall text-3xl sm:text-4xl tracking-wide uppercase leading-none">
                    {item.title}
                  </h3>
                  <p className="font-editorial italic text-xl text-[#52525B] mt-1">
                    {item.serifTag}
                  </p>
                </div>

                <div className="md:col-span-6">
                  <p className="text-base sm:text-lg text-[#27272A] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
