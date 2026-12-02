"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Custom hook untuk mendeteksi apakah elemen masuk ke viewport.
 * Digunakan untuk animasi reveal saat scroll.
 *
 * @param {Object} options - Konfigurasi IntersectionObserver
 * @param {number} options.threshold - Threshold untuk trigger (0-1)
 * @param {string} options.rootMargin - Margin tambahan di sekitar root
 * @returns {{ ref: React.RefObject, isInView: boolean }}
 */
export function useInView(options = {}) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Fallback untuk browser tanpa IntersectionObserver support
    if (!("IntersectionObserver" in window)) {
      const frameId = window.requestAnimationFrame(() => setIsInView(true));
      return () => window.cancelAnimationFrame(frameId);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(entry.target);
        }
      },
      {
        threshold: options.threshold ?? 0.2,
        rootMargin: options.rootMargin ?? "0px 0px -40px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin]);

  return { ref, isInView };
}