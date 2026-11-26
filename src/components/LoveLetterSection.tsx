import { motion } from 'motion/react';
import { LOVE_LETTER_PARAGRAPHS } from '../data/tributeData';
import { FloralDivider } from './BotanicalMotifs';

export function LoveLetterSection() {
  return (
    <section id="love-letter" className="relative bg-[#FFFDF9] py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-3xl border border-[#E6D4C3] bg-[#FDF6F0]/75 px-6 py-10 shadow-sm sm:px-14 sm:py-16"
        >
          {/* Delicate corner floral flourishes */}
          <svg
            aria-hidden="true"
            viewBox="0 0 80 80"
            className="pointer-events-none absolute top-4 left-4 h-12 w-12 text-[#D8B884]/60 sm:h-16 sm:w-16"
          >
            <path
              d="M10 68 C10 34, 34 10, 68 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <circle cx="24" cy="24" r="5" fill="#F5D6D3" stroke="#B76E79" strokeWidth="0.9" />
            <path d="M18 32 C12 28, 12 22, 18 20" fill="none" stroke="#8FA68E" strokeWidth="1" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 80 80"
            className="pointer-events-none absolute right-4 bottom-4 h-12 w-12 rotate-180 text-[#D8B884]/60 sm:h-16 sm:w-16"
          >
            <path
              d="M10 68 C10 34, 34 10, 68 10"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <circle cx="24" cy="24" r="5" fill="#F5D6D3" stroke="#B76E79" strokeWidth="0.9" />
            <path d="M18 32 C12 28, 12 22, 18 20" fill="none" stroke="#8FA68E" strokeWidth="1" />
          </svg>

          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium tracking-[0.18em] text-[#9B743B] uppercase">
              From Your Six Children
            </p>
            <h2 className="font-script mt-2 text-4xl text-[#8C4250] sm:text-5xl [text-wrap:balance]">
              Our Heartfelt Love Letter
            </h2>
            <FloralDivider />
          </div>

          <div className="mx-auto mt-8 max-w-2xl space-y-6 text-base leading-[1.85] text-[#332022] sm:text-lg">
            {LOVE_LETTER_PARAGRAPHS.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(index * 0.08, 0.35),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={
                  index === 0
                    ? 'first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-script first-letter:text-5xl first-letter:leading-none first-letter:text-[#8C4250]'
                    : undefined
                }
              >
                {paragraph}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-[#E6D4C3] pt-6 text-right"
            >
              <p className="text-sm italic text-[#654A4E]">With all our love,</p>
              <p className="font-script mt-1 text-3xl text-[#8C4250] sm:text-4xl">
                Joyce, Mackenzie, Daniel, Tato, Inonge and Gracias.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
