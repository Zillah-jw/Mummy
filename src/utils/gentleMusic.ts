/**
 * Playlist Controller for "A Song for Mama" (Boyz II Men) & Hillsong Worship playlist
 * powered by the official YouTube IFrame Player API.
 * Never autoplays before explicit user interaction.
 */

import { PLAYLIST_TRACKS, PlaylistTrack } from '../data/tributeData';

export interface MusicState {
  currentIndex: number;
  currentTrack: PlaylistTrack;
  isPlaying: boolean;
  isMuted: boolean;
  youtubeReady: boolean;
  youtubeError: boolean;
}

type Listener = (state: MusicState) => void;

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  loadVideoById: (videoId: string) => void;
  cueVideoById: (videoId: string) => void;
  mute: () => void;
  unMute: () => void;
  destroy: () => void;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        elementId: string,
        options: {
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (event: { target: YTPlayer }) => void;
            onStateChange?: (event: { data: number }) => void;
            onError?: () => void;
          };
        }
      ) => YTPlayer;
      PlayerState?: {
        PLAYING: number;
        PAUSED: number;
        ENDED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

class TributePlaylistController {
  private chimeCtx: AudioContext | null = null;
  private ytPlayer: YTPlayer | null = null;
  private ytContainerId: string | null = null;
  private ytScriptInjected = false;
  private pendingPlayAfterReady = false;

  private currentIndex = 0;
  private isPlaying = false;
  private isMuted = false;
  private youtubeReady = false;
  private youtubeError = false;

  private listeners = new Set<Listener>();

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getState(): MusicState {
    return {
      currentIndex: this.currentIndex,
      currentTrack: PLAYLIST_TRACKS[this.currentIndex] ?? PLAYLIST_TRACKS[0],
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
      youtubeReady: this.youtubeReady,
      youtubeError: this.youtubeError,
    };
  }

  private emit() {
    const snapshot = this.getState();
    this.listeners.forEach((fn) => fn(snapshot));
  }

  public mountYouTubeContainer(elementId: string) {
    if (typeof window === 'undefined') return;
    if (this.ytContainerId === elementId && this.ytPlayer) return;
    this.ytContainerId = elementId;

    const createPlayer = () => {
      if (!window.YT?.Player || !this.ytContainerId) return;
      if (this.ytPlayer) return;

      const initialVideoId =
        PLAYLIST_TRACKS[this.currentIndex]?.youtubeVideoId ?? PLAYLIST_TRACKS[0].youtubeVideoId;

      this.ytPlayer = new window.YT.Player(this.ytContainerId, {
        videoId: initialVideoId,
        playerVars: {
          autoplay: 0,
          controls: 1,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          enablejsapi: 1,
        },
        events: {
          onReady: (event) => {
            this.youtubeReady = true;
            this.youtubeError = false;
            if (this.isMuted) {
              event.target.mute();
            }
            if (this.pendingPlayAfterReady) {
              this.pendingPlayAfterReady = false;
              event.target.playVideo();
            }
            this.emit();
          },
          onStateChange: (event) => {
            const YTState = window.YT?.PlayerState;
            if (!YTState) return;
            if (event.data === YTState.PLAYING) {
              this.isPlaying = true;
              this.emit();
            } else if (event.data === YTState.PAUSED) {
              this.isPlaying = false;
              this.emit();
            } else if (event.data === YTState.ENDED) {
              this.next(true);
            }
          },
          onError: () => {
            this.youtubeError = true;
            this.isPlaying = false;
            this.emit();
          },
        },
      });
    };

    if (window.YT?.Player) {
      createPlayer();
      return;
    }

    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      createPlayer();
    };

    if (!this.ytScriptInjected) {
      this.ytScriptInjected = true;
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        this.youtubeError = true;
        this.emit();
      };
      document.head.appendChild(script);
    }
  }

  public play() {
    this.youtubeError = false;
    if (this.ytPlayer && this.youtubeReady) {
      if (this.isMuted) {
        this.ytPlayer.mute();
      } else {
        this.ytPlayer.unMute();
      }
      this.ytPlayer.playVideo();
      this.isPlaying = true;
      this.emit();
    } else {
      this.pendingPlayAfterReady = true;
      this.isPlaying = true;
      this.emit();
    }
  }

  public pause() {
    this.pendingPlayAfterReady = false;
    if (this.ytPlayer && this.youtubeReady) {
      this.ytPlayer.pauseVideo();
    }
    this.isPlaying = false;
    this.emit();
  }

  public selectTrack(index: number, autoPlay = true) {
    const safeIndex =
      ((index % PLAYLIST_TRACKS.length) + PLAYLIST_TRACKS.length) % PLAYLIST_TRACKS.length;
    this.currentIndex = safeIndex;
    this.youtubeError = false;
    const track = PLAYLIST_TRACKS[safeIndex];

    if (this.ytPlayer && this.youtubeReady) {
      if (autoPlay) {
        this.ytPlayer.loadVideoById(track.youtubeVideoId);
        this.isPlaying = true;
      } else {
        this.ytPlayer.cueVideoById(track.youtubeVideoId);
        this.isPlaying = false;
      }
    } else if (autoPlay) {
      this.pendingPlayAfterReady = true;
      this.isPlaying = true;
    }

    this.emit();
  }

  public next(forcePlay = true) {
    const nextIdx = (this.currentIndex + 1) % PLAYLIST_TRACKS.length;
    this.selectTrack(nextIdx, forcePlay || this.isPlaying);
  }

  public previous(forcePlay = true) {
    const prevIdx =
      (this.currentIndex - 1 + PLAYLIST_TRACKS.length) % PLAYLIST_TRACKS.length;
    this.selectTrack(prevIdx, forcePlay || this.isPlaying);
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.ytPlayer && this.youtubeReady) {
      if (muted) {
        this.ytPlayer.mute();
      } else {
        this.ytPlayer.unMute();
      }
    }
    this.emit();
  }

  public toggleMute() {
    this.setMuted(!this.isMuted);
  }

  /**
   * Subtle UI sound chime for Mama's word games (respects mute setting).
   */
  public playGameChime(kind: 'tap' | 'correct' | 'win') {
    if (this.isMuted || typeof window === 'undefined') return;

    if (!this.chimeCtx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.chimeCtx = new AudioCtx();
    }
    if (this.chimeCtx.state === 'suspended') {
      void this.chimeCtx.resume();
    }

    const playTone = (freq: number, offset: number, dur: number, vol: number) => {
      if (!this.chimeCtx) return;
      const now = this.chimeCtx.currentTime + offset;
      const osc = this.chimeCtx.createOscillator();
      const gain = this.chimeCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0005, now + dur);
      osc.connect(gain);
      gain.connect(this.chimeCtx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.03);
    };

    if (kind === 'tap') {
      playTone(523.25, 0, 0.14, 0.06);
    } else if (kind === 'correct') {
      playTone(587.33, 0, 0.25, 0.08);
      playTone(783.99, 0.08, 0.3, 0.08);
    } else {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        playTone(freq, i * 0.09, 0.55, 0.09);
      });
    }
  }
}

export const gentleMusic = new TributePlaylistController();
