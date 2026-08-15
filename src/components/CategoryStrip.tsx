"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Leaf, Sparkles, Wheat, Circle, Bean, Flower2, Gift, type LucideIcon } from "lucide-react";

interface CategoryStripProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

interface CategoryItem {
  id: string;
  name: string;
  icon: LucideIcon;
  description: string;
}

const categories: CategoryItem[] = [
  { id: "all", name: "All Purveyance", icon: Leaf, description: "Our entire premium collection" },
  { id: "almonds", name: "Kesar Almonds", icon: Sparkles, description: "Mamra & Saffron infused" },
  { id: "cashews", name: "Konkan Cashews", icon: Wheat, description: "Buttery & spiced W180s" },
  { id: "pistachios", name: "Salted Pistachios", icon: Circle, description: "Naturally open jumbo shells" },
  { id: "dates", name: "Royal Dates", icon: Bean, description: "Plump & caramel Medjools" },
  { id: "mixes", name: "Gourmet Mixes", icon: Flower2, description: "Artisanal trail blends" },
  { id: "gifts", name: "Curated Gifts", icon: Gift, description: "Botanical gift boxes" },
];

export default function CategoryStrip({ activeCategory, onCategoryChange }: CategoryStripProps) {
  const prefersReducedMotion = useReducedMotion();
  const PREMIUM_EASE = [0.22, 1, 0.36, 1] as const;
  const renderedCategories = prefersReducedMotion ? categories : [...categories, ...categories];

  const containerVariants = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: { staggerChildren: prefersReducedMotion ? 0 : 0.08, delayChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 1, y: 0 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: PREMIUM_EASE } },
  };

  return (
    <div className="w-full py-10 bg-brand-light/20 border-b border-brand-muted/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center mb-8 space-y-2">
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-brand-accent">
            Curated Categories
          </span>
          <h2 className="serif-header text-3xl font-medium text-brand-primary">
            Browse by Natural Harvest
          </h2>
          <div className="w-12 h-[1px] bg-brand-accent mx-auto mt-3" />
        </div>

        {/* Constant category marquee */}
        <motion.div
          variants={containerVariants}
          initial={false}
          animate="show"
          className="overflow-hidden pb-4 px-4 lg:px-0"
        >
          <motion.div
            className={cn(
              "flex w-max items-center gap-4",
              !prefersReducedMotion && "category-marquee-track"
            )}
          >
          {renderedCategories.map((cat, index) => {
            const isActive = activeCategory === cat.id;
            const Icon = cat.icon;
            const copyIndex = Math.floor(index / categories.length);
            return (
              <motion.button
                variants={cardVariants}
                key={`${copyIndex}-${cat.id}`}
                onClick={() => onCategoryChange(cat.id)}
                className="hoverable-btn flex-shrink-0 focus:outline-none"
              >
                <motion.div
                  whileHover={prefersReducedMotion ? {} : { y: -6, scale: 1.02, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)" }}
                  transition={
                    isActive && !prefersReducedMotion
                      ? { repeat: Infinity, duration: 3, ease: "easeInOut" }
                      : { type: "spring", stiffness: 400, damping: 25 }
                  }
                  className={cn(
                    "w-44 p-5 rounded-lg border text-left transition-all duration-300 relative overflow-hidden",
                    isActive
                      ? "bg-brand-primary border-brand-primary text-brand-bg shadow-md"
                      : "bg-brand-bg border-brand-muted/40 text-brand-primary hover:border-brand-accent/60"
                  )}
                  animate={isActive && !prefersReducedMotion ? {
                    boxShadow: ["0px 4px 10px rgba(0,0,0,0.1)", "0px 4px 20px rgba(212,175,55,0.15)", "0px 4px 10px rgba(0,0,0,0.1)"]
                  } : {}}
                >
                  {/* Subtle leaf/organic background motif for active card */}
                  {isActive && (
                    <div className="absolute right-[-10px] bottom-[-10px] opacity-10 pointer-events-none">
                      <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C12 2 12 8 17 10C15 9 13 9 12 11C11 9 9 9 7 10C12 8 12 2 12 2Z" />
                      </svg>
                    </div>
                  )}

                  <div className="mb-3">
                    <Icon className="w-7 h-7" strokeWidth={1.5} />
                  </div>
                  
                  <h3 className="serif-header font-semibold text-base leading-tight">
                    {cat.name}
                  </h3>
                  
                  <p
                    className={cn(
                      "text-[10px] mt-1 line-clamp-2 leading-relaxed font-sans",
                      isActive ? "text-brand-light/80" : "text-brand-primary/60"
                    )}
                  >
                    {cat.description}
                  </p>

                  {/* Active Border Bar */}
                  {isActive && (
                    <motion.div
                      layoutId={copyIndex === 0 ? "activeCategoryIndicator" : undefined}
                      className="absolute bottom-0 left-0 right-0 h-1 bg-brand-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </motion.div>
              </motion.button>
            );
          })}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
