"use client";

import { useCallback, useRef, useState } from "react";

export function useAmbientAudio() {
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<OscillatorNode[]>([]);
  const gainRef = useRef<GainNode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolumeState] = useState(0.25);

  const start = useCallback(() => {
    if (typeof window === "undefined") return;

    if (!ctxRef.current) {
      const ctx = new AudioContext();
      const masterGain = ctx.createGain();
      masterGain.gain.value = volume;
      masterGain.connect(ctx.destination);

      const frequencies = [55, 82.41, 110, 164.81];
      const types: OscillatorType[] = ["sine", "sine", "triangle", "sine"];

      frequencies.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = types[i];
        osc.frequency.value = freq;
        gain.gain.value = 0.035 / (i + 1);
        osc.connect(gain);
        gain.connect(masterGain);
        osc.start();
        nodesRef.current.push(osc);
      });

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.08;
      lfoGain.gain.value = 3;
      lfo.connect(lfoGain);
      lfoGain.connect(nodesRef.current[0].frequency);
      lfo.start();

      ctxRef.current = ctx;
      gainRef.current = masterGain;
    }

    if (ctxRef.current.state === "suspended") {
      void ctxRef.current.resume();
    }

    setIsPlaying(true);
  }, [volume]);

  const stop = useCallback(() => {
    nodesRef.current.forEach((osc) => {
      try {
        osc.stop();
      } catch {
        /* already stopped */
      }
    });
    nodesRef.current = [];
    void ctxRef.current?.close();
    ctxRef.current = null;
    gainRef.current = null;
    setIsPlaying(false);
  }, []);

  const toggle = useCallback(() => {
    if (isPlaying) {
      stop();
    } else {
      start();
    }
  }, [isPlaying, start, stop]);

  const setVolume = useCallback((v: number) => {
    setVolumeState(v);
    if (gainRef.current) {
      gainRef.current.gain.value = v;
    }
  }, []);

  return { isPlaying, volume, toggle, setVolume, start, stop };
}
