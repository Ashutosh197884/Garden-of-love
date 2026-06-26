"use client";
import { useEffect, useState } from 'react';
import { Butterfly } from '../svgs/Butterfly';

export function FaunaLayer() {
  const [dimensions, setDimensions] = useState({ w: 1000, h: 800 });
  const [butterflies, setButterflies] = useState<{ x: number, y: number, color: string, delay: number }[]>([]);

  useEffect(() => {
    setDimensions({ w: window.innerWidth, h: window.innerHeight });
    
    // Generate some initial butterflies
    const colors = ['#FFB3C6','#B3D9FF','#FFE4B5','#D4B3FF'];
    const newButterflies = Array.from({ length: 8 }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: (window.innerHeight * 0.3) + Math.random() * (window.innerHeight * 0.4),
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: Math.random() * 2,
    }));
    setButterflies(newButterflies);

    const handleResize = () => setDimensions({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 30, pointerEvents: 'none' }}>
      <svg width="100%" height="100%">
        {butterflies.map((b, i) => (
          <Butterfly key={i} x={b.x} y={b.y} color={b.color} delay={b.delay} />
        ))}
      </svg>
    </div>
  );
}
