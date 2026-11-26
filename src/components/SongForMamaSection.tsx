import { motion } from 'motion/react';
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
import { PLAYLIST_TRACKS } from '../data/tributeData';
import { gentleMusic, MusicState } from '../utils/gentleMusic';
import { FloralDivider } from './BotanicalMotifs';

type PlaylistFilter = 'all' | 'For Mama' | 'Hillsong Worship';

export function SongForMamaSection() {
  const [musicState, setMusicState] = useState<MusicState>(gentleMusic.getState());
  const [filter, setFilter] = useState<PlaylistFilter>('all');

  useEffect(() => {
    gentleMusic.mountYouTubeContainer('yt-song-for-mama-player');
    return gentleMusic.subscribe(setMusicState);
  }, []);

  const visibleTracks = PLAYLIST_TRACKS.map((track, idx) => ({ track, idx })).filter(
    ({ track }) => filter === 'all' || track.collection === filter
  );

  return (
    <section id="our-song" className="bg-[#FFFDF9] pt-12 pb-4 sm:pt-16 sm:pb-8">
      <div className="mx-auto max-w-5xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl border border-[#E6D4C3] bg-gradient-to-br from-[#FDF6F0] via-[#FFFDF9] to-[#FBEAE8]/65 p-6 shadow-xs sm:p-9"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium tracking-[0.18em] text-[#9B743B] uppercase">
              Music & Worship Playlist
            </p>
            <h2 className="font-script mt-1 text-4xl text-[#8C4250] sm:text-5xl [text-wrap:balance]">
              A Song for Mama & Hillsong Worship
            </h2>
            <FloralDivider />
          </div>

          <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left column: Active YouTube Player + Transport Controls */}
            <div className="space-y-5 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#D8B884] bg-[#332022] shadow-sm">
                <div className="relative aspect-video w-full">
                  <div
                    id="yt-song-for-mama-player"
                    className="h-full w-full"
                    aria-label="In-app music video player for Boyz II Men and Hillsong Worship"
                  />
                  {musicState.youtubeError && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FDF6F0] p-6 text-center">
                      <Music className="h-7 w-7 text-[#8C4250]" aria-hidden="true" />
                      <p className="mt-2 text-sm font-medium text-[#332022]">
                        Unable to reach YouTube right now
                      </p>
                      <p className="mt-1 text-xs text-[#654A4E]">
                        Please check your internet connection or click Next to try another track.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Now Playing Info + Controls */}
              <div className="rounded-2xl border border-[#EBDAD4] bg-[#FFFDF9] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-4 border-b border-[#F2E4DC] pb-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#9B743B]">
                      {musicState.currentTrack.collection} · Track 0{musicState.currentIndex + 1} /
                      0{PLAYLIST_TRACKS.length}
                    </p>
                    <h3 className="mt-0.5 truncate text-lg font-semibold text-[#332022]">
                      {musicState.currentTrack.title}
                    </h3>
                    <p className="text-sm text-[#654A4E]">{musicState.currentTrack.artist}</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <button
                    type="button"
                    onClick={() => gentleMusic.previous()}
                    aria-label="Previous song"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[#E6D4C3] bg-[#FDF6F0] px-3.5 py-2 text-xs font-medium text-[#332022] transition-colors hover:bg-[#FBEAE8] whitespace-nowrap shrink-0 sm:text-sm"
                  >
                    <SkipBack className="h-4 w-4" aria-hidden="true" />
                    <span>Previous</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => gentleMusic.play()}
                    aria-pressed={musicState.isPlaying}
                    className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                      musicState.isPlaying
                        ? 'bg-[#8C4250] text-[#FFFDF9]'
                        : 'bg-[#FBEAE8] text-[#8C4250] hover:bg-[#F3D3D0]'
                    }`}
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>Play</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => gentleMusic.pause()}
                    aria-pressed={!musicState.isPlaying}
                    className={`inline-flex min-h-11 items-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                      !musicState.isPlaying
                        ? 'border-[#8C4250]/40 bg-[#FDF6F0] text-[#654A4E]'
                        : 'border-[#E6D4C3] bg-[#FFFDF9] text-[#332022] hover:bg-[#FDF6F0]'
                    }`}
                  >
                    <Pause className="h-4 w-4" aria-hidden="true" />
                    <span>Pause</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => gentleMusic.next()}
                    aria-label="Next song"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[#E6D4C3] bg-[#FDF6F0] px-3.5 py-2 text-xs font-medium text-[#332022] transition-colors hover:bg-[#FBEAE8] whitespace-nowrap shrink-0 sm:text-sm"
                  >
                    <span>Next</span>
                    <SkipForward className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => gentleMusic.toggleMute()}
                    aria-pressed={musicState.isMuted}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-[#E6D4C3] bg-[#FFFDF9] px-3.5 py-2 text-xs font-medium text-[#332022] transition-colors hover:bg-[#FDF6F0] whitespace-nowrap shrink-0 sm:text-sm"
                  >
                    {musicState.isMuted ? (
                      <VolumeX className="h-4 w-4 text-[#8C4250]" aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-4 w-4 text-[#B68D4C]" aria-hidden="true" />
                    )}
                    <span>{musicState.isMuted ? 'Unmute' : 'Mute'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right column: Selectable Boyz II Men & Hillsong Worship Playlist */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-[#EBDAD4] bg-[#FFFDF9] p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F2E4DC] pb-3">
                  <h3 className="text-base font-semibold text-[#8C4250]">Playlist</h3>

                  <div className="flex items-center gap-1 rounded-xl bg-[#FDF6F0] p-1">
                    <button
                      type="button"
                      onClick={() => setFilter('all')}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        filter === 'all'
                          ? 'bg-[#8C4250] text-[#FFFDF9]'
                          : 'text-[#654A4E] hover:text-[#332022]'
                      }`}
                    >
                      All ({PLAYLIST_TRACKS.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setFilter('For Mama')}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        filter === 'For Mama'
                          ? 'bg-[#8C4250] text-[#FFFDF9]'
                          : 'text-[#654A4E] hover:text-[#332022]'
                      }`}
                    >
                      For Mama
                    </button>
                    <button
                      type="button"
                      onClick={() => setFilter('Hillsong Worship')}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap ${
                        filter === 'Hillsong Worship'
                          ? 'bg-[#8C4250] text-[#FFFDF9]'
                          : 'text-[#654A4E] hover:text-[#332022]'
                      }`}
                    >
                      Hillsong Worship
                    </button>
                  </div>
                </div>

                <ul className="mt-3 divide-y divide-[#F2E4DC]">
                  {visibleTracks.map(({ track, idx }) => {
                    const isCurrent = idx === musicState.currentIndex;

                    return (
                      <li key={track.id}>
                        <button
                          type="button"
                          onClick={() => gentleMusic.selectTrack(idx, true)}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3 text-left transition-colors ${
                            isCurrent
                              ? 'bg-[#FBEAE8]/85 text-[#8C4250]'
                              : 'hover:bg-[#FDF6F0] text-[#332022]'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="w-6 text-xs font-semibold text-[#9B743B] tabular-nums shrink-0">
                              0{idx + 1}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-semibold">{track.title}</p>
                              <p className="truncate text-xs text-[#654A4E]">
                                {track.artist} · {track.collection}
                              </p>
                            </div>
                          </div>

                          <span className="text-xs font-medium text-[#8C4250] whitespace-nowrap shrink-0">
                            {isCurrent && musicState.isPlaying
                              ? 'Playing'
                              : isCurrent
                              ? 'Selected'
                              : 'Play'}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
