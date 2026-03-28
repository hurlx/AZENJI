"use client";

import { useLayoutEffect, useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createClient } from '@/app/utils/supabase/client';
import SidebarMenu from "./Sidebar";
import { User } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const pathname = usePathname();
  const navRef = useRef(null);
  const [user, setUser] = useState(null);
  const supabase = createClient();

  // --- AUTH LISTENER ---
  useEffect(() => {
    // Check initial session
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
    };
    checkUser();

    // Listen for changes (login/logout)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const navItems = [
    { label: "New Arrivals", href: "/new_arrival" },
    { label: "Shop", href: "/Product" },
    { label: "Collection", href: "/Collection" },
  ];

  useLayoutEffect(() => {
    if (pathname === "/Joining") return;

    const ctx = gsap.context(() => {
      // Initial entrance animation
      gsap.fromTo(
        navRef.current,
        { y: -40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: "power3.out",
          delay: 0.2,
        }
      );

      // Scroll show / hide
      let lastScrollY = window.scrollY;

      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: () => {
          const currentScrollY = window.scrollY;

          if (currentScrollY > lastScrollY && currentScrollY > 100) {
            // scrolling DOWN - hide
            gsap.to(navRef.current, {
              y: -80,
              autoAlpha: 0,
              duration: 0.4,
              ease: "power2.out",
            });
          } else {
            // scrolling UP - show
            gsap.to(navRef.current, {
              y: 0,
              autoAlpha: 1,
              duration: 0.4,
              ease: "power2.out",
            });
          }

          lastScrollY = currentScrollY;
        },
      });
    });

    return () => ctx.revert();
  }, [pathname]);

  if (pathname === "/Joining") {
    return null;
  }

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 z-50 flex w-full items-center justify-between px-6 py-8 text-white md:px-12"
      >
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-black opacity-90 uppercase tracking-widest transition-opacity hover:opacity-100"
        >
          <img src="/Logo/22.svg" alt="Azenji Logo" className="h-12 w-auto rounded-sm" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-12 mix-blend-difference text-sm font-light uppercase tracking-[0.2em] md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group relative mix-blend-difference transition-colors duration-300 hover:text-red-500"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-red-500 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>

        {/* Desktop CTA / Profile */}
        <div className="hidden md:block">
            {user ? (
                // --- LOGGED IN: SHOW PROFILE ICON ---
                pathname !== '/profile' && (
                <Link 
                  href="/profile" 
                  className="flex items-center justify-center w-10 h-10 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 hover:border-red-500 transition-all duration-300 group"
                >
                   {/* Fallback to User Icon if no avatar available, or use an img tag if you have one */}
                   <User size={18} className="text-white group-hover:text-red-500 transition-colors" />
                </Link>
                )
            ) : (
                // --- LOGGED OUT: SHOW SIGN UP BUTTON ---
                <Link
                  href="/Joining"
                  className="border border-white/30 px-6 py-2 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 hover:border-red-500 hover:bg-red-500 hover:text-white"
                >
                  Sign Up
                </Link>
            )}
        </div>
      </nav>

      {/* Mobile Sidebar Menu */}
      <SidebarMenu
        menuItems={navItems}
        // Pass dynamic CTA based on login status to mobile menu if needed
        ctaLink={user ? { label: "My Account", href: "/profile" } : { label: "Sign Up", href: "/Joining" }}
        socialLinks={[
          { label: "Twitter", href: "#" },
          { label: "Instagram", href: "#" },
        ]}
      />
    </>
  );
}