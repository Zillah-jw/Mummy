import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, Gift, Music } from 'lucide-react';
import { useState } from 'react';
import { ASSETS } from '../data/tributeData';
import { BloomingRoseEmblem } from './BotanicalMotifs';
import { gentleMusic } from '../utils/gentleMusic';

interface HeroSectionProps {
  isGiftOpened: boolean;
  onOpenGift: () => void;
}

export function HeroSection({ isGiftOpened, onOpenGift }: HeroSectionProps) {
  const [bgError, setBgError] = useState(false);
  const [portraitError, setPortraitError] = useState(false);

  const handleOpenGiftClick = () => {
    onOpenGift();
  };

  const handleStartMusicFromGift = () => {
    gentleMusic.selectTrack(0, true);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF9] via-[#FDF6F0] to-[#FBEAE8]/55 pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      {/* Soft warm radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-radial from-[#F5D6D3]/45 via-[#FDF6F0]/30 to-transparent blur-3xl"
      />

      <div className="relative z-20 mx-auto max-w-6xl px-4 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial dedication column */}
          <div className="flex flex-col justify-center text-center lg:col-span-7 lg:text-left">
            <div className="mb-5 flex justify-center lg:justify-start">
              <BloomingRoseEmblem isGiftedOpened={isGiftOpened} />
            </div>

            <p className="mb-3 text-xs font-medium tracking-[0.18em] text-[#9B743B] uppercase">
              A Personal Keepsake · From Your Six Children
            </p>

            <h1 className="font-script text-[clamp(2.65rem,5.2vw,4.35rem)] leading-[1.15] text-[#8C4250] [text-wrap:balance]">
              To Our Beautiful Mum, Sepiso Mubita
            </h1>

            <p className="mt-4 text-lg font-medium italic text-[#654A4E] sm:text-xl">
              Six hearts. One beautiful mother. A lifetime of love.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <button
                type="button"
                onClick={handleOpenGiftClick}
                className="inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-[#8C4250] px-7 py-3.5 text-base font-medium text-[#FFFDF9] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#753340] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap shrink-0"
              >
                <Gift className="h-4 w-4" aria-hidden="true" />
                <span>Open Your Little Gift, Mum ❤️</span>
              </button>
            </div>

            {/* Revealed heartfelt message when Mum clicks the gift button */}
            <AnimatePresence>
              {isGiftOpened && (
                <motion.div
                  initial={{ opacity: 0, y: 16, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-7 rounded-2xl border border-[#E6D4C3] bg-[#FFFDF9]/95 p-6 text-left shadow-sm"
                >
                  <p className="font-script text-3xl text-[#8C4250]">
                    Surprise, Beautiful Mum…
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-[#332022]">
                    Every word on this page was written with love by Joyce, Mackenzie, Daniel,
                    Tato, Inonge, and Gracias — just to remind you how deeply cherished you are.
                    Press play below to hear Boyz II Men sing “A Song for Mama” while you read,
                    browse your photos, and play your word games.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <a
                      href="#love-letter"
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#FBEAE8] px-4 py-2 text-sm font-medium text-[#8C4250] transition-colors hover:bg-[#F3D3D0] whitespace-nowrap shrink-0"
                    >
                      <span>Read Our Letter</span>
                      <ArrowDown className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleStartMusicFromGift}
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#E6D4C3] bg-[#FDF6F0] px-4 py-2 text-sm font-medium text-[#654A4E] transition-colors hover:bg-[#FBEAE8] whitespace-nowrap shrink-0"
                    >
                      <Music className="h-4 w-4 text-[#B68D4C]" aria-hidden="true" />
                      <span>Play “A Song for Mama”</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right matching-height heirloom portrait showcase with Sepiso's real photo */}
          <div className="lg:col-span-5">
            <div className="relative flex h-full min-h-[380px] flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#D8B884] bg-[#FDF6F0] p-4 shadow-sm sm:p-6">
              {/* Soft floral backdrop layer */}
              {!bgError && (
                <img
                  src={ASSETS.heroFloral}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  onError={() => setBgError(true)}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
                />
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#FFFDF9]/55 via-[#FDF6F0]/35 to-[#FBEAE8]/75"
              />

              {/* Arched champagne-gold portrait frame for Sepiso's photo */}
              <div className="relative z-10 w-full max-w-[285px]">
                <div className="rounded-t-full rounded-b-3xl border-2 border-[#C9A46C] bg-[#FFFDF9] p-2 shadow-md">
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-full rounded-b-2xl bg-[#FBEAE8]">
                    {!portraitError ? (
                      <img
                        src={ASSETS.mumPortrait}
                        alt="Sepiso Mubita smiling outdoors in the sunshine"
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitError(true)}
                        className="h-full w-full object-cover object-[50%_15%]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#FBEAE8] to-[#F3D3D0] p-6 text-center">
                        <p className="font-script text-4xl text-[#8C4250]">Sepiso Mubita</p>
                      </div>
                    )}
                    {/* Delicate warm glow edge */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-t-full rounded-b-2xl ring-1 ring-inset ring-[#FFFDF9]/60"
                    />
                  </div>
                </div>

                {/* Floral crest ribbon below portrait */}
                <div className="mt-4 rounded-2xl border border-[#E6D4C3] bg-[#FFFDF9]/92 px-4 py-3 text-center shadow-xs backdrop-blur-xs">
                  <p className="font-script text-3xl leading-none text-[#8C4250]">
                    Our Queen, Sepiso
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[#654A4E]">
                    Joyce · Mackenzie · Daniel · Tato · Inonge · Gracias
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
