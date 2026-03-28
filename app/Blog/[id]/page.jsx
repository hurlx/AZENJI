"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation"; // Changed from prop to hook for client-side ease
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowLeft, FiTwitter, FiLink } from "react-icons/fi";
import { getPostById } from "@/lib/blogData"; // Import helper

gsap.registerPlugin(ScrollTrigger);

export default function BlogPostPage() {
  const params = useParams(); // Get ID from URL
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const progressBarRef = useRef(null);

  // 1. Fetch Data
  useEffect(() => {
    if (!params.id) return;

    const fetchData = async () => {
      try {
        const data = await getPostById(params.id);
        setPost(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [params.id]);

  // 2. Animations (Run only after post exists)
  useEffect(() => {
    if (loading || !post) return;

    const ctx = gsap.context(() => {
      // Entrance
      const tl = gsap.timeline();
      tl.from(".post-meta", { y: 20, opacity: 0, duration: 0.5, delay: 0.2 })
        .from(".post-title", { y: 50, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.3")
        .from(".post-hero", { scale: 1.05, opacity: 0, duration: 1, ease: "power2.out" }, "-=0.5");

      // Progress Bar
      gsap.to(progressBarRef.current, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "body",
          start: "top top",
          end: "bottom bottom",
          scrub: 0.3,
        },
      });
    });

    return () => ctx.revert();
  }, [loading, post]);

  if (loading) return <div className="h-screen flex items-center justify-center font-mono">LOADING...</div>;
  if (!post) return <div className="h-screen flex items-center justify-center font-mono">POST NOT FOUND</div>;

  return (
    <article className="min-h-screen bg-[#F4F3F1] text-black font-mono selection:bg-red-200">
      
      {/* PROGRESS BAR */}
      <div className="fixed top-0 left-0 w-full h-1 bg-transparent z-50">
        <div ref={progressBarRef} className="h-full bg-red-600 origin-left scale-x-0" />
      </div>

      {/* HEADER */}
      <header className="relative pt-32 pb-12 px-6 md:px-12 max-w-[1400px] mx-auto">
        <Link href="/Blog" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-red-600 transition-colors mb-8 group">
          <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          Back to News
        </Link>

        <div className="post-meta flex flex-wrap gap-4 text-[10px] font-bold uppercase tracking-widest text-red-600 mb-6">
          <span>{post.category}</span>
          <span className="text-gray-300">/</span>
          <span className="text-gray-400">{post.date}</span>
          <span className="text-gray-300">/</span>
          <span className="text-gray-400">By {post.author}</span>
        </div>

        <h1 className="post-title text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.9] mb-12 max-w-5xl">
          {post.title}
        </h1>

        <div className="post-hero relative w-full aspect-[21/9] bg-gray-200 overflow-hidden mb-20">
          <Image src={post.image} alt={post.title} fill className="object-cover" priority />
        </div>
      </header>

      {/* CONTENT */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 pb-32 flex flex-col lg:flex-row gap-12 lg:gap-24">
        
        {/* Sidebar */}
        <aside className="hidden lg:block w-[200px] shrink-0">
          <div className="sticky top-32">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-6">Share Article</span>
            <div className="flex flex-col gap-4">
              <button className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest hover:text-red-600 transition-colors group">
                <FiTwitter size={16} /> <span className="group-hover:translate-x-1 transition-transform">Twitter</span>
              </button>
              <button className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest hover:text-red-600 transition-colors group">
                <FiLink size={16} /> <span className="group-hover:translate-x-1 transition-transform">Copy Link</span>
              </button>
            </div>
          </div>
        </aside>

        {/* Dynamic Blocks */}
        <div className="flex-1 max-w-3xl space-y-8">
          {post.content && post.content.map((block, index) => {
            switch (block.type) {
              case "h3":
                return <h3 key={index} className="text-3xl font-black uppercase tracking-tight mt-12 mb-4">{block.text}</h3>;
              case "quote":
                return <blockquote key={index} className="border-l-4 border-red-600 pl-6 my-12 py-2"><p className="text-2xl font-bold font-serif italic text-gray-900">"{block.text}"</p></blockquote>;
              case "img":
                return (
                  <figure key={index} className="my-12 -mx-4 md:-mx-12">
                    <div className="relative aspect-video bg-gray-100">
                      <Image src={block.src} alt="Visual" fill className="object-cover" />
                    </div>
                    {block.caption && <figcaption className="mt-2 text-center text-[10px] font-bold uppercase tracking-widest text-gray-400">{block.caption}</figcaption>}
                  </figure>
                );
              default:
                return <p key={index} className="text-lg leading-relaxed text-gray-700 font-sans">{block.text}</p>;
            }
          })}
        </div>
      </div>
    </article>
  );
}