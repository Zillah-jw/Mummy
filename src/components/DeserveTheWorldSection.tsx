import { motion } from 'motion/react';
import { useState } from 'react';
import { ASSETS, DESERVE_THE_WORLD_WISHES } from '../data/tributeData';
import { FloralDivider } from './BotanicalMotifs';

export function DeserveTheWorldSection() {
  const [bgError, setBgError] = useState(false);

  return (
    <section
      id="deserve-the-world"
      className="relative overflow-hidden bg-[#FDF6F0] py-20 sm:py-28"
    >
      {/* Blooming rose garden background */}
      {!bgError && (
        <img
          src={ASSETS.roseGarden}
          alt="Sunlit rose and peony garden in soft golden light"
          referrerPolicy="no-referrer"
          onError={() => setBgError(true)}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
        />
      )}

      {/* Soft warm ivory-blush contrast scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFFDF9]/85 via-[#FDF6F0]/78 to-[#FBEAE8]/85"
      />

      {/* Animated swaying garden rose silhouettes at left & right edges */}
      <svg
        aria-hidden="true"
        viewBox="0 0 180 260"
        className="animate-sway pointer-events-none absolute bottom-0 left-0 hidden h-64 w-44 text-[#B76E79]/35 lg:block"
      >
        <path
          d="M40 260 C48 200, 72 150, 88 90"
          fill="none"
          stroke="#7E967C"
          strokeWidth="2.5"
        />
        <path
          d="M58 185 C30 175, 22 152, 42 145 C58 148, 64 166, 58 185 Z"
          fill="#8FA68E"
          opacity="0.6"
        />
        <path
          d="M72 145 C102 135, 112 114, 92 106 C76 112, 70 128, 72 145 Z"
          fill="#8FA68E"
          opacity="0.6"
        />
        <circle cx="92" cy="78" r="24" fill="#F5C9C6" opacity="0.7" />
        <circle cx="92" cy="78" r="14" fill="#D78E97" opacity="0.7" />
        <circle cx="92" cy="78" r="6" fill="#C9A46C" opacity="0.8" />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 180 260"
        className="animate-sway pointer-events-none absolute right-0 bottom-0 hidden h-64 w-44 -scale-x-100 text-[#B76E79]/35 lg:block"
      >
        <path
          d="M40 260 C48 200, 72 150, 88 90"
          fill="none"
          stroke="#7E967C"
          strokeWidth="2.5"
        />
        <path
          d="M58 185 C30 175, 22 152, 42 145 C58 148, 64 166, 58 185 Z"
          fill="#8FA68E"
          opacity="0.6"
        />
        <circle cx="92" cy="78" r="24" fill="#F5C9C6" opacity="0.7" />
        <circle cx="92" cy="78" r="14" fill="#D78E97" opacity="0.7" />
      </svg>

      <div className="relative z-20 mx-auto max-w-4xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-[#E6D4C3] bg-[#FFFDF9]/92 px-6 py-10 shadow-sm backdrop-blur-sm sm:px-12 sm:py-14"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium tracking-[0.18em] text-[#9B743B] uppercase">
              A Section Just For Mum
            </p>
            <h2 className="font-script mt-2 text-4xl text-[#8C4250] sm:text-5xl [text-wrap:balance]">
              Because You Deserve the World
            </h2>
            <FloralDivider />
            <p className="mt-3 text-base leading-relaxed text-[#654A4E]">
              For every tear you wiped, every prayer you whispered, and every quiet sacrifice you
              made with love — Mum, this is what we pray and wish for you every single day:
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {DESERVE_THE_WORLD_WISHES.map((wish, index) => (
              <motion.div
                key={wish}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex items-start gap-4 rounded-2xl border border-[#EBDAD4] bg-[#FDF6F0]/80 p-5"
              >
                <span className="mt-0.5 text-sm font-semibold text-[#9B743B] tabular-nums">
                  0{index + 1}.
                </span>
                <p className="text-base leading-relaxed text-[#332022]">{wish}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
