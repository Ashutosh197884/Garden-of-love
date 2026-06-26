"use client";
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useScene } from '../../context/SceneContext';

export function Letter2() {
  const { phase, setPhase } = useScene();
  const wrapRef = useRef<HTMLDivElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (phase === 'letter2') {
      gsap.to(wrapRef.current, { opacity: 1, duration: 0.5 });
      gsap.fromTo(letterRef.current,
        { scaleY: 0.1, y: 30 },
        { scaleY: 1, y: 0, duration: 0.9, ease: 'power2.out' }
      );
    }
  }, [phase]);

  const handleClose = () => {
    gsap.to(letterRef.current, { 
      scaleY: 0.05, opacity: 0, duration: 0.5, ease: 'power2.in', 
      onComplete: () => {
        setPhase('ending');
      }
    });
  };

  if (phase !== 'letter2' && phase !== 'envelope2') return null;

  return (
    <div 
      ref={wrapRef} 
      style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 25, opacity: 0, pointerEvents: phase === 'letter2' ? 'all' : 'none'
      }}
    >
      <div 
        ref={letterRef}
        style={{
          background: 'linear-gradient(160deg, #FFF9F2 0%, #FFF3E8 50%, #FFF8F2 100%)',
          borderRadius: '3px',
          padding: 'clamp(28px, 5vw, 50px) clamp(28px, 5vw, 55px)',
          width: 'clamp(300px, 85vw, 640px)',
          maxHeight: '82vh',
          overflowY: 'auto',
          boxShadow: '0 4px 6px rgba(0,0,0,0.05), 0 20px 60px rgba(180,120,60,0.15), inset 0 0 0 1px rgba(212,168,83,0.2)',
          transformOrigin: 'top center',
          position: 'relative'
        }}
      >
        <button 
          onClick={handleClose}
          style={{
            position: 'absolute', top: 14, right: 18,
            background: 'none', border: 'none',
            fontSize: '1.4rem', color: '#C09060', cursor: 'pointer',
            opacity: 0.5, lineHeight: 1
          }}
        >✕</button>

        <div style={{
          fontFamily: 'var(--font-handwriting)',
          fontSize: 'clamp(1.4rem, 3.5vw, 2rem)',
          color: '#6B3A1F', textAlign: 'center', marginBottom: 24, lineHeight: 1.3
        }}>
          My Love,
        </div>
        
        <div style={{
          width: 80, height: 1, background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
          margin: '0 auto 24px'
        }} />

        <div style={{
          fontFamily: 'var(--font-serif-main)',
          fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
          lineHeight: 1.85, color: '#4A2C12', fontWeight: 300
        }}>
          <p style={{ marginBottom: 18 }}>There are moments when I miss you so much that it almost feels impossible to put into words. It isn't just missing your voice or your smile. I miss the way you make ordinary moments feel special, the comfort of knowing you're there, and the happiness that quietly fills my heart whenever we talk.</p>
          <p style={{ marginBottom: 18 }}>Sometimes I catch myself smiling at my phone, hoping your name will appear. Sometimes I hear a song and wish you were listening to it with me. Sometimes I look at the sky and wonder if you're looking at the same one. In those little moments, the distance between us feels so much bigger than it really is.</p>
          <p style={{ marginBottom: 18 }}>If I could have one wish, it wouldn't be for anything grand. I'd simply wish to be beside you. To hold your hand without checking the time. To hear your laugh in person. To hug you for as long as my heart needs. To remind you without saying a single word that you're home to me.</p>
          <p style={{ marginBottom: 18 }}>People say missing someone is painful. They're right. But what they don't tell you is that missing someone so deeply is also proof of how much they mean to you. Every second I miss you is another reminder of how incredibly lucky I am to love someone like you.</p>
          <p style={{ marginBottom: 18 }}>So until the day I can see you again, I'll keep carrying you with me—in every thought, every prayer, every dream, and every heartbeat. No distance can change what you mean to me, and no amount of time can make me love you any less.</p>
          <p style={{ marginBottom: 18 }}>I miss you more than words can ever explain.</p>
          <p style={{ marginBottom: 18 }}>And if you ever wonder whether someone is thinking about you...</p>
          <p style={{ marginBottom: 18, fontStyle: 'italic', color: '#8B4513' }}>The answer is always me.</p>
          <p style={{ marginBottom: 6, fontStyle: 'italic', color: '#8B4513' }}>Always have been.</p>
          <p style={{ marginBottom: 18, fontStyle: 'italic', color: '#8B4513' }}>Always will be.</p>
        </div>

        <div style={{
          fontFamily: 'var(--font-handwriting)',
          fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
          color: '#6B3A1F', textAlign: 'right', marginTop: 24
        }}>
          Forever yours,<br/>❤️
        </div>
      </div>
    </div>
  );
}
