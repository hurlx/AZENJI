'use client';

import { useLayoutEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Mock Data
const LOOKS = [
  {
    id: '01',
    title: 'CORE HOODIE',
    desc: '450 GSM / FRENCH TERRY',
    src: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop',
    col: 'left',
  },
  {
    id: '02',
    title: 'RELAXED HOODIE',
    desc: 'OVERSIZED CUT',
    src: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop',
    col: 'right',
  },
  {
    id: '03',
     title: 'ESSENTIAL BLACK',
    desc: 'GARMENT DYED',
    src: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop',
    col: 'left',
  },
  {
    id: '04',
    title: 'NO LOGO EDITION',
    desc: 'MINIMAL FINISH',
    src: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1000&auto=format&fit=crop',
    col: 'right',
  },
];

export default function CapsuleLookbook() {
  const containerRef = useRef(null);
  const leftColRef = useRef(null);
  const rightColRef = useRef(null);

  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // Parallax for right column
      gsap.to(rightColRef.current, {
        y: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Image reveal animations
      const images = gsap.utils.toArray('.look-img-container');

      images.forEach((img) => {
        gsap.fromTo(
          img,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.2,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: img,
              start: 'top 85%',
            },
          }
        );
      });

      ScrollTrigger.refresh();
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen bg-[#F7F7F7] text-black pt-24 pb-48 px-4 md:px-12"
    >
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-24 border-b border-black/10 pb-6">
        <div>
          <span className="block text-xs font-bold tracking-[0.2em] uppercase text-gray-400 mb-2">
           COLLECTION 01
          </span>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-widest">
            <span className="text-red-600">FOUNDATION</span>
          </h2>
        </div>
        <div className="mt-6 md:mt-0 text-right">
          <p className="text-sm font-medium text-gray-600 max-w-md leading-relaxed">
           A focused selection of everyday pieces.
Built with weight, structure, and intention.
          </p>
        </div>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24">
        <div ref={leftColRef} className="flex flex-col gap-24">
          {LOOKS.filter(l => l.col === 'left').map(item => (
            <LookItem key={item.id} item={item} />
          ))}
        </div>

        <div ref={rightColRef} className="flex flex-col gap-24 md:mt-48">
          {LOOKS.filter(l => l.col === 'right').map(item => (
            <LookItem key={item.id} item={item} />
          ))}
        </div>
      </div>

      {/* BACKGROUND TEXT */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none overflow-hidden z-0 opacity-[0.03]">
        <h3 className="text-[20vw] font-black uppercase leading-none">
          AZENJI
        </h3>
      </div>
    </section>
  );
}

// Look Item Component
function LookItem({ item }) {
  return (
    <div className="group cursor-pointer relative z-10">
      <div className="look-img-container relative w-full aspect-[3/4] overflow-hidden bg-gray-200 mb-4">
        <img
          src={item.src}
          alt={item.title}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      <div className="flex justify-between items-start border-t border-black pt-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-bold tracking-widest bg-black text-white px-2 py-0.5 rounded-sm">
              STYLE {item.id}
            </span>
            <h3 className="text-sm font-bold uppercase tracking-wide group-hover:text-red-600 transition-colors">
              {item.title}
            </h3>
          </div>
          <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider pl-[4.5rem]">
            {item.desc}
          </p>
        </div>

        <span className="text-lg opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
          ↗
        </span>
      </div>
    </div>
  );
}
