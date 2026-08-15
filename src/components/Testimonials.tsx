"use client";

import React, { useState, useEffect, useRef } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  quote: string;
  rating: number;
  location: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Aishwarya Sen",
    role: "Culinary Director, The Spice Atelier",
    quote: "The Kesar Infused Mamra Almonds are a revelation. The saffron flavor doesn't overpower; it lingers gently at the finish. We use them for our premium pastry plating, and our clients are constantly asking where we source them.",
    rating: 5,
    location: "New Delhi",
  },
  {
    id: 2,
    name: "Vikram Malhotra",
    role: "Connoisseur & Collector",
    quote: "Finding authentic, jumbo-sized W180 cashews in India that aren't loaded with oil or synthetic salt is rare. Kesar & Co's Cardamom Roasted Cashews are perfect. The packaging is absolutely exquisite—a true $50k agency level presentation.",
    rating: 5,
    location: "Mumbai",
  },
  {
    id: 3,
    name: "Dr. Elena Rostova",
    role: "Natural Health Advocate",
    quote: "As someone who emphasizes clean eating, I appreciate their chemical-free drying process. The Royal Medjool dates are plump, fibrous, and taste like rich caramel molasses. It's the only sweet treat allowed in my household.",
    rating: 5,
    location: "Bangalore",
  },
  {
    id: 4,
    name: "Rajesh & Meera Mehta",
    role: "Gourmet Gifting Clients",
    quote: "We ordered 200 of 'The Emperor's Gift Boxes' for a family wedding. Every single guest was blown away by the heavy walnut wood box and the absolute freshness of the pine nuts and pistachios. Exemplary customer care too.",
    rating: 5,
    location: "Ahmedabad",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      handleNext();
    }, 6000);
  };

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activeIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const PREMIUM_EASE = [0.22, 1, 0.36, 1] as any;
  
  const variants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -100 : 100,
      opacity: 0,
    }),
  };

  const current = testimonials[activeIndex];

  return (
    <section id="testimonials" className="py-12 md:py-20 bg-transparent relative overflow-hidden">
      
      {/* Decorative lines / grid */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
        <div className="w-full h-[1px] bg-brand-primary" />
        <div className="h-full w-[1px] bg-brand-primary absolute" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Section Heading */}
        <div className="space-y-2 mb-12">
          <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-brand-accent">
            Praise &amp; Patrons
          </span>
          <h2 className="serif-header text-3xl font-medium text-brand-primary">
            Words from the Connoisseurs
          </h2>
          <div className="w-12 h-[1px] bg-brand-accent mx-auto mt-3" />
        </div>

        {/* Carousel Container */}
        <div className="min-h-[260px] flex items-center justify-center relative px-6">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.6, ease: PREMIUM_EASE }}
              className="space-y-6"
            >
              {/* Rating stars */}
              <div className="flex justify-center space-x-1 text-brand-accent">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-accent text-brand-accent" />
                ))}
              </div>

              {/* Quote */}
              <p className="serif-header text-xl sm:text-2xl font-light italic text-brand-primary leading-relaxed max-w-2xl mx-auto">
                &ldquo;{current.quote}&rdquo;
              </p>

              {/* Author Info */}
              <div className="space-y-1">
                <span className="sans-body text-sm font-bold text-brand-primary">
                  {current.name}
                </span>
                <p className="text-xs text-brand-primary/50 font-medium">
                  {current.role} • <span className="text-brand-accent">{current.location}</span>
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Arrow buttons */}
        <div className="flex items-center justify-center space-x-4 mt-8">
          <button
            onClick={handlePrev}
            className="hoverable-btn p-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-brand-muted hover:border-brand-primary text-brand-primary transition-colors focus:outline-none"
            aria-label="Previous Review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          {/* Indicator dots */}
          <div className="flex space-x-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > activeIndex ? 1 : -1);
                  setActiveIndex(i);
                }}
                className={`min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 flex items-center justify-center transition-all duration-350 focus:outline-none p-2 sm:p-0`}
                aria-label={`Go to slide ${i + 1}`}
              >
                <div className={`w-2 h-2 rounded-full transition-all duration-350 ${
                  i === activeIndex ? "bg-brand-secondary w-6" : "bg-brand-muted hover:bg-brand-primary/40"
                }`} />
              </button>
            ))}
          </div>

          <button
            onClick={handleNext}
            className="hoverable-btn p-3 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full border border-brand-muted hover:border-brand-primary text-brand-primary transition-colors focus:outline-none"
            aria-label="Next Review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
