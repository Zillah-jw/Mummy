import { motion } from 'motion/react';

/**
 * Animated blooming rose & peony emblem for the homepage opening.
 * Animates only compositor transform & opacity properties.
 */
export function BloomingRoseEmblem({ isGiftedOpened }: { isGiftedOpened?: boolean }) {
  const outerPetals = [0, 45, 90, 135, 180, 225, 270, 315];
  const innerPetals = [22.5, 82.5, 142.5, 202.5, 262.5, 322.5];

  return (
    <div className="relative mx-auto flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
      {/* Soft warm radial halo */}
      <div
        aria-hidden="true"
        className="animate-breathe absolute inset-0 rounded-full bg-radial from-[#F5D6D3]/80 via-[#FBEAE8]/45 to-transparent blur-xl"
      />

      <svg
        viewBox="0 0 140 140"
        className="relative h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="petalBlush" cx="50%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#FFF7F5" />
            <stop offset="65%" stopColor="#F5C9C6" />
            <stop offset="100%" stopColor="#D78E97" />
          </radialGradient>
          <radialGradient id="petalInner" cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#FBEAE8" />
            <stop offset="60%" stopColor="#E4A3AA" />
            <stop offset="100%" stopColor="#B76E79" />
          </radialGradient>
          <linearGradient id="goldStamen" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E7CE9F" />
            <stop offset="100%" stopColor="#B68D4C" />
          </linearGradient>
        </defs>

        {/* Subtle botanical leaves */}
        <motion.g
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: isGiftedOpened ? 1.08 : 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: '70px 70px' }}
        >
          <path
            d="M70 70 C40 50, 20 55, 16 74 C32 82, 54 80, 70 70 Z"
            fill="#8FA68E"
            opacity="0.45"
          />
          <path
            d="M70 70 C100 50, 120 55, 124 74 C108 82, 86 80, 70 70 Z"
            fill="#8FA68E"
            opacity="0.45"
          />
          <path
            d="M70 70 C54 102, 58 122, 70 126 C82 122, 86 102, 70 70 Z"
            fill="#8FA68E"
            opacity="0.38"
          />
        </motion.g>

        {/* Outer peony petals unfolding */}
        {outerPetals.map((angle, idx) => (
          <motion.path
            key={angle}
            d="M70 70 C52 44, 54 16, 70 12 C86 16, 88 44, 70 70 Z"
            fill="url(#petalBlush)"
            stroke="#DFB3B6"
            strokeWidth="0.6"
            initial={{ opacity: 0, scale: 0.45, rotate: angle - 16 }}
            animate={{
              opacity: 0.94,
              scale: isGiftedOpened ? 1.07 : 1,
              rotate: angle,
            }}
            transition={{
              duration: 1.35,
              delay: 0.08 * idx,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{ transformOrigin: '70px 70px' }}
          />
        ))}

        {/* Inner rose petals */}
        {innerPetals.map((angle, idx) => (
          <motion.path
            key={angle}
            d="M70 70 C58 50, 60 28, 70 25 C80 28, 82 50, 70 70 Z"
            fill="url(#petalInner)"
            stroke="#C9878F"
            strokeWidth="0.5"
            initial={{ opacity: 0, scale: 0.35, rotate: angle + 14 }}
            animate={{
              opacity: 0.96,
              scale: isGiftedOpened ? 1.04 : 0.96,
              rotate: angle,
            }}
            transition={{
              duration: 1.25,
              delay: 0.35 + 0.07 * idx,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{ transformOrigin: '70px 70px' }}
          />
        ))}

        {/* Golden glowing heart center */}
        <motion.path
          d="M70 79 C70 79, 57 70.5, 57 62.5 C57 58.2, 60.4 55, 64.5 55 C67.1 55, 69.2 56.4, 70 58.3 C70.8 56.4, 72.9 55, 75.5 55 C79.6 55, 83 58.2, 83 62.5 C83 70.5, 70 79, 70 79 Z"
          fill="url(#goldStamen)"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: isGiftedOpened ? 1.12 : 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: '70px 67px' }}
        />
      </svg>
    </div>
  );
}

/**
 * Small floral or heart emblem for the Six Reasons tribute cards.
 */
export function CardEmblem({ type }: { type: 'rose' | 'peony' | 'heart' }) {
  if (type === 'heart') {
    return (
      <svg viewBox="0 0 28 28" className="h-6 w-6 text-[#B76E79]" aria-hidden="true">
        <path
          d="M14 23.5 C14 23.5, 4 16.6, 4 10 C4 6.7, 6.7 4.2, 9.8 4.2 C11.8 4.2, 13.3 5.2, 14 6.7 C14.7 5.2, 16.2 4.2, 18.2 4.2 C21.3 4.2, 24 6.7, 24 10 C24 16.6, 14 23.5, 14 23.5 Z"
          fill="currentColor"
          fillOpacity="0.18"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
    );
  }

  if (type === 'rose') {
    return (
      <svg viewBox="0 0 28 28" className="h-6 w-6 text-[#9E4F5E]" aria-hidden="true">
        <g fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round">
          <path d="M14 14 C12 10, 16 8, 18 11 C20 14, 15 18, 11 16 C7 14, 8 7, 14 6 C20 5, 23 11, 20 17 C17 22, 9 22, 6 17" />
          <path d="M14 22 L14 26" stroke="#8FA68E" />
          <path d="M14 24 C11 23, 10 25, 12 26" stroke="#8FA68E" />
        </g>
      </svg>
    );
  }

  // Peony blossom
  return (
    <svg viewBox="0 0 28 28" className="h-6 w-6 text-[#B76E79]" aria-hidden="true">
      <g fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.15">
        <circle cx="14" cy="9" r="4.2" />
        <circle cx="19" cy="13" r="4.2" />
        <circle cx="17" cy="19" r="4.2" />
        <circle cx="11" cy="19" r="4.2" />
        <circle cx="9" cy="13" r="4.2" />
      </g>
      <circle cx="14" cy="14" r="2.2" fill="#C9A46C" />
    </svg>
  );
}

/**
 * Delicate hairline rose divider between editorial sections.
 */
export function FloralDivider() {
  return (
    <div className="my-4 flex items-center justify-center gap-4" aria-hidden="true">
      <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#D8B884]/70 sm:w-28" />
      <svg viewBox="0 0 36 24" className="h-5 w-8 text-[#C9A46C]">
        <path
          d="M18 19 C18 19, 12 14.5, 12 10.5 C12 8.2, 13.8 6.5, 15.8 6.5 C17 6.5, 17.7 7.2, 18 8.1 C18.3 7.2, 19 6.5, 20.2 6.5 C22.2 6.5, 24 8.2, 24 10.5 C24 14.5, 18 19, 18 19 Z"
          fill="#F5D6D3"
          stroke="currentColor"
          strokeWidth="1.1"
        />
        <path
          d="M10 12 C6 10, 3 11, 2 12 C4 13.5, 7 13.5, 10 12 Z"
          fill="#9EB39C"
          opacity="0.7"
        />
        <path
          d="M26 12 C30 10, 33 11, 34 12 C32 13.5, 29 13.5, 26 12 Z"
          fill="#9EB39C"
          opacity="0.7"
        />
      </svg>
      <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#D8B884]/70 sm:w-28" />
    </div>
  );
}
