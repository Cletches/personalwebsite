import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for tracking scroll position
 * @returns {Object} { scrollY, scrollX, scrollDirection, isAtTop, isAtBottom }
 */
export const useScrollPosition = () => {
  const [scrollData, setScrollData] = useState({
    scrollY: 0,
    scrollX: 0,
    scrollDirection: 'none',
    isAtTop: true,
    isAtBottom: false,
  });

  const [lastScrollY, setLastScrollY] = useState(0);

  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;
    const currentScrollX = window.scrollX;

    // Determine scroll direction
    let direction = 'none';
    if (currentScrollY > lastScrollY) {
      direction = 'down';
    } else if (currentScrollY < lastScrollY) {
      direction = 'up';
    }

    // Check if at top or bottom
    const isAtTop = currentScrollY <= 0;
    const isAtBottom =
      window.innerHeight + currentScrollY >= document.documentElement.scrollHeight - 10;

    setScrollData({
      scrollY: currentScrollY,
      scrollX: currentScrollX,
      scrollDirection: direction,
      isAtTop,
      isAtBottom,
    });

    setLastScrollY(currentScrollY);
  }, [lastScrollY]);

  useEffect(() => {
    // Throttle scroll events for performance
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    // Initial check
    handleScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, [handleScroll]);

  return scrollData;
};

/**
 * Hook for parallax scroll effects
 * @param {number} speed - Parallax speed multiplier (0-1)
 * @returns {number} Parallax offset value
 */
export const useParallax = (speed = 0.5) => {
  const { scrollY } = useScrollPosition();
  return scrollY * speed;
};

/**
 * Hook for detecting when user scrolls past a threshold
 * @param {number} threshold - Scroll threshold in pixels
 * @returns {boolean} Whether scroll position is past threshold
 */
export const useScrollThreshold = (threshold = 100) => {
  const { scrollY } = useScrollPosition();
  return scrollY > threshold;
};

export default useScrollPosition;
