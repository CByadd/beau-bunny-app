import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import Lenis from 'lenis';

// Import local assets for preloading
import heroAnimals from './assets/hero-animals.webp';
import tnedIcon from './assets/tned-icon.webp';
import img2 from './assets/IMG-20260604-WA0002.webp';
import img3 from './assets/IMG-20260604-WA0003.webp';
import img8 from './assets/IMG-20260604-WA0008.webp';
import img10 from './assets/IMG-20260604-WA0010.webp';

const EXTERNAL_IMAGES = [
  'https://res.cloudinary.com/dvmuf6jfj/image/upload/q_auto,f_auto/v1780554525/Bea%20Bunny/w8kmzk1xhshkpmcrei4k.png', // logo
  'https://res.cloudinary.com/dvmuf6jfj/image/upload/q_auto,f_auto/v1780555525/Bea%20Bunny/iz4nseh7q4lvgt8km0b8.png', // favicon
  'https://res.cloudinary.com/dvmuf6jfj/image/upload/q_auto,f_auto/v1780558519/Bea%20Bunny/hfh7ccbdcjeqd9qssnb9.png', // Playgroup
  'https://res.cloudinary.com/dvmuf6jfj/image/upload/q_auto,f_auto/v1780558517/Bea%20Bunny/zxtngbnvdxwdh307fqdy.png', // Pre-KG
  'https://res.cloudinary.com/dvmuf6jfj/image/upload/q_auto,f_auto/v1780558518/Bea%20Bunny/sttcfqmdx1sxdzo50qmb.png', // LKG
  'https://res.cloudinary.com/dvmuf6jfj/image/upload/q_auto,f_auto/v1780558517/Bea%20Bunny/ydhrw45dkqemg2qoznut.png', // UKG
  'https://res.cloudinary.com/dvmuf6jfj/image/upload/q_auto,f_auto/v1780558517/Bea%20Bunny/k2qmsgsshnbxneffuq5s.png', // Day Care
];

export const Layout: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Initialize Lenis smooth scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    // RAF loop for Lenis
    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Expose Lenis instance globally for route changes / external actions
    (window as any).lenis = lenis;

    // Preload critical images and icons
    const allImagesToPreload = [
      ...EXTERNAL_IMAGES,
      heroAnimals,
      tnedIcon,
      img2,
      img3,
      img8,
      img10,
    ];

    allImagesToPreload.forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      (window as any).lenis = null;
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const timer = setTimeout(() => {
      document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    }, 100);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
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

