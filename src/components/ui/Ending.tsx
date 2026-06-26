"use client";
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useScene } from '../../context/SceneContext';

export function Ending() {
  const { phase } = useScene();
  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);

  useGSAP(() => {
    if (phase === 'ending') {
      gsap.to(wrapRef.current, { opacity: 1, duration: 1.5, ease: 'power2.out' });
      gsap.to(btnRef.current, { opacity: 1, duration: 1, delay: 2 });
    }
  }, [phase]);

  if (phase !== 'ending' && phase !== 'letter') return null;

  return (
    <div 
      ref={wrapRef} 
      style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        zIndex: 15, opacity: 0, pointerEvents: phase === 'ending' ? 'all' : 'none'
      }}
    >
      <div style={{
        fontFamily: 'var(--font-serif-display)',
        fontSize: 'clamp(1.1rem, 3vw, 1.7rem)',
        color: 'var(--text-warm)', textAlign: 'center', maxWidth: 600, padding: '0 24px',
        lineHeight: 1.6, fontStyle: 'italic', textShadow: '0 2px 20px rgba(255,240,200,0.8)'
      }}>
        "You didn't just make this garden bloom...<br/>You made my heart bloom too."
      </div>
      <button 
        ref={btnRef}
        onClick={() => window.location.reload()}
        style={{
          marginTop: 30, background: 'none', border: '1.5px solid rgba(212,168,83,0.7)',
          borderRadius: 40, padding: '10px 32px', fontFamily: 'var(--font-serif-main)',
          fontSize: '1rem', color: 'var(--text-warm)', cursor: 'pointer', letterSpacing: '0.12em',
          opacity: 0, transition: 'background 0.3s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,220,150,0.2)'}
        onMouseLeave={(e) => e.currentTarget.style.background = 'none'}
      >
        🌸 &nbsp;Bloom Again
      </button>
    </div>
  );
}
