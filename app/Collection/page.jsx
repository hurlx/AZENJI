"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiSearch, FiFilter, FiGrid, FiChevronDown, FiX, FiLoader } from "react-icons/fi";
import { createClient } from "../utils/supabase/client";

// Register GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);
const supabase = createClient();

// --- TYPE DEFINITIONS (for Supabase integration) ---
// These match what your Supabase tables should look like

/*
Supabase Table Schema:

-- Items table
CREATE TABLE items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  type TEXT,
  category TEXT,
  image_url TEXT NOT NULL,
  price DECIMAL(10,2),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Categories/Filters table
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
*/

// --- PLACEHOLDER DATA (Remove when connecting to Supabase) ---
const PLACEHOLDER_ITEMS = [
  { id: "1", name: "Item #3421", type: "Spirit", category: "Special", image_url: "https://images.unsplash.com/photo-1620641788421-7f1c33858536?q=80&w=600", price: 29.99 },
  { id: "2", name: "Item #9999", type: "Human", category: "Winter", image_url: "https://images.unsplash.com/photo-1634926878768-2a5b3c426d49?q=80&w=600", price: 39.99 },
  { id: "3", name: "Item #1234", type: "Blue", category: "Summer", image_url: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=600", price: 49.99 },
  { id: "4", name: "Item #8888", type: "Red", category: "Group", image_url: "https://images.unsplash.com/photo-1635488640163-e5f6782cda6e?q=80&w=600", price: 59.99 },
  { id: "5", name: "Item #4444", type: "Human", category: "Special", image_url: "https://images.unsplash.com/photo-1608889825103-eb5ed706fc64?q=80&w=600", price: 69.99 },
  { id: "6", name: "Item #1111", type: "Spirit", category: "Winter", image_url: "https://images.unsplash.com/photo-1618172193763-c511deb635ca?q=80&w=600", price: 79.99 },
  { id: "7", name: "Item #5678", type: "Blue", category: "Summer", image_url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600", price: 89.99 },
  { id: "8", name: "Item #2222", type: "Red", category: "Group", image_url: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?q=80&w=600", price: 99.99 },
  { id: "9", name: "Item #3333", type: "Human", category: "Special", image_url: "https://images.unsplash.com/photo-1614726365723-49cfae927827?q=80&w=600", price: 109.99 },
  { id: "10", name: "Item #7777", type: "Spirit", category: "Winter", image_url: "https://images.unsplash.com/photo-1549488497-2871239c0587?q=80&w=600", price: 119.99 },
  { id: "11", name: "Item #5555", type: "Blue", category: "Summer", image_url: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=600", price: 129.99 },
  { id: "12", name: "Item #6666", type: "Red", category: "Group", image_url: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=600", price: 139.99 },
];

const PLACEHOLDER_CATEGORIES = [
  { id: "all", name: "ALL", slug: "all" },
  { id: "1", name: "Special", slug: "special" },
  { id: "2", name: "Winter", slug: "winter" },
  { id: "3", name: "Summer", slug: "summer" },
  { id: "4", name: "Group", slug: "group" },
];

// --- SORT OPTIONS ---
const SORT_OPTIONS = [
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
  { value: "name_asc", label: "Name A-Z" },
  { value: "name_desc", label: "Name Z-A" },
  { value: "price_low", label: "Price: Low to High" },
  { value: "price_high", label: "Price: High to Low" },
];

const Collection = ({
    
  // Data props - these will come from Supabase
  initialItems = null,
  initialCategories = null,
  
  // Fetching functions - pass these from parent or use server actions
  fetchItems = null,
  fetchCategories = null,
  
  // Pagination
  itemsPerPage = 12,
  
  // Callbacks
  onItemClick = null,
  
  // Customization
  title = "The Collection",
  showPrice = false,
  gridCols = { sm: 2, md: 3, xl: 4 },
}) => {
  const containerRef = useRef(null);
  const gridRef = useRef(null);

  // --- STATE ---
  const [items, setItems] = useState(initialItems || []);
  const [categories, setCategories] = useState(initialCategories || []);
  const [filteredItems, setFilteredItems] = useState([]);
  
  // Loading & Error states
  const [isLoading, setIsLoading] = useState(!initialItems);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState(null);
  
  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeFilters, setActiveFilters] = useState([]); // Array of { type, value } objects
  const [sortBy, setSortBy] = useState("newest");
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  
  // Pagination
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  // --- DATA FETCHING ---
  const loadItems = useCallback(async (resetPage = false) => {
    if (fetchItems) {
      // Use provided fetch function (Supabase)
      try {
        setIsLoading(resetPage);
        setIsLoadingMore(!resetPage);
        setError(null);
        
        const currentPage = resetPage ? 1 : page;
        const result = await fetchItems({
          page: currentPage,
          limit: itemsPerPage,
          category: activeCategory !== "all" ? activeCategory : null,
          search: searchQuery,
          sortBy,
          filters: activeFilters,
        });
        
        if (resetPage) {
          setItems(result.data);
          setPage(1);
        } else {
          setItems(prev => [...prev, ...result.data]);
        }
        
        setTotalCount(result.count || result.data.length);
        setHasMore(result.data.length === itemsPerPage);
      } catch (err) {
        setError(err.message || "Failed to load items");
      } finally {
        setIsLoading(false);
        setIsLoadingMore(false);
      }
    } else {
      // Use placeholder data
      setItems(PLACEHOLDER_ITEMS);
      setTotalCount(PLACEHOLDER_ITEMS.length);
      setIsLoading(false);
      setHasMore(false);
    }
  }, [fetchItems, page, itemsPerPage, activeCategory, searchQuery, sortBy, activeFilters]);

  const loadCategories = useCallback(async () => {
    if (fetchCategories) {
      try {
        const result = await fetchCategories();
        setCategories([{ id: "all", name: "ALL", slug: "all" }, ...result]);
      } catch (err) {
        console.error("Failed to load categories:", err);
      }
    } else {
      setCategories(PLACEHOLDER_CATEGORIES);
    }
  }, [fetchCategories]);

  // Initial load
  useEffect(() => {
    loadCategories();
    loadItems(true);
  }, []);

  // Reload when filters change
  useEffect(() => {
    loadItems(true);
  }, [activeCategory, searchQuery, sortBy, activeFilters]);

  // --- FILTERING & SORTING (Client-side for placeholder data) ---
  useEffect(() => {
    let result = [...items];
    
    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(item => 
        item.name.toLowerCase().includes(query) ||
        item.type?.toLowerCase().includes(query)
      );
    }
    
    // Category filter
    if (activeCategory !== "all") {
      result = result.filter(item => 
        item.category?.toLowerCase() === activeCategory.toLowerCase()
      );
    }
    
    // Active filters
    activeFilters.forEach(filter => {
      result = result.filter(item => 
        item[filter.type]?.toLowerCase() === filter.value.toLowerCase()
      );
    });
    
    // Sorting (only for placeholder data - Supabase handles this server-side)
    if (!fetchItems) {
      switch (sortBy) {
        case "oldest":
          result.sort((a, b) => a.id.localeCompare(b.id));
          break;
        case "name_asc":
          result.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case "name_desc":
          result.sort((a, b) => b.name.localeCompare(a.name));
          break;
        case "price_low":
          result.sort((a, b) => (a.price || 0) - (b.price || 0));
          break;
        case "price_high":
          result.sort((a, b) => (b.price || 0) - (a.price || 0));
          break;
        default: // newest
          result.sort((a, b) => b.id.localeCompare(a.id));
      }
    }
    
    setFilteredItems(result);
  }, [items, searchQuery, activeCategory, sortBy, activeFilters, fetchItems]);

  // --- HANDLERS ---
  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleCategoryChange = (slug) => {
    setActiveCategory(slug);
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    setShowSortDropdown(false);
  };

  const addFilter = (type, value) => {
    if (!activeFilters.find(f => f.type === type && f.value === value)) {
      setActiveFilters(prev => [...prev, { type, value }]);
    }
  };

  const removeFilter = (type, value) => {
    setActiveFilters(prev => prev.filter(f => !(f.type === type && f.value === value)));
  };

  const clearAllFilters = () => {
    setActiveFilters([]);
    setActiveCategory("all");
    setSearchQuery("");
  };

  const handleLoadMore = () => {
    setPage(prev => prev + 1);
    loadItems(false);
  };

  const handleItemClick = (item) => {
    if (onItemClick) {
      onItemClick(item);
    }
  };

  // Get category counts
  const getCategoryCount = (slug) => {
    if (slug === "all") return items.length;
    return items.filter(item => item.category?.toLowerCase() === slug.toLowerCase()).length;
  };

  // --- GSAP ANIMATION ---
  useEffect(() => {
    if (isLoading || filteredItems.length === 0) return;
    
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".collection-card",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 80%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [isLoading, filteredItems]);

  // --- GRID CLASSES ---
  const gridClasses = `grid grid-cols-${gridCols.sm} md:grid-cols-${gridCols.md} xl:grid-cols-${gridCols.xl} gap-4 md:gap-6`;

  return (
    <div ref={containerRef} className="min-h-screen py-24 bg-white text-black font-mono">
      
      {/* --- HEADER SECTION --- */}
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between px-6 py-4 max-w-[1800px] mx-auto">
          
          {/* Left: Title & Count */}
          <div className="flex items-center gap-4 mb-4 md:mb-0">
            <h1 className="text-2xl font-black uppercase tracking-tighter">{title}</h1>
            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest pt-1">
              {isLoading ? "Loading..." : `${filteredItems.length} Items`}
            </span>
          </div>

          {/* Right: Controls */}
          <div className="flex items-center gap-3">
            {/* Search */}
            <div className="relative group hidden md:block">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-hover:text-black transition-colors" />
              <input 
                type="text" 
                placeholder="Search Item.." 
                value={searchQuery}
                onChange={handleSearch}
                className="pl-9 pr-4 py-2 bg-[#F4F3F1] text-xs font-bold uppercase tracking-widest rounded-sm focus:outline-none focus:bg-gray-100 w-40 transition-colors placeholder:text-gray-400"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black"
                >
                  <FiX size={14} />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setShowSortDropdown(!showSortDropdown)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-200 hover:border-black transition-colors text-xs font-bold uppercase tracking-widest"
              >
                <span>Sort: {SORT_OPTIONS.find(o => o.value === sortBy)?.label}</span>
                <FiChevronDown className={`transition-transform ${showSortDropdown ? "rotate-180" : ""}`} />
              </button>
              
              {showSortDropdown && (
                <div className="absolute top-full right-0 mt-1 bg-white border border-gray-200 shadow-lg z-50 min-w-[180px]">
                  {SORT_OPTIONS.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleSortChange(option.value)}
                      className={`w-full text-left px-4 py-2 text-xs font-bold uppercase tracking-widest hover:bg-gray-50 transition-colors ${
                        sortBy === option.value ? "bg-gray-100 text-red-600" : ""
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            {/* Grid Toggle */}
            <button className="p-2 border border-gray-200 hover:border-black text-gray-500 hover:text-black transition-colors">
              <FiGrid size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* --- MAIN CONTENT SPLIT --- */}
      <div className="flex max-w-[1800px] mx-auto">
        
        {/* --- LEFT SIDEBAR (FILTERS) --- */}
        <aside className="hidden lg:block w-64 h-[calc(100vh-80px)] sticky top-[80px] overflow-y-auto px-6 py-8 border-r border-gray-100 scrollbar-hide">
          <div className="flex items-center justify-between mb-6">
            <span className="text-xs font-black uppercase tracking-widest">Collections</span>
            <FiFilter className="text-gray-400" />
          </div>

          {/* Filter Categories */}
          <div className="space-y-1">
            {categories.map((category) => (
              <button 
                key={category.id} 
                onClick={() => handleCategoryChange(category.slug)}
                className={`group flex items-center justify-between py-3 cursor-pointer border-b border-gray-50 hover:bg-gray-50 px-2 -mx-2 rounded-sm transition-colors w-full text-left ${
                  activeCategory === category.slug ? "bg-gray-100" : ""
                }`}
              >
                <span className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${
                  activeCategory === category.slug ? "text-red-600" : "text-gray-500 group-hover:text-black"
                }`}>
                  {category.name}
                </span>
                <span className={`text-[10px] font-bold transition-colors ${
                  activeCategory === category.slug ? "text-red-600" : "text-gray-300 group-hover:text-red-600"
                }`}>
                  {getCategoryCount(category.slug)}
                </span>
              </button>
            ))}
          </div>
          
          {/* Clear Filters */}
          {(activeFilters.length > 0 || activeCategory !== "all" || searchQuery) && (
            <button 
              onClick={clearAllFilters}
              className="w-full mt-8 py-3 border border-gray-200 text-gray-600 text-[10px] font-bold uppercase tracking-widest hover:border-black hover:text-black transition-colors"
            >
              Clear All Filters
            </button>
          )}
          
          <button className="w-full mt-4 py-3 bg-black text-white text-[10px] font-bold uppercase tracking-widest hover:bg-red-600 transition-colors">
            Coming soon
          </button>
        </aside>

        {/* --- RIGHT GRID --- */}
        <main className="flex-1 px-4 md:px-8 py-8 bg-[#FDFDFD]">
           
          {/* Active Filters (Mobile Scroll) */}
          <div className="lg:hidden flex gap-2 overflow-x-auto pb-6 scrollbar-hide">
            <button className="shrink-0 px-4 py-2 bg-black text-white text-[10px] font-bold uppercase tracking-widest rounded-sm">
              Filters
            </button>
            {activeFilters.map((filter, i) => (
              <button 
                key={i} 
                onClick={() => removeFilter(filter.type, filter.value)}
                className="shrink-0 px-4 py-2 border border-gray-200 text-gray-600 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap hover:border-red-500"
              >
                {filter.type}: {filter.value} <span className="ml-1 text-red-500">×</span>
              </button>
            ))}
          </div>

          {/* Loading State */}
          {isLoading && (
            <div className="flex items-center justify-center py-20">
              <FiLoader className="animate-spin text-gray-400" size={32} />
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <p className="text-red-600 font-bold mb-4">{error}</p>
              <button 
                onClick={() => loadItems(true)}
                className="px-6 py-2 border border-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
              >
                Try Again
              </button>
            </div>
          )}

          {/* Empty State */}
          {!isLoading && !error && filteredItems.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <p className="text-gray-500 font-bold mb-4">No items found</p>
              <button 
                onClick={clearAllFilters}
                className="px-6 py-2 border border-black text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* THE GRID */}
          {!isLoading && !error && filteredItems.length > 0 && (
            <div ref={gridRef} className={gridClasses}>
              {filteredItems.map((item) => (
                <div 
                  key={item.id} 
                  onClick={() => handleItemClick(item)}
                  className="collection-card group relative flex flex-col cursor-pointer"
                >
                  {/* Card Image Wrapper */}
                  <div className="relative aspect-square overflow-hidden bg-gray-100 rounded-sm">
                    <Image
                      src={item.image_url || "/placeholder.svg"}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                    />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                    
                    {/* "View" Button appearing on hover */}
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      <span className="bg-white/90 backdrop-blur text-black text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full shadow-lg">
                        View Details
                      </span>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="mt-3 flex justify-between items-start px-1">
                    <div>
                      <h3 className="text-xs font-black uppercase tracking-tight text-gray-900 group-hover:text-red-600 transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                        {item.type}
                      </p>
                      {showPrice && item.price && (
                        <p className="text-xs font-bold text-black mt-1">
                          ${item.price.toFixed(2)}
                        </p>
                      )}
                    </div>
                    {/* Category Badge */}
                    {item.category && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCategoryChange(item.category.toLowerCase());
                        }}
                        className="bg-gray-100 px-1.5 py-0.5 rounded text-[9px] font-bold text-gray-500 hover:bg-red-100 hover:text-red-600 transition-colors"
                      >
                        {item.category}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Load More */}
          {!isLoading && hasMore && filteredItems.length > 0 && (
            <div className="mt-16 flex justify-center">
              <button 
                onClick={handleLoadMore}
                disabled={isLoadingMore}
                className="px-8 py-3 border border-black hover:bg-black hover:text-white transition-all duration-300 text-xs font-bold uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isLoadingMore ? (
                  <>
                    <FiLoader className="animate-spin" />
                    Loading...
                  </>
                ) : (
                  "Load More"
                )}
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Collection;
