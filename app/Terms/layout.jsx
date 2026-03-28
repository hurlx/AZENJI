"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { gsap } from "gsap"

const MENU = [
  { id: "Ownership", label: "1. Ownership", href: "/Terms/Ownership" },
  { id: "License", label: "2. License", href: "/Terms/License" },
  { id: "Restrictions", label: "3. Restrictions", href: "/Terms/Restrictions" },
]

export default function TermsLayout({ children }) {
  const pathname = usePathname()
  const containerRef = useRef(null)
  const contentRef = useRef(null)

  // GSAP entrance animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.2 }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={containerRef} className="min-h-screen bg-white text-black font-mono">
      {/* Top Bar */}
      <div className="border-b border-black/10 px-6 py-4 md:px-12" />

      <div ref={contentRef} className="mx-auto flex max-w-[1400px] flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-full border-b border-black/10 px-6 py-6 md:sticky md:top-0 md:h-screen md:w-72 md:border-r md:border-b-0 md:px-8 md:py-12">
          <h1 className="mb-1 text-xl font-black uppercase tracking-tighter text-black">
            Terms of Service
          </h1>
          <p className="mb-8 text-[10px] font-bold uppercase tracking-widest text-black/40">
            Updated January 12, 2024
          </p>

          {/* Section nav */}
          <nav className="flex gap-2 overflow-x-auto md:flex-col md:gap-0 md:overflow-visible">
            {MENU.map((item) => {
              const isActive = pathname === item.href

              return isActive ? (
                <span
                  key={item.id}
                  className="flex w-full shrink-0 cursor-default items-center justify-between whitespace-nowrap rounded-sm bg-black px-3 py-3 text-left text-white md:whitespace-normal"
                  aria-current="page"
                >
                  <span className="text-[11px] font-bold uppercase tracking-widest">
                    {item.label}
                  </span>
                  <span className="ml-3 hidden h-1.5 w-1.5 rounded-full bg-red-500 md:block" />
                </span>
              ) : (
                <Link
                  key={item.id}
                  href={item.href}
                  className="flex w-full shrink-0 items-center whitespace-nowrap rounded-sm px-3 py-3 text-left text-black/50 transition-all duration-200 hover:bg-black/5 hover:text-black md:whitespace-normal"
                >
                  <span className="text-[11px] font-bold uppercase tracking-widest">
                    {item.label}
                  </span>
                </Link>
              )
            })}
          </nav>

          {/* Back link */}
          <div className="mt-10 hidden md:block">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-black/40 transition-colors hover:text-black"
            >
              <span>{"<-"}</span>
              <span>Back to Home</span>
            </Link>
          </div>
        </aside>

        {/* Content area - shows the selected sub-page */}
        <main className="flex-1 px-6 py-8 md:px-12 md:py-12">
          <div className="max-w-none">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
