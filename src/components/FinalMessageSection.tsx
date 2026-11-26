import { AnimatePresence, motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { FINAL_MESSAGE_PARAGRAPHS } from '../data/tributeData';
import { FloralDivider } from './BotanicalMotifs';

interface FinalMessageSectionProps {
  hugCount: number;
  showHugMessage: boolean;
  onSendHug: () => void;
}

export function FinalMessageSection({
  hugCount,
  showHugMessage,
  onSendHug,
}: FinalMessageSectionProps) {
  return (
    <section
      id="final-message"
      className="border-t border-[#EBDAD4] bg-gradient-to-b from-[#FDF6F0] via-[#FBEAE8]/60 to-[#F5D6D3]/45 pt-16 pb-28 sm:pt-24 sm:pb-32"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-[#E6D4C3] bg-[#FFFDF9]/95 px-6 py-10 text-center shadow-sm sm:px-14 sm:py-16"
        >
          <p className="text-xs font-medium tracking-[0.18em] text-[#9B743B] uppercase">
            Forever & Always
          </p>
          <h2 className="font-script mt-2 text-4xl text-[#8C4250] sm:text-5xl">Dear Mum,</h2>
          <FloralDivider />

          <div className="mx-auto mt-8 max-w-xl space-y-5 text-base leading-[1.85] text-[#332022] sm:text-lg">
            {FINAL_MESSAGE_PARAGRAPHS.map((line, index) => (
              <p key={index}>{line}</p>
            ))}
          </div>

          <div className="mt-9 border-t border-[#F2E4DC] pt-8">
            <p className="text-base italic text-[#654A4E]">Forever your six little blessings,</p>
            <p className="font-script mt-2 text-3xl text-[#8C4250] sm:text-4xl">
              Joyce, Mackenzie, Daniel, Tato, Inonge and Gracias.
            </p>
            <p className="mt-4 text-lg font-semibold text-[#8C4250]">
              We love you, Sepiso Mubita. ❤️
            </p>
          </div>

          {/* Interactive Hug Button */}
          <div className="mt-10 flex flex-col items-center">
            <button
              type="button"
              onClick={onSendHug}
              className="inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-[#8C4250] px-8 py-3.5 text-base font-medium text-[#FFFDF9] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#753340] hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap shrink-0"
            >
              <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Send Mum a Hug ❤️</span>
            </button>

            <AnimatePresence mode="wait">
              {showHugMessage && (
                <motion.div
                  key={hugCount}
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-5 rounded-2xl border border-[#F3D3D0] bg-[#FBEAE8] px-6 py-4 text-center"
                >
                  <p className="font-script text-3xl text-[#8C4250] sm:text-4xl">
                    We love you, Mum!
                  </p>
                  <p className="mt-1 text-xs font-medium text-[#654A4E] tabular-nums">
                    {hugCount === 1
                      ? '1 warm hug wrapped around you'
                      : `${hugCount} warm hugs wrapped around you`}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Closing surprise note at the end */}
          <div className="mt-10 border-t border-[#F2E4DC] pt-7">
            <p className="font-script text-3xl text-[#8C4250] sm:text-4xl">
              I hope you like the surprise, Mama! ❤️
            </p>
          </div>
        </motion.div>

        <footer className="mt-12 text-center text-xs text-[#654A4E]">
          <p>
            Dedicated with endless love to Sepiso Mubita · Joyce · Mackenzie · Daniel · Tato ·
            Inonge · Gracias
          </p>
        </footer>
      </div>
    </section>
  );
}
