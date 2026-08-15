"use client";

import React from "react";
import Image from "next/image";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useStore } from "@/store/useStore";
import { formatINR, cn } from "@/lib/utils";
import { motion, AnimatePresence, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

// Helper for count up animation (Odometer)
function CountUpPrice({ to }: { to: number }) {
  const prefersReducedMotion = useReducedMotion();
  const [hasHydrated, setHasHydrated] = useState(false);
  
  const springValue = useSpring(0, { stiffness: 60, damping: 25 });
  const displayValue = useTransform(springValue, (current) => formatINR(current));
  
  useEffect(() => {
    setHasHydrated(true);
    if (!prefersReducedMotion) {
      springValue.set(to);
    }
  }, [springValue, to, prefersReducedMotion]);

  if (!hasHydrated || prefersReducedMotion) {
    return <>{formatINR(to)}</>;
  }

  return <motion.span>{displayValue}</motion.span>;
}

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    toggleCart,
    updateQuantity,
    removeFromCart,
    getCartSubtotal,
    toggleCheckout,
  } = useStore();

  const isOpen = isCartOpen;
  const subtotal = getCartSubtotal();
  const isEmpty = cart.length === 0;

  const handleCheckoutInit = () => {
    toggleCart(false);
    toggleCheckout(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={() => toggleCart(false)}
            className="fixed inset-0 bg-brand-dark/60 z-50 backdrop-blur-xs"
          />

          {/* Cart Drawer Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[450px] bg-brand-bg shadow-2xl border-l border-brand-muted/40 z-50 flex flex-col justify-between"
          >
            {/* Header */}
            <div className="p-6 border-b border-brand-muted/40 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <ShoppingBag className="w-5 h-5 text-brand-secondary" />
                <h2 className="serif-header text-xl font-semibold text-brand-primary">
                  Your Pantry Cart
                </h2>
              </div>
              <button
                onClick={() => toggleCart(false)}
                className="hoverable-btn p-2 rounded-full hover:bg-brand-light/55 text-brand-primary/60 hover:text-brand-primary transition-colors focus:outline-none"
                aria-label="Close Cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {isEmpty ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-brand-light flex items-center justify-center text-brand-primary/45 border border-brand-muted/30">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h3 className="serif-header text-lg font-medium text-brand-primary">
                    Your cart is empty
                  </h3>
                  <p className="sans-body text-xs text-brand-primary/50 max-w-[250px]">
                    Savour the finest organic harvests. Browse our pantry to add items.
                  </p>
                  <button
                    onClick={() => toggleCart(false)}
                    className="hoverable-btn px-6 py-2.5 bg-brand-secondary hover:bg-brand-primary text-brand-bg text-xs font-semibold uppercase tracking-wider rounded-md transition-colors mt-2"
                  >
                    Browse Harvests
                  </button>
                </div>
              ) : (
                <motion.div 
                  initial="hidden" 
                  animate="show" 
                  exit="hidden" 
                  variants={{
                    hidden: { opacity: 0 },
                    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
                  }}
                  className="space-y-4"
                >
                  <AnimatePresence initial={false}>
                    {cart.map((item) => (
                      <motion.div
                        key={item.product.id}
                        layout
                        variants={{
                          hidden: { opacity: 0, x: 20 },
                          show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 25 } }
                        }}
                        exit={{ opacity: 0, x: -50, scale: 0.95 }}
                        className="flex items-center space-x-4 pb-4 border-b border-brand-muted/20"
                      >
                      {/* Product Thumbnail */}
                      <div className="relative w-20 h-20 bg-brand-light/30 rounded-md overflow-hidden flex-shrink-0 border border-brand-muted/20">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>

                      {/* Content details */}
                      <div className="flex-grow min-w-0">
                        <h4 className="serif-header font-bold text-sm text-brand-primary truncate">
                          {item.product.name}
                        </h4>
                        <span className="text-[10px] text-brand-primary/50 block mb-2 font-medium">
                          Origin: {item.product.origin} • {item.product.weight}
                        </span>

                        {/* Adjust Quantity and Remove */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center border border-brand-muted/60 rounded-md bg-brand-bg">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="hoverable-btn p-2.5 text-brand-primary/70 hover:text-brand-primary focus:outline-none"
                              aria-label="Decrease Quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-1 text-xs font-semibold text-brand-primary min-w-[20px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="hoverable-btn p-2.5 text-brand-primary/70 hover:text-brand-primary focus:outline-none"
                              aria-label="Increase Quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="hoverable-btn p-2.5 -mr-2.5 text-brand-primary/40 hover:text-red-500 transition-colors focus:outline-none"
                            aria-label="Delete Item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Item Total Price */}
                      <div className="text-right flex-shrink-0">
                        <span className="serif-header font-bold text-sm text-brand-primary block">
                          {formatINR(item.product.price * item.quantity)}
                        </span>
                        <span className="text-[9px] text-brand-primary/40 font-medium">
                          {formatINR(item.product.price)} each
                        </span>
                      </div>
                    </motion.div>
                  ))}
                  </AnimatePresence>
                </motion.div>
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {!isEmpty && (
              <div className="p-6 border-t border-brand-muted/40 bg-brand-light/30 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-brand-primary/60">
                    <span>Subtotal</span>
                    <span className="font-semibold text-brand-primary">{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-xs text-brand-primary/60">
                    <span>Taxes &amp; Shipping</span>
                    <span className="text-emerald-600 font-semibold">Complimentary</span>
                  </div>
                  <div className="flex justify-between items-end pt-2 border-t border-brand-muted/30">
                    <span className="serif-header text-sm font-semibold text-brand-primary">
                      Grand Total
                    </span>
                    <span className="serif-header text-xl font-bold text-brand-primary">
                      <CountUpPrice to={subtotal} />
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <button
                    onClick={handleCheckoutInit}
                    className="hoverable-btn w-full group py-4 bg-brand-primary hover:bg-brand-secondary text-brand-bg font-semibold rounded-md shadow-lg transition-colors flex items-center justify-center space-x-3 text-sm uppercase tracking-wider"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <a
                    href={`https://wa.me/919999999999?text=Hello%20Kesar%20and%20Co,%20I%20would%20like%20to%20order%20the%20following%20items%20totaling%20${formatINR(
                      subtotal
                    )}:%20${cart
                      .map((item) => `${item.product.name}%20x%20${item.quantity}`)
                      .join(",%20")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hoverable-btn w-full py-3 border border-brand-secondary/40 hover:border-brand-secondary hover:bg-brand-secondary/5 text-brand-secondary font-semibold rounded-md transition-colors flex items-center justify-center space-x-2 text-xs uppercase tracking-wider"
                  >
                    <span>Order via WhatsApp</span>
                    <span className="text-emerald-500 text-xs">● Live</span>
                  </a>
                </div>
              </div>
            )}

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
