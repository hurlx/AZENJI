"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import Image from "next/image";

const CARD_WIDTH = 200; // Adjust based on your design
const GAP = 20;

const AzukiCarousel = () => {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  // Placeholder images - Replace with real assets
  const images = [
    "/icons/1.jpg",
    "/icons/2.jpg",
    "/icons/3.jpg",
    "/icons/4.jpg",
    "/icons/5.jpg",
    "/icons/6.jpg",
    "/icons/7.jpg",
    "/icons/8.jpg",
  ];

  // Triplicate the array to ensure smooth infinite scrolling without gaps
  const seamlessImages = [...images, ...images, ...images];

  useEffect(() => {
    const ctx = gsap.context(() => {
      const totalWidth = (CARD_WIDTH + GAP) * images.length;

      gsap.to(trackRef.current, {
        x: -totalWidth, // Move left by the width of one full set
        duration: 20,   // Speed of the scroll (seconds)
        ease: "none",
        repeat: -1,     // Infinite loop
        modifiers: {
          x: gsap.utils.unitize((x) => parseFloat(x) % totalWidth) // Wrap logic
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative w-full overflow-hidden bg-[#f4f3f1] py-20"
    >
      {/* Marquee Track */}
      <div 
        ref={trackRef}
        className="flex w-max items-center"
        style={{ gap: `${GAP}px` }}
      >
        {seamlessImages.map((src, i) => (
          <div
            key={i}
            className="relative shrink-0 overflow-hidden rounded-xl bg-gray-100 transition-transform duration-300 hover:scale-105"
            style={{ width: `${CARD_WIDTH}px`, height: `${CARD_WIDTH}px` }}
          >
            <Image
              src={src}
              alt={`Azenji-${i}`}
              fill
              className="object-cover"
              sizes="200px"
            />
          </div>
        ))}
      </div>
      
      {/* Optional: Second Row Moving Reverse (Classic Style) */}
      <div className="mt-6 flex w-max items-center justify-end" style={{ gap: `${GAP}px` }}>
         {/* You can duplicate the track logic here with x: totalWidth for reverse direction */}
      </div>

      {/* Gradient Overlays for smooth fade edges */}
      <div className="pointer-events-none absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-white to-transparent z-10" />
    </section>
  );
};

export default AzukiCarousel;