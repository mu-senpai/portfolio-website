"use client";

import { useCallback, useEffect, useState } from "react";

interface ScrollProgressResult {
  /** Whether the scroll-to-top button should be visible */
  isVisible: boolean;
  /** Scroll progress as a percentage (0-100) */
  scrollProgress: number;
}

/**
 * Custom hook that tracks scroll progress and visibility threshold.
 * Used by the ScrollToTopButton to show/hide and display progress.
 *
 * @param threshold - Minimum scroll distance (px) to show the button
 */
export function useScrollProgress(threshold = 300): ScrollProgressResult {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = useCallback(() => {
    const scrolled = window.scrollY;
    const maxScroll =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? (scrolled / maxScroll) * 100 : 0;

    setScrollProgress(progress);
    setIsVisible(scrolled > threshold);
  }, [threshold]);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const debouncedToggle = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleScroll, 10);
    };

    window.addEventListener("scroll", debouncedToggle);
    return () => {
      window.removeEventListener("scroll", debouncedToggle);
      clearTimeout(timeoutId);
    };
  }, [handleScroll]);

  return { isVisible, scrollProgress };
}
