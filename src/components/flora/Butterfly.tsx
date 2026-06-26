"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface ButterflyProps {
  delay: number;
  startX: number;
  startY: number;
}

export default function Butterfly({ delay, startX, startY }: ButterflyProps) {
  const butterflyRef = useRef<HTMLDivElement>(null);
  const wingLRef = useRef<SVGPathElement>(null);
  const wingRRef = useRef<SVGPathElement>(null);

  useGSAP(() => {
    // Flapping wings
    gsap.to(wingLRef.current, { rotationY: 60, transformOrigin: "right center", duration: 0.15, yoyo: true, repeat: -1 });
    gsap.to(wingRRef.current, { rotationY: -60, transformOrigin: "left center", duration: 0.15, yoyo: true, repeat: -1 });

    // Flying motion
    if (butterflyRef.current) {
      gsap.to(butterflyRef.current, {
        x: "random(-200, 200)",
        y: "random(-100, -300)",
        duration: "random(4, 8)",
        delay: delay,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1
      });
      
      // Floating up and down
      gsap.to(butterflyRef.current, {
        y: "+=30",
        duration: 1.5,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });
    }
  }, [delay]);

  return (
    <div 
      ref={butterflyRef} 
      className="absolute opacity-0"
      style={{ left: startX, bottom: startY, animation: `fadeIn 2s forwards ${delay}s` }}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" className="overflow-visible">
        <path ref={wingLRef} d="M10,10 C5,0 0,5 5,15 C8,18 10,10 10,10 Z" fill="#FFB74D" opacity="0.8" />
        <path ref={wingRRef} d="M10,10 C15,0 20,5 15,15 C12,18 10,10 10,10 Z" fill="#FFB74D" opacity="0.8" />
      </svg>
    </div>
  );
}
