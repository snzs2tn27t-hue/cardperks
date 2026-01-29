import { useState, useEffect, useRef } from 'react';

/**
 * Custom hook for scroll-triggered animations using IntersectionObserver
 * @param {Object} options - IntersectionObserver options
 * @param {number} options.threshold - Visibility threshold (0-1)
 * @param {string} options.rootMargin - Root margin for intersection
 * @param {boolean} options.triggerOnce - Only trigger animation once
 * @returns {Object} { ref, isVisible }
 */
export function useScrollAnimation({
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    triggerOnce = true
} = {}) {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    if (triggerOnce) {
                        observer.unobserve(element);
                    }
                } else if (!triggerOnce) {
                    setIsVisible(false);
                }
            },
            {
                threshold,
                rootMargin,
            }
        );

        observer.observe(element);

        return () => {
            observer.unobserve(element);
        };
    }, [threshold, rootMargin, triggerOnce]);

    return { ref, isVisible };
}

/**
 * Hook for animating a list of items with staggered delays
 * @param {number} itemCount - Number of items to animate
 * @param {number} staggerDelay - Delay between each item in ms
 */
export function useStaggeredAnimation(itemCount, staggerDelay = 100) {
    const [visibleItems, setVisibleItems] = useState([]);
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    // Animate items one by one
                    for (let i = 0; i < itemCount; i++) {
                        setTimeout(() => {
                            setVisibleItems(prev => [...prev, i]);
                        }, i * staggerDelay);
                    }
                    observer.unobserve(container);
                }
            },
            { threshold: 0.1 }
        );

        observer.observe(container);

        return () => {
            observer.unobserve(container);
        };
    }, [itemCount, staggerDelay]);

    return { containerRef, visibleItems };
}

export default useScrollAnimation;
