'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';

const LenisWrapper = () => {
  useEffect(() => {
    // Modern setup: autoRaf handles requestAnimationFrame internally
    const lenis = new Lenis({
      duration: 1.2,
      smooth: true,
      smoothTouch: false,
      autoRaf: true, // ✅ modern
    });

    // Optional: listen to scroll events
    lenis.on('scroll', (e) => {
      // console.log(e.scroll, e.velocity);
    });

    return () => {
      lenis.destroy(); // safe cleanup
    };
  }, []);

  return null;
};

export default LenisWrapper;
