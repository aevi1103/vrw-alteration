"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

const ANIMATIONS = {
  "fade-in-left": "animate-in fade-in slide-in-from-left-8 duration-700",
  "fade-in-right": "animate-in fade-in slide-in-from-right-8 duration-700",
  "fade-in-up": "animate-in fade-in slide-in-from-bottom-8 duration-700",
} as const;

interface AnimatedComponentProps {
  children: ReactNode;
  animation?: keyof typeof ANIMATIONS;
  /** Delay in ms, for staggering siblings. */
  delay?: number;
  className?: string;
}

/**
 * Plays an entrance animation the first time the element scrolls into view.
 * Content stays visible for users who prefer reduced motion.
 */
export function AnimatedComponent({
  children,
  animation = "fade-in-up",
  delay = 0,
  className,
}: AnimatedComponentProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const target = ref.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        isVisible ? cn(ANIMATIONS[animation], "fill-mode-both ease-out") : "motion-safe:opacity-0",
        className
      )}
      style={isVisible && delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
