"use client";

import React, { useState, useMemo } from "react";
import { products } from "@/data/products";
import ProductCard from "./ui/ProductCard";
import { SlidersHorizontal, ArrowUpDown, X } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

interface ProductGridProps {
  selectedCategory: string;
  searchQuery: string;
}

const PREMIUM_EASE = [0.22, 1, 0.36, 1] as const;

function CountUp({ to }: { to: number }) {
  return <>{to}</>;
}

function FloatingSilhouettes() {
  const prefersReducedMotion = useReducedMotion();
  const shapes = [
    { top: "-10%", left: "10%", scale: 1.5, rotate: 15, delay: 0, duration: 6, path: "M12 2C12 2 12 8 17 10C15 9 13 9 12 11C11 9 9 9 7 10C12 8 12 2 12 2Z" },
    { top: "60%", left: "20%", scale: 1, rotate: -20, delay: 1, duration: 7, path: "M10 2C6 2 2 6 2 10C2 14 6 18 10 18C14 18 18 14 18 10" },
    { top: "10%", left: "70%", scale: 1.2, rotate: 45, delay: 2, duration: 8, path: "M7 10C7 10 9 6 12 6C15 6 17 10 17 10C17 10 14 13 12 13C10 13 7 10 7 10Z" },
    { top: "40%", left: "85%", scale: 0.8, rotate: -15, delay: 0.5, duration: 5, path: "M12 2C12 2 12 8 17 10C15 9 13 9 12 11C11 9 9 9 7 10C12 8 12 2 12 2Z" },
    { top: "80%", left: "55%", scale: 1.1, rotate: 80, delay: 1.5, duration: 9, path: "M7 10C7 10 9 6 12 6C15 6 17 10 17 10C17 10 14 13 12 13C10 13 7 10 7 10Z" }
  ];

  if (prefersReducedMotion) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 hidden md:block">
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          initial={false}
          animate={{ opacity: 0.12 }}
          transition={{ duration: 0.2 }}
          className="absolute text-brand-primary"
          style={{ top: shape.top, left: shape.left }}
        >
          <motion.svg
            width="40" height="40" viewBox="0 0 24 24" fill="currentColor"
            animate={{ 
              y: [0, -15, 0], 
              x: [0, 10, 0], 
              rotate: [shape.rotate, shape.rotate + 15, shape.rotate] 
            }}
            transition={{ 
              duration: shape.duration, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }}
            style={{ transform: `scale(${shape.scale})` }}
          >
            <path d={shape.path} />
          </motion.svg>
        </motion.div>
      ))}
    </div>
  );
}

export default function ProductGrid({ selectedCategory, searchQuery }: ProductGridProps) {
  const [sortBy, setSortBy] = useState<string>("popular");
  const [appliedMaxPrice, setAppliedMaxPrice] = useState<number>(3500);
  const [previewMaxPrice, setPreviewMaxPrice] = useState<number>(3500);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // Category Filter
        const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
        
        // Search Filter
        const matchesSearch =
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.origin.toLowerCase().includes(searchQuery.toLowerCase());
        
        // Price Filter (Use applied for actual grid reflow)
        const matchesPrice = product.price <= appliedMaxPrice;

        return matchesCategory && matchesSearch && matchesPrice;
      })
      .sort((a, b) => {
        // Sorting logic
        if (sortBy === "price-low") return a.price - b.price;
        if (sortBy === "price-high") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        return 0; // default/popularity (using natural order)
      });
  }, [selectedCategory, searchQuery, sortBy, appliedMaxPrice]);

  const handleResetFilters = () => {
    setAppliedMaxPrice(3500);
    setPreviewMaxPrice(3500);
    setSortBy("popular");
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  return (
    <div id="products" className="py-10 sm:py-16 md:py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Toolbar: Search Indicators, Filter Actions */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between pb-6 border-b border-brand-muted/40 gap-4 relative">
          <FloatingSilhouettes />
          
          <div className="space-y-1 relative z-10">
            <h2 className="serif-header text-2xl font-semibold text-brand-primary flex gap-x-[0.25em] flex-wrap relative inline-block">
              {(selectedCategory === "all" ? "The Full Pantry" : `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)} Collection`).split(" ").map((w, i) => (
                <motion.span 
                  key={i} 
                  initial={{ opacity: 1, y: 0 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.04, ease: PREMIUM_EASE }}
                >
                  {w}
                </motion.span>
              ))}
              {/* Gold underline */}
              <motion.div 
                initial={{ scaleX: 1 }} 
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, ease: PREMIUM_EASE }}
                className="absolute -bottom-2 left-0 right-0 h-[2px] bg-brand-accent origin-left"
              />
            </h2>
            <p className="sans-body text-xs text-brand-primary/50 pt-2">
              Showing <CountUp to={filteredProducts.length} /> premium selections
            </p>
          </div>

          <div className="flex items-center space-x-4 self-end md:self-auto relative z-10">
            {/* Price Filter Slider (Desktop) */}
            <div className="hidden md:flex items-center space-x-3 bg-brand-light/30 px-4 py-2 rounded-md border border-brand-muted/30">
              <span className="sans-body text-xs font-semibold text-brand-primary/60">Max Price:</span>
              <input
                type="range"
                min="400"
                max="3500"
                step="100"
                value={previewMaxPrice}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setPreviewMaxPrice(val);
                  if (prefersReducedMotion) setAppliedMaxPrice(val); // Instant feedback for reduced motion
                }}
                onMouseUp={() => !prefersReducedMotion && setAppliedMaxPrice(previewMaxPrice)}
                onTouchEnd={() => !prefersReducedMotion && setAppliedMaxPrice(previewMaxPrice)}
                className="w-32 accent-brand-secondary h-1 bg-brand-muted rounded-lg appearance-none cursor-pointer"
              />
              <span className="serif-header text-sm font-semibold text-brand-primary">
                ₹{previewMaxPrice}
              </span>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center space-x-2 bg-brand-light/30 px-3 py-2 rounded-md border border-brand-muted/30">
              <ArrowUpDown className="w-4 h-4 text-brand-primary/50" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs font-semibold text-brand-primary focus:outline-none cursor-pointer"
              >
                <option value="popular">Popularity</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="md:hidden flex items-center space-x-2 bg-brand-light/30 px-3 py-2 rounded-md border border-brand-muted/30 text-xs font-semibold text-brand-primary min-h-[44px]"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Mobile Filters Dropdown panel */}
        <AnimatePresence>
          {showMobileFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-b border-brand-muted/40 py-4 space-y-4"
            >
              <div className="flex flex-col space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase text-brand-primary/70">Max Price</span>
                  <span className="serif-header text-sm font-bold text-brand-primary">₹{previewMaxPrice}</span>
                </div>
                <input
                  type="range"
                  min="400"
                  max="3500"
                  step="100"
                  value={previewMaxPrice}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setPreviewMaxPrice(val);
                    if (prefersReducedMotion) setAppliedMaxPrice(val);
                  }}
                  onMouseUp={() => !prefersReducedMotion && setAppliedMaxPrice(previewMaxPrice)}
                  onTouchEnd={() => !prefersReducedMotion && setAppliedMaxPrice(previewMaxPrice)}
                  className="w-full accent-brand-secondary h-1 bg-brand-muted rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Filters Active Row */}
        {(appliedMaxPrice < 3500 || sortBy !== "popular") && (
          <div className="flex items-center space-x-2 mt-4 text-xs">
            <span className="text-brand-primary/50">Active Filters:</span>
            {appliedMaxPrice < 3500 && (
              <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-brand-light rounded-sm text-brand-primary border border-brand-muted/30">
                <span>Under ₹{appliedMaxPrice}</span>
                <button onClick={() => { setAppliedMaxPrice(3500); setPreviewMaxPrice(3500); }} className="hover:text-brand-accent p-1 -mr-1">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            {sortBy !== "popular" && (
              <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 bg-brand-light rounded-sm text-brand-primary border border-brand-muted/30">
                <span>Sorted</span>
                <button onClick={() => setSortBy("popular")} className="hover:text-brand-accent p-1 -mr-1">
                  <X className="w-3 h-3" />
                </button>
              </span>
            )}
            <button
              onClick={handleResetFilters}
              className="text-[10px] uppercase font-bold text-brand-secondary hover:text-brand-accent transition-colors ml-2 p-2"
            >
              Clear All
            </button>
          </div>
        )}

        {/* Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8 mt-6 sm:mt-10"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => {
                const isFaded = !prefersReducedMotion && product.price > previewMaxPrice;
                return (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 1, scale: 1 }}
                    animate={{ opacity: isFaded ? 0.3 : 1, scale: isFaded ? 0.98 : 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="text-center py-20 bg-brand-light/10 rounded-lg border border-dashed border-brand-muted mt-10">
            <p className="serif-header text-xl text-brand-primary/60">
              No harvests match your query.
            </p>
            <p className="sans-body text-xs text-brand-primary/40 mt-1">
              Try adjusting your search criteria or price sliders.
            </p>
            <button
              onClick={handleResetFilters}
              className="mt-6 px-6 py-2.5 bg-brand-secondary hover:bg-brand-primary text-brand-bg text-xs font-semibold tracking-wider uppercase rounded-md transition-colors"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
