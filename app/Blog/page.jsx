"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getAllPosts, getCategories } from "@/lib/blogData"; // Import from our new helper

gsap.registerPlugin(ScrollTrigger);

const AzukiBlog = () => {
  const containerRef = useRef(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true); // Added loading state
  const [activeCategory, setActiveCategory] = useState("All");
  
  const categories = getCategories();

  // 1. Fetch Data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getAllPosts(); // This will be your Supabase call later
        setPosts(data);
      } catch (error) {
        console.error("Failed to fetch posts:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // 2. Run Animations ONLY after data is loaded
  useEffect(() => {
    if (loading) return; // Don't animate if loading

    const ctx = gsap.context(() => {
      // Animate Hero
      gsap.from(".hero-post", {
        y: 50, opacity: 0, duration: 1, ease: "power3.out", delay: 0.2
      });

      // Animate Grid Items
      ScrollTrigger.batch(".blog-card", {
        start: "top 85%",
        onEnter: (elements) => {
          gsap.fromTo(elements, 
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" }
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, [loading, activeCategory]); // Re-run if loading finishes or category changes

  // Filter Logic
  const filteredPosts = activeCategory === "All" 
    ? posts 
    : posts.filter(p => p.category === activeCategory);

  const featuredPost = filteredPosts.find((post) => post.featured);
  const gridPosts = filteredPosts.filter((post) => post.id !== featuredPost?.id);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-[#F4F3F1] font-mono">LOADING...</div>;
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-[#F4F3F1] text-black font-mono selection:bg-red-200">
      
      {/* HEADER */}
      <div className="pt-24 pb-12 px-6 md:px-12 max-w-[1400px] mx-auto">
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">News</h1>
        <div className="w-full border-b border-gray-300"></div>
        
        {/* Category Filter */}
        <div className="flex flex-wrap gap-6 mt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-xs font-bold uppercase tracking-widest transition-colors duration-200 ${
                activeCategory === cat ? "text-red-600" : "text-gray-400 hover:text-black"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 md:px-12 max-w-[1400px] mx-auto pb-24">
        
        {/* HERO POST */}
        {featuredPost && (
          <Link href={`/Blog/${featuredPost.id}`} className="hero-post block group mb-16">
            <div className="relative w-full h-[500px] md:h-[600px] overflow-hidden bg-black mb-6">
              <Image
                src={featuredPost.image}
                alt={featuredPost.title}
                fill
                className="object-cover opacity-90 transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
            </div>
            
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-black pb-6">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-2 text-xs font-bold uppercase tracking-widest text-red-600">
                   <span>{featuredPost.category}</span>
                   <span className="text-gray-300">•</span>
                   <span className="text-gray-400">{featuredPost.date}</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight group-hover:text-red-600 transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="mt-2 text-sm text-gray-600 font-bold max-w-xl">
                  {featuredPost.excerpt}
                </p>
              </div>
              <div className="hidden md:block">
                 <span className="text-xs font-bold uppercase tracking-widest border border-black px-6 py-2 group-hover:bg-black group-hover:text-white transition-all">
                   Read Article
                 </span>
              </div>
            </div>
          </Link>
        )}

        {/* POST GRID */}
        <div className="blog-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {gridPosts.map((post) => (
            <Link key={post.id} href={`/Blog/${post.id}`} className="blog-card group block">
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-200 mb-5">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1">
                   <span className="text-[10px] font-bold uppercase tracking-widest">
                     {post.category}
                   </span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-4 group-hover:border-black transition-colors duration-300">
                <div className="flex justify-between items-center mb-2">
                   <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                     {post.date}
                   </span>
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight leading-tight mb-2 group-hover:text-red-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-xs text-gray-500 font-bold leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>
                <div className="mt-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-black opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 duration-300">
                  <span>Read More</span>
                  <span>→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AzukiBlog;