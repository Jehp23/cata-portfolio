"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useAmbientAudio } from "@/hooks/useAmbientAudio";

type AmbientAudioContextType = ReturnType<typeof useAmbientAudio>;

const AmbientAudioContext = createContext<AmbientAudioContextType | null>(null);

export function AmbientAudioProvider({ children }: { children: ReactNode }) {
  const audio = useAmbientAudio();
  return (
    <AmbientAudioContext.Provider value={audio}>
      {children}
    </AmbientAudioContext.Provider>
  );
}

export function useAmbientAudioContext() {
  const ctx = useContext(AmbientAudioContext);
  if (!ctx) {
    throw new Error(
      "useAmbientAudioContext must be used within AmbientAudioProvider"
    );
  }
  return ctx;
}
