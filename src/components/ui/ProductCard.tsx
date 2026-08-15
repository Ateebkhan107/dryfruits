"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Star, ShoppingBag, Check } from "lucide-react";
import { Product } from "@/data/products";
import { useStore } from "@/store/useStore";
import { formatINR, cn } from "@/lib/utils";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion, AnimatePresence } from "framer-motion";

interface ProductCardProps {
  product: Product;
}

const PREMIUM_EASE = [0.22, 1, 0.36, 1] as const;

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const favorited = isInWishlist(product.id);
  const [isAdded, setIsAdded] = useState(false);
  
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-8, 8]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1200);
  };

  const cardVariants = {
    hidden: { opacity: 1, scale: 1 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: PREMIUM_EASE, staggerChildren: 0.04 } },
    exit: { opacity: 0, scale: 0.95, transition: { duration: 0.3 } }
  };

  const itemVariants = {
    hidden: { opacity: 1, y: 0 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: PREMIUM_EASE } }
  };

  return (
    <motion.div
      layout
      variants={cardVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-50px" }}
      exit="exit"
      style={{
        rotateX: prefersReducedMotion ? 0 : rotateX,
        rotateY: prefersReducedMotion ? 0 : rotateY,
        transformPerspective: 1000,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative bg-brand-bg rounded-lg border border-brand-muted/40 hover:border-brand-accent/50 hover:shadow-xl transition-all duration-500 overflow-hidden flex flex-col justify-between hoverable-product"
    >
      
      {/* Product Image & Badges */}
      <Link href={`/product/${product.id}`} className="relative block aspect-[3/4] w-full overflow-hidden bg-brand-light/30">
        <motion.div
          whileHover={prefersReducedMotion ? {} : { scale: 1.05 }}
          transition={{ duration: 0.45, ease: PREMIUM_EASE }}
          className="w-full h-full relative"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover w-full h-full"
            priority={false}
          />
        </motion.div>

        {/* Shadow Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        {/* Wishlist Button */}
        <motion.button
          onClick={handleWishlistToggle}
          whileTap={{ scale: 0.8 }}
          className="hoverable-btn absolute top-3 right-3 z-10 w-11 h-11 md:w-9 md:h-9 rounded-full bg-brand-bg/90 backdrop-blur-sm border border-brand-muted/20 flex items-center justify-center text-brand-primary hover:text-red-500 transition-all shadow-sm"
          aria-label="Toggle Wishlist"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={favorited ? "filled" : "outline"}
              initial={{ scale: 1 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <Heart
                className={cn("w-4.5 h-4.5", favorited ? "fill-red-500 text-red-500" : "text-brand-primary")}
              />
            </motion.div>
          </AnimatePresence>
        </motion.button>

        {/* Origin / Heritage Tag */}
        <div className="absolute bottom-3 left-3 bg-brand-primary/80 backdrop-blur-sm text-brand-bg text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-sm">
          {product.origin}
        </div>

        {/* Category Label */}
        <div className="absolute top-3 left-3 bg-brand-accent text-brand-primary text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm">
          {product.category}
        </div>
      </Link>

      {/* Product Details & Actions */}
      <div className="p-3 sm:p-5 flex-grow flex flex-col justify-between space-y-3 sm:space-y-4">
        <div>
          {/* Rating */}
          <motion.div variants={itemVariants} className="flex items-center space-x-1.5 mb-1.5">
            <div className="flex text-brand-accent">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "w-3.5 h-3.5",
                    i < Math.floor(product.rating) ? "fill-brand-accent text-brand-accent" : "text-brand-muted"
                  )}
                />
              ))}
            </div>
            <span className="text-[10px] text-brand-primary/50 font-medium">
              ({product.reviewsCount})
            </span>
          </motion.div>

          {/* Name & Short Description */}
          <motion.div variants={itemVariants}>
            <Link href={`/product/${product.id}`} className="block group-hover:text-brand-secondary transition-colors">
              <h3 className="serif-header font-semibold text-sm sm:text-lg text-brand-primary group-hover:underline decoration-brand-accent decoration-1 underline-offset-4 line-clamp-2">
                {product.name}
              </h3>
            </Link>
            <p className="sans-body text-xs text-brand-primary/70 line-clamp-2 mt-1.5 leading-relaxed">
              {product.shortDescription}
            </p>
          </motion.div>
        </div>

        {/* Price & Add to Cart button */}
        <motion.div variants={itemVariants} className="flex items-center justify-between pt-3 border-t border-brand-muted/30">
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-wider text-brand-primary/40">Price</span>
            <span className="serif-header text-sm sm:text-lg font-bold text-brand-primary">
              {formatINR(product.price)}
            </span>
          </div>

          <motion.button
            onClick={handleAddToCart}
            whileTap={{ scale: 0.95 }}
            className={cn(
              "hoverable-btn flex items-center justify-center space-x-1.5 px-2 sm:px-4 rounded-md text-[10px] sm:text-xs font-semibold tracking-wider uppercase transition-colors shadow-sm duration-300 min-h-[44px] flex-shrink-0 relative overflow-hidden",
              isAdded ? "bg-emerald-600 text-white" : "bg-brand-secondary hover:bg-brand-primary text-brand-bg"
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              {isAdded ? (
                <motion.div
                  key="added"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="flex items-center space-x-1"
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Added</span>
                </motion.div>
              ) : (
                <motion.div
                  key="add"
                  initial={{ y: 0, opacity: 1 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  className="flex items-center space-x-2"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}
