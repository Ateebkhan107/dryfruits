"use client";

import React, { useRef } from "react";
import { ArrowDown } from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform, useSpring } from "framer-motion";

// Premium Easing
const PREMIUM_EASE = [0.22, 1, 0.36, 1] as const;

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Track scroll progress within this 200vh section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"]
  });

  // Smooth the scroll progress for animations
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Keep the first viewport client-ready; fade only after the hero story has room to breathe.
  const textOpacity = useTransform(smoothProgress, [0, 0.32, 0.62], [1, 1, 0]);
  const textScale = useTransform(smoothProgress, [0, 0.32, 0.62], [1, 1, 0.95]);
  const textY = useTransform(smoothProgress, [0, 0.32, 0.62], [0, 0, -18]);
  const heroScale = useTransform(smoothProgress, [0, 0.68, 1], [1, 1, 0.92]);
  const heroRadius = useTransform(smoothProgress, [0, 0.72, 1], ["0px", "0px", "28px"]);

  const containerVariants = {
    hidden: { opacity: 1 },
    show: {
      opacity: 1,
      transition: { staggerChildren: prefersReducedMotion ? 0 : 0.04, delayChildren: 0 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 1, y: 0 },
    show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: PREMIUM_EASE } },
  };

  const wordVariants = {
    hidden: { opacity: 1, y: 0 },
    show: { opacity: 1, y: 0, transition: { duration: 0.25, ease: PREMIUM_EASE } },
  };

  const line1 = "Harvested by Sun.".split(" ");
  const line2 = "Infused by Saffron.".split(" ");

  return (
    <section ref={sectionRef} className="relative min-h-[200svh] bg-brand-bg">
      {/* Sticky container that stays in viewport while scrolling through the 200vh */}
      <motion.div
        style={{ scale: heroScale, borderRadius: heroRadius }}
        className="sticky top-0 h-[100svh] w-full flex flex-col items-center justify-center overflow-hidden origin-top"
      >
        {/* Video Background */}
        <div className="absolute inset-0 z-0 bg-brand-dark">
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            src="/videos/kesar-hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            onLoadedMetadata={(event) => {
              const video = event.currentTarget;
              if (prefersReducedMotion) {
                video.pause();
                video.currentTime = 0;
                return;
              }
              void video.play().catch(() => undefined);
            }}
            onCanPlay={(event) => {
              if (!prefersReducedMotion) {
                void event.currentTarget.play().catch(() => undefined);
              }
            }}
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(251,249,244,0.72)_0%,rgba(251,249,244,0.48)_38%,rgba(251,249,244,0.62)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(251,249,244,0.86)_0%,rgba(251,249,244,0.7)_34%,rgba(44,26,17,0.34)_100%)]" />
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-brand-bg via-brand-bg/84 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-brand-bg via-brand-bg/60 to-transparent" />
        </div>

        {/* Foreground Content */}
        <motion.div 
          style={{ opacity: textOpacity, scale: textScale, y: textY }}
          className="relative z-20 flex flex-col items-center text-center max-w-5xl px-4 mt-[-6vh]"
        >
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="flex flex-col items-center space-y-6"
          >
            {/* Subtle Pill */}
            <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.2em] text-brand-secondary font-bold bg-brand-bg/92 px-4 py-1.5 rounded-full border border-brand-muted/60 backdrop-blur-md shadow-sm">
              <span>Est. 1928</span>
              <span className="text-brand-accent">•</span>
              <span>100% Organically Sourced</span>
            </motion.div>

            {/* Headline */}
            <h1 className="serif-header text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.02] text-brand-primary drop-shadow-[0_3px_20px_rgba(251,249,244,1)]">
              <motion.div className="flex flex-wrap justify-center gap-x-[0.2em] mb-2" variants={containerVariants}>
                {line1.map((word, i) => (
                  <motion.span key={i} variants={wordVariants} className="inline-block">{word}</motion.span>
                ))}
              </motion.div>
              <motion.div className="flex flex-wrap justify-center gap-x-[0.2em]" variants={containerVariants}>
                {line2.map((word, i) => (
                  <motion.span key={i} variants={wordVariants} className="inline-block italic text-brand-secondary font-semibold drop-shadow-[0_3px_20px_rgba(251,249,244,1)]">{word}</motion.span>
                ))}
              </motion.div>
            </h1>

            {/* Subheadline */}
            <motion.p variants={itemVariants} className="sans-body text-sm sm:text-base md:text-lg text-brand-primary leading-relaxed max-w-xl mx-auto bg-brand-bg/72 px-4 py-2 rounded-md backdrop-blur-sm shadow-sm">
              Welcome to <strong className="font-semibold text-brand-primary">Kesar &amp; Co.</strong>, where heritage quality meets natural wellness. Discover our hand-picked selection.
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Scroll Cue */}
        <motion.div 
          style={{ opacity: textOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2 text-brand-primary/60 pointer-events-none z-20"
        >
          <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Scroll to Continue</span>
          <motion.div
            animate={prefersReducedMotion ? {} : { y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ArrowDown className="w-4 h-4" />
          </motion.div>
        </motion.div>

      </motion.div>
    </section>
  );
}
