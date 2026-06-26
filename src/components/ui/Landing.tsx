"use client";
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useScene } from '../../context/SceneContext';
import { useAudio } from '../../context/AudioContext';

export function Landing() {
  const { phase, setPhase } = useScene();
  const { playMusic } = useAudio();
  const taglineRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (phase === 'landing') {
      gsap.to(taglineRef.current, { opacity: 1, duration: 2, delay: 2 });
    }
  }, [phase]);

  const handleClick = () => {
    if (phase !== 'landing') return;
    setPhase('frozen');
    playMusic();
    
    gsap.to(taglineRef.current, { opacity: 0, duration: 0.5 });
    
    // Heartbeat pulse effect
    gsap.to(pulseRef.current, { opacity: 1, scale: 5, duration: 1.5, ease: 'power2.out' });
    gsap.to(pulseRef.current, { opacity: 0, duration: 1.5, delay: 0.5 });
    
    setTimeout(() => {
      setPhase('blooming');
    }, 2000);
  };

  if (phase !== 'landing' && phase !== 'frozen') return null;

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 10 }}>
      <div 
        ref={pulseRef}
        style={{
          position: 'absolute', left: '50%', top: '75%', transform: 'translate(-50%, -100%)',
          width: 20, height: 20, borderRadius: '50%',
          boxShadow: '0 0 20px 10px rgba(255, 215, 0, 0.8)', opacity: 0, pointerEvents: 'none'
        }}
      />
      <div 
        onClick={handleClick}
        style={{
          position: 'absolute', left: '50%', top: '75%', transform: 'translate(-50%, -100%)',
          width: 80, height: 120, cursor: 'pointer', borderRadius: '50%', zIndex: 11,
          pointerEvents: 'auto'
        }}
      />
      <div 
        ref={taglineRef}
        style={{
          position: 'absolute', bottom: '15%', width: '100%', textAlign: 'center',
          fontSize: 'clamp(1rem, 2.5vw, 1.4rem)', color: '#8B6034', fontStyle: 'italic',
          opacity: 0, letterSpacing: '0.1em', pointerEvents: 'none'
        }}
      >
        A single touch...
      </div>
    </div>
  );
}
