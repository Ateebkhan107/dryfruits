"use client";

import React, { useState } from "react";
import { ShoppingBag, Heart, Search, Menu, X } from "lucide-react";
import { useStore } from "@/store/useStore";
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from "framer-motion";
import Link from "next/link";

interface HeaderProps {
  onSearchChange?: (searchQuery: string) => void;
}

const subscribeToHydration = () => () => undefined;
const PREMIUM_EASE = [0.22, 1, 0.36, 1] as const;

export default function Header({ onSearchChange }: HeaderProps) {
  const { wishlist, toggleCart, getCartItemsCount } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const isHydrated = React.useSyncExternalStore(
    subscribeToHydration,
    () => true,
    () => false
  );

  const itemsCount = getCartItemsCount();
  const wishlistCount = wishlist.length;
  const prefersReducedMotion = useReducedMotion();

  // Scroll-linked header background
  const { scrollY } = useScroll();
  const headerBg = useTransform(
    scrollY,
    [0, 100],
    ["rgba(251, 249, 244, 0)", "rgba(251, 249, 244, 0.95)"] // Adjust RGB to match brand-bg (#FBF9F4)
  );
  const headerBorder = useTransform(
    scrollY,
    [0, 100],
    ["rgba(212, 175, 55, 0)", "rgba(212, 175, 55, 0.2)"]
  );
  const headerBlur = useTransform(scrollY, [0, 100], ["blur(0px)", "blur(12px)"]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (onSearchChange) {
      onSearchChange(val);
    }
  };

  return (
    <motion.header 
      className="sticky top-0 z-40 transition-colors"
      style={prefersReducedMotion ? { backgroundColor: "rgba(251, 249, 244, 0.95)", borderBottom: "1px solid rgba(212, 175, 55, 0.2)" } : { backgroundColor: headerBg, borderBottomColor: headerBorder, backdropFilter: headerBlur }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-4 flex items-center justify-between min-h-[80px]">
        
        {/* Left Side: Navigation Links (Desktop) */}
        <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium tracking-widest uppercase">
          {[
            { href: "#products", label: "Our Harvests" },
            { href: "#story", label: "Our Story" },
            { href: "#testimonials", label: "Trust" }
          ].map((link) => (
            <Link key={link.label} href={link.href} className="group relative hoverable-btn text-brand-primary/80 hover:text-brand-accent transition-colors py-2">
              {link.label}
              {!prefersReducedMotion && (
                <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-brand-accent -translate-x-1/2 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:w-full" />
              )}
            </Link>
          ))}
        </nav>

        {/* Center: Brand Logo & Botanical Motif */}
        <div className="flex flex-col items-center">
          <Link href="/" className="hoverable-btn flex flex-col items-center group">
            {/* Elegant tiny branch motif */}
            <svg
              className="w-5 h-5 text-brand-accent mb-0.5 group-hover:scale-110 transition-transform duration-300"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 2C12 2 12 8 17 10C15 9 13 9 12 11C11 9 9 9 7 10C12 8 12 2 12 2Z" />
            </svg>
            <span className="serif-header text-2xl font-semibold tracking-wider text-brand-primary group-hover:text-brand-secondary transition-colors">
              KESAR &amp; CO.
            </span>
            <span className="text-[8px] uppercase tracking-[0.3em] text-brand-accent font-sans mt-0.5">
              Purveyors of Fine Nuts
            </span>
          </Link>
        </div>

        {/* Right Side: Search, Wishlist, Cart, Mobile Toggle */}
        <div className="flex items-center space-x-6">
          {/* Search Toggle */}
          <div className="relative flex items-center">
            <AnimatePresence>
              {isSearchVisible && (
                <motion.input
                  initial={prefersReducedMotion ? { opacity: 0 } : { width: 0, opacity: 0 }}
                  animate={prefersReducedMotion ? { opacity: 1 } : { width: 180, opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { width: 0, opacity: 0 }}
                  transition={{ ease: PREMIUM_EASE, duration: 0.4 }}
                  type="text"
                  placeholder="Search our pantry..."
                  value={searchQuery}
                  onChange={handleSearch}
                  className="bg-brand-light text-brand-primary border border-brand-muted px-3 py-1 text-sm rounded-md focus:outline-none focus:border-brand-secondary focus:ring-1 focus:ring-brand-secondary font-sans mr-2"
                />
              )}
            </AnimatePresence>
            <button
              onClick={() => setIsSearchVisible(!isSearchVisible)}
              className="hoverable-btn p-3 md:p-2 flex items-center justify-center min-w-[44px] min-h-[44px] md:min-w-0 md:min-h-0 text-brand-primary hover:text-brand-accent transition-colors focus:outline-none"
              aria-label="Toggle Search"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Wishlist Link */}
          <Link
            href="#products"
            className="hoverable-btn p-3 md:p-2 flex items-center justify-center min-w-[44px] min-h-[44px] md:min-w-0 md:min-h-0 relative text-brand-primary hover:text-brand-accent transition-colors"
            aria-label="Wishlist"
          >
            <Heart className="w-5 h-5" />
            {isHydrated && wishlistCount > 0 && (
              <span className="absolute top-0 right-0 bg-brand-accent text-brand-primary text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-brand-bg">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Cart Bag Trigger */}
          <button
            onClick={() => toggleCart(true)}
            className="hoverable-btn p-3 md:p-2 flex items-center justify-center min-w-[44px] min-h-[44px] md:min-w-0 md:min-h-0 relative text-brand-primary hover:text-brand-accent transition-colors focus:outline-none"
            aria-label="Open Cart"
          >
            <motion.div
              key={`cart-icon-${itemsCount}`}
              initial={false}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
            >
              <ShoppingBag className="w-5 h-5" />
            </motion.div>
            
            {isHydrated && itemsCount > 0 && (
              <motion.span
                key={`cart-badge-${itemsCount}`}
                initial={prefersReducedMotion ? { opacity: 0 } : { scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
                className="absolute top-0 right-0 bg-brand-secondary text-brand-bg text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center border border-brand-bg"
              >
                {itemsCount}
              </motion.span>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-3 -mr-3 flex items-center justify-center min-w-[44px] min-h-[44px] text-brand-primary hover:text-brand-accent focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-brand-bg border-t border-brand-muted/40"
          >
            <div className="px-4 pt-4 pb-6 space-y-4 flex flex-col text-sm uppercase tracking-widest font-semibold">
              <Link
                href="#products"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-brand-primary hover:text-brand-accent py-2 border-b border-brand-muted/20"
              >
                Our Harvests
              </Link>
              <Link
                href="#story"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-brand-primary hover:text-brand-accent py-2 border-b border-brand-muted/20"
              >
                Our Story
              </Link>
              <Link
                href="#testimonials"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-brand-primary hover:text-brand-accent py-2 border-b border-brand-muted/20"
              >
                Trust &amp; Reviews
              </Link>
              <a
                href="https://wa.me/919999999999?text=Hello%20Kesar%20and%20Co,%20I%20would%20like%20to%20place%20an%20order."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-brand-secondary hover:text-brand-accent py-3 min-h-[44px] flex items-center space-x-2"
              >
                <span>Order via WhatsApp</span>
                <span className="text-emerald-500 text-xs">● Live</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
