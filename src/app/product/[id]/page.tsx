"use client";

import React, { useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Star,
  Plus,
  Minus,
  ArrowLeft,
  ShieldCheck,
  Leaf,
  Package,
  ShoppingBag,
  MessageCircle,
} from "lucide-react";
import { products } from "@/data/products";
import { useStore } from "@/store/useStore";
import { formatINR, cn } from "@/lib/utils";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";
import CheckoutFlow from "@/components/CheckoutFlow";
import CustomCursor from "@/components/ui/CustomCursor";
import ProductCard from "@/components/ui/ProductCard";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [selectedWeight, setSelectedWeight] = useState("default");
  
  // Animation states
  const prefersReducedMotion = useReducedMotion();
  const [flyAnimations, setFlyAnimations] = useState<{id: number, x: number, y: number}[]>([]);
  const buttonRef = React.useRef<HTMLButtonElement>(null);

  const productId = params?.id as string;

  // Retrieve current product
  const product = useMemo(() => {
    return products.find((p) => p.id === productId);
  }, [productId]);

  // Wishlist check
  const favorited = isInWishlist(product?.id || "");

  // Related products (from same category or random, excluding current)
  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-brand-bg flex flex-col items-center justify-center text-center p-6 text-brand-primary">
        <h2 className="serif-header text-3xl font-medium mb-4">Harvest Not Found</h2>
        <p className="sans-body text-sm text-brand-primary/60 mb-6">
          The dry fruit selection you are looking for has already been harvested or does not exist.
        </p>
        <Link
          href="/"
          className="px-6 py-3 bg-brand-primary text-brand-bg text-xs font-semibold uppercase tracking-wider rounded-md"
        >
          Return to Pantry
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    
    // Trigger flying cart animation if not reduced motion
    if (!prefersReducedMotion && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const newFly = { id: Date.now(), x: rect.left + rect.width / 2, y: rect.top };
      setFlyAnimations(prev => [...prev, newFly]);
      
      // Clean up animation after it finishes
      setTimeout(() => {
        setFlyAnimations(prev => prev.filter(f => f.id !== newFly.id));
      }, 1000);
    }
  };

  const PREMIUM_EASE = [0.22, 1, 0.36, 1] as any;
  const staggerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: PREMIUM_EASE } }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-primary selection:bg-brand-secondary selection:text-brand-bg relative">
      {/* Custom premium cursor follower */}
      <CustomCursor />

      {/* Global Navigation Header */}
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/"
            className="hoverable-btn inline-flex items-center space-x-2 text-xs font-semibold uppercase tracking-widest text-brand-primary/60 hover:text-brand-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Pantry</span>
          </Link>
        </div>

        {/* Product Details Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Visual presentation */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: PREMIUM_EASE }}
            className="lg:col-span-6 relative"
          >
            <AnimatePresence mode="wait">
              <motion.div 
                key={product.image}
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: PREMIUM_EASE }}
                className="aspect-[3/4] w-full rounded-lg overflow-hidden border border-brand-muted/50 shadow-2xl relative bg-brand-light/20"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover w-full h-full"
                  priority
                />
                <div className="absolute top-4 left-4 bg-brand-accent text-brand-primary text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-sm">
                  {product.category}
                </div>
                <div className="absolute bottom-4 left-4 bg-brand-primary/80 backdrop-blur-sm text-brand-bg text-[10px] uppercase tracking-widest px-3 py-1 rounded-sm">
                  Origin: {product.origin}
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Right Column: Descriptions & Interactive states */}
          <motion.div 
            variants={staggerVariants}
            initial="hidden"
            animate="show"
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-4">
              
              {/* Reviews & Star Rating */}
              <motion.div variants={itemVariants} className="flex items-center space-x-2">
                <div className="flex text-brand-accent">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "w-4 h-4",
                        i < Math.floor(product.rating) ? "fill-brand-accent text-brand-accent" : "text-brand-muted"
                      )}
                    />
                  ))}
                </div>
                <span className="text-xs text-brand-primary/60 font-semibold">
                  {product.rating} / 5.0 ({product.reviewsCount} verified reviews)
                </span>
              </motion.div>

              {/* Title & Origin */}
              <motion.h1 variants={itemVariants} className="serif-header text-4xl sm:text-5xl font-medium text-brand-primary leading-tight">
                {product.name}
              </motion.h1>

              {/* Sub-price */}
              <motion.div variants={itemVariants} className="flex items-baseline space-x-4 pt-2">
                <span className="serif-header text-3xl font-bold text-brand-primary">
                  {formatINR(product.price)}
                </span>
                <span className="text-xs text-emerald-600 font-semibold uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded">
                  In stock
                </span>
              </motion.div>
            </div>

            {/* Product Body Text */}
            <motion.div variants={itemVariants} className="sans-body text-sm text-brand-primary/80 leading-relaxed border-t border-b border-brand-muted/40 py-6">
              <p>{product.description}</p>
            </motion.div>

            {/* Product Options: Size & Quantity */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
              {/* Weight Selector */}
              <div className="flex flex-col space-y-2">
                <span className="text-[10px] uppercase tracking-widest text-brand-primary/50 font-bold">
                  Packaging Weight
                </span>
                <div className="flex space-x-3">
                  <button
                    onClick={() => setSelectedWeight("default")}
                    className={cn(
                      "flex-1 py-2.5 rounded border text-xs font-semibold tracking-wider transition-all duration-350 focus:outline-none",
                      selectedWeight === "default"
                        ? "bg-brand-primary border-brand-primary text-brand-bg shadow"
                        : "bg-transparent border-brand-muted hover:border-brand-primary/50"
                    )}
                  >
                    {product.weight}
                  </button>
                  <button
                    onClick={() => setSelectedWeight("double")}
                    className={cn(
                      "flex-1 py-2.5 rounded border text-xs font-semibold tracking-wider transition-all duration-350 focus:outline-none",
                      selectedWeight === "double"
                        ? "bg-brand-primary border-brand-primary text-brand-bg shadow"
                        : "bg-transparent border-brand-muted hover:border-brand-primary/50"
                    )}
                  >
                    {product.category === "gifts" ? "Double Curation" : "500g Pack"}
                  </button>
                </div>
              </div>

              {/* Quantity Adjuster */}
              <div className="flex flex-col space-y-2">
                <span className="text-[10px] uppercase tracking-widest text-brand-primary/50 font-bold">
                  Select Quantity
                </span>
                <div className="flex items-center border border-brand-muted rounded bg-brand-bg h-[42px] max-w-[150px]">
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => setQuantity((q) => (q > 1 ? q - 1 : 1))}
                    className="hoverable-btn px-3 py-2 text-brand-primary/70 hover:text-brand-primary focus:outline-none"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </motion.button>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={quantity}
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="flex-grow text-center text-sm font-semibold text-brand-primary inline-block"
                    >
                      {quantity}
                    </motion.span>
                  </AnimatePresence>
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => setQuantity((q) => q + 1)}
                    className="hoverable-btn px-3 py-2 text-brand-primary/70 hover:text-brand-primary focus:outline-none"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>

            {/* Main Action buttons */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4 pt-4 relative">
              <motion.button
                ref={buttonRef}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className="hoverable-btn w-full group py-4 bg-brand-primary hover:bg-brand-secondary text-brand-bg font-semibold rounded-md shadow-lg transition-colors flex items-center justify-center space-x-3 text-sm uppercase tracking-wider relative overflow-hidden"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Pantry Cart</span>
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => toggleWishlist(product.id)}
                className="hoverable-btn px-4 py-4 border border-brand-muted hover:border-brand-primary text-brand-primary rounded-md transition-colors flex items-center justify-center space-x-2 focus:outline-none shrink-0"
                aria-label="Toggle Wishlist"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={favorited ? "filled" : "outline"}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  >
                    <Heart className={cn("w-5 h-5", favorited ? "fill-red-500 text-red-500" : "text-brand-primary")} />
                  </motion.div>
                </AnimatePresence>
                <span className="text-xs uppercase tracking-wider font-semibold block sm:hidden">Wishlist</span>
              </motion.button>

              {/* WhatsApp Quick Order */}
              <a
                href={`https://wa.me/919999999999?text=Hello%20Kesar%20and%20Co,%20I%20would%20like%20to%20order%20the%20${product.name}%20(${product.weight})%20x%20${quantity}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hoverable-btn w-full py-4 border border-brand-secondary/40 hover:border-brand-secondary hover:bg-brand-secondary/5 text-brand-secondary font-semibold rounded-md transition-colors flex items-center justify-center space-x-2 text-xs uppercase tracking-wider"
              >
                <MessageCircle className="w-4.5 h-4.5" />
                <span>WhatsApp Order</span>
              </a>
            </motion.div>

            {/* Nut Benefits Bullets */}
            <motion.div variants={itemVariants} className="p-5 bg-brand-light/30 rounded-lg border border-brand-muted/30 space-y-3">
              <span className="text-[9px] uppercase tracking-widest text-brand-accent font-bold">
                Natural Benefits
              </span>
              <ul className="space-y-2 text-xs text-brand-primary/80 font-sans">
                {product.benefits.map((b, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <span className="text-brand-accent mt-0.5">•</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

          </motion.div>

        </div>

        {/* Why this Nut trust copy details */}
        <section className="py-16 mt-16 border-t border-brand-muted/40">
          <div className="text-center mb-10 space-y-2">
            <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-brand-accent">
              Kesar &amp; Co. Quality
            </span>
            <h2 className="serif-header text-2xl sm:text-3xl font-medium text-brand-primary">
              Why Our Harvests Feel Different
            </h2>
            <div className="w-12 h-[1px] bg-brand-accent mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-brand-bg rounded border border-brand-muted/30 text-center space-y-4">
              <div className="w-12 h-12 bg-brand-light rounded-full border border-brand-muted/20 flex items-center justify-center mx-auto text-brand-accent">
                <Leaf className="w-6 h-6" />
              </div>
              <h3 className="serif-header font-bold text-lg text-brand-primary">Saffron &amp; Spice Glazed</h3>
              <p className="sans-body text-xs text-brand-primary/60 leading-relaxed">
                Nuts are stone roasted locally, and immediately coated in green cardamom and Kashmiri saffron glazes.
              </p>
            </div>

            <div className="p-6 bg-brand-bg rounded border border-brand-muted/30 text-center space-y-4">
              <div className="w-12 h-12 bg-brand-light rounded-full border border-brand-muted/20 flex items-center justify-center mx-auto text-brand-accent">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="serif-header font-bold text-lg text-brand-primary">Estate Traced Freshness</h3>
              <p className="sans-body text-xs text-brand-primary/60 leading-relaxed">
                Direct procurement from single-estate farms guarantees zero blending and fresh yields from the latest harvest.
              </p>
            </div>

            <div className="p-6 bg-brand-bg rounded border border-brand-muted/30 text-center space-y-4">
              <div className="w-12 h-12 bg-brand-light rounded-full border border-brand-muted/20 flex items-center justify-center mx-auto text-brand-accent">
                <Package className="w-6 h-6" />
              </div>
              <h3 className="serif-header font-bold text-lg text-brand-primary">Botanical Protective Packs</h3>
              <p className="sans-body text-xs text-brand-primary/60 leading-relaxed">
                Delivered in oxygen-barrier lined paper pouches that lock out light and moisture to maintain raw crispness.
              </p>
            </div>
          </div>
        </section>

        {/* Related Products Carousel */}
        {relatedProducts.length > 0 && (
          <section className="py-10 mt-6 border-t border-brand-muted/40 overflow-hidden">
            <h3 className="serif-header text-2xl font-semibold text-brand-primary mb-8">
              Complementary Curation
            </h3>
            <motion.div 
              variants={staggerVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </motion.div>
          </section>
        )}

      </main>

      {/* Flying Cart Animation Portal */}
      {flyAnimations.map((anim) => (
        <motion.div
          key={anim.id}
          initial={{ opacity: 1, scale: 1, x: anim.x - 20, y: anim.y - 20, zIndex: 100 }}
          animate={{ opacity: 0, scale: 0.3, x: typeof window !== 'undefined' ? window.innerWidth - 60 : anim.x, y: 30 }}
          transition={{ duration: 0.8, ease: "backInOut" }}
          style={{ position: 'fixed', pointerEvents: 'none' }}
        >
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-brand-secondary shadow-xl relative">
            <Image src={product.image} alt={product.name} fill className="object-cover" />
          </div>
        </motion.div>
      ))}

      {/* Global Slide-out Cart Panel */}
      <CartDrawer />

      {/* Confetti-powered checkout step-modal */}
      <CheckoutFlow />

      {/* Footer details */}
      <Footer />
    </div>
  );
}
