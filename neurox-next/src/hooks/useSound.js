"use client";

import { useRef, useEffect, useCallback } from "react";

export default function useSound(src, volume = 0.5) {
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = new Audio(src);
    audio.volume = volume;
    audio.preload = "auto";
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, [src, volume]);

  const play = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.currentTime = 0;
    audio.play().catch(() => {
      /* el navegador puede bloquear el audio; se ignora */
    });
  }, []);

  return play;
}
