"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MessageCircle, Send, Instagram, Twitter, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-brand-dark text-brand-light border-t border-brand-muted/10 pt-12 md:pt-16 pb-24 md:pb-16 relative overflow-hidden">
      
      {/* Subtle organic leaves logo overlay on background */}
      <div className="absolute left-[5%] bottom-[5%] opacity-[0.03] text-brand-light pointer-events-none">
        <svg width="300" height="300" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C12 2 12 8 17 10C15 9 13 9 12 11C11 9 9 9 7 10C12 8 12 2 12 2Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          {/* Column 1: Brand Info */}
          <div className="md:col-span-4 space-y-5">
            <Link href="/" className="flex flex-col">
              <span className="serif-header text-xl font-bold tracking-widest text-brand-bg">
                KESAR &amp; CO.
              </span>
              <span className="text-[8px] uppercase tracking-[0.3em] text-brand-accent font-sans mt-0.5">
                Gourmet Dry Fruits &amp; Nuts
              </span>
            </Link>
            <p className="sans-body text-xs text-brand-light/65 leading-relaxed max-w-sm">
              Honoring the natural richness of Indian soils. Purveying cold-roasted, saffron-steeped mamra almonds, cardamom cashews, and royal Jordan valley dates. Hand-cured, packaged, and delivered fresh.
            </p>
            
            {/* Social Icons */}
            <div className="flex space-x-4 pt-2">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Twitter, label: "Twitter" },
                { icon: MessageSquare, label: "WhatsApp Group" },
              ].map((Social, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="hoverable-btn text-brand-light/60 hover:text-brand-accent transition-colors block p-3 -ml-3 md:p-0 md:ml-0 min-w-[44px] min-h-[44px] md:min-w-0 md:min-h-0 flex items-center justify-center"
                  aria-label={Social.label}
                >
                  <Social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="serif-header text-sm font-semibold tracking-wider text-brand-bg uppercase">
              The Pantry Nav
            </h4>
            <ul className="text-xs text-brand-light/75 font-sans flex flex-col">
              <li>
                <Link href="#products" className="hover:text-brand-accent transition-colors block py-3 md:py-1 min-h-[44px] md:min-h-[auto] flex items-center">
                  Our Whole Almonds
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-brand-accent transition-colors block py-3 md:py-1 min-h-[44px] md:min-h-[auto] flex items-center">
                  Konkan Cashews
                </Link>
              </li>
              <li>
                <Link href="#products" className="hover:text-brand-accent transition-colors block py-3 md:py-1 min-h-[44px] md:min-h-[auto] flex items-center">
                  Jordan Valley Dates
                </Link>
              </li>
              <li>
                <Link href="#story" className="hover:text-brand-accent transition-colors block py-3 md:py-1 min-h-[44px] md:min-h-[auto] flex items-center">
                  Sourcing &amp; Heritage
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Newsletter Sign-up */}
          <div className="md:col-span-5 space-y-4">
            <h4 className="serif-header text-sm font-semibold tracking-wider text-brand-bg uppercase">
              Newsletter from the Orchard
            </h4>
            <p className="sans-body text-xs text-brand-light/65 leading-relaxed max-w-sm">
              Subscribe to receive seasonal harvest announcements, recipes, and exclusive holiday gifting curation alerts.
            </p>
            
            {/* Input Form */}
            <motion.form 
              onSubmit={handleSubscribe} 
              className="flex items-center max-w-sm relative group"
              whileFocus="focus"
            >
              <motion.div
                variants={{ focus: { boxShadow: "0 0 15px rgba(212, 175, 55, 0.4)" } }}
                className="absolute inset-0 rounded-md pointer-events-none transition-shadow"
              />
              <input
                required
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-brand-light/10 text-brand-bg text-xs border border-brand-light/20 px-3 py-3 min-h-[44px] rounded-l-md focus:outline-none focus:border-brand-accent flex-grow font-sans placeholder-brand-light/40 relative z-10"
              />
              <motion.button
                type="submit"
                whileHover={{ backgroundColor: "#e2c565" }}
                whileTap={{ scale: 0.95 }}
                className="hoverable-btn bg-brand-accent text-brand-dark px-4 py-3 min-h-[44px] rounded-r-md transition-colors flex items-center justify-center focus:outline-none relative z-10"
                aria-label="Subscribe"
              >
                {subscribed ? (
                  <motion.span 
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-[10px] uppercase font-bold tracking-wider px-2"
                  >
                    Subscribed
                  </motion.span>
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </motion.button>
            </motion.form>

            {/* WhatsApp CTA Link */}
            <div className="pt-4">
              <motion.a
                href="https://wa.me/919999999999?text=Hello%20Kesar%20and%20Co,%20I%20would%20like%20to%20inquire%20about%20ordering%20premium%20nuts."
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="hoverable-btn inline-flex items-center space-x-2 bg-emerald-700/30 hover:bg-emerald-750/40 text-emerald-400 border border-emerald-500/20 px-4 py-2.5 rounded-md text-xs font-semibold tracking-wider uppercase transition-colors relative overflow-hidden group"
              >
                <motion.div
                  animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  className="absolute inset-0 bg-emerald-500/10 pointer-events-none"
                />
                <MessageCircle className="w-4.5 h-4.5 fill-emerald-400 text-emerald-800 relative z-10" />
                <span className="relative z-10">Quick Order via WhatsApp</span>
              </motion.a>
            </div>
          </div>

        </div>

        {/* Lower Footer Area */}
        <div className="mt-12 pt-8 border-t border-brand-muted/10 flex flex-col sm:flex-row items-center justify-between text-[10px] text-brand-light/40 space-y-4 sm:space-y-0 font-sans">
          <p>© 2026 Kesar &amp; Co. All Rights Reserved. Crafted for purveyance.</p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <a href="#" className="hover:text-brand-accent transition-colors block py-2 sm:py-0 min-h-[44px] sm:min-h-[auto] flex items-center">Privacy Policy</a>
            <a href="#" className="hover:text-brand-accent transition-colors block py-2 sm:py-0 min-h-[44px] sm:min-h-[auto] flex items-center">Terms of Purveyance</a>
            <a href="#" className="hover:text-brand-accent transition-colors block py-2 sm:py-0 min-h-[44px] sm:min-h-[auto] flex items-center">Sitemap</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
