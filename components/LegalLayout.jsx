"use client";
import React from "react";
import Link from "next/link";

const LegalLayout = ({ title, lastUpdated, menuItems, children }) => {
  return (
    <div className="min-h-screen bg-[#F4F3F1] text-black font-mono selection:bg-red-200">
      <div className="max-w-[1400px] mx-auto px-6 py-20 flex flex-col lg:flex-row gap-12">
        
        {/* --- LEFT SIDEBAR (Sticky Navigation) --- */}
        <aside className="w-full lg:w-1/4 lg:h-[calc(100vh-160px)] lg:sticky lg:top-20 flex flex-col justify-between">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tighter mb-2">{title}</h1>
            {lastUpdated && (
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-8">
                Last Updated: {lastUpdated}
              </p>
            )}
          </div>

          {/* Footer Link */}
          <div className="hidden lg:block">
             <Link href="/" className="text-[10px] uppercase font-bold tracking-widest text-gray-400 hover:text-black">
               ← Back to Home
             </Link>
          </div>
        </aside>

        {/* --- RIGHT CONTENT (Scrollable) --- */}
        <main className="w-full lg:w-3/4 lg:pl-12">
          <div className="prose prose-sm max-w-none prose-headings:font-black prose-headings:uppercase prose-headings:tracking-tighter prose-p:text-gray-600 prose-a:text-red-600">
            {children}
          </div>
        </main>

      </div>
    </div>
  );
};

export default LegalLayout;