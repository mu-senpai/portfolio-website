"use client";

import { useCallback, useEffect, useState } from "react";

interface ScrollDirectionResult {
  /** Whether the navbar should be visible */
  isVisible: boolean;
}

/**
 * Custom hook that tracks scroll direction to show/hide the navbar.
 * Shows when scrolling up or at the top; hides when scrolling down.
 */
export function useScrollDirection(): ScrollDirectionResult {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;

    if (currentScrollY < 10) {
      setIsVisible(true);
    } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
      setIsVisible(false);
    } else if (currentScrollY < lastScrollY) {
      setIsVisible(true);
    }

    setLastScrollY(currentScrollY);
  }, [lastScrollY]);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  return { isVisible };
}
