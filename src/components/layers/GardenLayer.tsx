"use client";

import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Lily from "../flora/Lily";
import Butterfly from "../flora/Butterfly";

interface GardenLayerProps {
  scene: number;
  onBudClick: () => void;
  onBloomed: () => void;
  onLetterClick: () => void;
}

export default function GardenLayer({ scene, onBudClick, onBloomed, onLetterClick }: GardenLayerProps) {
  const gardenRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);
  const mainLilyRef = useRef<HTMLDivElement>(null);

  const [showBud, setShowBud] = useState(false);
  const [bloomStage, setBloomStage] = useState(0); 

  useEffect(() => {
    const handleShowBud = () => setShowBud(true);
    window.addEventListener('showBud', handleShowBud);
    return () => window.removeEventListener('showBud', handleShowBud);
  }, []);

  useGSAP(() => {
    if (showBud && bloomStage === 0) {
      setBloomStage(1);
    }

    if (bloomStage === 1 && mainLilyRef.current) {
      if (!mainLilyRef.current.dataset.animated) {
        mainLilyRef.current.dataset.animated = "true";
        gsap.fromTo(mainLilyRef.current, 
          { opacity: 0, scale: 0.8 }, 
          { opacity: 1, scale: 1, duration: 4, ease: "power2.out" }
        );
        gsap.to(mainLilyRef.current, {
          scale: 1.05,
          duration: 3,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut"
        });
      }
    }

    if (scene === 3 && bloomStage === 1) {
      setBloomStage(2);
      gsap.killTweensOf(mainLilyRef.current);
      const tl = gsap.timeline();
      tl.delay(0.5);
      tl.to(pulseRef.current, {
        scale: 50,
        opacity: 0,
        duration: 4,
        ease: "power2.out"
      });
      tl.call(() => {
        setBloomStage(3);
        setTimeout(() => onBloomed(), 8000);
      }, undefined, "-=3");
    }

    // Quiet the garden when transitioning to letter
    if (scene === 6 && gardenRef.current) {
      // Dim the garden slightly
      gsap.to(gardenRef.current, { filter: "brightness(0.6) blur(2px)", duration: 2 });
    }

    // Skyward Pan (Ending)
    if (scene >= 7 && gardenRef.current) {
      // Remove blur for the top view
      gsap.to(gardenRef.current, { filter: "brightness(0.8) blur(0px)", duration: 2 });
      gsap.to(gardenRef.current, {
        scale: 0.1,
        y: "40%",
        duration: 15,
        ease: "power2.inOut"
      });
    }

  }, [showBud, scene, bloomStage]);

  return (
    <div className="scene-container flex items-end justify-center pb-[10vh] overflow-visible perspective-[1000px]">
      
      <div ref={gardenRef} className="relative w-full h-[60vh] flex items-end justify-center transform-style-3d">
        
        <div 
          ref={pulseRef}
          className="absolute bottom-0 left-[50%] translate-x-[-50%] translate-y-[50%] w-10 h-10 rounded-full bg-[var(--gold)] opacity-0 pointer-events-none blur-xl z-0"
        />

        {bloomStage > 0 && (
          <div 
            ref={mainLilyRef}
            className={`absolute bottom-0 left-1/2 -translate-x-1/2 z-50 transition-all ${bloomStage === 1 ? 'cursor-pointer hover:brightness-125' : ''} ${scene >= 4 && scene < 6 ? 'cursor-pointer animate-pulse drop-shadow-[0_0_15px_rgba(200,169,107,0.8)]' : ''}`}
            onClick={() => {
              if (bloomStage === 1) onBudClick();
              else if (scene >= 4 && scene < 6) onLetterClick();
            }}
          >
            <Lily state={bloomStage >= 3 ? 'bloom' : 'bud'} delay={0} />
          </div>
        )}

        {bloomStage >= 3 && (
          <>
            <Lily state="bloom" delay={1} style={{ left: '30%', bottom: '-10px', transform: 'scale(0.8)' }} />
            <Lily state="bloom" delay={2} style={{ left: '70%', bottom: '-20px', transform: 'scale(0.9) scaleX(-1)' }} />
            <Lily state="bloom" delay={1.5} style={{ left: '15%', bottom: '-30px', transform: 'scale(0.7)' }} />
            <Lily state="bloom" delay={2.5} style={{ left: '85%', bottom: '-5px', transform: 'scale(0.75) scaleX(-1)' }} />
            <Lily state="bloom" delay={3} style={{ left: '40%', bottom: '20px', transform: 'scale(0.6)' }} />
            <Lily state="bloom" delay={4} style={{ left: '60%', bottom: '10px', transform: 'scale(0.65) scaleX(-1)' }} />
            
            <Butterfly delay={5} startX={300} startY={100} />
            <Butterfly delay={7} startX={800} startY={150} />
            <Butterfly delay={8.5} startX={500} startY={50} />
            
            {scene >= 7 && (
              <div className="absolute inset-0 w-[5000px] h-[3000px] left-[50%] bottom-0 translate-x-[-50%] pointer-events-none opacity-0"
                style={{ animation: 'fadeIn 10s forwards 5s' }}>
                <h1 className="font-playfair text-[500px] text-[var(--gold)] opacity-30 text-center w-full absolute bottom-[500px] tracking-[50px]">PRACHI</h1>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
