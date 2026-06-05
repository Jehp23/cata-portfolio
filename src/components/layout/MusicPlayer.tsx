"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Music, Volume2, VolumeX } from "lucide-react";
import { useAmbientAudioContext } from "@/contexts/AmbientAudioContext";
import { useLocale } from "@/contexts/LocaleContext";

export function MusicPlayer() {
  const { isPlaying, volume, toggle, setVolume } = useAmbientAudioContext();
  const { t } = useLocale();

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2, duration: 0.8 }}
    >
      <AnimatePresence>
        {isPlaying && (
          <motion.div
            className="glass flex items-center gap-3 rounded-full px-4 py-2"
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            exit={{ opacity: 0, width: 0 }}
          >
            <Volume2 className="h-3.5 w-3.5 text-fern" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="h-1 w-20 cursor-pointer appearance-none rounded-full bg-white/10 accent-lapacho [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-lapacho"
              aria-label={t.music.volume}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={toggle}
        className="glass-moss flex h-12 w-12 items-center justify-center rounded-full transition-colors hover:bg-fern/10"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label={isPlaying ? t.music.mute : t.music.unmute}
      >
        {isPlaying ? (
          <motion.div className="flex items-end gap-[3px]" initial={false}>
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="w-[3px] rounded-full bg-fern"
                animate={{ height: [8, 16, 8] }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.15,
                  repeat: Infinity,
                }}
              />
            ))}
          </motion.div>
        ) : (
          <VolumeX className="h-5 w-5 text-muted" />
        )}
      </motion.button>

      {!isPlaying && (
        <motion.span
          className="glass hidden rounded-full px-3 py-1.5 text-xs text-muted md:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Music className="mr-1 inline h-3 w-3" />
          {t.music.label}
        </motion.span>
      )}
    </motion.div>
  );
}
