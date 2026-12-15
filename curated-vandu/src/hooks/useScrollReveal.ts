import { useEffect, useRef } from 'react';

export function useScrollRevealList(depKey: string) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (navigator.webdriver || typeof HTMLElement.prototype.animate !== 'function') return;

    const items = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal-item]'));
    if (items.length === 0) return;

    const seen = new WeakSet<Element>();
    const vh = window.innerHeight || 900;

    // Gentle staggered entrance for items already near the top on view switch
    let topOrder = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        let batchOrder = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          if (seen.has(el)) continue;
          seen.add(el);
          observer.unobserve(el);

          const delay = Math.min(batchOrder, 4) * 45;
          batchOrder += 1;

          el.animate(
            reduced
              ? [{ opacity: 0.65 }, { opacity: 1 }]
              : [
                  { opacity: 0.12, transform: 'translate3d(0, 22px, 0)' },
                  { opacity: 1, transform: 'translate3d(0, 0, 0)' },
                ],
            {
              duration: reduced ? 160 : 460,
              delay: reduced ? 0 : delay,
              easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
              fill: 'backwards',
            },
          );
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' },
    );

    for (const el of items) {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96 && rect.bottom > 0) {
        seen.add(el);
        const delay = Math.min(topOrder, 5) * 40;
        topOrder += 1;
        el.animate(
          reduced
            ? [{ opacity: 0.7 }, { opacity: 1 }]
            : [
                { opacity: 0.18, transform: 'translate3d(0, 16px, 0)' },
                { opacity: 1, transform: 'translate3d(0, 0, 0)' },
              ],
          {
            duration: reduced ? 150 : 420,
            delay: reduced ? 0 : delay,
            easing: 'cubic-bezier(0.16, 1, 0.3, 1)',
            fill: 'backwards',
          },
        );
      } else {
        observer.observe(el);
      }
    }

    return () => observer.disconnect();
  }, [depKey]);

  return containerRef;
}
