"use client"

import { useEffect, useRef, useState } from "react"
import gsap from "gsap"
import Link from "next/link"

export default function SidebarMenu({ 
  menuItems = [
    { label: "New Arrivals", href: "#new arrivals" },
    { label: "Shop", href: "#shop" },
    { label: "Collections", href: "#collections" },
  ],
  ctaLink = { label: "Sign Up", href: "/Joining" },
  socialLinks = [
    { label: "Twitter", href: "#" },
    { label: "Instagram", href: "#" },
  ]
}) {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef(null)
  const menuItemsRef = useRef([])
  const topLineRef = useRef(null)
  const middleLineRef = useRef(null)
  const bottomLineRef = useRef(null)
  const overlayRef = useRef(null)
  const menuContentRef = useRef(null)

  useEffect(() => {
    // Initial state - hide menu
    gsap.set(menuRef.current, { 
      xPercent: 100,
      visibility: "hidden"
    })
    gsap.set(overlayRef.current, { 
      opacity: 0,
      visibility: "hidden"
    })
    gsap.set(menuItemsRef.current, { 
      y: 60, 
      opacity: 0 
    })
  }, [])

  useEffect(() => {
    const tl = gsap.timeline()

    if (isOpen) {
      // Open menu animation
      document.body.style.overflow = "hidden"
      
      // Animate hamburger to X
      tl.to(topLineRef.current, {
        rotation: 45,
        y: 8,
        duration: 0.3,
        ease: "power2.inOut"
      }, 0)
      .to(middleLineRef.current, {
        opacity: 0,
        scaleX: 0,
        duration: 0.2,
        ease: "power2.inOut"
      }, 0)
      .to(bottomLineRef.current, {
        rotation: -45,
        y: -8,
        duration: 0.3,
        ease: "power2.inOut"
      }, 0)

      // Show overlay
      tl.set(overlayRef.current, { visibility: "visible" }, 0)
      .to(overlayRef.current, {
        opacity: 1,
        duration: 0.4,
        ease: "power2.out"
      }, 0)

      // Slide in menu
      tl.set(menuRef.current, { visibility: "visible" }, 0)
      .to(menuRef.current, {
        xPercent: 0,
        duration: 0.6,
        ease: "power3.out"
      }, 0.1)

      // Stagger menu items
      tl.to(menuItemsRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.06,
        ease: "power3.out"
      }, 0.3)

    } else {
      // Close menu animation
      document.body.style.overflow = ""
      
      // Animate X back to hamburger
      tl.to(topLineRef.current, {
        rotation: 0,
        y: 0,
        duration: 0.3,
        ease: "power2.inOut"
      }, 0)
      .to(middleLineRef.current, {
        opacity: 1,
        scaleX: 1,
        duration: 0.2,
        ease: "power2.inOut"
      }, 0.1)
      .to(bottomLineRef.current, {
        rotation: 0,
        y: 0,
        duration: 0.3,
        ease: "power2.inOut"
      }, 0)

      // Hide menu items first
      tl.to(menuItemsRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.3,
        stagger: 0.02,
        ease: "power2.in"
      }, 0)

      // Slide out menu
      tl.to(menuRef.current, {
        xPercent: 100,
        duration: 0.5,
        ease: "power3.in"
      }, 0.2)
      .set(menuRef.current, { visibility: "hidden" })

      // Hide overlay
      tl.to(overlayRef.current, {
        opacity: 0,
        duration: 0.4,
        ease: "power2.in"
      }, 0.1)
      .set(overlayRef.current, { visibility: "hidden" })
    }

    return () => tl.kill()
  }, [isOpen])

  const addToRefs = (el) => {
    if (el && !menuItemsRef.current.includes(el)) {
      menuItemsRef.current.push(el)
    }
  }

  return (
    <>
      {/* Menu Button - Mobile Only */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-6 right-6 z-50 flex h-12 w-12 flex-col items-center justify-center gap-1.5 backdrop-blur-md transition-colors rounded-md"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
      >
        <span
          ref={topLineRef}
          className="block h-0.5 w-5 origin-center bg-red-500"
        />
        <span
          ref={middleLineRef}
          className="block h-0.5 w-5 origin-center bg-red-500"
        />
        <span
          ref={bottomLineRef}
          className="block h-0.5 w-5 origin-center bg-red-500"
        />
      </button>

      {/* Overlay */}
      <div
        ref={overlayRef}
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm"
        aria-hidden="true"
      />

      {/* Sidebar Menu */}
      <nav
        ref={menuRef}
        className="fixed top-0 right-0 z-40 flex h-full w-full flex-col bg-[#F2F2F2] md:w-[480px]"
        aria-label="Main navigation"
      >
        {/* Decorative top border */}
        <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        
        <div ref={menuContentRef} className="flex h-full flex-col justify-between px-8 py-24 md:px-12">
          {/* Main Navigation */}
          <div className="space-y-1">
            <p
              ref={addToRefs}
              className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-black/40"
            >
              Menu
            </p>
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                ref={addToRefs}
                className="group flex items-center justify-between py-2"
                onClick={() => setIsOpen(false)}
              >
                <span className="text-3xl font-light tracking-tight text-black transition-colors group-hover:text-black/60">
                  {item.label}
                </span>
                {item.tag && (
                  <span className="rounded border border-white/20 px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-black/40">
                    {item.tag}
                  </span>
                )}
              </Link>
            ))}
            
            {/* CTA Button */}
            {ctaLink && (
              <Link
                href={ctaLink.href}
                ref={addToRefs}
                className="mt-8 inline-block border border-black/30 px-6 py-3 text-sm font-bold uppercase tracking-[0.2em] text-black transition-all duration-300 hover:border-red-500 hover:bg-red-500"
                onClick={() => setIsOpen(false)}
              >
                {ctaLink.label}
              </Link>
            )}
          </div>

          {/* Bottom Section */}
          <div className="space-y-8">
            {/* Social Links */}
            <div>
              <p
                ref={addToRefs}
                className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-black/40"
              >
                Connect
              </p>
              <div className="flex gap-6">
                {socialLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    ref={addToRefs}
                    className="text-sm font-medium text-black/60 transition-colors hover:text-black"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div ref={addToRefs} className="flex items-center justify-between border-t border-white/10 pt-6">
              <p className="text-xs text-black/30">
                ©2024
              </p>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                <span className="text-xs text-black/50">Online</span>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative side gradient */}
        <div className="absolute top-0 left-0 h-full w-px bg-gradient-to-b from-transparent via-white/10 to-transparent" />
      </nav>
    </>
  )
}
