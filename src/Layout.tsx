import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

export const Layout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Defer Lenis initialization until after first paint to avoid blocking TBT
    const initLenis = () => {
      import('lenis').then(({ default: Lenis }) => {
        const lenis = new Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 1.5,
        });

        let rafId: number;
        function raf(time: number) {
          lenis.raf(time);
          rafId = requestAnimationFrame(raf);
        }
        rafId = requestAnimationFrame(raf);
        (window as any).lenis = lenis;
        (window as any)._lenisRafId = rafId;
      });
    };

    // Use requestIdleCallback when available, fallback to setTimeout
    if ('requestIdleCallback' in window) {
      (window as any)._lenisIdleId = requestIdleCallback(initLenis, { timeout: 2000 });
    } else {
      (window as any)._lenisTimeoutId = setTimeout(initLenis, 200);
    }

    return () => {
      if ('cancelIdleCallback' in window && (window as any)._lenisIdleId) {
        cancelIdleCallback((window as any)._lenisIdleId);
      }
      clearTimeout((window as any)._lenisTimeoutId);
      if ((window as any)._lenisRafId) {
        cancelAnimationFrame((window as any)._lenisRafId);
      }
      if ((window as any).lenis) {
        (window as any).lenis.destroy();
        (window as any).lenis = null;
      }
    };
  }, []);

  useEffect(() => {
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe any .reveal elements currently in the DOM
    const observeExisting = () => {
      document.querySelectorAll('.reveal').forEach((el) => intersectionObserver.observe(el));
    };

    const timer = setTimeout(observeExisting, 100);

    // Also watch for .reveal elements added later (e.g. from lazy-loaded pages)
    const mutationObserver = new MutationObserver(() => {
      document.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
        intersectionObserver.observe(el);
      });
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      clearTimeout(timer);
      intersectionObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

