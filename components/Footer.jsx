'use client';

import { useLayoutEffect, useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createClient } from '@/app/utils/supabase/client';
import Link from 'next/link'; // Added for Link usage

gsap.registerPlugin(ScrollTrigger);

const Footerlink = [
  { title: "Discover", 
    links: [
    { Name: "Home", href: "/" },
    { Name: "Collection", href: "/Collection" },
    { Name: "Product", href: "/Product" },
  ]},

  { title: "Resources", 
    links: [
    { Name: "New", href: "/new_arrival" },
    { Name: "Blogs", href: "/Blog" },
  ]},

  { title: "Social", 
    links: [
    { Name: "Twitter", href: "" },
    { Name: "Instagram", href: "" },
  ]}
];

export default function Footer() {
  const containerRef = useRef(null);
  const [user, setUser] = useState(null);
  const supabase = createClient();

  // --- AUTH LISTENER ---
  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
    };
    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      
      // Animate footer content up when it comes into view
      gsap.fromTo(
        '.footer-anim',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 95%', // Start just before bottom of screen
            toggleActions: 'play none none reverse',
          },
        }
      );

    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer 
      ref={containerRef} 
      className="relative w-full bg-[#111] text-white pt-20 pb-10 px-6 md:px-12 overflow-hidden"
    >
      
      {/* --- MAIN GRID --- */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-20 border-b border-white/20 pb-12">
        
        {/* Logo / Brand Column */}
        <div className="md:col-span-4 flex flex-col justify-between h-full">
          <div className="footer-anim">
            <h2 className="text-4xl md:text-5xl uppercase mb-4">
              Azenji
            </h2>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest max-w-xs leading-relaxed">
              A brand for the dreamers. <br />
              Built by the community.
            </p>
          </div>
          
          {/* ONLY SHOW SIGN UP BUTTON IF USER IS NOT LOGGED IN */}
          {!user && (
              <div className="footer-anim mt-12 md:mt-8">
                 <Link href="/Joining">
                   <button className="px-6 py-2 border border-white/30 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-red-500 hover:border-red-500 transition-colors duration-300">
                     Sign Up
                   </button>
                 </Link>
              </div> 
          )}
        </div>

        {/* Links Columns */}
        <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {Footerlink.map((section) => (
              <div key={section.title} className="footer-anim flex flex-col gap-4">
                <h4 className="text-xs text-gray-500 font-bold uppercase mb-2">
                  {section.title}
                </h4>
                <ul className="flex flex-col gap-3">
                  {section.links.map((link) => (
                    <li key={link.Name}>
                      <a 
                        href={link.href}
                        className="text-sm uppercase tracking-widest text-white hover:text-red-500 transition-colors duration-200"
                      >
                        {link.Name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            
            {/* Legal Column (Manual) */}
            <div className="footer-anim flex flex-col gap-4">
                <h4 className="text-xs text-gray-500 font-bold uppercase tracking-widest mb-2">
                  Legal
                </h4>
                <ul className="flex flex-col gap-3">
                    {['Terms', 'Privacy', 'About'].map((link) => (
                        <li key={link}>
                            <a href={link} className="text-sm font-bold uppercase tracking-wide text-white hover:text-red-500 transition-colors duration-200">
                                {link}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </div>

      </div>

      {/* --- BOTTOM BAR --- */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Copyright */}
        <div className="footer-anim text-[10px] text-gray-500 font-bold uppercase tracking-widest">
            &copy; 2025 Azenji. All Rights Reserved.
        </div>

        {/* Tagline or decorative element */}
        <div className="footer-anim flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-white">
                Status: Operational
            </span>
        </div>

      </div>

      {/* --- GIANT BACKGROUND TEXT (DECORATIVE) --- */}
      <div className="absolute -bottom-10 left-0 w-full overflow-hidden pointer-events-none opacity-[0.05]">
         <h1 className="text-[18vw] font-black uppercase leading-none text-center text-white select-none whitespace-nowrap">
            Azenji &bull; Azenji
         </h1>
      </div>

    </footer>
  );
}