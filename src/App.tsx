import { MotionConfig } from 'motion/react';
import { useCallback, useState } from 'react';
import {
  AmbientPetals,
  HugHeartParticle,
  HugHeartsOverlay,
} from './components/AmbientPetals';
import { DeserveTheWorldSection } from './components/DeserveTheWorldSection';
import { FamilyGallerySection } from './components/FamilyGallerySection';
import { FinalMessageSection } from './components/FinalMessageSection';
import { HeaderNav } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { MamaGamesSection } from './components/MamaGamesSection';
import { MusicPlayerBar } from './components/MusicPlayerBar';
import { SixReasonsSection } from './components/SixReasonsSection';
import { SongForMamaSection } from './components/SongForMamaSection';

const HEART_COLORS = ['#B76E79', '#8C4250', '#E09FA6', '#C9A46C', '#D8828F'];

export default function App() {
  const [isGiftOpened, setIsGiftOpened] = useState(false);
  const [hugCount, setHugCount] = useState(0);
  const [showHugMessage, setShowHugMessage] = useState(false);
  const [hugParticles, setHugParticles] = useState<HugHeartParticle[]>([]);

  const handleOpenGift = useCallback(() => {
    setIsGiftOpened(true);
  }, []);

  const handleOpenGiftAndScroll = useCallback(() => {
    setIsGiftOpened(true);
    const letterEl = document.getElementById('love-letter');
    letterEl?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleSendHug = useCallback(() => {
    setHugCount((prev) => prev + 1);
    setShowHugMessage(true);

    const now = Date.now();
    const burst: HugHeartParticle[] = Array.from({ length: 22 }, (_, i) => ({
      id: now + i,
      left: 8 + Math.random() * 84,
      driftX: (Math.random() - 0.5) * 90,
      size: 18 + Math.round(Math.random() * 18),
      duration: 2.8 + Math.random() * 1.4,
      delay: Math.random() * 0.65,
      color: HEART_COLORS[i % HEART_COLORS.length],
    }));

    setHugParticles(burst);
    window.setTimeout(() => {
      setHugParticles((current) => (current === burst ? [] : current));
    }, 4500);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FFFDF9] text-[#332022]">
        <AmbientPetals />
        <HugHeartsOverlay particles={hugParticles} />

        <HeaderNav onOpenGiftAndScroll={handleOpenGiftAndScroll} />

        <main>
          <HeroSection isGiftOpened={isGiftOpened} onOpenGift={handleOpenGift} />
          <SongForMamaSection />
          <LoveLetterSection />
          <SixReasonsSection />
          <DeserveTheWorldSection />
          <FamilyGallerySection />
          <MamaGamesSection />
          <FinalMessageSection
            hugCount={hugCount}
            showHugMessage={showHugMessage}
            onSendHug={handleSendHug}
          />
        </main>

        <MusicPlayerBar />
      </div>
    </MotionConfig>
  );
}
