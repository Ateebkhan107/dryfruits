"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ShieldCheck, Award, HeartHandshake } from "lucide-react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

const trustItems = [
  {
    icon: <Award className="w-6 h-6 text-brand-accent" />,
    title: "Artisanal Roasting",
    description: "Nuts are stone-ground dry roasted in small batches to preserve internal natural oils and aromatic minerals.",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-brand-accent" />,
    title: "100% Traceable",
    description: "Sourced directly from single-estate farms in Kashmir, the Konkan coast, and partner orchards in Jordan.",
  },
  {
    icon: <HeartHandshake className="w-6 h-6 text-brand-accent" />,
    title: "Kesar & Cardamom Glazing",
    description: "We glaze our almonds and cashews with cold-pressed oils infused with grade-A Kashmiri saffron strands.",
  },
];

const PREMIUM_EASE = [0.22, 1, 0.36, 1] as const;

export default function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);
  const yFg = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);
  const yBadge = useTransform(scrollYProgress, [0, 1], ["15%", "-15%"]);

  return (
    <section ref={sectionRef} id="story" className="py-12 md:py-20 bg-brand-light/30 border-t border-b border-brand-muted/20 relative overflow-hidden">
      
      {/* Background accents with parallax */}
      <motion.div 
        style={{ y: prefersReducedMotion ? 0 : yBg }}
        className="absolute right-[-10%] top-[10%] opacity-5 text-brand-secondary pointer-events-none"
      >
        <svg width="400" height="400" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C12 2 12 8 17 10C15 9 13 9 12 11C11 9 9 9 7 10C12 8 12 2 12 2Z" />
        </svg>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Visual Sourcing collage */}
          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/5] w-full max-w-lg mx-auto rounded-lg overflow-hidden relative border border-brand-muted shadow-2xl">
              
              <motion.div style={{ y: prefersReducedMotion ? 0 : yFg, height: "110%", width: "100%", top: "-5%", position: "absolute" }}>
                <Image
                  src="/images/almonds_kesar.jpg"
                  alt="Sourcing Mamra Almonds in Kashmir"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700"
                />
              </motion.div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-brand-primary/60 via-transparent to-transparent pointer-events-none" />
              
              {/* Quote Badge overlay with parallax and fade in */}
              <motion.div 
                initial={{ opacity: 1, y: 0 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, ease: PREMIUM_EASE }}
                style={prefersReducedMotion ? {} : { y: yBadge }}
                className="absolute bottom-6 left-6 right-6 bg-brand-bg/95 backdrop-blur-sm p-6 rounded-md border border-brand-muted/40 shadow-lg"
              >
                <span className="serif-header text-lg italic text-brand-primary block mb-2 leading-relaxed">
                  &ldquo;We don&apos;t build supply chains; we build relationships with orchard families who have tended this soil for five generations.&rdquo;
                </span>
                <span className="text-[9px] uppercase tracking-widest font-bold text-brand-accent">
                  — Kabir Dev, Master Purveyor
                </span>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Narrative & Values */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-brand-accent block">
                The Heritage Story
              </span>
              <h2 className="serif-header text-3xl sm:text-4xl md:text-5xl font-medium text-brand-primary leading-tight">
                Honoring the Ancient Soils
                <br />
                <span className="italic text-brand-secondary font-normal">of the Spice Roads.</span>
              </h2>
              <div className="w-12 h-[1px] bg-brand-accent mt-3" />
            </div>

            <div className="space-y-4 sans-body text-sm text-brand-primary/80 leading-relaxed">
              <p>
                At Kesar &amp; Co., we believe dry fruits are not mere commodities—they are concentrates of nature&apos;s life force. Our quest takes us from high-altitude Mamra almond orchards in Kashmir, where glacier melt feeds the root systems, to the sun-baked sand plains of Jordan for caramelized Medjool dates.
              </p>
              <p>
                Unlike massive industrial processors, we reject chemical gas treatments and artificial glazing. Every harvest is dried by sun, roasted on cast stone plate pans, and packaged in botanical-lined pouches designed to lock in organic freshness.
              </p>
            </div>

            {/* Core Values / Trust Blocks */}
            <motion.div 
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-50px" }}
              variants={{
                hidden: { opacity: 1 },
                show: { opacity: 1, transition: { staggerChildren: 0.06 } }
              }}
              className="space-y-6 pt-4 border-t border-brand-muted/40"
            >
              {trustItems.map((item, i) => (
                <motion.div 
                  key={i} 
                  variants={{
                    hidden: { opacity: 1, y: 0 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: PREMIUM_EASE } }
                  }}
                  className="flex items-start space-x-4"
                >
                  <div className="p-2.5 bg-brand-light rounded-md border border-brand-muted/20 flex-shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="serif-header font-semibold text-base text-brand-primary">
                      {item.title}
                    </h3>
                    <p className="sans-body text-xs text-brand-primary/60 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
}
