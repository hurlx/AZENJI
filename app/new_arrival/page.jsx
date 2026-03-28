"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link"; // Better than <a> for Next.js
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createClient } from '../utils/supabase/client';

gsap.registerPlugin(ScrollTrigger);

export default function AzukiNewArrivals() {
  const containerRef = useRef(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Initialize Supabase
  const supabase = createClient();

  // --- 1. FETCH DATA ---
  useEffect(() => {
    const fetchNewArrivals = async () => {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('isNew', true) // <--- The Filter
          .limit(4); // Optional: Limit to 4 items for layout balance

        if (error) throw error;
        setProducts(data || []);
      } catch (error) {
        console.error("Error fetching new arrivals:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNewArrivals();
  }, [supabase]);

  // --- 2. ANIMATIONS ---
  useEffect(() => {
    // Only animate if not loading and products exist
    if (loading || products.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".product-card",
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [loading, products]);

  return (
    <section ref={containerRef} className="bg-white text-black py-24 px-4 md:px-8 font-mono select-none">
      <div className="max-w-[1600px] mx-auto">
        
        {/* --- HEADER --- */}
        <div className="flex items-end justify-between mb-12 border-b border-black/10 pb-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-2">
              New Arrivals
            </h2>
            <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">
              Spring 2025 Collection // Drop 01
            </p>
          </div>
          
          <Link href="/shop" className="hidden md:block group text-xs font-bold uppercase tracking-widest hover:text-red-600 transition-colors">
            View All Products
            <span className="inline-block ml-1 group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        {/* --- LOADING STATE --- */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 aspect-[3/4] w-full mb-4"></div>
                <div className="h-4 bg-gray-200 w-2/3 mb-2"></div>
                <div className="h-4 bg-gray-200 w-1/4"></div>
              </div>
            ))}
          </div>
        )}

        {/* --- PRODUCT GRID --- */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {products.map((product) => (
              <Link key={product.id} href={`/shop/${product.id}`} className="product-card group cursor-pointer flex flex-col">
                
                {/* IMAGE CONTAINER (3:4 Aspect Ratio) */}
                <div className="relative w-full aspect-[3/4] overflow-hidden bg-[#F4F3F1] mb-5">
                  
                  {/* New Badge (Since we filtered by isNew, this is always true here) */}
                  <div className="absolute top-0 left-0 z-20 bg-red-600 text-white text-[10px] font-bold px-3 py-1.5 uppercase tracking-widest">
                    New Drop
                  </div>
                  
                  {/* Status Badge (if Sold Out) */}
                  {product.status === "Sold Out" && (
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 bg-black text-white text-xs font-bold px-4 py-2 uppercase tracking-widest border border-white">
                      Sold Out
                    </div>
                  )}

                  {/* Primary Image (Mapped from 'image1') */}
                  {product.image1 && (
                    <Image
                      src={product.image1}
                      alt={product.title}
                      fill
                      className={`object-cover transition-opacity duration-500 z-10 ${
                        product.status === "Sold Out" ? "opacity-50" : "opacity-100 group-hover:opacity-0"
                      }`}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                  )}

                  {/* Secondary Image (Mapped from 'image2') */}
                  {product.image2 ? (
                    <Image
                      src={product.image2}
                      alt={`${product.title} Back`}
                      fill
                      className="object-cover absolute inset-0 z-0 scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gray-200 z-0" />
                  )}
                </div>

                {/* PRODUCT INFO */}
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-start">
                    <h3 className="text-sm font-bold uppercase tracking-tight group-hover:text-red-600 transition-colors">
                      {product.title}
                    </h3>
                    <span className="text-sm font-bold text-gray-400">
                      ${product.price}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                     {/* Status Dot */}
                     <span className={`w-2 h-2 rounded-full ${
                        product.status === "Available" ? "bg-green-500" : 
                        product.status === "Sold Out" ? "bg-gray-300" : "bg-orange-400"
                     }`} />
                     <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">
                       {product.status || "Available"}
                     </span>
                  </div>
                </div>

              </Link>
            ))}
          </div>
        )}

        {/* Empty State check */}
        {!loading && products.length === 0 && (
            <div className="py-12 text-center text-gray-400 uppercase font-bold tracking-widest text-xs">
                No new arrivals at the moment.
            </div>
        )}

        {/* Mobile "View All" Link */}
        <div className="mt-12 md:hidden flex justify-center">
            <Link href="/shop" className="border border-black px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors">
                View All
            </Link>
        </div>

      </div>
    </section>
  );
};