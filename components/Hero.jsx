'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import Image from 'next/image';

export default function Hero() {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const scrollRef = useRef(null);

  useLayoutEffect(() => {
    // GSAP Context is essential for proper cleanup in React/Next.js
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 1. Set initial states (invisible to prevent flash)
      gsap.set([titleRef.current, subtitleRef.current, scrollRef.current], { 
        autoAlpha: 0 
      });

      // 2. Animation Timeline
      tl.fromTo(titleRef.current,
        { y: 100, scale: 0.9, autoAlpha: 0 },
        { y: 0, scale: 1, autoAlpha: 1, duration: 1.4 },
        "-=0.6"
      )
      .fromTo(subtitleRef.current,
        { y: 20, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 1 },
        "-=1"
      )
      .fromTo(scrollRef.current,
        { y: -20, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 1 },
        "-=0.5"
      );

    }, containerRef);

    return () => ctx.revert(); // Cleanup on unmount
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-screen overflow-hidden bg-black text-white">
      
      {/* --- BACKGROUND LAYER --- */}
      <div className="absolute inset-0 z-0">
        {/* Using a placeholder image since we aren't using the video */}
        <Image
          src="/7.jpg"
          alt="Hero Background"
          fill
          priority
          className="object-cover opacity-60" // Lower opacity to make text pop
        />
        {/* Gradient Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
      </div>

      {/* --- CENTER HERO TEXT --- */}
      <div className="absolute inset-0 z-10 flex flex-col justify-center items-center select-none pointer-events-none">
        <h1 
          ref={titleRef}
          className="text-[16vw] leading-none font-black tracking-widest text-white opacity-0 mix-blend-overlay md:mix-blend-normal"
        >
          AZENJI
        </h1>
        <p 
          ref={subtitleRef}
          className="mt-2 md:mt-6 text-[10px] md:text-sm font-bold tracking-[0.3em] uppercase opacity-0 text-gray-300"
        >
          A Brand For The Dreamer
        </p>
      </div>

    </div>
  );
}