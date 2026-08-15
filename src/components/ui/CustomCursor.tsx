"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(true);
  const [cursorType, setCursorType] = useState<"default" | "hover" | "view">("default");
  const lastTargetRef = useRef<EventTarget | null>(null);
  
  const prefersReducedMotion = useReducedMotion();
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Fast spring for the lead dot
  const dotSpringConfig = { damping: 25, stiffness: 400, mass: 0.2 };
  const dotX = useSpring(cursorX, dotSpringConfig);
  const dotY = useSpring(cursorY, dotSpringConfig);

  // Slower spring for the trailing ring
  const ringSpringConfig = { damping: 30, stiffness: 200, mass: 0.6 };
  const ringX = useSpring(cursorX, ringSpringConfig);
  const ringY = useSpring(cursorY, ringSpringConfig);

  useEffect(() => {
    // Disable on touch devices or reduced motion
    if (window.matchMedia("(max-width: 1024px)").matches || prefersReducedMotion) {
      return;
    }

    cursorX.set(window.innerWidth / 2);
    cursorY.set(window.innerHeight / 2);

    const updateCursorType = (target: EventTarget | Element | null) => {
      if (!(target instanceof HTMLElement)) {
        setCursorType("default");
        return;
      }
      
      if (target.closest(".hoverable-btn") || target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
        setCursorType("hover");
      } else if (target.closest(".hoverable-product")) {
        setCursorType("view");
      } else {
        setCursorType("default");
      }
    };

    const targetFromPoint = (x: number, y: number) => {
      return document.elementFromPoint(x, y);
    };

    const showCursor = (e: MouseEvent) => {
      const target = targetFromPoint(e.clientX, e.clientY) ?? e.target;
      lastTargetRef.current = target;
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      updateCursorType(target);
      setIsVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = targetFromPoint(e.clientX, e.clientY) ?? e.target;
      lastTargetRef.current = target;
      updateCursorType(target);

      if (e.clientX > 0 && e.clientY > 0) {
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
        setIsVisible(true);
      }
    };

    const showFallbackCursor = () => {
      if (document.hidden) return;
      updateCursorType(lastTargetRef.current);
      setIsVisible(true);
    };

    const hideCursor = () => {
      lastTargetRef.current = null;
      setIsVisible(false);
      setCursorType("default");
      cursorX.set(-100);
      cursorY.set(-100);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        hideCursor();
      } else {
        showFallbackCursor();
      }
    };

    window.addEventListener("mousemove", showCursor);
    window.addEventListener("pointermove", showCursor);
    window.addEventListener("mouseenter", showCursor);
    window.addEventListener("pointerenter", showCursor);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("focus", showFallbackCursor);
    window.addEventListener("pageshow", showFallbackCursor);
    window.addEventListener("blur", hideCursor);
    window.addEventListener("pagehide", hideCursor);
    document.addEventListener("mouseleave", hideCursor);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.removeEventListener("mousemove", showCursor);
      window.removeEventListener("pointermove", showCursor);
      window.removeEventListener("mouseenter", showCursor);
      window.removeEventListener("pointerenter", showCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("focus", showFallbackCursor);
      window.removeEventListener("pageshow", showFallbackCursor);
      window.removeEventListener("blur", hideCursor);
      window.removeEventListener("pagehide", hideCursor);
      document.removeEventListener("mouseleave", hideCursor);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [cursorX, cursorY, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] hidden overflow-hidden mix-blend-difference lg:block">
      {/* Lead Dot */}
      <motion.div
        className="absolute top-0 left-0 w-2 h-2 rounded-full bg-brand-accent -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: cursorType === "view" ? 0 : 1,
          scale: isVisible && cursorType !== "hover" ? 1 : 0
        }}
        transition={{ duration: 0.2 }}
      />

      {/* Trailing Ring / View Pill */}
      <motion.div
        className="absolute top-0 left-0 border rounded-full pointer-events-none flex items-center justify-center overflow-hidden -translate-x-1/2 -translate-y-1/2 border-brand-bg"
        style={{ x: ringX, y: ringY }}
        animate={{
          width: cursorType === "view" ? 64 : cursorType === "hover" ? 40 : 32,
          height: cursorType === "view" ? 64 : cursorType === "hover" ? 40 : 32,
          backgroundColor: cursorType === "view" ? "#FBF9F4" : cursorType === "hover" ? "#FBF9F4" : "rgba(255, 255, 255, 0)",
          opacity: isVisible ? (cursorType === "view" ? 0.95 : cursorType === "hover" ? 0.2 : 0.6) : 0,
          borderColor: cursorType === "view" ? "rgba(255, 255, 255, 0)" : "#FBF9F4"
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
      >
        {cursorType === "view" && (
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] uppercase font-bold tracking-widest text-brand-primary pointer-events-none font-sans"
          >
            View
          </motion.span>
        )}
      </motion.div>
    </div>
  );
}
