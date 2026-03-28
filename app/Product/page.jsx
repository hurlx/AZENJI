'use client';

import { useState, useLayoutEffect, useEffect, useRef, useMemo } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createClient } from '../utils/supabase/client';

gsap.registerPlugin(ScrollTrigger);

export default function ShopIndex() {
  const containerRef = useRef(null);
  const [products, setProducts] = useState([]); // Replaces const PRODUCTS
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  // Initialize Supabase
  const supabase = createClient();

  // --- 1. FETCH DATA FROM SUPABASE ---
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('id', { ascending: true });

        if (error) throw error;
        setProducts(data || []);
      } catch (error) {
        console.error('Error fetching products:', error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [supabase]);

  // --- 2. DYNAMIC CATEGORIES ---
  // Automatically extract unique categories from the database data
  const categories = useMemo(() => {
    if (products.length === 0) return ["All"];
    const uniqueCats = [...new Set(products.map((p) => p.category))];
    return ["All", ...uniqueCats];
  }, [products]);

  // --- 3. FILTER LOGIC ---
  const filteredProducts = useMemo(() => {
    return activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);
  }, [activeCategory, products]);

  // --- 4. GSAP ANIMATION ---
  useLayoutEffect(() => {
    // Don't animate if loading or no products
    if (loading) return; 

    const ctx = gsap.context(() => {
      // Kill previous animations to prevent conflicts
      gsap.killTweensOf('.product-card');

      // Animate cards in
      gsap.fromTo('.product-card',
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.6, 
          stagger: 0.1, 
          ease: 'power2.out',
          overwrite: 'auto'
        }
      );
    }, containerRef);
    
    return () => ctx.revert();
  }, [activeCategory, loading, filteredProducts]); // Re-run when filter or data changes

  return (
    <div ref={containerRef} className="min-h-screen bg-white text-black pt-24 pb-20">
      
      {/* --- HEADER & FILTERS --- */}
      <div className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-black/5">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-end md:items-center gap-6">
          
          <div>
            <span className="text-[10px] font-bold tracking-widest uppercase text-gray-400">
              Shop / Collection 01
            </span>
            <h1 className="text-3xl font-black uppercase tracking-tighter mt-1">
              All Products
            </h1>
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 hide-scrollbar">
             {/* Loading State for Categories */}
             {loading && (
               <div className="h-8 w-24 bg-gray-200 animate-pulse rounded" />
             )}

             {/* Dynamic Category Buttons */}
             {!loading && categories.map(cat => (
               <button
                 key={cat}
                 onClick={() => setActiveCategory(cat)}
                 className={`px-4 py-2 text-xs font-bold uppercase tracking-widest border transition-all duration-300 whitespace-nowrap
                   ${activeCategory === cat 
                     ? 'bg-white text-black border-red-500' 
                     : 'bg-transparent text-gray-500 border-gray-200 hover:border-red-500 hover:text-black'
                   }`}
               >
                 {cat}
               </button>
             ))}
          </div>
        </div>
      </div>

      {/* --- PRODUCT GRID --- */}
      <div className="max-w-[1600px] mx-auto px-4 md:px-12 py-12">
        
        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-16">
            {[1,2,3,4].map((i) => (
              <div key={i} className="aspect-[3/4] bg-gray-100 animate-pulse" />
            ))}
          </div>
        )}

        {/* Real Data Grid */}
        {!loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-16">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            
            {/* Empty State */}
            {filteredProducts.length === 0 && (
              <div className="col-span-full py-20 text-center text-gray-400 uppercase tracking-widest font-bold">
                No products found in this category.
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
}

// --- PRODUCT CARD COMPONENT (Unchanged) ---
function ProductCard({ product }) {
  return (
    <div className="product-card group cursor-pointer flex flex-col gap-4">
      
      {/* Image Container */}
      <div className="relative w-full aspect-[3/4] overflow-hidden bg-gray-100">
        
        {/* Badge */}
        {product.status && (
          <div className="absolute top-3 left-3 z-20 bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-black">
            {product.status}
          </div>
        )}

        {/* Primary Image */}
        {product.image1 && (
          <Image
            src={product.image1}
            alt={product.title}
            fill
            className="object-cover transition-opacity duration-500 group-hover:opacity-0 z-10"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        )}
        
        {/* Secondary Image (Hover) */}
        {product.image2 ? (
          <Image
            src={product.image2}
            alt={`${product.title} Alternate`}
            fill
            className="object-cover z-0"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          // Fallback if no second image
          <div className="absolute inset-0 bg-gray-200 z-0 flex items-center justify-center">
            <span className="text-[10px] uppercase">No Alt Image</span>
          </div>
        )}

        {/* Quick Add Overlay (Desktop) */}
        <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20 hidden md:block">
           <button className="w-full bg-black text-white py-3 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-red-600 transition-colors">
             See detail
           </button>
        </div>
      </div>

      {/* Info */}
      <div className="flex flex-col gap-1">
        <div className="flex justify-between items-start">
          <h3 className="text-sm font-bold uppercase tracking-wide group-hover:text-red-600 transition-colors duration-300">
            {product.title}
          </h3>
          <span className="text-sm font-medium text-gray-900">
            ${product.price}
          </span>
        </div>
        <span className="text-[10px] text-gray-400 uppercase tracking-widest">
          {product.category}
        </span>
      </div>

    </div>
  );
}