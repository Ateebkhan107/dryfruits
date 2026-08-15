"use client";

import React, { useLayoutEffect, useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategoryStrip from "@/components/CategoryStrip";
import ProductGrid from "@/components/ProductGrid";
import StorySection from "@/components/StorySection";
import Testimonials from "@/components/Testimonials";
import CartDrawer from "@/components/CartDrawer";
import CheckoutFlow from "@/components/CheckoutFlow";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/ui/CustomCursor";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
  };

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
  };

  return (
    <div className="min-h-screen text-brand-primary selection:bg-brand-secondary selection:text-brand-bg relative z-10">
      {/* Premium Desktop Mouse Follower */}
      <CustomCursor />

      {/* Global Header Navigation */}
      <Header onSearchChange={handleSearchChange} />

      <main>
        {/* Video-led premium hero */}
        <HeroSection />

        {/* Category card selector */}
        <CategoryStrip
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
        />

        {/* Search, filters & Products Grid */}
        <ProductGrid
          selectedCategory={activeCategory}
          searchQuery={searchQuery}
        />

        {/* Brand narrative details */}
        <StorySection />

        {/* Patron Reviews Carousel */}
        <Testimonials />
      </main>

      {/* Global Slide-in Cart Panel */}
      <CartDrawer />

      {/* Confetti-powered checkout step-modal */}
      <CheckoutFlow />

      {/* Footer details, links and WhatsApp CTA */}
      <Footer />
    </div>
  );
}
