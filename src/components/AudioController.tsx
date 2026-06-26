"use client";

import React, { useEffect, useRef } from "react";

interface AudioControllerProps {
  scene: number;
}

export default function AudioController({ scene }: AudioControllerProps) {
  const musicRef = useRef<HTMLAudioElement>(null);
  
  useEffect(() => {
    // Basic audio logic based on scene
    if (musicRef.current) {
      if (scene >= 3 && musicRef.current.paused) {
        musicRef.current.volume = 0;
        musicRef.current.play().catch(e => console.warn("Autoplay blocked", e));
        
        // Fade in
        let vol = 0;
        const interval = setInterval(() => {
          vol += 0.05;
          if (vol >= 0.5) {
            clearInterval(interval);
            musicRef.current!.volume = 0.5;
          } else {
            musicRef.current!.volume = vol;
          }
        }, 200);
      }

      if (scene >= 5) {
        // Soften music for the letter
        let vol = musicRef.current.volume;
        const interval = setInterval(() => {
          vol -= 0.05;
          if (vol <= 0.2) {
            clearInterval(interval);
            musicRef.current!.volume = 0.2;
          } else {
            musicRef.current!.volume = vol;
          }
        }, 200);
      }
    }
  }, [scene]);

  return (
    <>
      <audio ref={musicRef} src="/Music.mp3" loop />
    </>
  );
}
