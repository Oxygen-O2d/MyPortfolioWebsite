import { useEffect } from 'react';

/**
 * Lightweight IntersectionObserver hook that smoothly reveals sections,
 * cards, and ledger rows as the visitor scrolls through the active edition.
 */
export function useScrollFlow(editionKey: string) {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        'main > section, [data-flow-item]'
      )
    );

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    // Wait a tick for lazy edition DOM to commit
    const raf = requestAnimationFrame(() => {
      const freshTargets = Array.from(
        document.querySelectorAll<HTMLElement>(
          'main > section:not(#hero), [data-flow-item]'
        )
      );

      // Reveal anything already inside or near the initial viewport immediately
      const vh = window.innerHeight || 900;
      const toObserve: HTMLElement[] = [];

      freshTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        el.classList.add('flow-reveal');
        if (rect.top < vh * 0.92) {
          el.classList.add('is-revealed');
        } else {
          toObserve.push(el);
        }
      });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = entry.target as HTMLElement;
              target.classList.add('is-revealed');
              observer.unobserve(target);
            }
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.04 }
      );

      toObserve.forEach((el) => observer.observe(el));

      // Cleanup stored on element dataset not needed; return via closure ref
      cleanupObserver = () => observer.disconnect();
    });

    let cleanupObserver = () => {};

    return () => {
      cancelAnimationFrame(raf);
      cleanupObserver();
    };
  }, [editionKey]);
}
