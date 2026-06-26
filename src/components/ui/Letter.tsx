"use client";
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useScene } from '../../context/SceneContext';

export function Letter() {
  const { phase, setPhase } = useScene();
  const wrapRef = useRef<HTMLDivElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (phase === 'letter') {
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
        setPhase('envelope2');
      }
    });
  };

  if (phase !== 'letter' && phase !== 'envelope') return null;

  return (
    <div 
      ref={wrapRef} 
      style={{
        position: 'absolute', inset: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 25, opacity: 0, pointerEvents: phase === 'letter' ? 'all' : 'none'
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
          To My Dearest Prachi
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
          <p style={{ marginBottom: 18 }}>I wonder if you know — I mean, truly know — what it felt like before you. The world existed, days passed, things were fine. But there was a certain quiet to everything, like a garden that has all the right soil and all the right light, but nothing has chosen to grow in it yet.</p>
          <p style={{ marginBottom: 18 }}>Then you arrived. And I don't mean that in some grand, dramatic way — you didn't arrive with fanfare. You arrived the way spring does: slowly, then all at once. And suddenly everything I thought was ordinary became something I wanted to notice.</p>
          <p style={{ marginBottom: 18 }}><em style={{ color: '#8B4513', fontStyle: 'italic' }}>I love the way you think.</em> The way your mind moves between things — serious and playful and deep all at once. Talking to you never feels like filling silence. It feels like discovering that silence was just waiting for the right words.</p>
          <p style={{ marginBottom: 18 }}>I love the little things. The things you probably don't even notice about yourself. The way you laugh when something catches you off guard — it's the most honest sound in the world. The way you care, quietly and completely, about the people you love. The way you hold yourself, with that particular mix of softness and strength that I don't think you see as clearly as I do.</p>
          <p style={{ marginBottom: 18 }}>You are, genuinely, one of the most beautiful people I've ever known. Not just in the way the world sees beauty — though yes, that too — but in the way that matters more: the beauty of how you move through the world, how you make people feel, the warmth you carry without even trying.</p>
          <p style={{ marginBottom: 18 }}>I want you to know that I am grateful. For your presence. For your honesty. For the moments you've shared with me — the big ones and the small ones, the serious ones and the silly ones. Every single one has meant something.</p>
          <p style={{ marginBottom: 18 }}>I'm not perfect. I know that. I'm still figuring things out, still learning how to be the person I want to be. But of all the things I'm certain about — and there aren't that many — I am certain about this: <em style={{ color: '#8B4513', fontStyle: 'italic' }}>choosing you, every day, is one I will never regret.</em></p>
          <p style={{ marginBottom: 18 }}>This garden you just watched bloom — every flower, every butterfly, every glowing petal — that is what you have done to my world. You didn't just walk into my life. You made it bloom.</p>
          <p style={{ marginBottom: 18 }}>Thank you for being exactly who you are.</p>
          <p style={{ marginBottom: 18, fontStyle: 'italic', color: '#8B4513', textAlign: 'center', marginTop: 32 }}>
            (P.S. There is one more letter waiting for you...)
          </p>
        </div>

        <div style={{
          fontFamily: 'var(--font-handwriting)',
          fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
          color: '#6B3A1F', textAlign: 'right', marginTop: 24
        }}>
          With all my love, always ❤️
        </div>
      </div>
    </div>
  );
}
