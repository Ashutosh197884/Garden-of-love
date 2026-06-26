"use client";
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useScene } from '../../context/SceneContext';

export function Envelope2() {
  const { phase, setPhase } = useScene();
  const wrapRef = useRef<HTMLDivElement>(null);
  const envRef = useRef<SVGSVGElement>(null);

  useGSAP(() => {
    if (phase === 'envelope2') {
      gsap.to(wrapRef.current, { opacity: 1, duration: 1.5, ease: 'power2.out' });
      gsap.fromTo(envRef.current, 
        { scale: 0.5, opacity: 0 }, 
        { scale: 1, opacity: 1, duration: 1.2, ease: 'back.out(1.5)' }
      );
    }
  }, [phase]);

  const handleOpen = () => {
    if (phase !== 'envelope2') return;
    
    gsap.to(envRef.current, { 
      scale: 0, opacity: 0, duration: 0.6, ease: 'power2.in', 
      onComplete: () => {
        setPhase('letter2');
      }
    });
  };

  if (phase !== 'envelope2' && phase !== 'letter') return null;

  return (
    <div 
      ref={wrapRef} 
      style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 20, opacity: 0, pointerEvents: phase === 'envelope2' ? 'all' : 'none'
      }}
    >
      <svg 
        ref={envRef}
        onClick={handleOpen}
        viewBox="0 0 320 220" 
        xmlns="http://www.w3.org/2000/svg"
        style={{
          width: 'clamp(200px, 40vw, 320px)', cursor: 'pointer',
          transformOrigin: 'center', filter: 'drop-shadow(0 8px 30px rgba(180,120,60,0.3))'
        }}
      >
        <defs>
          <linearGradient id="envGrad2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFF5E6"/>
            <stop offset="100%" stopColor="#F0DEC4"/>
          </linearGradient>
        </defs>
        <rect x="10" y="50" width="300" height="160" rx="6" fill="url(#envGrad2)" stroke="#D4A853" strokeWidth="0.8"/>
        <polygon points="10,50 160,130 310,50" fill="#F5E6CC" stroke="#D4A853" strokeWidth="0.8"/>
        <polygon points="10,50 10,210 160,130" fill="#EED8B8" stroke="#D4A853" strokeWidth="0.6"/>
        <polygon points="310,50 310,210 160,130" fill="#F0DCBE" stroke="#D4A853" strokeWidth="0.6"/>
        <circle cx="160" cy="130" r="26" fill="#C0392B"/>
        <circle cx="160" cy="130" r="22" fill="#A93226"/>
        <text x="160" y="134" textAnchor="middle" fontFamily="var(--font-handwriting)" fontSize="16" fill="#FFD700" fontWeight="bold">2</text>
      </svg>
    </div>
  );
}
