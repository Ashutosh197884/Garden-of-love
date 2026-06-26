"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

interface LilyProps {
  state: "bud" | "bloom";
  delay: number;
  style?: React.CSSProperties;
}

export default function Lily({ state, delay, style }: LilyProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stemRef = useRef<SVGPathElement>(null);
  const leafLRef = useRef<SVGPathElement>(null);
  const leafRRef = useRef<SVGPathElement>(null);
  const budRef = useRef<SVGPathElement>(null);
  const petal1Ref = useRef<SVGPathElement>(null);
  const petal2Ref = useRef<SVGPathElement>(null);
  const petal3Ref = useRef<SVGPathElement>(null);
  const centerRef = useRef<SVGCircleElement>(null);

  useGSAP(() => {
    if (state === "bloom") {
      const tl = gsap.timeline({ delay });

      // Stem grows
      tl.fromTo(stemRef.current, 
        { strokeDasharray: 1000, strokeDashoffset: 1000 },
        { strokeDashoffset: 0, duration: 2, ease: "power1.inOut" }
      );

      // Leaves unfold
      tl.fromTo([leafLRef.current, leafRRef.current],
        { scale: 0, transformOrigin: "bottom center" },
        { scale: 1, duration: 1.5, stagger: 0.5, ease: "back.out(1.2)" },
        "-=1"
      );

      // Bud appears
      tl.fromTo(budRef.current,
        { scale: 0, opacity: 0, transformOrigin: "bottom center" },
        { scale: 1, opacity: 1, duration: 1.5, ease: "power2.out" },
        "-=0.5"
      );

      // Bud breathes slightly
      tl.to(budRef.current, { scale: 1.05, duration: 1, yoyo: true, repeat: 1, ease: "sine.inOut" });

      // Petals unfold (Bud fades out)
      tl.to(budRef.current, { opacity: 0, duration: 1 });
      
      tl.fromTo([petal1Ref.current, petal2Ref.current, petal3Ref.current],
        { scale: 0, opacity: 0, transformOrigin: "bottom center" },
        { scale: 1, opacity: 1, duration: 2.5, stagger: 0.4, ease: "power2.out" },
        "-=1"
      );

      // Center glows
      tl.fromTo(centerRef.current,
        { opacity: 0, scale: 0 },
        { opacity: 1, scale: 1, duration: 2, ease: "power1.inOut", onComplete: () => {
           // Add subtle floating pollen particles
           if (containerRef.current) {
             const pollen = document.createElement("div");
             pollen.className = "absolute top-[10%] left-[50%] w-1 h-1 bg-[var(--gold)] rounded-full blur-[1px]";
             pollen.style.boxShadow = "0 0 5px var(--gold)";
             containerRef.current.appendChild(pollen);
             gsap.to(pollen, { y: -50, x: "random(-20, 20)", opacity: 0, duration: 3, repeat: -1 });
           }
        }},
        "-=1"
      );
    }
  }, [state, delay]);

  return (
    <div ref={containerRef} className="absolute w-[100px] h-[300px] origin-bottom flex flex-col items-center justify-end" style={style}>
      <svg width="100" height="300" viewBox="0 0 100 300" className="overflow-visible absolute bottom-0">
        <defs>
          <linearGradient id="stemGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4A7C59" />
            <stop offset="100%" stopColor="#2D4A36" />
          </linearGradient>
          <linearGradient id="petalGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FAF9F6" />
          </linearGradient>
        </defs>

        {/* Stem */}
        <path ref={stemRef} d="M50,300 C55,200 45,100 50,50" fill="none" stroke="url(#stemGrad)" strokeWidth="4" strokeLinecap="round" />
        
        {/* Leaves */}
        <path ref={leafLRef} d="M48,200 C20,190 10,160 30,150 C40,160 48,180 48,200 Z" fill="url(#stemGrad)" />
        <path ref={leafRRef} d="M52,150 C80,140 90,110 70,100 C60,110 52,130 52,150 Z" fill="url(#stemGrad)" />

        {/* Bud */}
        {state === "bud" || state === "bloom" ? (
          <path ref={budRef} d="M50,50 C40,30 40,10 50,0 C60,10 60,30 50,50 Z" fill="#EAE5D9" stroke="#C8A96B" strokeWidth="1" />
        ) : null}

        {/* Petals */}
        <path ref={petal1Ref} className="opacity-0" d="M50,50 C20,40 10,10 50,-10 C60,0 40,30 50,50 Z" fill="url(#petalGrad)" stroke="#EFE3D3" strokeWidth="1" />
        <path ref={petal2Ref} className="opacity-0" d="M50,50 C80,40 90,10 50,-10 C40,0 60,30 50,50 Z" fill="url(#petalGrad)" stroke="#EFE3D3" strokeWidth="1" />
        <path ref={petal3Ref} className="opacity-0" d="M50,50 C30,30 30,-10 50,-20 C70,-10 70,30 50,50 Z" fill="url(#petalGrad)" stroke="#EFE3D3" strokeWidth="1" />

        {/* Center/Pollen */}
        <circle ref={centerRef} className="opacity-0" cx="50" cy="40" r="4" fill="var(--gold)" filter="drop-shadow(0 0 4px var(--gold))" />
      </svg>
    </div>
  );
}
