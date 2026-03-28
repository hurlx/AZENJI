"use client";

import { useLayoutEffect, useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

export default function Manifesto() {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const marqueeRef = useRef(null);

  const links =[
    { label: "Collection", href: "/Collection" },
    { label: "New", href: "/new_arrival" },
    { label: "About", href: "/About" },
  ]

  // 🔥 Hydration-safe random IDs
  const [ids, setIds] = useState([]);

  useEffect(() => {
    setIds(
      Array.from({ length: 16 }).map(
        () => Math.floor(Math.random() * 9000) + 1000
      )
    );
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      // TEXT REVEAL (scoped, safe)
      gsap.from(
        textRef.current.querySelectorAll(".anim-text"),
        {
          y: 100,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: textRef.current,
            start: "top 80%",
          },
        }
      );

      // MARQUEE ANIMATION
      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -50,
          repeat: -1,
          duration: 20,
          ease: "linear",
        });
      }

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative bg-white tracking-widest text-black min-h-screen flex flex-col"
    >
      {/* TOP BAR */}
      <div className="w-full border-b border-black flex justify-between items-center px-6 py-4 md:px-12">
        <span className="text-xs font-bold tracking-widest uppercase opacity-50">
          01 / FOUNDATION
        </span>
        <span className="text-xs font-bold tracking-widest uppercase opacity-50">
          MANIFESTO
        </span>
      </div>

      {/* MAIN GRID */}
      <div className="flex-grow grid grid-cols-1 md:grid-cols-12 h-full">

        {/* LEFT COLUMN */}
        <div className="hidden md:block md:col-span-2 border-r border-black relative">
          <div className="absolute top-12 left-0 w-full h-px bg-black" />
          <div className="absolute top-24 left-0 w-full h-px bg-black" />
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 writing-vertical-rl text-xs font-bold tracking-[0.3em] uppercase opacity-40">
            DESIGNED • CUT • BUILT
          </div>
        </div>

        {/* CENTER CONTENT */}
        <div className="md:col-span-8 p-6 md:p-24 flex flex-col justify-center border-r border-black relative overflow-hidden">
          <div ref={textRef} className="max-w-4xl relative z-10">
            <h2 className="anim-text text-4xl md:text-7xl font-black tracking-widest uppercase leading-[0.9] mb-8 text-[#1a1a1a]">
              BUILT FOR<br />
              THE REAL<br />
              <span className="text-red-600">WORLD</span>
            </h2>

            <div className="space-y-6 text-sm md:text-lg font-medium leading-relaxed max-w-2xl text-gray-600">
              <p className="anim-text">
                AZENJI creates garments with intention.
              </p>
              <p className="anim-text">
               No seasons. No noise. Just pieces that last.
              </p>
            </div>

         { /*  <button className="anim-text mt-12 px-8 py-3 z-50 cursor-pointer bg-black text-white text-xs font-bold uppercase tracking-widest hover:bg-red-600 transition">
              SHOP THE DROP
            </button> */}
          </div>

          {/* WATERMARK */}
          <div className="absolute -bottom-20 -right-20 text-[20rem] font-black text-black opacity-10 select-none">
            AZENJI
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="md:col-span-2 flex flex-col">
          {links.map((item) => (
            <Link
                          key={item.label}
                          href={item.href}
                          className="flex-1 border-b border-black flex items-center justify-center hover:bg-black hover:text-white transition"
                        >
                          <span className="writing-vertical-rl text-sm font-bold uppercase">
                {item.label} ↗
              </span>
                        </Link>
          ))}
         
        </div>
      </div>

      {/* MARQUEE */}
      <div className="w-full border-t border-black overflow-hidden py-8 bg-[#F3F3F3]">
        <div className="relative w-full overflow-hidden">
          <div ref={marqueeRef} className="flex gap-8 whitespace-nowrap w-fit">
            <MarqueeContent ids={ids.slice(0, 8)} />
            <MarqueeContent ids={ids.slice(8, 16)} />
          </div>
        </div>
      </div>
    </section>
  );
}

// MARQUEE CONTENT (SAFE)
const MarqueeContent = ({ ids }) => (
  <div className="flex gap-8 items-center">
    {ids.map((id, i) => (
      <div key={i} className="w-64 h-64 relative overflow-hidden bg-gray-200">
        
        {/* IMAGE */}
        <Image
          src={`/marquee/${(i % 6) + 1}.jpg`} // loops images
          alt={`AZENJI — CORE`}
          fill
          className="object-cover"
          priority={false}
        />

        {/* LABEL */}
        <span className="absolute bottom-2 left-2 text-xs font-bold text-black bg-white/80 px-2 py-1">
          AZENJI #{id}
        </span>
      </div>
    ))}
  </div>
);

