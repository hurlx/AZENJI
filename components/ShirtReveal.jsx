"use client";
import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";


// Register ScrollTrigger plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AzukiSection() {
  const container = useRef(null);

  useGSAP(() => {
    // Select all cards inside the container
    const cards = gsap.utils.toArray(".Azenji-card", container.current);


    gsap.fromTo(
      cards,
      { 
        y: 100, 
        opacity: 0 
      },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power4.out",
        stagger: 0.2, // Creates the "one after another" effect
        scrollTrigger: {
          trigger: container.current,
          start: "top 80%", // Animation starts when the section is 80% from the top
          toggleActions: "play none none reverse",
        },
      }
    );
  }, { scope: container });

  return (
    <section 
      ref={container} 
      className="min-h-screen bg-[#222] text-white py-20 px-6 tracking-wide overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Text */}
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-widest">
            THE FOUNDATION
          </h2>
          <p className="mt-4 text-gray-400 max-w-xl text-lg">
            Built with intent. Designed to last. Worn without explanation.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[1, 2].map((item) => (
            <div 
              key={item} 
              className="Azenji-card group relative aspect-[3/4] bg-zinc-900 overflow-hidden rounded-sm border border-zinc-800"
            >
              {/* Placeholder for Image */}
              {/* IMAGE */}
<Image
  src={`/Image/${item}.jpg`}
  alt={`AZENJI ${item}`}
  fill
  className="object-cover scale-100 group-hover:scale-105 transition-transform duration-700"
/>

{/* OVERLAYS */}

              
              {/* Card Content */}
              <div className="absolute bottom-0 left-0 p-8 z-20">
                <span className="text-xs font-mono text-red-500 mb-2 block tracking-widest">
  DROP 0{item}
</span>

<h3 className="text-2xl font-bold text-black uppercase">
  CORE HOODIE
</h3>

<p className="text-zinc-400 text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-w-[220px]">
  Heavyweight construction. Built for daily wear.
</p>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
