import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook for observing element visibility using Intersection Observer API
 * @param {Object} options - Intersection Observer options
 * @param {number} options.threshold - Visibility threshold (0-1)
 * @param {string} options.rootMargin - Margin around root
 * @param {boolean} options.triggerOnce - Only trigger once when element becomes visible
 * @returns {Array} [ref, isVisible] - Ref to attach to element and visibility state
 */
export const useIntersectionObserver = (options = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '0px',
    triggerOnce = true,
  } = options;

  const [isVisible, setIsVisible] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Skip if already triggered and triggerOnce is true
    if (triggerOnce && hasTriggered) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isIntersecting = entry.isIntersecting;

        if (isIntersecting) {
          setIsVisible(true);
          if (triggerOnce) {
            setHasTriggered(true);
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [threshold, rootMargin, triggerOnce, hasTriggered]);

  return [elementRef, isVisible];
};

/**
 * Hook for creating staggered animations on multiple elements
 * @param {number} itemCount - Number of items to animate
 * @param {Object} options - Animation options
 * @returns {Array} [ref, visibleItems] - Ref and array of visible item indices
 */
export const useStaggeredAnimation = (itemCount, options = {}) => {
  const { delay = 100, threshold = 0.1 } = options;
  const [ref, isVisible] = useIntersectionObserver({ threshold });
  const [visibleItems, setVisibleItems] = useState([]);

  useEffect(() => {
    if (isVisible && visibleItems.length === 0) {
      const timeouts = [];
      for (let i = 0; i < itemCount; i++) {
        const timeout = setTimeout(() => {
          setVisibleItems((prev) => [...prev, i]);
        }, i * delay);
        timeouts.push(timeout);
      }
      return () => timeouts.forEach(clearTimeout);
    }
  }, [isVisible, itemCount, delay, visibleItems.length]);

  return [ref, visibleItems];
};

export default useIntersectionObserver;
