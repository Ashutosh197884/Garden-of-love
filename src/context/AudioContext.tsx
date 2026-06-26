"use client";
import { createContext, useContext, useRef, ReactNode, useEffect } from 'react';

interface AudioContextType {
  playMusic: () => void;
  stopMusic: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Placeholder serene piano/ambient music for the garden
    const audio = new Audio('https://cdn.pixabay.com/download/audio/2022/01/21/audio_31743c5fb3.mp3?filename=ambient-piano-amp-strings-10711.mp3');
    audio.loop = true;
    audio.volume = 0.4;
    audioRef.current = audio;
    
    return () => {
      audio.pause();
    };
  }, []);

  const playMusic = () => {
    if (audioRef.current) {
      // Browsers require a user interaction to play audio
      audioRef.current.play().catch(e => console.warn('Audio play failed:', e));
    }
  };

  const stopMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  return (
    <AudioContext.Provider value={{ playMusic, stopMusic }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) throw new Error('useAudio must be used within an AudioProvider');
  return context;
}
