"use client";
import { useEffect, useState } from 'react';
import { Cloud } from '../svgs/Cloud';

export function EnvironmentLayer() {
  const [dimensions, setDimensions] = useState({ w: 1000, h: 800 });
  const [clouds, setClouds] = useState<{ x: number, y: number, speed: number, scale: number }[]>([]);

  useEffect(() => {
    setDimensions({ w: window.innerWidth, h: window.innerHeight });
    
    // Generate some initial clouds
    const newClouds = Array.from({ length: 5 }).map(() => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * (window.innerHeight * 0.3) + 20,
      speed: Math.random() * 15 + 10,
      scale: Math.random() * 0.5 + 0.5,
    }));
    setClouds(newClouds);

    const handleResize = () => setDimensions({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 10, pointerEvents: 'none' }}>
      <svg width="100%" height="100%">
        {clouds.map((cloud, i) => (
          <Cloud key={i} x={cloud.x} y={cloud.y} speed={cloud.speed} scale={cloud.scale} />
        ))}
      </svg>
    </div>
  );
}
