"use client";
import { useRef, useEffect } from 'react';
import gsap from 'gsap';

export function Butterfly({ 
  x, 
  y, 
  scale = 1, 
  color = '#FFB3C6', 
  delay = 0 
}: { 
  x: number; 
  y: number; 
  scale?: number; 
  color?: string;
  delay?: number;
}) {
  const containerRef = useRef<SVGGElement>(null);
  const leftWingRef = useRef<SVGPathElement>(null);
  const rightWingRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!containerRef.current || !leftWingRef.current || !rightWingRef.current) return;

    // Fade in
    gsap.fromTo(containerRef.current, 
      { opacity: 0 }, 
      { opacity: 1, duration: 2, delay }
    );

    // Flapping animation
    gsap.to([leftWingRef.current, rightWingRef.current], {
      scaleX: 0.1,
      duration: 0.15,
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      stagger: 0 // they flap together
    });

    // Hover animation
    gsap.to(containerRef.current, {
      y: y - 15,
      x: x + (Math.random() * 20 - 10),
      duration: 2 + Math.random(),
      yoyo: true,
      repeat: -1,
      ease: 'sine.inOut',
      delay
    });
  }, [x, y, delay]);

  return (
    <g ref={containerRef} transform={`translate(${x}, ${y}) scale(${scale})`} opacity={0}>
      <g transform="rotate(-30)"> {/* Default angled flight */}
        {/* Left Wing */}
        <path
          ref={leftWingRef}
          d="M0,0 C-12,-8 -14,-3 -10,2 C-5,4 0,2 0,0"
          fill={color}
          stroke="rgba(100,60,20,0.2)"
          strokeWidth="0.5"
          style={{ transformOrigin: '0 0' }}
        />
        
        {/* Right Wing */}
        <path
          ref={rightWingRef}
          d="M0,0 C12,-8 14,-3 10,2 C5,4 0,2 0,0"
          fill={color}
          stroke="rgba(100,60,20,0.2)"
          strokeWidth="0.5"
          style={{ transformOrigin: '0 0' }}
        />
        
        {/* Body */}
        <ellipse cx="0" cy="0" rx="1.5" ry="4" fill="#6B4226" />
      </g>
    </g>
  );
}
