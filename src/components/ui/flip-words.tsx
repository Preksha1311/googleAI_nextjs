"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export const FlipWords = ({
  words,
  duration = 2800,
  className,
}: {
  words: string[];
  duration?: number;
  className?: string;
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const safeWords = words.length > 0 ? words : ["ambience."];
  const currentWord = safeWords[currentIndex] || safeWords[0];

  useEffect(() => {
    setMounted(true);
  }, []);

  const startAnimation = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % safeWords.length);
    setIsAnimating(true);
  }, [safeWords.length]);

  useEffect(() => {
    if (!mounted || prefersReducedMotion || safeWords.length <= 1) return;
    if (!isAnimating) {
      const timer = window.setTimeout(() => {
        startAnimation();
      }, duration);
      return () => window.clearTimeout(timer);
    }
  }, [mounted, prefersReducedMotion, isAnimating, duration, startAnimation, safeWords.length]);

  // Static accessible fallback during SSR/hydration or when reduced motion is enabled
  if (!mounted || prefersReducedMotion) {
    return (
      <span
        className={cn(
          "relative inline-block min-w-[9ch] rounded-lg border border-border border-b-2 border-b-ring/60 bg-accent px-2.5 py-0.5 text-left text-accent-foreground",
          className
        )}
      >
        {safeWords[0]}
      </span>
    );
  }

  return (
    <span className="relative inline-grid min-w-[9ch] overflow-hidden align-bottom">
      <AnimatePresence
        mode="wait"
        initial={false}
        onExitComplete={() => {
          setIsAnimating(false);
        }}
      >
        <motion.span
          key={currentWord}
          initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className={cn(
            "relative z-10 inline-block w-fit rounded-lg border border-border border-b-2 border-b-ring/60 bg-accent px-2.5 py-0.5 text-left text-accent-foreground",
            className
          )}
        >
          {currentWord.split("").map((letter, letterIndex) => (
            <motion.span
              key={`${currentWord}-${letterIndex}`}
              initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                delay: letterIndex * 0.035,
                duration: 0.2,
              }}
              className="inline-block"
            >
              {letter === " " ? "\u00A0" : letter}
            </motion.span>
          ))}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};
