import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { CHILDREN_TRIBUTES } from '../data/tributeData';
import { CardEmblem, FloralDivider } from './BotanicalMotifs';

export function SixReasonsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleCard = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="six-reasons"
      className="border-y border-[#EBDAD4]/70 bg-gradient-to-b from-[#FBEAE8]/45 via-[#FDF6F0] to-[#FFFDF9] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium tracking-[0.18em] text-[#9B743B] uppercase">
            Six Voices · One Gratitude
          </p>
          <h2 className="font-script mt-2 text-4xl text-[#8C4250] sm:text-5xl [text-wrap:balance]">
            Six Reasons We Love You
          </h2>
          <FloralDivider />
          <p className="mt-2 text-sm text-[#654A4E] sm:text-base">
            Each of your six children carries a special gratitude in their heart for you. Tap any
            card to open an extra personal note.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CHILDREN_TRIBUTES.map((child, idx) => {
            const isOpen = expandedId === child.id;

            return (
              <motion.article
                key={child.id}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-2xl border border-[#E6D4C3] bg-[#FFFDF9] p-6 shadow-xs transition-shadow duration-200 hover:shadow-md sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-[#F2E4DC] pb-4">
                    <div className="flex items-center gap-2.5">
                      <CardEmblem type={child.floralMotif} />
                      <h3 className="font-script text-3xl text-[#8C4250]">{child.name}</h3>
                    </div>
                    <span className="text-xs font-medium text-[#9B743B] tabular-nums">
                      0{idx + 1} / 06
                    </span>
                  </div>

                  <blockquote className="mt-5 text-base leading-relaxed italic text-[#332022]">
                    “{child.quote}”
                  </blockquote>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => toggleCard(child.id)}
                    aria-expanded={isOpen}
                    className="inline-flex min-h-10 items-center gap-1.5 text-xs font-medium text-[#8C4250] transition-colors hover:text-[#6E2F3C] whitespace-nowrap shrink-0"
                  >
                    <span>{isOpen ? 'Close personal note' : 'Open personal note'}</span>
                    {isOpen ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 4 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-3 rounded-xl bg-[#FDF6F0] p-4 text-sm leading-relaxed text-[#654A4E]"
                      >
                        {child.keepsakeNote}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
