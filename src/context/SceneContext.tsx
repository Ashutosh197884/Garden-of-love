"use client";
import { createContext, useContext, useState, ReactNode } from 'react';

export type ScenePhase = 'landing' | 'frozen' | 'blooming' | 'garden' | 'envelope' | 'letter' | 'envelope2' | 'letter2' | 'ending';

interface SceneContextType {
  phase: ScenePhase;
  setPhase: (phase: ScenePhase) => void;
}

const SceneContext = createContext<SceneContextType | undefined>(undefined);

export function SceneProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<ScenePhase>('landing');
  return (
    <SceneContext.Provider value={{ phase, setPhase }}>
      {children}
    </SceneContext.Provider>
  );
}

export function useScene() {
  const context = useContext(SceneContext);
  if (!context) throw new Error('useScene must be used within a SceneProvider');
  return context;
}
