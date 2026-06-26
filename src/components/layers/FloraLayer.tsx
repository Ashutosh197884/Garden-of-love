"use client";
import { Lily } from '../svgs/Lily';
import { useEffect, useState } from 'react';
import { useScene } from '../../context/SceneContext';

export function FloraLayer() {
  const { phase, setPhase } = useScene();
  const [dimensions, setDimensions] = useState({ w: 1000, h: 800 });
  const [flowers, setFlowers] = useState<{ id: number, x: number, y: number, delay: number, type: string }[]>([]);

  useEffect(() => {
    setDimensions({ w: window.innerWidth, h: window.innerHeight });
    const handleResize = () => setDimensions({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (phase === 'landing') {
      // Just the central bud
      setFlowers([{ id: 0, x: dimensions.w / 2, y: dimensions.h * 0.75, delay: 0, type: 'lily' }]);
    } else if (phase === 'blooming' && flowers.length === 1) {
      // Scatter flowers across the field
      const newFlowers = [...flowers];
      const cx = dimensions.w / 2, cy = dimensions.h * 0.75;
      const flowerCount = 60;
      
      for(let count = 0; count < flowerCount; count++) {
        const x = 50 + Math.random() * (dimensions.w - 100);
        // Grass area is roughly 50% to 95% of screen height
        const y = dimensions.h * 0.5 + Math.random() * (dimensions.h * 0.45);
        
        const dist = Math.hypot(x - cx, y - cy);
        newFlowers.push({
          id: count + 1,
          x,
          y,
          delay: 0.5 + dist * 0.015 + Math.random() * 0.6,
          type: 'lily'
        });
      }

      setFlowers(newFlowers);

      // Trigger transition to envelope after blooming finishes
      setTimeout(() => {
        setPhase('envelope');
      }, 10000); // Increased wait time because bloom is slower
    }
  }, [phase, dimensions, flowers.length, setPhase]);

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 20, pointerEvents: 'none' }}>
      <svg width="100%" height="100%">
        {flowers.map(f => (
          <Lily key={f.id} x={f.x} y={f.y} scale={0.6 + Math.random() * 0.4} delay={f.delay} />
        ))}
      </svg>
    </div>
  );
}
