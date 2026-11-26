import {
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { gentleMusic, MusicState } from '../utils/gentleMusic';

export function MusicPlayerBar() {
  const [musicState, setMusicState] = useState<MusicState>(gentleMusic.getState());

  useEffect(() => {
    return gentleMusic.subscribe(setMusicState);
  }, []);

  const trackLabel = `${musicState.currentTrack.title} · ${musicState.currentTrack.artist}`;

  return (
    <aside
      aria-label="Playlist music controls"
      className="fixed right-3 bottom-3 z-40 sm:right-6 sm:bottom-6"
    >
      <div className="flex items-center gap-1.5 rounded-2xl border border-[#E6D4C3] bg-[#FFFDF9]/95 px-2.5 py-2 shadow-md backdrop-blur-md sm:gap-2.5 sm:px-4 sm:py-2.5">
        <div className="hidden items-center gap-2 pr-1 text-xs text-[#654A4E] md:flex">
          <Music className="h-4 w-4 text-[#B68D4C] shrink-0" aria-hidden="true" />
          <span className="max-w-[210px] truncate whitespace-nowrap font-medium">
            {musicState.isMuted ? 'Music muted' : trackLabel}
          </span>
        </div>

        <div className="flex items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={() => gentleMusic.previous()}
            aria-label="Previous song"
            className="inline-flex min-h-10 items-center justify-center rounded-lg border border-[#E6D4C3] bg-[#FDF6F0] px-2.5 py-1.5 text-xs font-medium text-[#332022] transition-colors hover:bg-[#FBEAE8] whitespace-nowrap shrink-0"
          >
            <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only sm:ml-1">Prev</span>
          </button>

          <button
            type="button"
            onClick={() => gentleMusic.play()}
            aria-pressed={musicState.isPlaying}
            aria-label="Play current song"
            className={`inline-flex min-h-10 items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              musicState.isPlaying
                ? 'bg-[#8C4250] text-[#FFFDF9]'
                : 'bg-[#FBEAE8] text-[#332022] hover:bg-[#F3D3D0]'
            }`}
          >
            <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Play</span>
          </button>

          <button
            type="button"
            onClick={() => gentleMusic.pause()}
            aria-pressed={!musicState.isPlaying}
            aria-label="Pause current song"
            className={`inline-flex min-h-10 items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              !musicState.isPlaying
                ? 'border border-[#E6D4C3] bg-[#FDF6F0] text-[#654A4E]'
                : 'border border-[#E6D4C3] bg-[#FFFDF9] text-[#332022] hover:bg-[#FDF6F0]'
            }`}
          >
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Pause</span>
          </button>

          <button
            type="button"
            onClick={() => gentleMusic.next()}
            aria-label="Next song"
            className="inline-flex min-h-10 items-center justify-center rounded-lg border border-[#E6D4C3] bg-[#FDF6F0] px-2.5 py-1.5 text-xs font-medium text-[#332022] transition-colors hover:bg-[#FBEAE8] whitespace-nowrap shrink-0"
          >
            <span className="sr-only sm:not-sr-only sm:mr-1">Next</span>
            <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => gentleMusic.toggleMute()}
            aria-pressed={musicState.isMuted}
            aria-label={musicState.isMuted ? 'Unmute music' : 'Mute music'}
            className={`inline-flex min-h-10 items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              musicState.isMuted
                ? 'border-[#8C4250] bg-[#8C4250]/10 text-[#8C4250]'
                : 'border-[#E6D4C3] bg-[#FFFDF9] text-[#332022] hover:bg-[#FDF6F0]'
            }`}
          >
            {musicState.isMuted ? (
              <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span className="sr-only sm:not-sr-only">
              {musicState.isMuted ? 'Unmute' : 'Mute'}
            </span>
          </button>
        </div>
      </div>
    </aside>
  );
}
