"use client";
import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export function Cloud({ 
  x, 
  y, 
  scale = 1, 
  opacity = 0.8,
  speed = 10 
}: { 
  x: number; 
  y: number; 
  scale?: number; 
  opacity?: number;
  speed?: number;
}) {
  const containerRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Drifting animation
    gsap.to(containerRef.current, {
      x: `+=${window.innerWidth + 200}`, // drift off screen
      duration: (window.innerWidth + 200) / speed,
      ease: 'none',
      repeat: -1,
      modifiers: {
        x: gsap.utils.unitize(x => parseFloat(x) % (window.innerWidth + 200))
      }
    });
  }, [speed]);

  return (
    <g ref={containerRef} transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <path
        d="M0,0 A35,35 0 1,1 0,-70 A25,25 0 0,1 30,-50 A28,28 0 0,1 60,-50 A24,24 0 0,1 75,-20 A22,22 0 0,1 60,0 Z"
        fill="#FFFAF5"
        transform="translate(-30, 35)" // Center adjustments based on original
      />
    </g>
  );
}
