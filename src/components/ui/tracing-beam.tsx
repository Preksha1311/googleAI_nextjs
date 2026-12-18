"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useTransform, useScroll, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

export const TracingBeam = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const contentRef = useRef<HTMLDivElement>(null);
  const [svgHeight, setSvgHeight] = useState(0);

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const updateHeight = () => {
      setSvgHeight(el.offsetHeight);
    };

    updateHeight();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(updateHeight);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", updateHeight);
    return () => window.removeEventListener("resize", updateHeight);
  }, []);

  const y1 = useSpring(
    useTransform(scrollYProgress, [0, 0.8], [50, Math.max(svgHeight, 100)]),
    {
      stiffness: 500,
      damping: 90,
    }
  );
  const y2 = useSpring(
    useTransform(
      scrollYProgress,
      [0, 1],
      [50, Math.max(svgHeight - 200, 100)]
    ),
    {
      stiffness: 500,
      damping: 90,
    }
  );

  return (
    <motion.div
      ref={ref}
      className={cn("relative mx-auto h-full w-full max-w-4xl", className)}
    >
      {/* Left gutter beam — adapts cleanly between Cream light mode and Obsidian dark mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-2 sm:left-2 md:left-4"
      >
        <div className="ml-[11px] flex h-4 w-4 items-center justify-center rounded-full border border-border bg-card shadow-sm">
          <div className="h-2 w-2 rounded-full bg-primary" />
        </div>
        {svgHeight > 0 && (
          <svg
            viewBox={`0 0 20 ${svgHeight}`}
            width="20"
            height={svgHeight}
            className="ml-2 block"
            aria-hidden="true"
          >
            <motion.path
              d={`M 1 0V -36 l 18 24 V ${svgHeight * 0.8} l -18 24V ${svgHeight}`}
              fill="none"
              stroke="var(--beam-track)"
              strokeWidth="1.25"
            />
            <motion.path
              d={`M 1 0V -36 l 18 24 V ${svgHeight * 0.8} l -18 24V ${svgHeight}`}
              fill="none"
              stroke="url(#parashar-beam-gradient)"
              strokeWidth="2"
              className="motion-reduce:hidden"
            />
            <defs>
              <motion.linearGradient
                id="parashar-beam-gradient"
                gradientUnits="userSpaceOnUse"
                x1="0"
                x2="0"
                y1={y1}
                y2={y2}
              >
                <stop stopColor="var(--beam-start)" stopOpacity="0" />
                <stop offset="0.15" stopColor="var(--beam-start)" />
                <stop offset="0.55" stopColor="var(--beam-mid)" />
                <stop offset="1" stopColor="var(--beam-end)" stopOpacity="0" />
              </motion.linearGradient>
            </defs>
          </svg>
        )}
      </div>

      {/* Content shifted clear of the left gutter on all viewports */}
      <div ref={contentRef} className="pl-10 sm:pl-14 md:pl-16">
        {children}
      </div>
    </motion.div>
  );
};
