"use client";
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export function Lily({ x, y, delay = 0, scale = 1 }: { x: number; y: number; delay?: number; scale?: number }) {
  const containerRef = useRef<SVGGElement>(null);
  const stemRef = useRef<SVGPathElement>(null);
  const leavesRef = useRef<SVGGElement>(null);
  const flowerHeadRef = useRef<SVGGElement>(null);
  const petalsBackRef = useRef<SVGGElement>(null);
  const petalsMidRef = useRef<SVGGElement>(null);
  const petalsFrontRef = useRef<SVGGElement>(null);
  const centerRef = useRef<SVGGElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ delay });

    // Stem grows
    tl.fromTo(stemRef.current, 
      { strokeDasharray: 85, strokeDashoffset: 85 },
      { strokeDashoffset: 0, duration: 1.5, ease: 'power2.out' }
    );

    // Leaves scale up
    tl.fromTo(leavesRef.current?.children || [],
      { scale: 0 },
      { scale: 1, duration: 1.2, ease: 'back.out(1.5)', transformOrigin: 'bottom center', stagger: 0.2 },
      "-=0.7"
    );

    // Back petals
    tl.fromTo(petalsBackRef.current?.children || [],
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.5, ease: 'power2.out', transformOrigin: 'bottom center', stagger: 0.1 },
      "-=0.5"
    );

    // Mid petals
    tl.fromTo(petalsMidRef.current?.children || [],
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.5, ease: 'power2.out', transformOrigin: 'bottom center', stagger: 0.1 },
      "-=1.2"
    );

    // Front petals
    tl.fromTo(petalsFrontRef.current?.children || [],
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.5, ease: 'power2.out', transformOrigin: 'bottom center', stagger: 0.1 },
      "-=1.2"
    );

    // Center pops
    tl.fromTo(centerRef.current,
      { scale: 0 },
      { scale: 1, duration: 1.0, ease: 'back.out(2)', transformOrigin: 'center center' },
      "-=1.0"
    );

    // Gentle sway after blooming
    tl.add(() => {
      gsap.to(flowerHeadRef.current, {
        rotate: 'random(-6, 6)',
        duration: 'random(3, 5)',
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        transformOrigin: 'bottom center'
      });
      gsap.to(leavesRef.current, {
        rotate: 'random(-4, 4)',
        duration: 'random(3, 5)',
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        transformOrigin: 'bottom center'
      });
    });

  }, { scope: containerRef });

  return (
    <g ref={containerRef} transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        {/* Flower Gradients */}
        <linearGradient id={`petalBack-${x}-${y}`} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#ffb3c6" />
          <stop offset="100%" stopColor="#ff8fab" />
        </linearGradient>
        <linearGradient id={`petalMid-${x}-${y}`} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#ffc2d1" />
          <stop offset="100%" stopColor="#fb6f92" />
        </linearGradient>
        <linearGradient id={`petalFront-${x}-${y}`} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#ffe5ec" />
          <stop offset="100%" stopColor="#ff4d6d" />
        </linearGradient>
        
        {/* Leaf Gradients */}
        <linearGradient id={`leafGrad-${x}-${y}`} x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#2d6a4f" />
          <stop offset="100%" stopColor="#52b788" />
        </linearGradient>

        {/* Center Gradient */}
        <radialGradient id={`centerGrad-${x}-${y}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd166" />
          <stop offset="70%" stopColor="#ff9f1c" />
          <stop offset="100%" stopColor="#e36414" />
        </radialGradient>
      </defs>

      {/* Stem */}
      <path ref={stemRef} d="M0,0 Q10,-35 0,-70" fill="none" stroke="#40916c" strokeWidth="3" strokeLinecap="round" />
      
      {/* Leaves */}
      <g ref={leavesRef} transform="translate(4, -30)">
        <path d="M0,0 C15,-5 25,-15 30,-25 C20,-20 10,-5 0,0" fill={`url(#leafGrad-${x}-${y})`} />
        <path d="M-6,10 C-20,5 -30,-5 -35,-15 C-25,-10 -15,5 -6,10" fill={`url(#leafGrad-${x}-${y})`} />
      </g>

      {/* Flower Head */}
      <g ref={flowerHeadRef} transform="translate(0, -70)">
        {/* Back Petals */}
        <g ref={petalsBackRef}>
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <path
              key={`back-${i}`}
              d="M0,0 C-15,-15 -25,-40 0,-50 C25,-40 15,-15 0,0"
              fill={`url(#petalBack-${x}-${y})`}
              transform={`rotate(${angle})`}
            />
          ))}
        </g>
        
        {/* Mid Petals */}
        <g ref={petalsMidRef}>
          {[36, 108, 180, 252, 324].map((angle, i) => (
            <path
              key={`mid-${i}`}
              d="M0,0 C-12,-12 -20,-32 0,-40 C20,-32 12,-12 0,0"
              fill={`url(#petalMid-${x}-${y})`}
              transform={`rotate(${angle})`}
            />
          ))}
        </g>

        {/* Front Petals */}
        <g ref={petalsFrontRef}>
          {[18, 90, 162, 234, 306].map((angle, i) => (
            <path
              key={`front-${i}`}
              d="M0,0 C-8,-8 -12,-20 0,-25 C12,-20 8,-8 0,0"
              fill={`url(#petalFront-${x}-${y})`}
              transform={`rotate(${angle})`}
            />
          ))}
        </g>
        
        {/* Center */}
        <g ref={centerRef}>
          <circle cx="0" cy="0" r="8" fill={`url(#centerGrad-${x}-${y})`} />
          {/* Stamen */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
            <g key={`stamen-${i}`} transform={`rotate(${angle})`}>
              <line x1="0" y1="0" x2="0" y2="-12" stroke="#ff9f1c" strokeWidth="0.8" />
              <circle cx="0" cy="-12" r="1.5" fill="#ffd166" />
            </g>
          ))}
        </g>
      </g>
    </g>
  );
}
