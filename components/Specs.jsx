"use client";
import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

const CONTENT = [
  {
    id: 1,
    category: "New Arrival",
    title: "Cybernetic Demon Tee",
    // Cyberpunk/Anime style graphic tee
    image: "/marquee/1.jpg", 
    isNew: true,
  },
  {
    id: 2,
    category: "Streetwear Collection",
    title: "Void Walker Hoodie",
    // Dark streetwear aesthetic
    image: "/marquee/2.jpg", 
  },
  {
    id: 3,
    category: "Limited Edition",
    title: "Mecha Soul Oversized",
    // Industrial/Tech vibe
    image: "/marquee/3.jpg", 
  },
  {
    id: 4,
    category: "Graphic Series",
    title: "Neon Genesis Print",
    // Neon lighting/Anime colors
    image: "/marquee/4.jpg", 
  },
  {
    id: 5,
    category: "Accessories",
    title: "Ronin Tactical Vest",
    // Tactical fashion
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop", 
  },
];

const AzukiSlider = () => {
  const trackRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);

  // Configuration
  const cardWidth = 350; // Width of each card
  const gap = 24;        // Gap between cards (gap-6 = 24px)
  const moveAmount = cardWidth + gap;

  // 1. Calculate how many "stops" we need based on screen width
  useEffect(() => {
    const handleResize = () => {
      const viewportWidth = window.innerWidth;
      // We assume the track starts with padding-left (~64px or 4rem)
      const availableWidth = viewportWidth - 64; 
      const visibleCards = Math.floor(availableWidth / (cardWidth + gap));
      
      // The max index is (Total Items - Visible Items). 
      // Example: 5 items, 3 visible => 2 extra steps to scroll (Index 0, 1, 2)
      const newMaxIndex = Math.max(0, CONTENT.length - visibleCards);
      
      setMaxIndex(newMaxIndex);
      // Clamp current index if we resized to a larger screen
      if (currentIndex > newMaxIndex) setCurrentIndex(newMaxIndex);
    };
    
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [currentIndex]);

  // 2. GSAP Animation for smooth sliding
  useEffect(() => {
    gsap.to(trackRef.current, {
      x: -(currentIndex * moveAmount),
      duration: 0.6,
      ease: "power3.out",
    });
  }, [currentIndex, moveAmount]);

  const nextSlide = () => {
    if (currentIndex < maxIndex) setCurrentIndex((prev) => prev + 1);
  };

  const prevSlide = () => {
    if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
  };

  return (
    <div className="w-full bg-[#f4f3f1] py-24 overflow-hidden min-h-[700px] flex flex-col justify-center select-none">
      
      {/* --- CAROUSEL TRACK --- */}
      {/* pl-6 md:pl-16 sets the initial offset */}
      <div className="pl-6 md:pl-16 overflow-visible">
        <div
          ref={trackRef}
          className="flex gap-6 w-max"
        >
          {CONTENT.map((item) => (
            <div
              key={item.id}
              className="relative shrink-0 group cursor-pointer"
              style={{ width: cardWidth, height: cardWidth * 1.25 }} // Taller aspect ratio for shirts
            >
              {/* Card Container */}
              <div className="relative w-full h-full rounded-lg overflow-hidden bg-white shadow-sm transition-transform duration-300 group-hover:-translate-y-2">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover opacity-95 group-hover:scale-105 transition-all duration-700"
                />
                
                {/* Subtle Gradient for Text Contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />

                {/* Text Content */}
                <div className="absolute bottom-0 left-0 p-6 w-full transform transition-transform duration-300">
                  <p className="text-red-500 text-[10px] font-bold uppercase tracking-widest mb-2">
                    {item.category}
                  </p>
                  <h3 className="text-white font-bold text-2xl uppercase leading-none tracking-tight font-mono">
                    {item.title}
                  </h3>
                </div>

                {/* "NEW" Badge */}
                {item.isNew && (
                  <div className="absolute top-4 right-4 z-10">
                    <div className="bg-red-600 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-sm shadow-lg">
                      New
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- CUSTOM PROGRESS BAR --- */}
      <div className="flex items-center justify-center gap-8 mt-16">
        
        {/* Left Arrow */}
        <button
          onClick={prevSlide}
          disabled={currentIndex === 0}
          className={`p-3 rounded-full border transition-all duration-200 ${
            currentIndex === 0 
              ? "border-gray-200 text-gray-300 cursor-not-allowed" 
              : "border-gray-400 text-gray-800 hover:bg-black hover:text-white hover:border-black"
          }`}
        >
          <FiChevronLeft size={20} />
        </button>

        {/* Dynamic Pill Indicator */}
        <div className="flex items-center gap-2 bg-[#e5e5e5] px-2 py-2 rounded-full h-8">
            {/* Generate an array of length (maxIndex + 1). 
              Each dot represents one valid scroll position.
            */}
            {[...Array(maxIndex + 1)].map((_, i) => {
                const isActive = currentIndex === i; 
                return (
                    <div 
                        key={i}
                        // Logic: Active is long (w-8), Inactive is short (w-2), both rounded-full
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                            isActive ? "w-8 bg-red-600" : "w-1.5 bg-gray-400"
                        }`}
                    />
                )
            })}
        </div>

        {/* Right Arrow */}
        <button
          onClick={nextSlide}
          disabled={currentIndex >= maxIndex}
          className={`p-3 rounded-full border transition-all duration-200 ${
            currentIndex >= maxIndex 
              ? "border-gray-200 text-gray-300 cursor-not-allowed" 
              : "border-gray-400 text-gray-800 hover:bg-black hover:text-white hover:border-black"
          }`}
        >
          <FiChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default AzukiSlider;