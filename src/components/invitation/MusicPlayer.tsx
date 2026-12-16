"use client";

import { useEffect, useRef, useState, useCallback, useImperativeHandle, forwardRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music, Music2 } from "lucide-react";

const MUSIC_URL = "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/RadhaNeShyam.mp3";

export interface MusicPlayerHandle {
  playMusic: () => void;
  pauseMusic: () => void;
}

interface MusicPlayerProps {
  isOpened?: boolean;
  // Shows a tappable play/pause icon instead of running silently in the background
  showToggle?: boolean;
  // Overrides the default background song
  musicUrl?: string;
}

export const MusicPlayer = forwardRef<MusicPlayerHandle, MusicPlayerProps>(
  function MusicPlayer({ isOpened = false, showToggle = false, musicUrl = MUSIC_URL }: MusicPlayerProps, ref) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isManuallyPaused, setIsManuallyPaused] = useState(false);
    const [hasEverPlayed, setHasEverPlayed] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const playAttemptRef = useRef<NodeJS.Timeout | null>(null);
    const wasPlayingBeforeHide = useRef(false);
    const isPlayingRef = useRef(false);

    useEffect(() => {
      isPlayingRef.current = isPlaying;
      if (isPlaying) setHasEverPlayed(true);
    }, [isPlaying]);

    const playMusic = useCallback(() => {
      if (!audioRef.current) {
        const audio = new Audio(musicUrl);
        audio.loop = true;
        audio.preload = "auto";
        audio.volume = 0.55;
        audioRef.current = audio;
      }
      const audio = audioRef.current;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsManuallyPaused(false);
        })
        .catch((err) => {
          console.warn("[MusicPlayer] Play failed:", err);
        });
    }, []);

    const pauseMusic = useCallback(() => {
      const audio = audioRef.current;
      if (!audio) return;
      audio.pause();
      setIsPlaying(false);
      setIsManuallyPaused(true);
    }, []);

    useImperativeHandle(ref, () => ({
      playMusic,
      pauseMusic,
    }));

    useEffect(() => {
      const handleVisibilityChange = () => {
        const audio = audioRef.current;
        if (!audio) return;

        if (document.visibilityState === "hidden") {
          wasPlayingBeforeHide.current = isPlayingRef.current;
          if (isPlayingRef.current) {
            audio.pause();
            setIsPlaying(false);
          }
        } else if (document.visibilityState === "visible") {
          if (wasPlayingBeforeHide.current && !isManuallyPaused) {
            audio
              .play()
              .then(() => setIsPlaying(true))
              .catch((e) => console.error("Resume failed:", e));
          }
        }
      };

      document.addEventListener("visibilitychange", handleVisibilityChange);
      return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
    }, [isManuallyPaused]);

    useEffect(() => {
      if (!audioRef.current) {
        const audio = new Audio(musicUrl);
        audio.loop = true;
        audio.preload = "auto";
        audio.volume = 0.55;
        audioRef.current = audio;
      }

      const audio = audioRef.current;

      const handleInteraction = () => {
        if (!audio || isPlaying || isManuallyPaused) return;

        audio
          .play()
          .then(() => {
            setIsPlaying(true);
            cleanup();
          })
          .catch(() => {});
      };

      const cleanup = () => {
        window.removeEventListener("click", handleInteraction);
        window.removeEventListener("touchstart", handleInteraction);
      };

      window.addEventListener("click", handleInteraction);
      window.addEventListener("touchstart", handleInteraction);

      return () => {
        cleanup();
        if (playAttemptRef.current) clearInterval(playAttemptRef.current);
      };
    }, [isPlaying, isManuallyPaused]);

    const toggleMusic = (e: React.MouseEvent) => {
      e.stopPropagation();
      const audio = audioRef.current;
      if (!audio) return;

      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
        setIsManuallyPaused(true);
      } else {
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
            setIsManuallyPaused(false);
          })
          .catch((err) => console.error("Toggle play failed:", err));
      }
    };

    if (!showToggle) {
      // Audio plays automatically in the background; UI toggle icon is hidden as requested
      return null;
    }

    return (
      <div className="fixed bottom-5 right-5 z-30 flex flex-col items-center gap-2">
        <AnimatePresence>
          {!hasEverPlayed && (
            <motion.div
              key="music-hint"
              initial={{ opacity: 0, y: 8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-1.5 pl-3 pr-2.5 py-2 rounded-full bg-white/95 border border-[#B76E79]/30 shadow-[0_4px_16px_rgba(0,0,0,0.15)] pointer-events-none whitespace-nowrap"
            >
              <span className="text-[11px] font-semibold text-[#8E5B61] whitespace-nowrap">
                Tap for music
              </span>
              <motion.span
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
                className="text-[#B76E79] flex items-center"
              >
                <Music2 size={13} />
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          key="music-toggle"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          onClick={toggleMusic}
          title={isPlaying ? "Pause music" : "Play music"}
          aria-label={isPlaying ? "Pause music" : "Play music"}
          className="w-10 h-10 shrink-0 rounded-full bg-black/45 backdrop-blur-md flex items-center justify-center border border-white/40 text-white shadow-[0_4px_16px_rgba(0,0,0,0.35)] hover:bg-black/60 active:scale-90 transition-all"
        >
          {isPlaying ? <Music2 size={18} /> : <Music size={18} />}
        </motion.button>
      </div>
    );
  }
);
