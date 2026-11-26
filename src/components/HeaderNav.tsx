import { Heart } from 'lucide-react';

interface HeaderNavProps {
  onOpenGiftAndScroll: () => void;
}

export function HeaderNav({ onOpenGiftAndScroll }: HeaderNavProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#EBDAD4]/70 bg-[#FFFDF9]/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:h-16 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-script text-2xl text-[#8C4250] transition-colors hover:text-[#6E2F3C] whitespace-nowrap shrink-0 sm:text-3xl"
        >
          Sepiso Mubita
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Tribute sections"
          className="hidden items-center gap-6 text-sm font-medium text-[#654A4E] md:flex"
        >
          <a
            href="#love-letter"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#8C4250] hover:underline hover:underline-offset-4"
          >
            Our Letter
          </a>
          <a
            href="#six-reasons"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#8C4250] hover:underline hover:underline-offset-4"
          >
            Six Reasons
          </a>
          <a
            href="#deserve-the-world"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#8C4250] hover:underline hover:underline-offset-4"
          >
            For Mum
          </a>
          <a
            href="#our-family"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#8C4250] hover:underline hover:underline-offset-4"
          >
            Our Family
          </a>
          <a
            href="#mama-games"
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#8C4250] hover:underline hover:underline-offset-4"
          >
            Games
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenGiftAndScroll}
            className="inline-flex items-center gap-2 rounded-lg bg-[#8C4250] px-4 py-2 text-xs font-medium text-[#FFFDF9] shadow-xs transition-colors hover:bg-[#753340] focus-visible:outline-2 focus-visible:outline-offset-2 whitespace-nowrap shrink-0 sm:text-sm"
          >
            <Heart className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Read Letter</span>
          </button>
        </div>
      </div>
    </header>
  );
}
